import { getLoanServiceBySlug } from '@/data/services';
import LoanPageShell from '@/components/loans/LoanPageShell';
import { buildPageMetadata } from '@/lib/seo/metadata';

const service = getLoanServiceBySlug('home-loan');
export const metadata = buildPageMetadata('/home-loan');

export default function HomeLoanPage() {
  return <LoanPageShell service={service} />;
}
