import {
  UserCheck,
  Home,
  Briefcase,
  Car,
  KeyRound,
  GraduationCap,
  Building2,
  TrendingUp,
  Calculator,
  Layers,
  CreditCard,
  ShieldCheck,
  Landmark,
  CheckCircle2,
  FileCheck2,
  Sparkles,
  Clock,
  HelpCircle,
} from 'lucide-react';
import { FaWhatsapp, FaPhoneAlt } from 'react-icons/fa';

const ICONS = {
  UserCheck,
  Home,
  Briefcase,
  Car,
  KeyRound,
  GraduationCap,
  Building2,
  TrendingUp,
  Calculator,
  Layers,
  CreditCard,
  ShieldCheck,
  Landmark,
  CheckCircle2,
  FileCheck2,
  Sparkles,
  PhoneCall: FaPhoneAlt,
  MessageCircle: FaWhatsapp,
  Clock,
  HelpCircle,
};

export default function IconMapper({ name, className = 'w-5 h-5' }) {
  const Component = ICONS[name] || ShieldCheck;
  return <Component className={className} aria-hidden="true" />;
}
