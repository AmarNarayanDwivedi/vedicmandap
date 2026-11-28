import { getAllServices, getAllTraditions, getAllRituals, getAllAcharyas, getAllCeremonies, getAllDestinations, getAllVenues } from "./content";

export function getPlaceholderReport() {
  const placeholders: Array<{ type: string, slug: string }> = [];
  
  getAllServices().filter(s => s.placeholder).forEach(s => placeholders.push({ type: 'Service', slug: s.slug }));
  getAllTraditions().filter(t => t.placeholder).forEach(t => placeholders.push({ type: 'Tradition', slug: t.slug }));
  getAllRituals().filter(r => r.placeholder).forEach(r => placeholders.push({ type: 'Ritual', slug: r.slug }));
  getAllAcharyas().filter(a => a.placeholder).forEach(a => placeholders.push({ type: 'Acharya', slug: a.slug }));
  getAllCeremonies().filter(c => c.placeholder).forEach(c => placeholders.push({ type: 'Ceremony', slug: c.slug }));
  getAllDestinations().filter(d => d.placeholder).forEach(d => placeholders.push({ type: 'Destination', slug: d.slug }));
  getAllVenues().filter(v => v.placeholder).forEach(v => placeholders.push({ type: 'Venue', slug: v.slug }));

  return placeholders;
}
