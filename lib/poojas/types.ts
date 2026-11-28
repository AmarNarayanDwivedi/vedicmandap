import type { PackageTier } from "@/components/destinations/LocationHeroPackages";
import type { FamilyReviewItem } from "@/components/destinations/StaticFamilyReviews";

export type PoojaIconName =
  | "sparkles"
  | "heart"
  | "flame"
  | "compass"
  | "crown"
  | "sun";

export interface PoojaVidhiStep {
  step: string;
  phase: string;
  title: string;
  nativeTitle: string;
  desc: string;
  familyMoment: string;
  iconName: PoojaIconName;
}

export interface LocationPoojaConfig {
  slug: string;
  title: string;
  shortTitle: string;
  nativeTitle: string;
  tag: string;
  heroSubtitle: string;
  badgeLabel: string;
  heroImage: {
    src: string;
    alt: string;
  };
  h1Prefix: string;
  sectionHeadingPrefix: string;
  overviewTemplate: string;
  detailTemplate: string;
  packages: PackageTier[];
  step3Label: string;
  samagriBanner: {
    title: string;
    description: string;
  };
  muhuratBanner: {
    title: string;
    description: string;
    buttonText: string;
  };
  stickyCard: {
    serviceTitle: string;
    startingPrice: string;
    originalPrice: string;
    discountBadge: string;
    checkmarks: string[];
  };
  vidhiHeadingPrefix: string;
  vidhiSubtitle: string;
  vidhiSteps: PoojaVidhiStep[];
  reviewsSubtitle: string;
  panditSubtitle: string;
  lowPrice: number;
  highPrice: number;
  seoTitleTemplate: string;
  seoDescTemplate: string;
  getReviews: (locationName: string) => FamilyReviewItem[];
  getFaqs: (locationName: string) => { id: string; question: string; answer: string; category: string }[];
}
