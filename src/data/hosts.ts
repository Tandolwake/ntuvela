import { CREATE, type NavItem } from "@/data/site.ts";
import type { Photo } from "@/utils/photo.ts";

interface HostGroup {
  title: string;
  text: string;
  photo: Photo;
  alt: string;
  /** Which part of the photo stays visible when it is cropped. */
  photoPosition: string;
  link: NavItem;
}

/** "Who we work with" on the homepage. */
export const HOSTED: HostGroup[] = [
  {
    title: "Travelling for yourself",
    text: "Couples, families, discerning travellers, and the African diaspora coming back to its roots.",
    photo: "canyon-couple",
    alt: "A couple embracing on a rock above the Blyde River Canyon",
    photoPosition: "50% 68%",
    link: CREATE,
  },
  {
    title: "Travelling to learn or to work",
    text: "Students, academics, universities, and people travelling for business.",
    photo: "students-lawn",
    alt: "Three students reading and working together on a lawn",
    photoPosition: "45% 50%",
    link: { label: "See NtuVela Global", href: "/collection-global" },
  },
];
