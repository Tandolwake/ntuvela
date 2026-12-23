import type { Photo } from "@/utils/photo.ts";

/** "What we value" on Our Story. */
export const VALUES: {
  photo: Photo;
  alt: string;
  title: string;
  text: string;
}[] = [
  {
    photo: "kitchen-together",
    alt: "Three friends cooking together in a bright kitchen",
    title: "Humanity",
    text: "We see the person before we see the booking.",
  },
  {
    photo: "city-lookout",
    alt: "A traveller sitting on a rock high above Sea Point",
    title: "Individuality",
    text: "No two travellers are the same: your pace, your reasons, your journey.",
  },
  {
    photo: "lodge-terrace",
    alt: "A lodge lawn and terrace below green mountains",
    title: "Excellence",
    text: "Intentional about every detail, every time.",
  },
  {
    photo: "white-cove",
    alt: "Clear turquoise water in a white sand cove",
    title: "Integrity",
    text: "Clear quotes, honest advice, and no surprises.",
  },
  {
    photo: "potjie-fire",
    alt: "A three-legged potjie pot cooking over an open fire",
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
