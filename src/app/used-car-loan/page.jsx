import { getLoanServiceBySlug } from '@/data/services';
import LoanPageShell from '@/components/loans/LoanPageShell';
import { buildPageMetadata } from '@/lib/seo/metadata';

const service = getLoanServiceBySlug('used-car-loan');
export const metadata = buildPageMetadata('/used-car-loan');

export default function UsedCarLoanPage() {
  return <LoanPageShell service={service} />;
}
