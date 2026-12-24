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
    photo: "shared-wine",
    alt: "Two friends raising a glass over a shared meal",
    title: "Known by name",
    text: "Your pace, your tastes and your reasons for coming matter to us.",
  },
  {
    photo: "linen-lounge",
    alt: "A calm sitting room with linen sofas and a carved wooden table",
    title: "The small things",
    text: "Quiet, thoughtful touches that make it feel like yours.",
  },
  {
    photo: "game-drive",
    alt: "A guide driving an open vehicle along a bush track",
    title: "Always someone there",
    text: "One person who knows you, never far away.",
  },
];
