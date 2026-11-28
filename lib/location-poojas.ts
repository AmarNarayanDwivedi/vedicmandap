export type { PoojaIconName, PoojaVidhiStep, LocationPoojaConfig } from "./poojas/types";
import type { LocationPoojaConfig } from "./poojas/types";
import { grihaPraveshPooja } from "./poojas/griha-pravesh";
import { engagementCeremonyPooja } from "./poojas/engagement";
import { preWeddingPoojas } from "./poojas/pre-wedding";
import { satyanarayanKathaPooja } from "./poojas/satyanarayan";
import { muhuratKundaliPooja } from "./poojas/muhurat-kundali";
import { vastuShantiPooja } from "./poojas/vastu-shanti";

export const LOCATION_POOJAS: LocationPoojaConfig[] = [
  grihaPraveshPooja,
  engagementCeremonyPooja,
  preWeddingPoojas,
  satyanarayanKathaPooja,
  muhuratKundaliPooja,
  vastuShantiPooja,
];

export function getLocationPoojaBySlug(slug: string): LocationPoojaConfig | undefined {
  return LOCATION_POOJAS.find((p) => p.slug === slug);
}

export function getAllLocationPoojas(): LocationPoojaConfig[] {
  return LOCATION_POOJAS;
}
