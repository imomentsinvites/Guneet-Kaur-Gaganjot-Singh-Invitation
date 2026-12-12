export type Ceremony = {
  name: string;
  time: string;
  venue?: string;
  address?: string;
  mapUrl?: string;
  subtitle?: string;
};

export type EventDay = {
  dateLabel: string;
  ceremonies: Ceremony[];
};

export type PaletteColor = { name: string; color: string };

export type WeddingEvent = {
  id: "golden-moments" | "where-forever-begins" | "haldi-jaggo" | "sacred-union";
  title: string;
  eyebrow: string;
  days: EventDay[];
  venueNote?: string;
  paletteTitle: string;
  palette: PaletteColor[];
  particle: "leaf" | "marigold" | "rose";
};

const goldenMomentsVenue = {
  venue: "918/27 GANDHI NAGAR",
  address: "Near Lovely Binding House, Rohtak, Haryana",
  mapUrl: "https://maps.app.goo.gl/wLpwcLst9Ua68XY96?g_st=ic",
};

export const events: WeddingEvent[] = [
  {
    id: "golden-moments",
    title: "Golden Moments",
    eyebrow: "Blessings, traditions & joyful beginnings",
    days: [
      { dateLabel: "Friday, 15th January, 2027", ceremonies: [{ name: "Aarambh Shri Akhand Path Sahib", time: "10:00 AM", ...goldenMomentsVenue }] },
      { dateLabel: "Sunday, 17th January, 2027", ceremonies: [{ name: "Bhog - Akhand Path Sahib", subtitle: "Followed by Lunch", time: "11:00 AM", ...goldenMomentsVenue }] },
      { dateLabel: "Thursday, 28th January, 2027", ceremonies: [{ name: "Mehndi", time: "04:00 PM", ...goldenMomentsVenue }] },
    ],
    paletteTitle: "Punjabi traditional for Akhand Path · Greens for Bhog & Mehendi",
    palette: [
      { name: "Ivory", color: "#f2ead8" },
      { name: "Bottle Green", color: "#174b37" },
      { name: "Sage", color: "#a7b49a" },
      { name: "Emerald", color: "#26734d" },
      { name: "Antique Gold", color: "#b99a60" },
    ],
    particle: "leaf",
  },
  {
    id: "where-forever-begins",
    title: "Where Forever Begins",
    eyebrow: "A promise, a ring & a lifetime",
    days: [
      { dateLabel: "Friday, 29th January, 2027", ceremonies: [{ name: "The Golden Promise - Sagan & Ring Ceremony", time: "06:00 PM", venue: "MAHARAJA PALACE", address: "Delhi Road, Rohtak", mapUrl: "https://www.google.com/maps/search/?api=1&query=Maharaja+Palace+Delhi+Road+Rohtak" }] },
    ],
    paletteTitle: "Blingy",
    palette: [
      { name: "Champagne", color: "#ead7ad" },
      { name: "Gold", color: "#c49a45" },
      { name: "Silver", color: "#c9cbd0" },
      { name: "Rose Gold", color: "#c98f83" },
      { name: "Midnight", color: "#29232d" },
    ],
    particle: "rose",
  },
  {
    id: "haldi-jaggo",
    title: "Turmeric Tales & Jashan-e-Jaggo",
    eyebrow: "Sunshine, colour & a night of celebration",
    days: [
      { dateLabel: "Saturday, 30th January, 2027", ceremonies: [
        { name: "Turmeric Tales", time: "11:00 AM", ...goldenMomentsVenue },
        { name: "Jashan-e-Jaggo", time: "06:00 PM", ...goldenMomentsVenue },
      ] },
    ],
    paletteTitle: "Lavender & pastels",
    palette: [
      { name: "Lavender", color: "#b7a0ca" },
      { name: "Lilac", color: "#d8c5e5" },
      { name: "Blush", color: "#e9c3c5" },
      { name: "Butter Yellow", color: "#f1df9a" },
      { name: "Sage", color: "#b9c7aa" },
      { name: "Powder Blue", color: "#b9d0df" },
    ],
    particle: "marigold",
  },
  {
    id: "sacred-union",
    title: "The Sacred Union",
    eyebrow: "Two hearts, one sacred promise",
    days: [
      { dateLabel: "Sunday, 31st January, 2027", ceremonies: [
        { name: "Anand Karaj", time: "10:00 AM", venue: "GURUDWARA BANGLA SAHAB", address: "Jind Road, Rohtak", mapUrl: "https://www.google.com/maps/search/?api=1&query=Gurudwara+Bangla+Sahib+Jind+Road+Rohtak" },
        { name: "Reception of Barat", time: "01:00 PM", venue: "THE ROMANIA", address: "Delhi Road, Rohtak", mapUrl: "https://www.google.com/maps/search/?api=1&query=The+Romania+Delhi+Road+Rohtak" },
        { name: "Doli", time: "05:00 PM", venue: "THE ROMANIA", address: "Delhi Road, Rohtak", mapUrl: "https://www.google.com/maps/search/?api=1&query=The+Romania+Delhi+Road+Rohtak" },
      ] },
    ],
    paletteTitle: "Indian traditional",
    palette: [
      { name: "Maroon", color: "#742d3b" },
      { name: "Rani Pink", color: "#bd5478" },
      { name: "Saffron", color: "#d58b35" },
      { name: "Peacock", color: "#176d70" },
      { name: "Gold", color: "#c4a05e" },
      { name: "Ivory", color: "#eee4d1" },
    ],
    particle: "rose",
  },
];

export const rsvpContacts = [
  { name: "Sdn Geeta Takkar", phone: "9255105903" },
  { name: "Sd. Mahender Singh", phone: "7419234075" },
];
