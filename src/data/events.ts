export type WeddingEvent = {
  id: "paath" | "mehendi" | "sagan" | "haldi" | "jaggo" | "wedding";
  title: string;
  file: string;
};

export const events: WeddingEvent[] = [
  { id: "paath", title: "Paath", file: "paath.mp4" },
  { id: "mehendi", title: "Mehendi", file: "mehendi.mp4" },
  { id: "sagan", title: "Sagan", file: "sagan.mp4" },
  { id: "haldi", title: "Haldi", file: "haldi.mp4" },
  { id: "jaggo", title: "Jaggo", file: "jaggo.mp4" },
  { id: "wedding", title: "Wedding", file: "wedding.mp4" },
];

// Keep the names paired with their intended contact numbers.
export const rsvpContacts = [
  { name: "Sdn Geeta Takkar", phone: "7419234075" },
  { name: "Sd. Mahender Singh", phone: "9255105903" },
];
