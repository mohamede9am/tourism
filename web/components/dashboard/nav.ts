import {
  ChartNoAxesColumn,
  BedDouble,
  CalendarCheck,
  CalendarDays,
  CreditCard,
  FileText,
  HandCoins,
  History,
  Images,
  Inbox,
  LayoutDashboard,
  Map,
  MapPin,
  MessageCircle,
  MessageCircleQuestion,
  NotebookPen,
  Settings,
  Route,
  Share2,
  Sparkles,
  Star,
  TicketPercent,
  TrendingUp,
  Users,
  UsersRound,
  type LucideIcon,
} from 'lucide-react';
import type { Me } from '@/lib/dashboard/team/types';
import type { Dictionary } from '@/lib/dashboard/i18n';

export interface NavItem {
  readonly href: string;
  readonly key: keyof Dictionary['nav'];
  readonly icon: LucideIcon;
  /** The part of the API the screen works with. A person whose role lacks it does not see the screen. */
  readonly needs?: Need;
}
export interface Need {
  readonly read?: string;
  readonly write?: string;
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
      { href: '/dashboard/leads', key: 'leads', icon: Inbox, needs: { read: 'leads' } },
      { href: '/dashboard/results', key: 'results', icon: ChartNoAxesColumn, needs: { read: 'measure' } },
      { href: '/dashboard/calendar', key: 'calendar', icon: CalendarDays, needs: { read: 'bookings' } },
      { href: '/dashboard/day', key: 'day', icon: UsersRound, needs: { read: 'bookings' } },
      { href: '/dashboard/notes', key: 'notes', icon: NotebookPen, needs: { read: 'notes' } },
    ],
  },
  {
    key: 'selling',
    items: [
      { href: '/dashboard/tours', key: 'tours', icon: Map, needs: { write: 'catalog' } },
      { href: '/dashboard/packages', key: 'packages', icon: BedDouble, needs: { write: 'packages' } },
      { href: '/dashboard/availability', key: 'availability', icon: CalendarCheck, needs: { read: 'availability' } },
      { href: '/dashboard/coupons', key: 'coupons', icon: TicketPercent, needs: { read: 'coupons' } },
      { href: '/dashboard/payments', key: 'payments', icon: CreditCard, needs: { read: 'payments' } },
      { href: '/dashboard/partner', key: 'partner', icon: HandCoins, needs: { read: 'partner' } },
      { href: '/dashboard/platforms', key: 'platforms', icon: Share2, needs: { read: 'integrations' } },
    ],
  },
  {
    key: 'site',
    items: [
      { href: '/dashboard/content', key: 'content', icon: FileText, needs: { read: 'content' } },
      { href: '/dashboard/places', key: 'places', icon: MapPin, needs: { write: 'catalog' } },
      { href: '/dashboard/media', key: 'media', icon: Images, needs: { read: 'media' } },
      { href: '/dashboard/seo', key: 'seo', icon: TrendingUp, needs: { read: 'seo' } },
      { href: '/dashboard/redirects', key: 'redirects', icon: Route, needs: { read: 'redirects' } },
    ],
  },
  {
    key: 'visitors',
    items: [
      { href: '/dashboard/messages', key: 'messages', icon: MessageCircle, needs: { read: 'messaging' } },
      { href: '/dashboard/questions', key: 'questions', icon: MessageCircleQuestion, needs: { read: 'questions' } },
      { href: '/dashboard/reviews', key: 'reviews', icon: Star, needs: { read: 'reviews' } },
      { href: '/dashboard/assistant', key: 'assistant', icon: Sparkles, needs: { read: 'assistant' } },
    ],
  },
  {
    key: 'admin',
    items: [
      { href: '/dashboard/team', key: 'team', icon: Users, needs: { read: 'users' } },
      { href: '/dashboard/activity', key: 'activity', icon: History, needs: { read: 'audit' } },
      { href: '/dashboard/settings', key: 'settings', icon: Settings, needs: { read: 'settings' } },
    ],
  },
];

export const isActive = (pathname: string, href: string): boolean =>
  href === '/dashboard' ? pathname === href : pathname.startsWith(href);

export const allows = ({ access }: Pick<Me, 'access'>, need: Need | undefined): boolean =>
  (!need?.read || access.read.includes(need.read)) && (!need?.write || access.write.includes(need.write));

/** The menu a person sees: only the screens their role can use, and no empty group. */
export const navFor = (me: Pick<Me, 'access'>): readonly NavGroup[] =>
  NAV_GROUPS.map(({ key, items }) => ({ key, items: items.filter(({ needs }) => allows(me, needs)) })).filter(
    ({ items }) => items.length > 0,
  );

/** The screen an address belongs to, the longest match first. */
export const screenOf = (pathname: string): NavItem | undefined =>
  NAV_GROUPS.flatMap(({ items }) => items)
    .filter(({ href }) => isActive(pathname, href))
    .sort((one, other) => other.href.length - one.href.length)[0];
