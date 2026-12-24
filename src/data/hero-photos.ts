import { photo, type Photo } from "@/utils/photo.ts";

export interface HeroPhoto {
  photo: Photo;
  /** Shown under the pause button. Names a place only where the photo's own page does. */
  place: string;
  /** Which part stays in view when the photo is cropped, mostly on phones. */
  position?: string;
}

/** Photos that take turns in the page heroes. The first six are the client's own list. */
const HERO_PHOTOS = {
  tableMountain: {
    photo: "va-waterfront",
    place: "Table Mountain, Western Cape",
    position: "50% 40%",
  },
  holeInTheWall: {
    photo: "hole-in-the-wall",
    place: "Hole in the Wall, Eastern Cape",
    position: "12% 45%",
  },
  kruger: {
    photo: "kruger-giraffes",
    place: "Kruger, Limpopo and Mpumalanga",
    position: "78% 50%",
  },
  shark: {
    photo: "great-white-shark",
    place: "Shark cage diving",
    position: "4% 50%",
  },
  hiking: {
    photo: "drakensberg-hiker",
    place: "Drakensberg hike, KwaZulu-Natal",
    position: "22% 0%",
  },
  surfing: {
    photo: "jeffreys-bay-surfer",
    place: "Jeffreys Bay surf, Eastern Cape",
    position: "92% 50%",
  },
  johannesburg: {
    photo: "johannesburg-tower",
    place: "Johannesburg, Gauteng",
    position: "88% 22%",
  },
  flowers: {
    photo: "namaqua-fields",
    place: "Flower season, Northern Cape",
    position: "60% 60%",
  },
  goldenGate: {
    photo: "golden-gate-road",
    place: "Golden Gate, Free State",
  },
  pilanesberg: {
    photo: "dusk-drive",
    place: "Pilanesberg, North West",
    position: "80% 60%",
  },
  // Indoors. Their pages name no place, so the captions don't either.
  suite: {
    photo: "stone-suite",
    place: "A room with the view",
    position: "62% 50%",
  },
  hearth: {
    photo: "hearth-lounge",
    place: "A drink by the fire",
    position: "50% 70%",
  },
  cellar: {
    photo: "cellar-table",
    place: "Dinner in the cellar",
    position: "75% 60%",
  },
  candlelight: {
    photo: "candle-table",
    place: "A long table by candlelight",
    position: "55% 50%",
  },
  bath: {
    photo: "palm-bath",
    place: "Nowhere to be",
    position: "45% 60%",
  },
} satisfies Record<string, HeroPhoto>;

export type HeroPhotoName = keyof typeof HERO_PHOTOS;

/** Slides for `HeroMain`: a page's own photo by its details, the shared ones by name. */
export const heroSlides = (...entries: (HeroPhotoName | HeroPhoto)[]) =>
  entries.map((entry) => {
    const { photo: name, ...slide }: HeroPhoto =
      typeof entry === "string" ? HERO_PHOTOS[entry] : entry;
    return { ...slide, image: photo(name) };
  });
