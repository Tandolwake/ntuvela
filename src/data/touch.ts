import type { Photo } from "@/utils/photo.ts";

/**
 * What a guest can expect to feel, on the homepage. An overview only: how the
 * work is done, and in what order, is not published anywhere on the site.
 */
export const TOUCH_PROMISES: {
  photo: Photo;
  alt: string;
  title: string;
  text: string;
}[] = [
  {
    photo: "stone-veranda",
    alt: "The lit veranda of a stone-walled house in the early evening",
    title: "Welcomed like family",
    text: "We host you the way we'd host someone we love.",
  },
  {
    photo: "linen-lounge",
    alt: "A calm sitting room with linen sofas and a carved wooden table",
    title: "Free to enjoy it",
    text: "You take in the view. We take care of the rest.",
  },
  {
    photo: "game-drive",
    alt: "A guide driving an open vehicle along a bush track",
    title: "A journey to remember",
    text: "Days you'll still be talking about years from now.",
  },
  {
    photo: "shared-wine",
    alt: "Two friends raising a glass over a shared meal",
    title: "Until we meet again",
    text: "And yes, we hope to see you back here.",
  },
];
