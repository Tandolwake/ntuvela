import type { Photo } from "@/utils/photo.ts";

interface TouchPrint {
  photo: Photo;
  alt: string;
  title: string;
  text: string;
}

/** The six steps, on The NtuVela Touch. Text can hold inline markup. */
export const TOUCH_STEPS: (TouchPrint & { when: string })[] = [
  {
    photo: "table-cheers",
    alt: "Friends raising their glasses over lunch at a long table",
    title: "Discover you",
    when: "Before you book",
    text: "A relaxed conversation, by call or message, all about you: what you love, how you like to travel, what you eat, what you'd like to spend and why now.",
  },
  {
    photo: "table-mountain-frame",
    alt: "Table Mountain seen through a giant yellow picture frame at the V&A Waterfront",
    title: "Imagine your journey",
    when: "Within a few days",
    text: 'A written proposal shaped around what you told us: where to go, where to stay, what to do. Change anything until it feels like yours. <span class="review-note">[confirm proposal turnaround]</span>',
  },
  {
    photo: "grand-lounge",
    alt: "A grand lounge with a crystal chandelier and a velvet sofa",
    title: "Curate every detail",
    when: "Before you fly",
    text: "Flights, stays, transfers, tables, guides and every special request, arranged and double-checked before you pack.",
  },
  {
    photo: "cape-town-airport",
    alt: "Aircraft at Cape Town International Airport below the mountains",
    title: "Welcome to Africa",
    when: "The day you land",
    text: "Someone waiting at arrivals, and a handwritten welcome in your room, so the journey begins the way it should.",
  },
  {
    photo: "game-drive",
    alt: "A guide driving an open vehicle along a bush track",
    title: "Experience your Africa",
    when: "While you travel",
    text: 'One person to message, ideas for where to eat or walk next, and help <span class="review-mark">at any hour</span>.',
  },
  {
    photo: "beach-goodbye",
    alt: "A couple on the beach looking across the water to Table Mountain",
    title: "Beyond the journey",
    when: "After you're home",
    text: "We check you're home safely, ask how it went, and remember what you loved for next time.",
  },
];

/** The four prints on the homepage. */
export const TOUCH_PREVIEW: TouchPrint[] = [
  {
    photo: "kitchen-together",
    alt: "Three women cooking and laughing together in a kitchen",
    title: "Discover you",
    text: "A relaxed first conversation, all about you",
  },
  {
    photo: "africa-map",
    alt: "A mosaic map of Africa set into a paved square, seen from above",
    title: "Imagine your journey",
    text: "A written proposal, yours to change",
  },
  {
    photo: "grand-lounge",
    alt: "A grand lounge with a crystal chandelier and a velvet sofa",
    title: "Curate every detail",
    text: "Every booking arranged and checked",
  },
  {
    photo: "cape-town-airport",
    alt: "Aircraft at Cape Town International Airport below the mountains",
    title: "Welcome to Africa",
    text: "A warm welcome the moment you land",
  },
];
