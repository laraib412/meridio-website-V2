import { NextResponse } from 'next/server';
import { z } from 'zod';
import { collectionEnquirySchema } from '@/lib/validation/enquiry-schema';
import { ENQUIRY_STAGE_OPTIONS } from '@/content/enquiry';

const schema = collectionEnquirySchema.extend({
  name: z.string().trim().min(2).max(200),
  email: z.string().trim().email().max(254),
  sourcePath: z
    .string()
    .max(300)
    .regex(/^\/(?!\/)/),
  source: z.literal('studio-game').optional(),
});
const fail = (status: number, code: 'VALIDATION_ERROR' | 'SUBMISSION_FAILED') =>
  NextResponse.json(
    { ok: false, mode: 'live', code, message: 'Your enquiry could not be sent. Please try again.' },
    { status }
  );

export async function POST(request: Request) {
  const origin = request.headers.get('origin');
  const allowed = new Set([
    new URL(request.url).origin,
    'https://meridioglobal.com',
    'https://www.meridioglobal.com',
    'https://meridio-global--meridio-global.asia-east1.hosted.app',
  ]);
  if (origin && !allowed.has(origin)) return fail(403, 'VALIDATION_ERROR');
  if (!request.headers.get('content-type')?.includes('application/json'))
    return fail(415, 'VALIDATION_ERROR');
  let raw: string;
  try {
    raw = await request.text();
  } catch {
    return fail(400, 'VALIDATION_ERROR');
  }
  if (raw.length > 12000) return fail(413, 'VALIDATION_ERROR');
  let data: unknown;
  try {
    data = JSON.parse(raw);
  } catch {
    return fail(400, 'VALIDATION_ERROR');
  }
  const parsed = schema.safeParse(data);
  if (!parsed.success) return fail(400, 'VALIDATION_ERROR');
  const token = process.env.CLICKUP_API_TOKEN;
  const listId = process.env.CLICKUP_LIST_ID;
  if (!token || !listId || !/^\d+$/.test(listId)) return fail(503, 'SUBMISSION_FAILED');
  const lead = parsed.data;
  const stage =
    ENQUIRY_STAGE_OPTIONS.find((option) => option.value === lead.stage)?.label ?? lead.stage;
  const description = [
    'Website enquiry',
    `Name: ${lead.name}`,
    `Email: ${lead.email}`,
    `Brand / website: ${lead.brandOrWebsite || 'Not supplied'}`,
    `Stage: ${stage}`,
    `Source page: ${lead.sourcePath}`,
    `Source: ${lead.source ?? 'Website'}`,
    '',
    'Requirements:',
    lead.helpNeeded,
  ].join('\n');
  try {
    const identity = await fetch('https://api.clickup.com/api/v2/user', {
      headers: { Authorization: token },
      signal: AbortSignal.timeout(15000),
      cache: 'no-store',
    });
    if (!identity.ok) return fail(502, 'SUBMISSION_FAILED');
    const { user } = (await identity.json()) as { user?: { id?: number; email?: string } };
    if (!user || user.email?.toLowerCase() !== 'anshita@meridioglobal.com' || !Number.isSafeInteger(user.id)) return fail(503, 'SUBMISSION_FAILED');
    const assignees = [user.id];
    const response = await fetch(`https://api.clickup.com/api/v2/list/${listId}/task`, {
      method: 'POST',
      headers: { Authorization: token, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: `Website enquiry: ${lead.brandOrWebsite || lead.name}`.slice(0, 200),
        description,
        assignees,
        notify_all: true,
        ...(process.env.CLICKUP_LEAD_STATUS ? { status: process.env.CLICKUP_LEAD_STATUS } : {}),
      }),
      signal: AbortSignal.timeout(15000),
      cache: 'no-store',
    });
    if (!response.ok) return fail(502, 'SUBMISSION_FAILED');
    const task = (await response.json()) as { id?: string };
    if (!task.id) return fail(502, 'SUBMISSION_FAILED');
    return NextResponse.json({ ok: true, mode: 'live', referenceId: task.id });
  } catch {
    return fail(502, 'SUBMISSION_FAILED');
  }
}

