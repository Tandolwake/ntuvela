import type { CollectionPrint } from "@/data/collection.ts";

/**
 * Rooms, tables and fires, so the outdoors is balanced by where guests rest.
 * The photos are stock: never name a lodge, hotel or place beside them.
 */
export const HOME_STAYS: CollectionPrint[] = [
  {
    photo: "fireside-wine",
    alt: "Two glasses of wine and a cheese board in front of a glowing fire",
    title: "The fire",
    text: "A good bottle open, your shoes off, and the whole day to talk about.",
    place: "Evenings",
  },
  {
    photo: "timber-suite",
    alt: "A suite with white linen below a sweeping headboard of carved timber",
    title: "The room",
    text: "Crisp linen, a deep bed and the quiet you came for.",
    place: "Where you'll sleep",
  },
  {
    photo: "palm-bath",
    alt: "A freestanding stone bath beside a palm and a textured wall",
    title: "The bath",
    text: "Deep, warm and yours for as long as you like.",
    place: "Before dinner",
  },
  {
    photo: "candle-table",
    alt: "A long table laid for dinner by candlelight in a stone cellar",
    title: "The table",
    text: "Candles lit, places set, and dinner that takes all evening.",
    place: "Private dining",
  },
];

export const DESTINATION_STAYS: CollectionPrint[] = [
  {
    photo: "stone-suite",
    alt: "A wide suite with a low timber bed, deep sofas and tall windows",
    title: "Space to spread out",
    text: "A suite with room for the suitcases, the sofa and an afternoon of doing nothing at all.",
    place: "Suites and villas",
  },
  {
    photo: "lodge-suite",
    alt: "A lodge suite under a high thatched roof, with a chandelier and a four-poster bed",
    title: "Under the thatch",
    text: "Four-poster beds, high beams and the bush outside the door.",
    place: "Lodges",
  },
  {
    photo: "sea-bath",
    alt: "A guest in a robe at the window beside a freestanding bath, the sea outside",
    title: "Beside the water",
    text: "A deep bath, a soft robe and the sea outside the window.",
    place: "The coast",
  },
  {
    photo: "dining-corner",
    alt: "A white-clothed table for two in a wood-panelled dining room",
    title: "A table kept for you",
    text: "Good wine, a quiet corner and nobody hurrying you along.",
    place: "Dinner",
  },
];
