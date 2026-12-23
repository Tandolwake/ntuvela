import type { Photo } from "@/utils/photo.ts";

export interface Destination {
  /** Page anchor, and the place the form pre-ticks. */
  id: string;
  shortName: string;
  name: string;
  text: string;
  whenToGo: string;
  addLabel: string;
  photo: Photo;
  photoAlt: string;
  /** Which part of the photo stays visible when it's cropped. */
  photoPosition?: string;
}

export const DESTINATIONS: Destination[] = [
  {
    id: "cape-town",
    shortName: "Cape Town",
    name: "Cape Town and the Cape Peninsula",
    text: "Table Mountain above the city, penguins on Boulders Beach, and the long coastal drive to Cape Point with the Atlantic beside you.",
    whenToGo:
      "Year-round. Summer (November to March) is warm and dry; winter (June to August) is green, quieter and wetter.",
    addLabel: "Add Cape Town to my journey",
    photo: "cape-town-aerial",
    photoAlt: "Cape Town between Table Mountain and the sea, seen from above",
  },
  {
    id: "winelands",
    shortName: "The Cape Winelands",
    name: "The Cape Winelands",
    text: "Franschhoek, Stellenbosch and Paarl, under an hour from Cape Town. Old Cape Dutch estates, sparkling wine houses, and some of the country's best restaurants.",
    whenToGo:
      "Harvest runs from February to April; spring (September to November) is lovely too.",
    addLabel: "Add the Cape Winelands to my journey",
    photo: "winelands-vineyard",
    photoAlt: "Vineyards and a white Cape Dutch house below the mountains",
  },
  {
    id: "garden-route",
    shortName: "The Garden Route",
    name: "The Garden Route",
    text: "A coastal road of lagoons, forests and quiet beaches between Mossel Bay and the Eastern Cape, best taken slowly.",
    whenToGo:
      "October to April for beach days; whale season along the coast runs roughly June to November.",
    addLabel: "Add the Garden Route to my journey",
    photo: "robberg",
    photoAlt: "The Robberg peninsula near Plettenberg Bay",
  },
  {
    id: "wild-coast",
    shortName: "The Wild Coast",
    name: "The Wild Coast and Eastern Cape",
    text: "Rolling green hills, Xhosa villages and a coastline with almost no development. At Hole in the Wall the sea has worn a doorway clean through the rock.",
    whenToGo:
      "October to April is warmest; the hills are greenest after summer rain.",
    addLabel: "Add the Wild Coast to my journey",
    photo: "wild-coast-aerial",
    photoAlt: "Green hills meeting the sea on the Wild Coast",
  },
  {
    id: "kruger",
    shortName: "Kruger",
    name: "Kruger and the bushveld",
    text: "Kruger National Park and the private reserves along its edge: some of Africa's best wildlife viewing, from simple bush camps to exceptional lodges.",
    whenToGo:
      "The dry winter months (May to September) are best for game viewing; summer brings green landscapes and newborn animals.",
    addLabel: "Add Kruger to my journey",
    photo: "rhino-calf",
    photoAlt: "A rhino and her calf in the bushveld",
  },
  {
    id: "drakensberg",
    shortName: "The Drakensberg",
    name: "The Drakensberg",
    text: "uKhahlamba, the barrier of spears. High grassland walks, San rock art in the overhangs, and clear, cold mornings.",
    whenToGo:
      "April to May and September to October are mild and clear for walking.",
    addLabel: "Add the Drakensberg to my journey",
    photo: "drakensberg-valley",
    photoAlt: "Green hills and a dam below the Drakensberg",
  },
  {
    id: "johannesburg",
    shortName: "Johannesburg",
    name: "Johannesburg and Soweto",
    text: "The city that grew out of gold. Vilakazi Street, the Apartheid Museum, Constitution Hill, and food where the locals actually eat.",
    whenToGo: "Year-round. Summer afternoons bring short thunderstorms.",
    addLabel: "Add Johannesburg to my journey",
    photo: "joburg-skyline",
    photoAlt: "The Johannesburg skyline at dusk",
  },
  {
    id: "zulu-kingdom",
    shortName: "The Zulu Kingdom",
    name: "The Zulu Kingdom",
    text: "In the early 1800s King Shaka built the Zulu nation into a kingdom. Its story runs through these hills: the eMakhosini valley, where Zulu kings are buried, the rebuilt royal homestead at oNdini near Ulundi, and the battlefield at Isandlwana, from the Anglo-Zulu War of 1879.",
    whenToGo:
      "May to September is dry and mild; summer brings green hills and afternoon storms.",
    addLabel: "Add the Zulu Kingdom to my journey",
    photo: "beaded-dancer",
    photoAlt: "A smiling dancer in a beaded collar and headband, beside a drum",
    photoPosition: "50% 28%",
  },
  {
    id: "cederberg",
    shortName: "The Cederberg",
    name: "The Cederberg and San rock art",
    text: "Orange sandstone mountains three hours north of Cape Town, with San rock paintings in the overhangs. The Sevilla trail near Clanwilliam passes a series of them on an easy walk.",
    whenToGo:
      "August to October for wild flowers; summer days are hot, winter nights cold.",
    addLabel: "Add the Cederberg to my journey",
    photo: "cederberg",
    photoAlt: "Weathered orange sandstone in the Cederberg mountains",
  },
  {
    id: "robben-island",
    shortName: "Robben Island",
    name: "Robben Island",
    text: "A short ferry ride from the V&A Waterfront. Nelson Mandela spent 18 of his 27 prison years here; today it is a World Heritage Site and a museum, and former political prisoners have long been among its guides.",
    whenToGo:
      "Year-round; ferries depend on the weather, so book early and keep a spare day.",
    addLabel: "Add Robben Island to my journey",
    photo: "robben-island",
    photoAlt: "A stone watchtower beside the prison fence on Robben Island",
  },
  {
    id: "durban",
    shortName: "Durban",
    name: "Durban and the KwaZulu-Natal coast",
    text: "Warm Indian Ocean beaches, the Golden Mile and the city where the bunny chow was born, with Indian and Zulu cultures shaping its food and markets.",
    whenToGo: "Year-round: winters are warm and dry, summers hot and humid.",
    addLabel: "Add Durban to my journey",
    photo: "umhlanga-lighthouse",
    photoAlt: "The red and white lighthouse above the beach at Umhlanga",
    photoPosition: "80% 50%",
  },
];

/** Places offered as chips on the Create My Journey form. */
export const FORM_PLACES: { value: string; label: string }[] = [
  { value: "cape-town", label: "Cape Town" },
  { value: "winelands", label: "The Winelands" },
  { value: "hermanus", label: "Hermanus and the Whale Coast" },
  { value: "garden-route", label: "The Garden Route" },
  { value: "addo", label: "Addo Elephant Park" },
  { value: "wild-coast", label: "The Wild Coast" },
  { value: "durban", label: "Durban and the KwaZulu-Natal coast" },
  { value: "isimangaliso", label: "iSimangaliso and St Lucia" },
  { value: "hluhluwe", label: "Hluhluwe-iMfolozi" },
  { value: "drakensberg", label: "The Drakensberg" },
  { value: "kruger", label: "Kruger" },
  { value: "panorama", label: "The Panorama Route" },
  { value: "johannesburg", label: "Johannesburg and Soweto" },
  { value: "pilanesberg", label: "Pilanesberg and Sun City" },
  { value: "namaqualand", label: "Namaqualand in flower" },
  { value: "zulu-kingdom", label: "The Zulu Kingdom" },
  { value: "cederberg", label: "The Cederberg and San rock art" },
  { value: "robben-island", label: "Robben Island" },
];
