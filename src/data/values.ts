import type { Photo } from "@/utils/photo.ts";

/** "What we value" on Our Story. */
export const VALUES: {
  photo: Photo;
  alt: string;
  title: string;
  text: string;
}[] = [
  {
    photo: "family-dinner",
    alt: "A father and his young son at the family dinner table",
    title: "Humanity",
    text: "We see the person before we see the booking.",
  },
  {
    photo: "rocks-walker",
    alt: "A woman in white walking alone among rocks at sunset",
    title: "Individuality",
    text: "No two travellers are the same: your pace, your reasons, your journey.",
  },
  {
    photo: "fire-patio",
    alt: "A stone patio with a lit fireplace, looking out to the mountains",
    title: "Excellence",
    text: "Intentional about every detail, every time.",
  },
  {
    photo: "quiet-beach",
    alt: "An empty beach below a green headland, under a soft grey sky",
    title: "Integrity",
    text: "Clear quotes, honest advice, and no surprises.",
  },
  {
    photo: "iron-pots",
    alt: "Three-legged iron pots steaming over a wood fire",
    title: "Authenticity",
    text: "Africa through its people, heritage and communities, never as a backdrop.",
  },
  {
    photo: "long-lunch",
    alt: "Friends laughing around a long lunch table",
    title: "Generosity",
    text: "Thoughtful moments that show we were listening.",
  },
];
