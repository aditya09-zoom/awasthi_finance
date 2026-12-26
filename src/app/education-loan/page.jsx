import { getLoanServiceBySlug } from '@/data/services';
import LoanPageShell from '@/components/loans/LoanPageShell';
import { buildPageMetadata } from '@/lib/seo/metadata';

const service = getLoanServiceBySlug('education-loan');
export const metadata = buildPageMetadata('/education-loan');

export default function EducationLoanPage() {
  return <LoanPageShell service={service} />;
}
