import { getLoanServiceBySlug } from '@/data/services';
import LoanPageShell from '@/components/loans/LoanPageShell';
import { buildPageMetadata } from '@/lib/seo/metadata';

const service = getLoanServiceBySlug('loan-against-property');
export const metadata = buildPageMetadata('/loan-against-property');

export default function LoanAgainstPropertyPage() {
  return <LoanPageShell service={service} />;
}
