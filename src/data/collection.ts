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
      "Private and small-group game drives in Kruger, the North West and private reserves",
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
        photo: "lodge-suite",
        alt: "A lodge suite under a high thatched roof, with a chandelier and a four-poster bed",
        title: "Then, the lodge",
        text: "A four-poster under the thatch, a deep sofa and a few quiet hours before the evening drive.",
        place: "Between drives",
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
      "Township experiences, led by residents",
      "Village stays and homesteads in the Eastern Cape",
      "Heritage journeys for the African diaspora, including family-history research",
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
        photo: "table-cheers",
        alt: "Friends raising their glasses over lunch at a wooden kitchen table",
        title: "Lunch at someone's table",
        text: "Home cooking, a full table and the stories that come with it. You'll leave with a recipe or two.",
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
        photo: "clay-room",
        alt: "A bedroom with clay-coloured walls, woven baskets and a cane headboard",
        title: "Rooms with a story",
        text: "Clay-coloured walls, handwoven baskets and a good bed at the end of a day full of history.",
        place: "Where you'll sleep",
      },
      {
        photo: "mandela-mural",
        alt: "A street mural of Nelson Mandela in Johannesburg, people walking past",
        title: "A face on every corner",
        text: "Murals and street art keep the story close, and the Apartheid Museum tells it in full. Your guide will know which streets to walk.",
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
    heroPhotos: ["cellar", "candlelight", "tableMountain"],
    photoAlt: "Wine being poured at a long wooden tasting table",
    closingPhoto: "dining-corner",
    guests: "Food and wine lovers, couples and small groups of friends.",
    goodToKnow: [
      "Wine estates in Franschhoek, Stellenbosch and beyond, including sparkling wine houses",
      "Private dining and chef's tables",
      "Cooking with local cooks, from Cape Malay kitchens to Xhosa home cooking",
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
        photo: "candle-table",
        alt: "A long table laid for dinner by candlelight in a stone cellar",
        title: "A table set for you",
        text: "Private dinners in the vineyards or a cellar, for two or for twenty.",
        place: "Celebrations",
      },
      {
        photo: "cellar-table",
        alt: "A table lit for dinner beside a tall wall of wine bottles",
        title: "Dinner among the bottles",
        text: "A table in the cellar, a few good courses, and someone who can tell you the story behind each glass.",
        place: "After the tasting",
      },
      {
        photo: "silver-breakfast",
        alt: "Coffee poured from a silver pot at a breakfast table with fresh flowers",
        title: "Breakfast, unhurried",
        text: "Fresh fruit, hot coffee poured at the table and nowhere to be until later.",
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
        photo: "boerewors-braai",
        alt: "A coil of boerewors and thick chops smoking on a braai",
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
      "Luxury stays and exclusive experiences in South Africa, planned around you by NtuVela. Beautiful suites, dinner by candlelight, a villa above the sea and time to enjoy it all.",
    tagline:
      "Luxury stays and exclusive experiences, with quiet care in every detail.",
    cardText:
      "Luxury stays and exclusive experiences. A suite you won't want to leave, dinner by candlelight, a drink beside the fire. All that's left for you to do is enjoy it.",
    formText: "Luxury stays and exclusive experiences",
    photo: "timber-suite",
    photoPlace: "A suite to come back to",
    heroPhotos: ["suite", "hearth", "tableMountain"],
    photoAlt:
      "A suite with white linen below a sweeping headboard of carved timber",
    photoPosition: "70% 50%",
    closingPhoto: "hills-pool",
    guests:
      "Discerning travellers, milestone celebrations, and corporate and executive guests.",
    goodToKnow: [
      "Exceptional lodges, boutique hotels and private villas",
      "Private guides and drivers throughout",
      "Exclusive-use experiences and private access",
      "Discreet planning for executives and public figures",
    ],
    prints: [
      {
        photo: "stone-suite",
        alt: "A wide suite with a low timber bed, deep sofas and tall windows",
        title: "Rooms that get the details right",
        text: "Deep sofas, good linen and windows worth waking up for. The kind of room you plan the day around.",
        place: "The suite",
      },
      {
        photo: "sea-bath",
        alt: "A guest in a robe at the window beside a freestanding bath, the sea outside",
        title: "Nowhere to be",
        text: "A deep bath, a soft robe and the sea outside the window. No plans until dinner.",
        place: "Private time",
      },
      {
        photo: "dining-corner",
        alt: "A white-clothed table for two in a wood-panelled dining room",
        title: "A table for two",
        text: "A quiet corner, a long menu and nowhere else to be.",
        place: "Private dining",
      },
      {
        photo: "canvas-suite",
        alt: "A canvas suite open to a deck and the sea beyond",
        title: "The sea at your door",
        text: "Private stays where the ocean is the only neighbour.",
        place: "On the coast",
      },
      {
        photo: "indoor-pool",
        alt: "A long indoor pool under a glass roof",
        title: "A swim, whatever the weather",
        text: "Warm water, soft light and the whole length of the pool to yourself.",
        place: "Pool and spa",
      },
      {
        photo: "hearth-lounge",
        alt: "A tall, softly lit lounge seen across a long open fire",
        title: "A drink by the fire",
        text: "Low light, a deep chair and a glass of something good. The evening can take as long as it likes.",
        place: "The lounge",
      },
      {
        photo: "misty-garden",
        alt: "A white country house and garden in morning mist",
        title: "Before the mist lifts",
        text: "Country houses in the KwaZulu-Natal Midlands, for the hour before anyone else is up.",
        place: "Nottingham Road",
      },
      {
        photo: "calm-suite",
        alt: "A pale, calm villa bedroom with woven lamps and a carved wooden screen",
        title: "A villa of your own",
        text: "Your own front door, your own hours, and someone to take care of the rest.",
        place: "Private villas",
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
      'Accommodation for international students, with <a href="https://besthomesct.com/" rel="noopener">Best Homes Cape Town</a>',
      "Arrival, orientation and city introduction",
      "Cultural and educational tours with partner universities",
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
    photo: "canopy-room",
    photoPlace: "A slow morning",
    heroPhotos: ["bath", "hiking", "holeInTheWall"],
    photoAlt:
      "A guest looking out from the balcony of a thatched room, beside a bed draped in soft curtains",
    photoPosition: "22% 50%",
    closingPhoto: "indoor-pool",
    guests:
      "Couples, solo travellers who want to recharge, and anyone who has been busy for too long.",
    goodToKnow: [
      "Honeymoons, anniversaries and proposals, planned quietly",
      "Spa and wellness stays",
      "Slow itineraries with fewer moves and longer stays",
      "Time together, with nowhere else to be",
    ],
    prints: [
      {
        photo: "palm-bath",
        alt: "A freestanding stone bath beside a palm and a textured wall",
        title: "The long bath",
        text: "Run it deep, leave your phone in the other room and stay until the water cools.",
        place: "Your own time",
      },
      {
        photo: "drakensberg-dawn",
        alt: "The Drakensberg in soft early light above green hills",
        title: "A week with nothing planned",
        text: "Green hills, clear air and no reason to look at the time.",
        place: "The Drakensberg",
      },
      {
        photo: "spa-stones",
        alt: "Hands placing warm stones along a guest's back during a massage",
        title: "An hour that's only yours",
        text: "Warm stones, quiet hands and nothing else to be on time for.",
        place: "Spa and wellness",
      },
      {
        photo: "breakfast-tray",
        alt: "A breakfast tray with coffee, pastries and fruit on white linen",
        title: "Breakfast in bed",
        text: "Coffee, warm pastries and no reason to get up yet.",
        place: "Slow mornings",
      },
      {
        photo: "waterfall-gorge",
        alt: "A waterfall dropping into a green gorge",
        title: "The sound of water",
        text: "Waterfalls, forest walks and pools to sit beside. Time slows down here.",
        place: "Forest and falls",
      },
      {
        photo: "fireside-wine",
        alt: "Two glasses of wine and a cheese board in front of a glowing fire",
        title: "A glass by the fire",
        text: "A good bottle, something to nibble on and the fire doing most of the talking.",
        place: "When it gets dark",
      },
      {
        photo: "robe-morning",
        alt: "A smiling guest in a white robe on the edge of a bath",
        title: "Nothing on today",
        text: "Stay in your robe. Read the book. Lunch will find you.",
        place: "Rest days",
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
    ],
  },
];
