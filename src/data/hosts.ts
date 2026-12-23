import type { Photo } from "@/utils/photo.ts";

/** "Who we host" on the homepage. */
export const HOSTED: { photo: Photo; title: string; text: string }[] = [
  {
    photo: "coast-lookout",
    title: "Discerning travellers",
    text: "You've wanted to see Africa for years, and you'd like it done beautifully, without managing it yourself.",
  },
  {
    photo: "family-beach",
    title: "The African diaspora",
    text: "Your story began on this continent, and you want to come back to it, not just visit it.",
  },
  {
    photo: "table-cheers",
    title: "Couples and families",
    text: "There's a honeymoon, a milestone birthday or a family reunion to plan, and it has to be right.",
  },
  {
    photo: "friends-lions-head",
    title: "International students and academics",
    text: "You're coming to study or teach, and you'd like to feel at home quickly, with someone to call.",
  },
  {
    photo: "student-group",
    title: "Universities and institutions",
    text: "You're responsible for a whole group, and for every person in it getting home.",
  },
  {
    photo: "executive-arrival",
    title: "Corporate and executive travellers",
    text: "Your time is short and your standards are high. You need discretion, and things that simply work.",
  },
];
