// ============================================================================
// ABOUT US
// ============================================================================

// PhotoStack
export interface AboutPhoto {
  src: string;
  alt: string;
  /** Width, overlap, tilt and resting stacking order for this photo. */
  className: string;
}

// MissionVisionSection
export interface MissionVisionCard {
  id: string;
  eyebrow: string;
  heading: string;
  description: string;
  image: string;
  imageAlt: string;
  /** Card surface — mirrors the grey / blue-gradient pair on the home page. */
  surfaceClassName: string;
  ctaLabel: string;
  ctaHref: string;
}

// JourneySection
export interface JourneyMilestone {
  id: string;
  period: string;
  description: string;
  ctaLabel: string;
  ctaHref: string;
  img:string;
}
