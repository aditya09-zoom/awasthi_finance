import { getLoanServiceBySlug } from '@/data/services';
import LoanPageShell from '@/components/loans/LoanPageShell';
import { buildPageMetadata } from '@/lib/seo/metadata';

const service = getLoanServiceBySlug('loan-against-securities');
export const metadata = buildPageMetadata('/loan-against-securities');

export default function LoanAgainstSecuritiesPage() {
  return <LoanPageShell service={service} />;
}
