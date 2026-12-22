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
    text: "The person before the booking.",
  },
  {
    photo: "mountain-lake",
    alt: "A still mountain lake reflecting the peaks at first light",
    title: "Individuality",
    text: "Your pace, your reasons, your journey.",
  },
  {
    photo: "lodge-terrace",
    alt: "A lodge lawn and terrace below green mountains",
    title: "Excellence",
    text: "We check what others don't.",
  },
  {
    photo: "white-cove",
    alt: "Clear turquoise water in a white sand cove",
    title: "Integrity",
    text: "Clear quotes. No surprises.",
  },
  {
    photo: "potjie-fire",
    alt: "A three-legged potjie pot cooking over an open fire",
    title: "Authenticity",
    text: "Africa through its people, never as a backdrop.",
  },
  {
    photo: "long-lunch",
    alt: "Friends laughing around a long lunch table",
    title: "Generosity",
    text: "The small gestures that show we were listening.",
  },
];
