import type { Venue } from "@/content/schemas";
import { CheckCircle2, AlertCircle } from "lucide-react";

interface VenueFactTableProps {
  venue: Venue;
}

function formatVerifiedDate(dateStr?: string): string {
  if (!dateStr) return "Please confirm with the venue";
  const date = new Date(dateStr);
  if (isNaN(date.getTime())) return "Please confirm with the venue";
  return `Verified ${date.toLocaleDateString("en-US", { month: "short", year: "numeric" })}`;
}

export function VenueFactTable({ venue }: VenueFactTableProps) {
  const rules = venue.ceremonyRules;
  const verifiedText = formatVerifiedDate(venue.verifiedAt);
  const isVerified = Boolean(venue.verifiedAt && !venue.placeholder);

  const facts = [
    {
      label: "Vedic Havan (Sacred Fire)",
      value:
        rules?.havanAllowed === true
          ? "Permitted with fire-safe matting"
          : rules?.havanAllowed === false
          ? "Not Permitted"
          : "Please confirm with the venue",
      status: rules?.havanAllowed !== "unknown" && rules?.havanAllowed !== undefined,
    },
    {
      label: "Fire & Havan Guidelines",
      value:
        rules?.fireRestrictions && rules.fireRestrictions !== "unknown"
          ? rules.fireRestrictions
          : "Please confirm with the venue",
      status: Boolean(rules?.fireRestrictions && rules.fireRestrictions !== "unknown"),
    },
    {
      label: "Sound Curfew (Music / Mantras)",
      value:
        rules?.soundCutoffTime && rules.soundCutoffTime !== "unknown"
          ? rules.soundCutoffTime
          : "Please confirm with the venue",
      status: Boolean(rules?.soundCutoffTime && rules.soundCutoffTime !== "unknown"),
    },
    {
      label: "Auspicious Timing Permissions",
      value:
        rules?.timingRestrictions && rules.timingRestrictions !== "unknown"
          ? rules.timingRestrictions
          : "Please confirm with the venue",
      status: Boolean(rules?.timingRestrictions && rules.timingRestrictions !== "unknown"),
    },
    {
      label: "Mandap Arrangements",
      value:
        rules?.mandapOptions && rules.mandapOptions.length > 0
          ? rules.mandapOptions.join(", ")
          : "Please confirm with the venue",
      status: Boolean(rules?.mandapOptions && rules.mandapOptions.length > 0),
    },
    {
      label: "Setting & Atmosphere",
      value:
        rules?.indoorOutdoor && rules.indoorOutdoor !== "unknown"
          ? rules.indoorOutdoor.charAt(0).toUpperCase() + rules.indoorOutdoor.slice(1)
          : "Please confirm with the venue",
      status: Boolean(rules?.indoorOutdoor && rules.indoorOutdoor !== "unknown"),
    },
    {
      label: "Guest Capacity",
      value: `${venue.capacity.min} to ${venue.capacity.max} guests`,
      status: true,
    },
  ];

  return (
    <div className="my-8 border border-sand rounded-xl bg-warm-white overflow-hidden shadow-xs">
      <div className="bg-ivory/90 px-6 py-4 border-b border-sand flex flex-wrap items-center justify-between gap-2">
        <h3 className="font-heading font-semibold text-xl text-charcoal">
          Ceremony Suitability & Verified Rules
        </h3>
        <div className="flex items-center gap-1.5 text-xs font-medium text-charcoal/70">
          {isVerified ? (
            <>
              <CheckCircle2 className="w-4 h-4 text-green-700" />
              <span>{verifiedText}</span>
            </>
          ) : (
            <>
              <AlertCircle className="w-4 h-4 text-gold" />
              <span>{verifiedText}</span>
            </>
          )}
        </div>
      </div>

      <div className="divide-y divide-sand/50">
        {facts.map((fact, idx) => (
          <div
            key={idx}
            className="px-6 py-3.5 grid grid-cols-1 md:grid-cols-3 gap-2 hover:bg-ivory/20 transition-colors"
          >
            <div className="text-sm font-medium text-charcoal/80">
              {fact.label}
            </div>
            <div className="md:col-span-2 text-sm text-charcoal/90">
              {fact.value === "Please confirm with the venue" ? (
                <span className="text-charcoal/50 italic">{fact.value}</span>
              ) : (
                <span>{fact.value}</span>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
