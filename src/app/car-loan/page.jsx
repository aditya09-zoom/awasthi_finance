import { getLoanServiceBySlug } from '@/data/services';
import LoanPageShell from '@/components/loans/LoanPageShell';
import { buildPageMetadata } from '@/lib/seo/metadata';

const service = getLoanServiceBySlug('car-loan');
export const metadata = buildPageMetadata('/car-loan');

export default function CarLoanPage() {
  return <LoanPageShell service={service} />;
}
