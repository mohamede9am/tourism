import {
  ChartNoAxesColumn,
  BedDouble,
  CalendarCheck,
  CalendarDays,
  CreditCard,
  FileText,
  Images,
  Inbox,
  LayoutDashboard,
  Map,
  MapPin,
  MessageCircleQuestion,
  NotebookPen,
  Settings,
  Route,
  Share2,
  Sparkles,
  Star,
  TrendingUp,
  type LucideIcon,
} from 'lucide-react';
import type { Dictionary } from '@/lib/dashboard/i18n';

export interface NavItem {
  readonly href: string;
  readonly key: keyof Dictionary['nav'];
  readonly icon: LucideIcon;
}

interface NavGroup {
  readonly key: keyof Dictionary['navGroups'];
  readonly items: readonly NavItem[];
}

/**
 * The dashboard's screens, grouped by the work they belong to. A new screen is one line here and its folder under
 * `app/dashboard/(app)`.
 */
export const NAV_GROUPS: readonly NavGroup[] = [
  {
    key: 'daily',
    items: [
      { href: '/dashboard', key: 'overview', icon: LayoutDashboard },
      { href: '/dashboard/leads', key: 'leads', icon: Inbox },
      { href: '/dashboard/results', key: 'results', icon: ChartNoAxesColumn },
      { href: '/dashboard/calendar', key: 'calendar', icon: CalendarDays },
      { href: '/dashboard/notes', key: 'notes', icon: NotebookPen },
    ],
  },
  {
    key: 'selling',
    items: [
      { href: '/dashboard/tours', key: 'tours', icon: Map },
      { href: '/dashboard/packages', key: 'packages', icon: BedDouble },
      { href: '/dashboard/availability', key: 'availability', icon: CalendarCheck },
      { href: '/dashboard/payments', key: 'payments', icon: CreditCard },
      { href: '/dashboard/platforms', key: 'platforms', icon: Share2 },
    ],
  },
  {
    key: 'site',
    items: [
      { href: '/dashboard/content', key: 'content', icon: FileText },
      { href: '/dashboard/places', key: 'places', icon: MapPin },
      { href: '/dashboard/media', key: 'media', icon: Images },
      { href: '/dashboard/seo', key: 'seo', icon: TrendingUp },
      { href: '/dashboard/redirects', key: 'redirects', icon: Route },
      { href: '/dashboard/settings', key: 'settings', icon: Settings },
    ],
  },
  {
    key: 'visitors',
    items: [
      { href: '/dashboard/questions', key: 'questions', icon: MessageCircleQuestion },
      { href: '/dashboard/reviews', key: 'reviews', icon: Star },
      { href: '/dashboard/assistant', key: 'assistant', icon: Sparkles },
    ],
  },
];

export const isActive = (pathname: string, href: string): boolean =>
  href === '/dashboard' ? pathname === href : pathname.startsWith(href);
