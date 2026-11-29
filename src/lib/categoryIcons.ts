import {
  Book,
  Building2,
  ChartBar,
  FileText,
  GraduationCap,
  Heart,
  Home,
  MapPin,
  MessagesSquare,
  Newspaper,
  Shield,
  Trash2,
  TreePine,
  Users,
  Wheat,
  Wrench,
  type LucideIcon,
} from 'lucide-react';

/**
 * Icons that `icon:` in src/data/services.yaml and government.yaml may name.
 * Listing them here (instead of importing the whole icon library) keeps
 * about a thousand unused icons out of every visitor's download.
 * When a YAML entry needs a new icon, import it above and add it here.
 */
const ICONS: Record<string, LucideIcon> = {
  Book,
  Building2,
  ChartBar,
  FileText,
  GraduationCap,
  Heart,
  Home,
  MapPin,
  MessagesSquare,
  Newspaper,
  Shield,
  Trash2,
  TreePine,
  Users,
  Wheat,
  Wrench,
};

export function getCategoryIcon(name: string): LucideIcon | undefined {
  const icon = ICONS[name];
  if (!icon && import.meta.env.DEV) {
    console.warn(`Icon "${name}" is not in src/lib/categoryIcons.ts`);
  }
  return icon;
}
