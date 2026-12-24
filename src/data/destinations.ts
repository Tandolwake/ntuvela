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

/** Neighbours come from different provinces on purpose, so no one part of the country takes over. */
export const DESTINATIONS: Destination[] = [
  {
    id: "panorama",
    shortName: "The Panorama Route",
    name: "The Panorama Route",
    text: "Mpumalanga at its grandest. The road runs along the edge of the Blyde River Canyon, past the Three Rondavels, Bourke's Luck Potholes and God's Window, then on to the old gold-rush town of Pilgrim's Rest.",
    whenToGo:
      "April to July brings dry days and clear views; summer is greener, with fuller waterfalls and more mist.",
    addLabel: "Journey to the Panorama Route",
    photo: "blyde-panorama",
    photoAlt: "The Blyde River Canyon from above, with the river far below",
  },
  {
    id: "wild-coast",
    shortName: "The Wild Coast",
    name: "The Wild Coast and Eastern Cape",
    text: "Rolling green hills, Xhosa villages and a coastline with almost no development. At Hole in the Wall the sea has worn a doorway clean through the rock.",
    whenToGo:
      "October to April is warmest; the hills are greenest after summer rain.",
    addLabel: "Journey to the Wild Coast",
    photo: "wild-coast-aerial",
    photoAlt: "Green hills meeting the sea on the Wild Coast",
  },
  {
    id: "golden-gate",
    shortName: "Golden Gate and Clarens",
    name: "Golden Gate and Clarens",
    text: "Sandstone cliffs in the eastern Free State that glow yellow and red as the light drops. Walk among zebra and eland, learn about Basotho life and its painted homes, then spend a slow afternoon in the studios and cafés of Clarens.",
    whenToGo:
      "Spring for blossom and autumn for golden poplars; winter is clear and cold.",
    addLabel: "Journey to Golden Gate and Clarens",
    photo: "golden-gate-cliffs",
    photoAlt:
      "Sandstone cliffs on either side of a green valley at Golden Gate",
  },
  {
    id: "mapungubwe",
    shortName: "Mapungubwe",
    name: "Mapungubwe and northern Limpopo",
    text: "Baobabs, red rock and the place where the Limpopo and Shashe rivers meet. About a thousand years ago a kingdom grew up here, trading gold and ivory as far as India and China. Its small golden rhino is still one of the country's great treasures.",
    whenToGo:
      "April to September is pleasant; November to February can be very hot.",
    addLabel: "Journey to Mapungubwe",
    photo: "mapungubwe-baobabs",
    photoAlt: "A sandy track between baobab trees at Mapungubwe",
  },
  {
    id: "cape-town",
    shortName: "Cape Town",
    name: "Cape Town and the Peninsula",
    text: "Table Mountain above the city, penguins on Boulders Beach, and the long coastal drive to Cape Point with the Atlantic beside you.",
    whenToGo:
      "Year-round. Summer (November to March) is warm and dry; winter (June to August) is green, quieter and wetter.",
    addLabel: "Journey to Cape Town",
    photo: "cape-town-aerial",
    photoAlt: "Cape Town between Table Mountain and the sea, seen from above",
  },
  {
    id: "kalahari",
    shortName: "The Kalahari",
    name: "The Kalahari",
    text: "Red dunes, camel thorn trees and black-maned lions, in the far north of the Northern Cape. The Kgalagadi park crosses into Botswana, and once the sun goes down there is almost nothing between you and the stars.",
    whenToGo:
      "Autumn and spring are mildest; summer is fiercely hot, and winter nights are very cold.",
    addLabel: "Journey to the Kalahari",
    photo: "kalahari-cheetahs",
    photoAlt: "Cheetahs standing close together in the Kgalagadi",
    photoPosition: "20% 50%",
  },
  {
    id: "pilanesberg",
    shortName: "Pilanesberg and Madikwe",
    name: "Pilanesberg and Madikwe",
    text: "Safari in the North West, without malaria. Pilanesberg lies in the worn-down crater of an ancient volcano, under three hours from Johannesburg. Madikwe, up on the Botswana border, is known for its wild dogs.",
    whenToGo:
      "The dry months, May to September, are best for game viewing; summer is hot and green, with newborn animals.",
    addLabel: "Journey to Pilanesberg and Madikwe",
    photo: "pilanesberg-giraffes",
    photoAlt: "Two giraffes in dry grass below the hills of Pilanesberg",
    photoPosition: "50% 45%",
  },
  {
    id: "drakensberg",
    shortName: "The Drakensberg",
    name: "The Drakensberg",
    text: "uKhahlamba, the barrier of spears. High grassland walks, San rock art in the overhangs, and clear, cold mornings.",
    whenToGo:
      "April to May and September to October are mild and clear for walking.",
    addLabel: "Journey to the Drakensberg",
    photo: "drakensberg-valley",
    photoAlt: "Green hills and a dam below the Drakensberg",
  },
  {
    id: "cape-wildlife",
    shortName: "Wildlife near Cape Town",
    name: "Wildlife near Cape Town",
    text: "Only a few days in the Cape? You can still meet its wild side. Watch sharks from a cage off Gansbaai: mostly bronze whalers now, and once in a while a great white. Look for the Big Five on a day at Aquila, about two hours inland, or meet the cheetahs at Cheetah Outreach in Somerset West.",
    whenToGo:
      "Year-round. Boats only go out when the sea allows, so keep a spare day.",
    addLabel: "Journey to the Cape's wildlife",
    photo: "cheetah-grass",
    photoAlt: "A cheetah lying on the grass, looking to one side",
    photoPosition: "50% 35%",
  },
  {
    id: "johannesburg",
    shortName: "Johannesburg",
    name: "Johannesburg and Soweto",
    text: "The city that grew out of gold. Vilakazi Street, the Apartheid Museum, Constitution Hill, and food where the locals actually eat.",
    whenToGo: "Year-round. Summer afternoons bring short thunderstorms.",
    addLabel: "Journey to Johannesburg",
    photo: "joburg-skyline",
    photoAlt: "The Johannesburg skyline at dusk",
  },
  {
    id: "mandela-country",
    shortName: "Nelson Mandela's Eastern Cape",
    name: "Nelson Mandela's Eastern Cape",
    text: "Nelson Mandela spent his boyhood in the hills of Qunu, and he was laid to rest there in 2013. The Nelson Mandela Museum tells his story in Qunu and in Mthatha. Further west, in Alice, is the University of Fort Hare, where he studied, as did Oliver Tambo and Botswana's first president, Seretse Khama.",
    whenToGo:
      "Year-round. Weekdays are best for the museum and the university.",
    addLabel: "Journey to Mandela's Eastern Cape",
    photo: "rural-hills",
    photoAlt: "Homesteads on green hills in the rural Eastern Cape, from above",
  },
  {
    id: "winelands",
    shortName: "The Cape Winelands",
    name: "The Cape Winelands",
    text: "Franschhoek, Stellenbosch and Paarl, under an hour from Cape Town. Old Cape Dutch estates, sparkling wine houses, and some of the country's best restaurants.",
    whenToGo:
      "Harvest runs from February to April; spring (September to November) is lovely too.",
    addLabel: "Journey to the Cape Winelands",
    photo: "winelands-vineyard",
    photoAlt: "Vineyards and a white Cape Dutch house below the mountains",
  },
  {
    id: "kruger",
    shortName: "Kruger",
    name: "Kruger and the bushveld",
    text: "Kruger National Park and the private reserves along its edge: some of Africa's best wildlife viewing, from simple bush camps to exceptional lodges.",
    whenToGo:
      "The dry winter months (May to September) are best for game viewing; summer brings green landscapes and newborn animals.",
    addLabel: "Journey to Kruger",
    photo: "rhino-calf",
    photoAlt: "A rhino and her calf in the bushveld",
  },
  {
    id: "pretoria",
    shortName: "Pretoria",
    name: "Pretoria",
    text: "The capital, less than an hour from Johannesburg. Stand on the lawns of the Union Buildings, where Nelson Mandela was sworn in as president in 1994, and walk through Freedom Park. In spring the jacarandas turn whole streets purple.",
    whenToGo:
      "October and early November for the jacarandas; winter days are dry and sunny.",
    addLabel: "Journey to Pretoria",
    photo: "pretoria-jacarandas",
    photoAlt: "A Pretoria street lined with jacaranda trees in purple flower",
  },
  {
    id: "zulu-kingdom",
    shortName: "The Zulu Kingdom",
    name: "The Zulu Kingdom",
    text: "In the early 1800s King Shaka built the Zulu nation into a kingdom. Its story runs through these hills: the eMakhosini valley, where Zulu kings are buried, the rebuilt royal homestead at oNdini near Ulundi, and the battlefield at Isandlwana, from the Anglo-Zulu War of 1879.",
    whenToGo:
      "May to September is dry and mild; summer brings green hills and afternoon storms.",
    addLabel: "Journey to the Zulu Kingdom",
    photo: "beaded-dancer",
    photoAlt: "A smiling dancer in a beaded collar and headband, beside a drum",
    photoPosition: "50% 28%",
  },
  {
    id: "garden-route",
    shortName: "The Garden Route",
    name: "The Garden Route",
    text: "A coastal road of lagoons, forests and quiet beaches, best taken slowly. It ends among the old trees of Tsitsikamma, where a footbridge hangs over the mouth of the Storms River.",
    whenToGo:
      "October to April for beach days; whale season along the coast runs roughly June to November.",
    addLabel: "Journey to the Garden Route",
    photo: "tsitsikamma-bridge",
    photoAlt:
      "People crossing the suspension bridge above the sea at Storms River Mouth, Tsitsikamma",
  },
  {
    id: "durban",
    shortName: "Durban",
    name: "Durban and the KwaZulu-Natal coast",
    text: "Warm Indian Ocean beaches, the Golden Mile and the city where the bunny chow was born, with Indian and Zulu cultures shaping its food and markets.",
    whenToGo: "Year-round: winters are warm and dry, summers hot and humid.",
    addLabel: "Journey to Durban",
    photo: "durban",
    photoAlt: "Durban's long pier and beachfront on a clear morning",
  },
  {
    id: "robben-island",
    shortName: "Robben Island",
    name: "Robben Island",
    text: "A short ferry ride from the V&A Waterfront. Nelson Mandela spent 18 of his 27 prison years here; today it is a World Heritage Site and a museum, and former political prisoners have long been among its guides.",
    whenToGo:
      "Year-round; ferries depend on the weather, so book early and keep a spare day.",
    addLabel: "Journey to Robben Island",
    photo: "robben-island",
    photoAlt: "A stone watchtower beside the prison fence on Robben Island",
  },
  {
    id: "port-alfred",
    shortName: "Port Alfred",
    name: "Port Alfred",
    text: "A small river town on the Eastern Cape coast. Paddle up the Kowie River, walk beaches that run for kilometres, and drive inland to Makhanda, the university town that hosts the National Arts Festival.",
    whenToGo:
      "October to April for the beach; late June and early July for the festival in Makhanda.",
    addLabel: "Journey to Port Alfred",
    photo: "port-alfred",
    photoAlt: "The Kowie River and the marina at Port Alfred, from above",
  },
  {
    id: "cederberg",
    shortName: "The Cederberg",
    name: "The Cederberg and San rock art",
    text: "Orange sandstone mountains three hours north of Cape Town, with San rock paintings in the overhangs. The Sevilla trail near Clanwilliam passes a series of them on an easy walk.",
    whenToGo:
      "August to October for wild flowers; summer days are hot, winter nights cold.",
    addLabel: "Journey to the Cederberg",
    photo: "cederberg-cave",
    photoAlt: "Sunrise seen from a sandstone overhang in the Cederberg",
  },
  {
    id: "namaqualand",
    shortName: "Namaqualand",
    name: "Namaqualand in flower",
    text: "For most of the year this corner of the Northern Cape is dry and quiet. Then the winter rain does its work, and for a few weeks the ground turns orange, white and purple as far as you can see.",
    whenToGo:
      "August and September, depending on the rain. The flowers open widest in the middle of a sunny day.",
    addLabel: "Journey to Namaqualand",
    photo: "namaqua-fields",
    photoAlt: "Fields of orange wild flowers below blue mountains",
  },
];

