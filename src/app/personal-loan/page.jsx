import { getLoanServiceBySlug } from '@/data/services';
import LoanPageShell from '@/components/loans/LoanPageShell';
import { buildPageMetadata } from '@/lib/seo/metadata';

const service = getLoanServiceBySlug('personal-loan');
export const metadata = buildPageMetadata('/personal-loan');

export default function PersonalLoanPage() {
  return <LoanPageShell service={service} />;
}
