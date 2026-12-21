// Shared types for feature components

export interface SidebarItem {
  id: string;
  label: string;
  badge?: string;
  href: string;
  searchKeywords?: string[];
}

export interface SidebarGroup {
  id: string;
  title: string;
  badge?: string;
  isOpen: boolean;
  items: SidebarItem[];
}

export interface SubFeature {
  icon: string;
  title: string;
  description: string;
}

export interface BannerData {
  version: string;
  tag: string;
  title: string;
  description: string;
  image: string;
  sm_image: string;
}

export interface BulkSmsSectionData {
  title: string;
  description: string;
  mapImage: string;
  subFeatures: SubFeature[];
}

export interface GettingStartedVideoItem {
  src: string;
  title?: string;
  description?: string;
}

export interface GettingStartedData {
  title: string;
  description: string;
  video: string | Array<string | GettingStartedVideoItem>;
  /** Shown instead of the video until the video is ready. */
  image?: string;
}
