import type { Metadata } from 'next';
import { EnquirySection } from '@/components/sections/EnquirySection';
import { isEnquiryStage } from '@/lib/enquiry/stage-selection';

export const metadata: Metadata = { title: 'Contact' };

interface ContactPageProps {
  readonly searchParams: Promise<{ stage?: string | string[] }>;
}

/** Collection enquiry page. `/contact?stage=grow` opens the form with Grow selected. */
export default async function ContactPage({ searchParams }: ContactPageProps) {
  const { stage } = await searchParams;
  const defaultStage = isEnquiryStage(stage) ? stage : undefined;

  return <EnquirySection headingLevel="h1" sourcePath="/contact" defaultStage={defaultStage} />;
}