/** On the homepage: one place from each of the nine provinces. */
const ONE_EACH = [
  "panorama",
  "wild-coast",
  "golden-gate",
  "mapungubwe",
  "cape-town",
  "kalahari",
  "pilanesberg",
  "drakensberg",
  "johannesburg",
];
export const NINE_PROVINCES = DESTINATIONS.filter(({ id }) =>
  ONE_EACH.includes(id),
);

/** Places offered as chips on the Create My Journey form. */
export const FORM_PLACES: { value: string; label: string }[] = [
  { value: "panorama", label: "The Panorama Route" },
  { value: "kruger", label: "Kruger" },
  { value: "wild-coast", label: "The Wild Coast" },
  { value: "mandela-country", label: "Mandela's Eastern Cape" },
  { value: "port-alfred", label: "Port Alfred" },
  { value: "addo", label: "Addo Elephant Park" },
  { value: "golden-gate", label: "Golden Gate and Clarens" },
  { value: "mapungubwe", label: "Mapungubwe and Limpopo" },
  { value: "cape-town", label: "Cape Town" },
  { value: "cape-wildlife", label: "Wildlife near Cape Town" },
  { value: "robben-island", label: "Robben Island" },
  { value: "winelands", label: "The Winelands" },
  { value: "kalahari", label: "The Kalahari" },
  { value: "namaqualand", label: "Namaqualand in flower" },
  { value: "pilanesberg", label: "Pilanesberg, Madikwe and Sun City" },
  { value: "drakensberg", label: "The Drakensberg" },
  { value: "johannesburg", label: "Johannesburg and Soweto" },
  { value: "pretoria", label: "Pretoria" },
  { value: "garden-route", label: "The Garden Route and Tsitsikamma" },
  { value: "hermanus", label: "Hermanus and the Whale Coast" },
  { value: "cederberg", label: "The Cederberg and San rock art" },
  { value: "durban", label: "Durban and the KwaZulu-Natal coast" },
  { value: "zulu-kingdom", label: "The Zulu Kingdom" },
  { value: "isimangaliso", label: "iSimangaliso and St Lucia" },
  { value: "hluhluwe", label: "Hluhluwe-iMfolozi" },
];
