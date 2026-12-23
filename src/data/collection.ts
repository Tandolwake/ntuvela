import type { Photo } from "@/utils/photo.ts";

export interface CollectionPrint {
  photo: Photo;
  alt: string;
  title: string;
  text: string;
  place: string;
  /** Where the peg sits along the top edge, such as `70%`. Move it off a face. */
  pegAt?: string;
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
    photo: "game-drive",
    photoAlt: "A guide driving an open vehicle along a bush track",
    closingPhoto: "veld-track",
    guests:
      "First-time safari guests, families, photographers, and anyone who wants wildlife without the crowds.",
    goodToKnow: [
      'Private and small-group game drives in Kruger and private reserves <span class="review-note">[confirm reserves]</span>',
      "Walking safaris with qualified guides",
      "Malaria-free reserves for families with young children",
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
        photo: "zebra-impala",
        alt: "A zebra standing among a herd of impala",
        title: "Plenty to watch",
        text: "Zebra and impala graze together for safety. Stay a while and you'll see who keeps watch.",
        place: "Afternoon drive",
        pegAt: "70%",
      },
      {
        photo: "gorge-drive",
        alt: "An open game vehicle on a track through a green gorge",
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
        photo: "blyde-panorama",
        alt: "The Blyde River Canyon from above",
        title: "The Panorama Route",
        text: "Canyon views, waterfalls and lookouts on the drive to the reserves. Worth a slow morning.",
        place: "On the way to Kruger",
      },
      {
        photo: "penguins",
        alt: "African penguins on white sand between boulders",
        title: "Wild by the sea",
        text: "Not all the wildlife is in the bush. African penguins nest on the beaches near Simon's Town.",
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
        photo: "plett-zebras",
        alt: "Zebra grazing on a green hillside",
        title: "Zebra, then the sea",
        text: "The game reserves around Plettenberg Bay pair well with a few days at the beach.",
        place: "The Garden Route",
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
    photoAlt: "Homesteads on green hills in the rural Eastern Cape, from above",
    closingPhoto: "beaded-dancer",
    guests:
      "The African diaspora, students, and curious travellers who want to understand the country, not only see it.",
    goodToKnow: [
      "Soweto and Johannesburg's history, with local guides",
      'Township experiences in Cape Town, led by residents <span class="review-note">[confirm partners]</span>',
      "Village stays and homesteads in the Eastern Cape",
      'Heritage journeys for the African diaspora, including family-history research <span class="review-note">[confirm]</span>',
    ],
    prints: [
      {
        photo: "soweto-signpost",
        alt: "A signpost in Soweto pointing to Vilakazi Street and other landmarks",
        title: "History, told by people who lived it",
        text: "Walk Vilakazi Street, home at different times to Nelson Mandela and Desmond Tutu, with a guide who grew up here.",
        place: "Soweto, Johannesburg",
      },
      {
        photo: "bo-kaap",
        alt: "Brightly painted houses along a street in the Bo-Kaap",
        title: "A street in every colour",
        text: "Painted houses on the slopes of Signal Hill, in the old Cape Malay quarter of the city.",
        place: "Bo-Kaap, Cape Town",
      },
      {
        photo: "potjie-pots",
        alt: "Cast-iron potjie pots cooking over coals",
        title: "Lunch at someone's table",
        text: "Food cooked slowly over the fire, the way it has been for generations, with the stories that come with it.",
        place: "A family meal",
      },
      {
        photo: "wild-coast-aerial",
        alt: "Green hills meeting the sea on the Wild Coast",
        title: "Walking between villages",
        text: "Footpaths link villages above the sea, the way people have walked them for generations.",
        place: "The Wild Coast",
      },
      {
        photo: "city-hall",
        alt: "Cape Town City Hall behind the Grand Parade",
        title: "Where Mandela spoke",
        text: "In February 1990, on the day of his release, Nelson Mandela addressed the crowd from this balcony.",
        place: "Grand Parade, Cape Town",
      },
      {
        photo: "cape-flats",
        alt: "Homes across the Cape Flats seen from a hillside",
        title: "Neighbourhoods, not sights",
        text: "Visits led by people who live here, with time to talk, eat and listen.",
        place: "Cape Town townships",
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
        title: "Within living memory",
        text: "The end of apartheid is recent history. Many of the people you'll meet remember where they were in 1990 and 1994.",
        place: "Living history",
      },
    ],
  },
  {
    line: "taste",
    name: "Taste",
    title:
      "NtuVela Taste · Culinary journeys, wine and private dining in South Africa",
    description:
      "Culinary journeys, wine and private dining in South Africa, planned around you by NtuVela. Cellar doors in Franschhoek and Stellenbosch, a tasting before lunch and a long table under old oaks.",
    tagline:
      "Culinary journeys, wine and private dining, at long tables in the Cape and beyond.",
    cardText:
      "Culinary journeys, wine and private dining. Cellar doors in Franschhoek and Stellenbosch, a tasting before lunch, then a long table under old oaks while the afternoon slips by. Dietary needs are planned in from the start, so everyone at the table is looked after.",
    formText: "Culinary journeys, wine and private dining",
    photo: "wine-tasting",
    photoAlt: "Wine being poured at a long wooden tasting table",
    closingPhoto: "lodge-terrace",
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
        photo: "dessert-table",
        alt: "A host serving from a table of desserts outdoors",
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
        photo: "camp-breakfast",
        alt: "A woman enjoying the smell of breakfast cooked outdoors",
        title: "Breakfast outside",
        text: "Eggs in the pan, coffee on the fire and nowhere to be until later.",
        place: "Slow mornings",
        pegAt: "76%",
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
        photo: "kitchen-together",
        alt: "Three women cooking together at a home kitchen stove",
        title: "Cook with local cooks",
        text: "Learn a family recipe at someone's stove, from Cape Malay curries to Xhosa umngqusho.",
        place: "In the kitchen",
      },
      {
        photo: "braai-grid",
        alt: "Coiled sausage, chicken and pans on an outdoor grill",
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
      "Luxury stays and exclusive experiences in South Africa, planned around you by NtuVela. A bath on the deck with the bushveld below, a villa above the Atlantic and service that notices what you need.",
    tagline:
      "Luxury stays and exclusive experiences, with quiet care in every detail.",
    cardText:
      "Luxury stays and exclusive experiences. A bath on the deck with the bushveld below, or a villa above the Atlantic as the sun goes down. Private guides and drivers look after you throughout, and the service notices what you need before you ask.",
    formText: "Luxury stays and exclusive experiences",
    photo: "lodge-suite",
    photoAlt: "A thatched lodge suite with a four-poster bed and a chandelier",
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
        photo: "grand-lounge",
        alt: "A grand lounge with a crystal chandelier and a velvet sofa",
        title: "Rooms that get the details right",
        text: "Good beds, quiet rooms and someone who remembers how you take your coffee.",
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
        photo: "seaside-dusk",
        alt: "White seaside houses and palms above the ocean at dusk",
        title: "The sea at your door",
        text: "Private stays where the ocean is the only neighbour.",
        place: "On the coast",
      },
      {
        photo: "bantry-bay",
        alt: "Villas and palms above the turquoise water of Bantry Bay",
        title: "The coast road, your way",
        text: "A private driver who knows when to stop for the view.",
        place: "The Atlantic seaboard",
      },
      {
        photo: "umhlanga-beach",
        alt: "Morning light over the beach at Umhlanga",
        title: "Warm water, warm evenings",
        text: "The Indian Ocean side of the country, with beachfront hotels and swimming most of the year.",
        place: "Umhlanga, Durban",
      },
      {
        photo: "thatched-manor",
        alt: "A thatched country house with green lawns and flowering shrubs",
        title: "Thatch, lawns and quiet",
        text: "Old country houses with deep verandas and gardens made for an afternoon with a book.",
        place: "Country estates",
      },
      {
        photo: "golf-mountains",
        alt: "Green lawns and trees with the Drakensberg behind them",
        title: "Green lawns, blue mountains",
        text: "Open lawns, tall trees and the Drakensberg behind them.",
        place: "Cathkin Park, Drakensberg",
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
    photo: "flower-field-trip",
    photoAlt:
      "Three young women looking closely at wild flowers on a hillside above the sea",
    closingPhoto: "mountain-morning",
    guests:
      "Study-abroad students and their families, visiting academics, and universities and colleges.",
    goodToKnow: [
      'Accommodation for incoming students <span class="review-mark">with Best Homes</span>',
      "Arrival, orientation and city introduction",
      'Cultural and educational tours <span class="review-mark">with partner universities</span>',
      "Quotes and invoices your institution or funder can use",
    ],
    prints: [
      {
        photo: "mountain-view-seat",
        alt: "A young woman sitting on a rock across from Table Mountain",
        title: "Study with the mountain in view",
        text: "Cape Town and the Western Cape draw students from all over the world.",
        place: "Cape Town",
      },
      {
        photo: "campus-walk",
        alt: "Three students walking across a sunny campus lawn",
        title: "Settled before lectures start",
        text: "We meet students at arrivals, take them to their accommodation and show them around.",
        place: "The first week",
      },
      {
        photo: "market-square",
        alt: "A busy open-air market square below Devil's Peak",
        title: "Saturday at the market",
        text: "Food stalls, music and people of every age. An easy first weekend out.",
        place: "Cape Town",
      },
      {
        photo: "waterfront-selfie",
        alt: "Two friends taking a selfie with Table Mountain behind them",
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
        photo: "conference-audience",
        alt: "A delegate applauding in a full conference room",
        title: "Conferences and research stays",
        text: "Transfers, a good place to stay near the venue, and a few well-chosen evenings out.",
        place: "Academic visits",
      },
      {
        photo: "graduation-laughter",
        alt: "Three graduates in gowns laughing together",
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
        pegAt: "68%",
      },
      {
        photo: "city-friends",
        alt: "Two friends high above Cape Town at dusk",
        title: "A city to learn in",
        text: "Museums, galleries and the Company's Garden are a short walk from many campuses and residences.",
        place: "Cape Town city centre",
      },
    ],
  },
  {
    line: "retreat",
    name: "Retreat",
    title: "NtuVela Retreat · Wellness, romance and rest in South Africa",
    description:
      "Wellness, romance and rest in South Africa, planned around you by NtuVela. Spa days in the Winelands, a honeymoon on the Garden Route, or a week in the Drakensberg with nothing planned.",
    tagline:
      "Wellness, romance and rest, with time to slow down and nothing to manage.",
    cardText:
      "Wellness, romance and rest. Spa days in the Winelands, a honeymoon on the Garden Route, or a week in the Drakensberg with nothing planned but the next walk. You move less and stay longer, so there's time to breathe.",
    formText: "Wellness, romance and rest",
    photo: "blyde-canyon",
    photoAlt: "The Blyde River Canyon in soft morning light",
    closingPhoto: "canyon-couple",
    guests:
      "Couples, solo travellers who want to recharge, and anyone who has been busy for too long.",
    goodToKnow: [
      "Honeymoons, anniversaries and proposals, planned quietly",
      'Spa and wellness stays <span class="review-note">[confirm partners]</span>',
      "Slow itineraries with fewer moves and longer stays",
      "Surprises we'll keep to ourselves until the moment",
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
        photo: "spa-stones",
        alt: "A hot stone massage beside white orchids",
        title: "An hour that's only yours",
        text: "Spa days in the Winelands, with nothing else to be on time for.",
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
        photo: "sunset-lawn",
        alt: "Friends sitting on the grass above Camps Bay beach at sunset",
        title: "Fresh air, slow days",
        text: "Evenings by the sea where watching the light change is the main event.",
        place: "Camps Bay, Cape Town",
      },
      {
        photo: "mountain-balance",
        alt: "A woman balancing on one leg on a rock across from Table Mountain",
        title: "Room to breathe",
        text: "A stretch, a deep breath and the whole mountain in front of you.",
        place: "Cape Town",
      },
    ],
  },
];
