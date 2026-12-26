import { getLoanServiceBySlug } from '@/data/services';
import LoanPageShell from '@/components/loans/LoanPageShell';
import { buildPageMetadata } from '@/lib/seo/metadata';

const service = getLoanServiceBySlug('business-loan');
export const metadata = buildPageMetadata('/business-loan');

export default function BusinessLoanPage() {
  return <LoanPageShell service={service} />;
}
