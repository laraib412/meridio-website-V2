import type { Metadata } from 'next';
import { EnquirySection } from '@/components/sections/EnquirySection';
import { ChecksRule } from '@/components/why-us/ChecksRule';
import { CloseSection } from '@/components/why-us/CloseSection';
import { DataRule } from '@/components/why-us/DataRule';
import { Opening } from '@/components/why-us/Opening';
import { OwnershipRule } from '@/components/why-us/OwnershipRule';
import { PriceRule } from '@/components/why-us/PriceRule';
import { ReceiptRule } from '@/components/why-us/ReceiptRule';
import { RoomRule } from '@/components/why-us/RoomRule';

export const metadata: Metadata = {
  title: 'Why us',
  description:
    'Our house rules: no shots in the dark, no surprise invoices, your designs stay yours, one shared workspace instead of a group chat, production checked against your approved sample, and sustainability claims with proof.',
};

/**
 * Why us, as six house rules. Each answers one thing people worry about when they make a
 * collection, and lets them see it happen: ideas checked against data, a price that comes
 * apart, a stamp, a working workspace, plates coming into register, a receipt.
 */
export default function AboutPage() {
  return (
    <div className="bg-white">
      <Opening />
      <DataRule />
      <PriceRule />
      <OwnershipRule />
      <RoomRule />
      <ChecksRule />
      <ReceiptRule />
      <CloseSection />
      <EnquirySection sourcePath="/about" appearance="studio" />
    </div>
  );
}
