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
    tagline: "Safaris, game reserves and nature retreats.",
    cardText:
      "Safaris, game reserves and nature retreats. You're out at first light with a ranger who reads tracks in the sand, and back on the deck when the day gets hot. Go by open vehicle or walk with a qualified guide, and take the children to a malaria-free reserve.",
    formText: "Safaris, game reserves and nature retreats",
    photo: "game-drive",
    photoAlt: "A guide driving an open vehicle along a bush track",
    closingPhoto: "namaqua-flowers",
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
    ],
  },
  {
    line: "roots",
    name: "Roots",
    title:
      "NtuVela Roots · Heritage, township, rural and cultural journeys in South Africa",
    description:
      "Heritage, township, rural and cultural journeys in South Africa, planned around you by NtuVela. Walk Vilakazi Street in Soweto, share a meal in a family home in the Eastern Cape and hear the history from people who lived it.",
    tagline: "Heritage, township, rural and cultural journeys.",
    cardText:
      "Heritage, township, rural and cultural journeys. Walk Vilakazi Street in Soweto, share a meal in a family home in the Eastern Cape, and hear the history from people who lived it. It's for anyone who wants to understand the country, not only see it.",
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
    tagline: "Culinary journeys, wine and private dining.",
    cardText:
      "Culinary journeys, wine and private dining. Cellar doors in Franschhoek and Stellenbosch, a tasting before lunch and a long table under old oaks. Dietary needs are planned in from the start, so everyone at the table can enjoy it.",
    formText: "Culinary journeys, wine and private dining",
    photo: "long-lunch",
    photoAlt: "Friends and family laughing over a long lunch",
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
        photo: "dinner-lights",
        alt: "Friends sharing dinner under strings of lights",
        title: "A table set for you",
        text: "Private dinners in the vineyards or a cellar, for two or for twenty.",
        place: "After dark",
      },
      {
        photo: "vineyard-peak",
        alt: "Rows of vines climbing towards a rocky peak",
        title: "A tasting with a view",
        text: "Tastings are slow and seated, with the vineyard in front of you and someone who knows it.",
        place: "The Winelands",
      },
      {
        photo: "friends-toast",
        alt: "Friends raising sparklers and laughing together",
        title: "A reason to toast",
        text: "Birthdays, reunions and the end of a good trip. Tell us the occasion and we'll find the table.",
        place: "Celebrations",
      },
      {
        photo: "winelands-valley",
        alt: "Gardens and vineyards in a wide valley below the mountains",
        title: "February to April",
        text: "Harvest runs from late summer into autumn. Come then and you'll see the picking and smell the crush.",
        place: "Harvest time",
      },
      {
        photo: "potjie-fire",
        alt: "A potjie pot cooking over an open fire",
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
        photo: "braai-platter",
        alt: "A braai platter of boerewors, chops and pap with a potjie pot",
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
    tagline: "Luxury stays and exclusive experiences.",
    cardText:
      "Luxury stays and exclusive experiences. A bath on the deck with the bushveld below, a villa above the Atlantic, and service that notices what you need before you ask. Private guides and drivers look after you throughout.",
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
        photo: "misty-deck",
        alt: "A plunge pool on a deck with mist over the valley at dawn",
        title: "Mist on the water",
        text: "Lodges with their own pools and decks, for the hour before anyone else is up.",
        place: "Early mornings",
      },
      {
        photo: "coast-cabins",
        alt: "A row of cabins above a rocky coastline",
        title: "The sea at your door",
        text: "Small, private stays where the ocean is the only neighbour.",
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
        photo: "umhlanga",
        alt: "Hotels and gardens above the Indian Ocean at Umhlanga",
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
        photo: "hotel-gate",
        alt: "The white columned gateway of a grand hotel, framed by palms",
        title: "A grand old hotel",
        text: "Some of Cape Town's hotels have been welcoming guests for more than a century, below the mountain.",
        place: "Gardens, Cape Town",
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
    tagline: "Educational travel and student mobility.",
    cardText:
      "Educational travel and student mobility, for international students, academics and institutions. We help with accommodation, airport transfers, orientation and cultural tours, and prepare quotes and invoices your institution or funder can use.",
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
        photo: "cape-town-airport",
        alt: "Aircraft at Cape Town International Airport below the mountains",
        title: "Settled before lectures start",
        text: "We meet students at arrivals, take them to their accommodation and show them around.",
        place: "The first week",
      },
      {
        photo: "church-square",
        alt: "Church Square in Pretoria with historic buildings around it",
        title: "The capital city",
        text: "Universities, embassies and the Union Buildings, for academic visits and study tours.",
        place: "Pretoria",
      },
      {
        photo: "waterfront-selfie",
        alt: "Two friends taking a selfie with Table Mountain behind them",
        title: "New friends, new city",
        text: "Small-group outings to markets, beaches and museums help students meet people quickly.",
        place: "Weekends",
      },
      {
        photo: "taal-monument",
        alt: "The Afrikaans Language Monument above Paarl",
        title: "Learning on the road",
        text: "Study tours built around a learning brief, with history, language and landscape along the way.",
        place: "Paarl",
      },
      {
        photo: "joburg-skyline",
        alt: "The Johannesburg skyline at dusk",
        title: "Conferences and research stays",
        text: "Transfers, a good place to stay near the venue, and a few well-chosen evenings out.",
        place: "Johannesburg",
      },
      {
        photo: "cape-town-panorama",
        alt: "Cape Town and Table Bay seen from above at sunset",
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
        photo: "city-devils-peak",
        alt: "Cape Town's city centre below Devil's Peak at sunrise",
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
    tagline: "Wellness, romance and rest.",
    cardText:
      "Wellness, romance and rest. Spa days in the Winelands, a honeymoon on the Garden Route, or a week in the Drakensberg with nothing planned. You move less and stay longer, so there's time to slow down.",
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
        photo: "mountain-lake",
        alt: "Mountains reflected in a still lake",
        title: "Still water, slow mornings",
        text: "Paddle out early, while the water is flat and the valley is quiet.",
        place: "In the mountains",
      },
      {
        photo: "canopy-walkway",
        alt: "A curved wooden walkway through the treetops",
        title: "A walk in the canopy",
        text: "The garden's treetop walkway, with the mountain behind. Go early, before the day warms up.",
        place: "Kirstenbosch, Cape Town",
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
        photo: "cave-arch",
        alt: "A walker standing in a rock arch looking out at the mountains",
        title: "Time to look",
        text: "Short walks to quiet places, at your pace, with a picnic if you'd like one.",
        place: "Walks with a view",
      },
      {
        photo: "bourkes-luck",
        alt: "Rock pools carved by the river at Bourke's Luck Potholes",
        title: "Water and stone",
        text: "Swirling river water has carved these pools over thousands of years.",
        place: "Blyde River Canyon",
      },
      {
        photo: "white-cove",
        alt: "A white sand cove between rocks and clear water",
        title: "A beach to yourselves",
        text: "Long beaches and small coves with almost nobody on them. Walk until the sun goes down.",
        place: "On the coast",
      },
      {
        photo: "rock-stream",
        alt: "Fresh water running over rocks to the sea",
        title: "Fresh air, slow days",
        text: "Coastal stays where the evening walk is the main event and dinner is whatever came in that day.",
        place: "Where the river meets the sea",
      },
      {
        photo: "valley-haze",
        alt: "A green valley below mountains in soft haze",
        title: "Room to breathe",
        text: "Farm stays and small lodges in the valleys, with long views and nothing on the schedule.",
        place: "Country stays",
      },
    ],
  },
];
