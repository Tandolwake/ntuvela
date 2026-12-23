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
    photo: "first-conversation",
    alt: "Two people talking over coffee beside a tall window",
    title: "Discover you",
    when: "Before you book",
    text: "A relaxed conversation, by call or message, all about you: what you love, how you like to travel, what you eat, what you'd like to spend and why now.",
  },
  {
    photo: "open-road",
    alt: "A dirt road curving away towards the hills",
    title: "Imagine your journey",
    when: "Within a few days",
    text: 'A written proposal shaped around what you told us: where to go, where to stay, what to do. Change anything until it feels like yours. <span class="review-note">[confirm proposal turnaround]</span>',
  },
  {
    photo: "linen-lounge",
    alt: "A calm sitting room with linen sofas and a carved wooden table",
    title: "Curate every detail",
    when: "Before you fly",
    text: "Flights, stays, transfers, tables, guides and every special request, arranged and double-checked before you pack.",
  },
  {
    photo: "stone-veranda",
    alt: "The lit veranda of a stone-walled house in the early evening",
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
    photo: "first-conversation",
    alt: "Two people talking over coffee beside a tall window",
    title: "Discover you",
    text: "A relaxed first conversation, all about you",
  },
  {
    photo: "open-road",
    alt: "A dirt road curving away towards the hills",
    title: "Imagine your journey",
    text: "A written proposal, yours to change",
  },
  {
    photo: "linen-lounge",
    alt: "A calm sitting room with linen sofas and a carved wooden table",
    title: "Curate every detail",
    text: "Every booking arranged and checked",
  },
  {
    photo: "stone-veranda",
    alt: "The lit veranda of a stone-walled house in the early evening",
    title: "Welcome to Africa",
    text: "A warm welcome the moment you land",
  },
];
