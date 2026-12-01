export type TabId = 'tab-map' | 'tab-adventure' | 'tab-popup' | 'tab-rewards';

export type HotspotId = 1 | 2 | 3 | 4 | 5 | 6 | 7;

export interface Bird {
  id: 1 | 2 | 3 | 4 | 5 | 6;
  name: string;
  shortColor: string;
  colorDesc: string;
  bgColor: string;
  borderColor?: string;
  iconColor: string;
  badgeBgColor: string;
  badgeTextColor: string;
  badgeBorderColor?: string;
  clue: string;
  distance: string;
  discovered: boolean;
  photoUrl: string | null;
}

export interface ZoneLayout {
  left: number;
  top: number;
  boxLeft: number;
  boxTop: number;
  width: number;
  height: number;
  clipPath: string;
  zoomScale: number;
}

export interface PopupActivity {
  id: string;
  title: string;
  category: string;
  badge: string;
  iconName: 'dice' | 'feather' | 'award' | 'binoculars' | 'headphones' | 'book' | 'pen';
  iconColorClass: string;
  desc: string;
}

export interface RewardBenefit {
  id: string;
  title: string;
  subtitle: string;
  badge: string;
  badgeClass: string;
  iconBgClass: string;
  iconName: 'gift' | 'coins' | 'award';
}

export interface AppMetrics {
  qrScans: number;
  uniqueUsers: number;
  popupVisits: number;
  completionRate: string;
}
