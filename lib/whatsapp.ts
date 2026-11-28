import siteConfig from "../content/site.json";

export interface WhatsAppContext {
  pageContext?: string;
  specificName?: string;
  customText?: string;
  ceremonyType?: string;
  approxDate?: string;
  cityVenue?: string;
  tradition?: string;
  language?: string;
  guestCount?: string;
  name?: string;
  phone?: string;
}

export function buildWhatsAppLink(context?: WhatsAppContext): string {
  const phone = siteConfig.whatsappNumber;

  if (!phone || phone.includes("[") || phone.trim() === "") {
    // Fallback if not configured
    return `https://wa.me/919000000000?text=Namaste`;
  }

  let text = "Namaste, I would like to plan a ceremony.";

  if (context) {
    if (context.customText) {
      text = context.customText;
    } else if (context.pageContext) {
      if (context.pageContext.startsWith("Namaste")) {
        text = context.pageContext;
      } else if (context.pageContext === "Engagement") {
        text = "Namaste, I would like to enquire about an engagement ceremony.";
      } else if (context.pageContext === "Acharya Profile" && context.specificName) {
        text = `Namaste, I would like to know about ${context.specificName} for my ceremony.`;
      } else if (context.pageContext === "Packages" && context.specificName) {
        text = `Namaste, I would like to know more about the ${context.specificName} package.`;
      } else if (context.pageContext === "Destination" && context.specificName) {
        text = `Namaste, I would like a pandit for a wedding at ${context.specificName}.`;
      } else {
        text = `Namaste, I would like to enquire about ${context.pageContext}.`;
      }
    }

    // Enquiry sheet / inline form context overrides
    if (context.ceremonyType || context.approxDate || context.cityVenue || context.name || context.phone) {
      text = "Namaste! I would like to enquire about ceremony availability.\n\nDetails:";
      if (context.name) text += `\n- Name: ${context.name}`;
      if (context.phone) text += `\n- Phone: ${context.phone}`;
      if (context.ceremonyType) text += `\n- Ceremony: ${context.ceremonyType}`;
      if (context.approxDate) text += `\n- Date: ${context.approxDate}`;
      if (context.cityVenue) text += `\n- City/Venue: ${context.cityVenue}`;
      if (context.tradition) text += `\n- Tradition: ${context.tradition}`;
      if (context.language) text += `\n- Language: ${context.language}`;
      if (context.guestCount) text += `\n- Guests: ${context.guestCount}`;
    }
  }

  return `https://wa.me/${phone.replace(/[^0-9]/g, "")}?text=${encodeURIComponent(text)}`;
}

export function trackWhatsAppClick(page: string, location: string) {
  // Try to fire analytics if window.gtag or plausible exists
  if (typeof window !== "undefined") {
    try {
      const w = window as unknown as {
        gtag?: (command: string, action: string, params: Record<string, unknown>) => void;
        plausible?: (event: string, options: { props: Record<string, unknown> }) => void;
      };
      if (w.gtag) {
        w.gtag("event", "whatsapp_click", {
          page_location: page,
          cta_location: location,
        });
      }
      if (w.plausible) {
        w.plausible("whatsapp_click", {
          props: { page, cta_location: location },
        });
      }
    } catch {
      // Ignore analytics errors
    }
  }
}
