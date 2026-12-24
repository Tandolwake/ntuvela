import type { HeroPhotoName } from "@/data/hero-photos.ts";
import type { Photo } from "@/utils/photo.ts";

export interface CollectionPrint {
  photo: Photo;
  alt: string;
  title: string;
  text: string;
  place: string;
}

export interface CollectionLine {
  /** Used in the page address and to pre-tick the form. */
  line: string;
  name: string;
  /** Browser tab and search result. */
  title: string;
  description: string;
  tagline: string;
  /** On the homepage photo. */
  cardText: string;
  /** Tile on the Create My Journey form. */
  formText: string;
  /** The page's main photo. Every card that links to the page shows the same one. */
  photo: Photo;
  photoAlt: string;
  /** Shown under the pause button in the page's hero. */
  photoPlace: string;
  /** The photos that follow the main one in the page's hero. */
  heroPhotos: HeroPhotoName[];
  /** Which part of the photo stays visible when it's cropped, mostly on phones. */
  photoPosition?: string;
  closingPhoto: Photo;
  guests: string;
  /** Can hold inline markup. */
  goodToKnow: string[];
  /** The photo wall, seven or nine prints. */
  prints: CollectionPrint[];
}

/** The six NtuVela Collection lines, in the order they appear everywhere. */
export const COLLECTION: CollectionLine[] = [
  {
    line: "wild",
    name: "Wild",
    title:
      "NtuVela Wild · Safaris, game reserves and nature retreats in South Africa",
    description:
      "Safaris, game reserves and nature retreats in South Africa, planned around you by NtuVela. Out at first light with a ranger who reads tracks in the sand, and back on the deck when the day gets hot.",
    tagline:
      "Safaris, game reserves and nature retreats, from the first drive at dawn to the stars over the bushveld.",
    cardText:
      "Safaris, game reserves and nature retreats. First light, and a ranger reading tracks in the sand. By mid-morning you're back on a shaded deck while the bush goes quiet in the heat. Go by open vehicle or on foot with a qualified guide, or choose a malaria-free reserve when the children come too.",
    formText: "Safaris, game reserves and nature retreats",
    photo: "dusk-drive",
    photoPlace: "Pilanesberg, North West",
    heroPhotos: ["kruger", "shark", "hiking"],
    photoAlt:
      "An open safari vehicle in long grass at dusk, with green hills behind it",
    photoPosition: "88% 50%",
    closingPhoto: "gorge-drive",
    guests:
      "First-time safari guests, families, photographers, and anyone who wants wildlife without the crowds.",
    goodToKnow: [
      'Private and small-group game drives in Kruger, the North West and private reserves <span class="review-note">[confirm reserves]</span>',
      "Walking safaris with qualified guides",
      "Malaria-free reserves for families with young children",
      "Day trips for short stays in Cape Town: shark cage diving, Aquila and Cheetah Outreach",
      "Lodges chosen for their guiding and their setting",
    ],
    prints: [
      {
        photo: "rhino-calf",
        alt: "A rhino and her calf in long grass",
        title: "Close, quiet and careful",
        text: "Rhino sightings are shared with care and kept off social media. Your guide will tell you why.",
        place: "A private reserve",
      },
      {
        photo: "kalahari-cheetahs",
        alt: "Cheetahs standing close together in the Kgalagadi",
        title: "Red sand and long views",
        text: "Cheetah hunt in the open here, so patience pays. Lions rest under the camel thorns until it cools.",
        place: "The Kalahari",
      },
      {
        photo: "dawn-drive",
        alt: "Open safari vehicles on a bush road as the sun breaks through the mist",
        title: "Out before the heat",
        text: "Early drives find the animals at their busiest. Coffee comes when your guide finds the right spot.",
        place: "First light",
      },
      {
        photo: "rhinos-road",
        alt: "Two rhinos crossing a dirt road",
        title: "Right of way",
        text: "Out here the animals set the pace. Engine off, windows down, and let them pass.",
        place: "On the road",
      },
      {
        photo: "secretary-bird",
        alt: "A secretary bird with its crest of black feathers",
        title: "Look closer",
        text: "South Africa has more than 800 bird species. A good guide will find the ones on your list.",
        place: "For bird lovers",
      },
      {
        photo: "bourkes-luck",
        alt: "Smooth rock hollows carved by the river at Bourke's Luck",
        title: "The Panorama Route",
        text: "Canyon views, waterfalls and rock pools the river has carved out, on the drive to the reserves. Worth a slow morning.",
        place: "Mpumalanga, on the way to Kruger",
      },
      {
        photo: "penguins",
        alt: "African penguins on white sand between boulders",
        title: "Wild by the sea",
        text: "Short on time? Penguins nest on the beaches near Simon's Town, sharks swim off Gansbaai, and there's a Big Five reserve about two hours inland.",
        place: "Boulders Beach, Cape Town",
      },
      {
        photo: "elephant-drive",
        alt: "Elephants seen from inside an open safari vehicle",
        title: "Everyone goes quiet",
        text: "Elephants close to the vehicle are the moment most people talk about when they get home.",
        place: "Game drive",
      },
      {
        photo: "madikwe-drive",
        alt: "Guests with binoculars in an open safari vehicle at sunset",
        title: "The last light",
        text: "Binoculars up, nobody talking. This reserve on the Botswana border is known for its wild dogs, and it's malaria-free.",
        place: "Madikwe, North West",
      },
    ],
  },
  {
    line: "roots",
    name: "Roots",
    title:
      "NtuVela Roots · Heritage, township, rural and cultural journeys in South Africa",
    description:
      "Heritage, township, rural and cultural journeys in South Africa, planned around you by NtuVela. Walk Vilakazi Street in Soweto, share a meal in a family home in the Eastern Cape and hear the history from people who lived it.",
    tagline:
      "Heritage, township, rural and cultural journeys, told by the people who live them.",
    cardText:
      "Heritage, township, rural and cultural journeys. Walk Vilakazi Street in Soweto with a local guide, sit down to a meal in a family home in the Eastern Cape, and hear the country's story from the people who lived it. For anyone who wants to understand South Africa, not only see it.",
    formText: "Heritage, township, rural and cultural journeys",
    photo: "rural-hills",
    photoPlace: "Rural Eastern Cape",
    heroPhotos: ["holeInTheWall", "tableMountain", "hiking"],
    photoAlt: "Homesteads on green hills in the rural Eastern Cape, from above",
    closingPhoto: "wild-coast-grass",
    guests:
      "The African diaspora, students, and curious travellers who want to understand the country, not only see it.",
    goodToKnow: [
      "Soweto and Johannesburg's history, with local guides",
      'Township experiences, led by residents <span class="review-note">[confirm partners]</span>',
      "Village stays and homesteads in the Eastern Cape",
      'Heritage journeys for the African diaspora, including family-history research <span class="review-note">[confirm]</span>',
    ],
    prints: [
      {
        photo: "wild-coast-aerial",
        alt: "Green hills meeting the sea on the Wild Coast",
        title: "Walking between villages",
        text: "Footpaths link villages above the sea, the way people have walked them for generations.",
        place: "The Wild Coast",
      },
      {
        photo: "potjie-pots",
        alt: "Cast-iron potjie pots cooking over coals",
        title: "Lunch at someone's table",
        text: "Food cooked slowly over the fire, the way it has been for generations, with the stories that come with it.",
        place: "A family meal",
      },
      {
        photo: "bo-kaap-steps",
        alt: "A woman between a pink and a yellow house in the Bo-Kaap",
        title: "A street in every colour",
        text: "Painted houses on the slopes of Signal Hill, in the old Cape Malay quarter of the city.",
        place: "Bo-Kaap, Cape Town",
      },
      {
        photo: "mapungubwe-baobabs",
        alt: "A sandy track between baobab trees at Mapungubwe",
        title: "A kingdom of gold",
        text: "About a thousand years ago, people here traded gold and ivory as far as India and China. The baobabs have kept watch since.",
        place: "Mapungubwe, Limpopo",
      },
      {
        photo: "joburg-street",
        alt: "Minibus taxis on a street below the Johannesburg skyline",
        title: "The city that grew out of gold",
        text: "Markets, galleries and the Apartheid Museum, with a guide who knows which streets to walk.",
        place: "Johannesburg",
      },
      {
        photo: "mandela-mural",
        alt: "A street mural of Nelson Mandela in Johannesburg, people walking past",
        title: "A face on every corner",
        text: "Murals, statues and street art across the city keep the story close. Your guide will know the ones worth finding.",
        place: "Johannesburg",
      },
      {
        photo: "mandela-arrival",
        alt: "Nelson Mandela greeting officials on a red carpet, in an archive photograph",
        title: "Following Mandela's story",
        text: "From his boyhood hills in Qunu and the museum in Mthatha to his house on Vilakazi Street. Many people you'll meet remember 1990 and 1994.",
        place: "Eastern Cape and Soweto",
      },
    ],
  },
  {
    line: "taste",
    name: "Taste",
    title:
      "NtuVela Taste · Culinary journeys, wine and private dining in South Africa",
    description:
      "Culinary journeys, wine and private dining in South Africa, planned around you by NtuVela. Cellar doors in the Winelands, bunny chow in Durban, and a long table under old trees.",
    tagline:
      "Culinary journeys, wine and private dining, at long tables all over the country.",
    cardText:
      "Culinary journeys, wine and private dining. Cellar doors in the Winelands, bunny chow in Durban, umngqusho in an Eastern Cape kitchen, then a long table under old trees while the afternoon slips by. Dietary needs are planned in from the start, so everyone at the table is looked after.",
    formText: "Culinary journeys, wine and private dining",
    photo: "wine-tasting",
    photoPlace: "A long, slow tasting",
    heroPhotos: ["tableMountain", "holeInTheWall", "kruger"],
    photoAlt: "Wine being poured at a long wooden tasting table",
    closingPhoto: "leafy-table",
    guests: "Food and wine lovers, couples and small groups of friends.",
    goodToKnow: [
      "Wine estates in Franschhoek, Stellenbosch and beyond, including sparkling wine houses",
      'Private dining and chef\'s tables <span class="review-note">[confirm]</span>',
      'Cooking with local cooks, from Cape Malay kitchens to Xhosa home cooking <span class="review-note">[confirm]</span>',
      "Dietary needs planned in from the start",
    ],
    prints: [
      {
        photo: "winelands-vineyard",
        alt: "Vineyards and a white Cape Dutch house below the mountains",
        title: "Vines below the mountains",
        text: "Wine has been made in these valleys since the late 1600s, an hour's drive from Cape Town.",
        place: "Franschhoek",
      },
      {
        photo: "stone-table",
        alt: "A long table laid for a private dinner in a stone-walled room",
        title: "A table set for you",
        text: "Private dinners in the vineyards or a cellar, for two or for twenty.",
        place: "Celebrations",
      },
      {
        photo: "vineyard-peak",
        alt: "Rows of vines climbing towards a rocky peak",
        title: "A tasting with a view",
        text: "Tastings are slow and seated, with the vineyard in front of you and someone who knows it.",
        place: "The Winelands",
      },
      {
        photo: "courtyard-table",
        alt: "A small table and chairs outside a white wall with green shutters",
        title: "Breakfast outside",
        text: "Eggs in the pan, coffee on the fire and nowhere to be until later.",
        place: "Slow mornings",
      },
      {
        photo: "picnic-spread",
        alt: "Friends sharing a picnic of small dishes on a blanket",
        title: "A picnic on the grass",
        text: "Small dishes, good bread and a shady spot. Tell us what you love to eat and we'll plan around it.",
        place: "Lazy afternoons",
      },
      {
        photo: "potjie-flames",
        alt: "Four cast-iron pots cooking over tall flames",
        title: "Potjiekos, slowly",
        text: "A three-legged pot, a fire and a few hours of patience. Layer by layer, never stirred.",
        place: "Around the fire",
      },
      {
        photo: "warm-plating",
        alt: "Two cooks spooning food onto a plate in warm light",
        title: "Cook with local cooks",
        text: "Learn a family recipe at someone's stove, from Cape Malay curries to Xhosa umngqusho.",
        place: "In the kitchen",
      },
      {
        photo: "fire-grid",
        alt: "Meat cooking in an iron pan over an open wood fire",
        title: "Fire, meat and good company",
        text: "South Africa's favourite way to eat. Boerewors, chops, pap and a long afternoon.",
        place: "The braai",
      },
      {
        photo: "bunny-chow",
        alt: "A bunny chow: half a loaf of bread filled with curry",
        title: "Bunny chow",
        text: "Durban's own: a hollowed loaf filled with curry, eaten with your hands. Ask a local where to get the best one.",
        place: "Durban",
      },
    ],
  },
  {
    line: "luxe",
    name: "Luxe",
    title:
      "NtuVela Luxe · Luxury stays and exclusive experiences in South Africa",
    description:
      "Luxury stays and exclusive experiences in South Africa, planned around you by NtuVela. A bath on the deck with the bushveld below, a villa above the sea and time to enjoy it all.",
    tagline:
      "Luxury stays and exclusive experiences, with quiet care in every detail.",
    cardText:
      "Luxury stays and exclusive experiences. A bath on the deck with the bushveld below, or a villa above the sea as the sun goes down. All that's left for you to do is enjoy it.",
    formText: "Luxury stays and exclusive experiences",
    photo: "hills-pool",
    photoPlace: "A pool in the hills",
    heroPhotos: ["tableMountain", "kruger", "holeInTheWall"],
    photoAlt:
      "Loungers beside a still pool on a wooden deck, looking out over green hills",
    photoPosition: "88% 50%",
    closingPhoto: "coast-sunrise",
    guests:
      "Discerning travellers, milestone celebrations, and corporate and executive guests.",
    goodToKnow: [
      'Exceptional lodges, boutique hotels and private villas <span class="review-note">[confirm partners]</span>',
      "Private guides and drivers throughout",
      'Exclusive-use experiences and private access <span class="review-note">[confirm]</span>',
      "Discreet planning for executives and public figures",
    ],
    prints: [
      {
        photo: "bath-deck",
        alt: "A freestanding bath on a deck at dusk",
        title: "Nowhere to be",
        text: "A bath in the open air, a book, and no plans until dinner.",
        place: "Private time",
      },
      {
        photo: "camps-bay-dusk",
        alt: "The Twelve Apostles above Camps Bay at dusk",
        title: "Below the Twelve Apostles",
        text: "Villas above the Atlantic, with the mountain behind and the sunset in front.",
        place: "Camps Bay, Cape Town",
      },
      {
        photo: "linen-bedroom",
        alt: "A calm bedroom with linen bedding and a pale wooden bed",
        title: "Rooms that get the details right",
        text: "Good beds, quiet rooms, and the city waiting outside when you want it.",
        place: "A city suite",
      },
      {
        photo: "misty-garden",
        alt: "A white country house and garden in morning mist",
        title: "Before the mist lifts",
        text: "Country houses in the KwaZulu-Natal Midlands, for the hour before anyone else is up.",
        place: "Nottingham Road",
      },
      {
        photo: "canvas-suite",
        alt: "A canvas suite open to a deck and the sea beyond",
        title: "The sea at your door",
        text: "Private stays where the ocean is the only neighbour.",
        place: "On the coast",
      },
      {
        photo: "highlands-road",
        alt: "A road curving through green highlands at Golden Gate",
        title: "The mountain road, your way",
        text: "A private driver who knows when to stop for the view.",
        place: "Golden Gate, Free State",
      },
      {
        photo: "umhlanga-beach",
        alt: "Morning light over the beach at Umhlanga",
        title: "Warm water, warm evenings",
        text: "The Indian Ocean side of the country, with beachfront hotels and swimming most of the year.",
        place: "Umhlanga, Durban",
      },
      {
        photo: "thatched-lodge",
        alt: "A thatched lodge beside a wetland, with a timber-edged pool",
        title: "Thatch, water and quiet",
        text: "A thatched lodge beside the water, a long deck in the shade, and a whole afternoon for your book.",
        place: "Lodge stays",
      },
      {
        photo: "mountain-pool",
        alt: "A long pool below a wall of mountains in evening light",
        title: "Evening on the mountains",
        text: "Stay in the water while the rock turns pink, then grey, and the first stars come out.",
        place: "The Winelands",
      },
    ],
  },
  {
    line: "global",
    name: "Global",
    title:
      "NtuVela Global · Educational travel and student mobility in South Africa",
    description:
      "Educational travel and student mobility in South Africa, planned around you by NtuVela. For international students, academics and institutions: accommodation, airport transfers, orientation and cultural tours.",
    tagline:
      "Educational travel and student mobility, with someone on the ground from the day you land.",
    cardText:
      "Educational travel and student mobility. Arriving to study or teach is easier with someone on the ground. For international students, academics and institutions we arrange accommodation, airport transfers, orientation and cultural tours, with quotes and invoices your institution or funder can use.",
    formText: "Educational travel and student mobility",
    photo: "student-library",
    photoPlace: "A quiet hour to read",
    heroPhotos: ["tableMountain", "hiking", "surfing"],
    photoAlt: "A student reading beside the shelves of a sunny library",
    photoPosition: "88% 50%",
    closingPhoto: "pretoria-sunrise",
    guests:
      "Study-abroad students and their families, visiting academics, and universities and colleges.",
    goodToKnow: [
      'Accommodation for incoming students <span class="review-mark">with Best Homes</span>',
      "Arrival, orientation and city introduction",
      'Cultural and educational tours <span class="review-mark">with partner universities</span>',
      "Research and study routes, such as the Nelson Mandela Museum, the University of Fort Hare and Mandela House in Soweto",
      "Quotes and invoices your institution or funder can use",
    ],
    prints: [
      {
        photo: "pretoria-jacarandas",
        alt: "A street lined with jacaranda trees in purple flower, near the University of Pretoria",
        title: "Study under the jacarandas",
        text: "They flower just before exams. Students say that if a blossom lands on your head, you'll pass.",
        place: "Hatfield, Pretoria",
      },
      {
        photo: "campus-walk",
        alt: "Three students walking across a sunny campus lawn",
        title: "Settled before lectures start",
        text: "A new city feels smaller with a friendly face and someone to show you around.",
        place: "The first week",
      },
      {
        photo: "rural-hills",
        alt: "Homesteads on green hills in the rural Eastern Cape, from above",
        title: "Where leaders were students",
        text: "Nelson Mandela and Oliver Tambo studied at Fort Hare, the university in Alice. So did Seretse Khama, Botswana's first president.",
        place: "Eastern Cape",
      },
      {
        photo: "friends-lions-head",
        alt: "Friends sitting together on a rock above Cape Town at dusk",
        title: "New friends, new city",
        text: "Small-group outings to markets, beaches and museums help students meet people quickly.",
        place: "Weekends",
      },
      {
        photo: "station-friends",
        alt: "Two young women with backpacks walking beside a train",
        title: "Learning on the road",
        text: "Study tours built around a learning brief, with history, language and landscape along the way.",
        place: "Study tours",
      },
      {
        photo: "conference-delegate",
        alt: "A delegate making notes as a conference room fills up",
        title: "Conferences and research stays",
        text: "Transfers, a good place to stay near the venue, and a few well-chosen evenings out.",
        place: "Academic visits",
      },
      {
        photo: "graduate-lawn",
        alt: "A smiling graduate in her gown on a sunny lawn",
        title: "Families fly in for the day",
        text: "When the degree is done, we can plan the family's trip around the ceremony.",
        place: "Graduation",
      },
      {
        photo: "union-buildings",
        alt: "The statue of Nelson Mandela with open arms at the Union Buildings in Pretoria",
        title: "Where a president was sworn in",
        text: "Nelson Mandela was inaugurated here in 1994. Study tours to Pretoria often start at this statue.",
        place: "Union Buildings, Pretoria",
      },
      {
        photo: "joburg-skyline",
        alt: "The Johannesburg skyline at dusk",
        title: "A city to learn in",
        text: "Constitution Hill, the Apartheid Museum and Mandela House in Soweto: the history in your books, with people who remember it.",
        place: "Johannesburg",
      },
    ],
  },
  {
    line: "retreat",
    name: "Retreat",
    title: "NtuVela Retreat · Wellness, romance and rest in South Africa",
    description:
      "Wellness, romance and rest in South Africa, planned around you by NtuVela. A honeymoon on the Garden Route, a quiet lodge in the Limpopo bushveld, or a week in the Drakensberg with nothing planned.",
    tagline:
      "Wellness, romance and rest, with time to slow down and nothing to manage.",
    cardText:
      "Wellness, romance and rest. A honeymoon on the Garden Route, a quiet lodge in the Limpopo bushveld, or a week in the Drakensberg with nothing planned but the next walk. You move less and stay longer, so there's time to breathe.",
    formText: "Wellness, romance and rest",
    photo: "golden-slopes",
    photoPlace: "The Drakensberg, KwaZulu-Natal",
    heroPhotos: ["holeInTheWall", "hiking", "tableMountain"],
    photoAlt: "Low sun over the golden slopes of the Drakensberg",
    closingPhoto: "mountain-lake",
    guests:
      "Couples, solo travellers who want to recharge, and anyone who has been busy for too long.",
    goodToKnow: [
      "Honeymoons, anniversaries and proposals, planned quietly",
      'Spa and wellness stays <span class="review-note">[confirm partners]</span>',
      "Slow itineraries with fewer moves and longer stays",
      "Time together, with nowhere else to be",
    ],
    prints: [
      {
        photo: "langebaan-bay",
        alt: "A calm bay with a long jetty at Langebaan",
        title: "Still water, slow mornings",
        text: "Paddle out early, while the water is flat and the bay is quiet.",
        place: "Langebaan",
      },
      {
        photo: "drakensberg-dawn",
        alt: "The Drakensberg in soft early light above green hills",
        title: "A week with nothing planned",
        text: "Green hills, clear air and no reason to look at the time.",
        place: "The Drakensberg",
      },
      {
        photo: "waterfall-gorge",
        alt: "A waterfall dropping into a green gorge",
        title: "The sound of water",
        text: "Waterfalls, forest walks and pools to sit beside. Time slows down here.",
        place: "Forest and falls",
      },
      {
        photo: "namaqua-flowers",
        alt: "Wild flowers in orange and white across the veld",
        title: "Spring in bloom",
        text: "For a few weeks around August and September, the veld turns orange, white and purple.",
        place: "Namaqualand",
      },
      {
        photo: "fynbos-hike",
        alt: "Walkers on a stony path through the fynbos",
        title: "Time to look",
        text: "Short walks to quiet places, at your pace, with a picnic if you'd like one.",
        place: "Walks with a view",
      },
      {
        photo: "spa-bowl",
        alt: "Candles and petals floating in a wooden bowl",
        title: "An hour that's only yours",
        text: "Spa days with nothing else to be on time for.",
        place: "Spa and wellness",
      },
      {
        photo: "long-beach",
        alt: "A long white beach below thatched houses",
        title: "A beach to yourselves",
        text: "Long beaches and small coves with almost nobody on them. Walk until the sun goes down.",
        place: "On the coast",
      },
      {
        photo: "limpopo-river",
        alt: "A still river below golden hills in Limpopo",
        title: "Fresh air, slow days",
        text: "Evenings by the water, where watching the light change is the main event.",
        place: "Limpopo",
      },
      {
        photo: "kalahari-tree",
        alt: "A single thorn tree on a wide, pale plain near Upington",
        title: "Room to breathe",
        text: "One tree, a great deal of sky and nothing you have to do about either.",
        place: "Near Upington, Northern Cape",
      },
    ],
  },
];
