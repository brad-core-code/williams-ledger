export type SectionId = "town" | "business" | "route66" | "trails" | "sports" | "opinion";

export type Article = {
  slug: string;
  section: SectionId;
  title: string;
  dek: string;
  body: string[];
  place: string;
  lat: number;
  lng: number;
  author: string;
  authorKey?: string;
  date: string;
  image?: string;
  imageAlt: string;
  caption: string;
  pull?: string;
};

export type PlacePin = {
  id: string;
  name: string;
  detail: string;
  lat: number;
  lng: number;
};

export type EventItem = {
  id: string;
  start: string;
  title: string;
  place: string;
  lat: number;
  lng: number;
};

export const editionDate = "2026-12-07T08:00:00-07:00";

export const sectionOrder: SectionId[] = [
  "town",
  "business",
  "route66",
  "trails",
  "sports",
  "opinion",
];

export const sectionLabelKey: Record<SectionId, string> = {
  town: "sectionTown",
  business: "sectionBusiness",
  route66: "sectionRoute66",
  trails: "sectionTrails",
  sports: "sectionSports",
  opinion: "sectionOpinion",
};

export function isSection(value: string): value is SectionId {
  return (sectionOrder as string[]).includes(value);
}

export const articles: Article[] = [
  {
    slug: "route-66-weekends",
    section: "route66",
    title: "Railroad Avenue keeps the lights on after the canyon rush",
    dek: "Merchants along the historic couplet voted to stretch weekend music and slow car crawls into January, hoping winter visitors treat Williams as the stop, not the exit.",
    place: "Historic Route 66, Railroad Avenue",
    lat: 35.24985,
    lng: -112.1902,
    author: "Mara Ellison",
    date: "2026-12-06T18:00:00-07:00",
    image: "/photos/route66.jpg",
    imageAlt:
      "A winter afternoon on a small high-desert main street, with a dark vintage sedan under a cream gas-station canopy and pines on the ridge.",
    caption: "The couplet stays open. The season is what they are voting to extend.",
    body: [
      "The last big leaf-peeping weekend is gone, but the speakers on Railroad Avenue are not. Merchants voted this week to keep the Saturday evening classic-car loop and the sidewalk sets through the middle of January, a month when the town used to fold up between holiday trains.",
      "The bet is simple. People already drove this far. If the street looks closed, they sleep closer to Flagstaff. If it looks awake, they stay for pie and a second night. The downtown association is pooling for two extra bands and a heater program for the outdoor tables.",
      "City staff said the plan does not need a new permit so long as the stages stay on private frontage and the street itself stays open to traffic. The first January date is the Saturday after New Year’s. Snow on the sidewalks, not the calendar, is what usually ends it.",
    ],
  },
  {
    slug: "railway-holiday",
    section: "trails",
    title: "Morning trains to the rim are booked through the holiday week",
    dek: "The railway is adding coaches on three December departures after the morning run sold out. The ride is still a day trip, not a hotel room.",
    place: "Grand Canyon Railway Depot",
    lat: 35.251958,
    lng: -112.191515,
    author: "Jonah Begay",
    date: "2026-12-05T16:00:00-07:00",
    image: "/photos/railway.jpg",
    imageAlt:
      "A dark green vintage passenger train waiting beside a wooden mountain depot, with travelers in coats on a gravel platform.",
    caption: "The depot platform is the front door of a day trip, not a night in the park.",
    body: [
      "The depot platform smells like coal smoke and coffee again. Grand Canyon Railway said Friday that reserved seats on the morning departure are spoken for from December 20 through January 1, and that three of those days will run with an extra coach set borrowed from the weekend rotation.",
      "The ride is still about two hours and fifteen minutes each way, with the layover at the South Rim. Passengers are being told to check the park’s own alerts before they board. Lodging inside the park has been tight, and the train does not turn a sold-out seat into a room.",
      "Hotel clerks along Grand Canyon Boulevard said the sellout is already changing how people use the town. Families who miss the dawn departure are booking the later return and spending the extra night on Route 66. A handful of dome seats remain on midweek trains before the 20th.",
    ],
  },
  {
    slug: "forest-roads",
    section: "trails",
    title: "The mountain roads close at the first storm that sticks",
    dek: "Kaibab crews expect to shut the upper Bill Williams Mountain routes if this week’s snow is more than a dusting. The pretty view from town is not a promise.",
    place: "Bill Williams Mountain, Kaibab National Forest",
    lat: 35.2168,
    lng: -112.2084,
    author: "Priya Nandakumar",
    date: "2026-12-07T07:30:00-07:00",
    image: "/photos/forest.jpg",
    imageAlt:
      "A narrow forest road through tall ponderosa pines, with a light dusting of snow in the shade and dry needles in the sun.",
    caption: "Shade holds the ice. The crown of the road can still look dry.",
    body: [
      "A dry November left the upper roads looking open from town. They are not a promise. The Kaibab National Forest office said Monday that the first storm leaving more than a couple of inches on the shaded switchbacks will close the Bill Williams Mountain routes to ordinary cars, the same call crews make every winter.",
      "Last year the closure arrived before Christmas and stayed into March. This year the ground is still patchy, ice in the ruts and dry dirt on the crowns. That mix is what sends visitors into the ditch, not the deep snow they can already see. Rangers asked drivers to turn around at the signed gate rather than going up to look.",
      "Cataract Lake, lower and closer to town, stays the easier walk. The shoreline path was firm Sunday morning, with a skin of ice on the shaded coves. The visitor center on Railroad Avenue is handing out the one-page winter road sheet, updated when the gate actually drops.",
    ],
  },
  {
    slug: "council-parking",
    section: "town",
    title: "Council will argue winter parking before the next snow",
    dek: "A trial would lift two-hour limits on three side streets on mornings the train is full, and end the experiment automatically in January.",
    place: "Williams City Hall",
    lat: 35.24822,
    lng: -112.19105,
    author: "Luis Ortega",
    date: "2026-12-06T12:00:00-07:00",
    imageAlt: "",
    caption: "",
    body: [
      "The argument is small and it happens every December: where a visitor may leave a car when the platform and Railroad Avenue are both full. Tuesday’s council agenda includes a trial that would lift two-hour parking on three side streets on mornings the railway runs at capacity, from December 18 through January 4.",
      "Residents on those streets have asked the city not to trade their curb for a tourist lot. The draft tries to split the difference. The suspension would end at 2 p.m., driveways stay blocked with cones the city already owns, and the trial dies unless the council renews it.",
      "Staff counted cars on two sold-out November mornings and found the municipal lot east of the depot full by 9:10, with drivers circling into the neighborhoods. The meeting is 5:30 p.m. at City Hall. Public comment is first.",
    ],
  },
  {
    slug: "bears-winter",
    section: "trails",
    title: "The bears are slowing down, not vanishing for the winter",
    dek: "Keepers at the drive-through park say December guests should expect fewer animals on the road and more of them bedded in the timber.",
    place: "Bearizona Wildlife Park",
    lat: 35.257079,
    lng: -112.155415,
    author: "Helen Cho",
    date: "2026-12-04T15:00:00-07:00",
    image: "/photos/bears.jpg",
    imageAlt:
      "A black bear walking between ponderosa trunks on tawny winter grass, seen from a distance.",
    caption: "A quiet meadow is not an empty one. The park is asking cars to keep the crawl.",
    body: [
      "The black bears at Bearizona do not read the same winter as a storybook. Keepers said this week that the animals are eating less and moving less, but most are still visible in the timber on cold mornings, napping in shallow day beds rather than disappearing for months.",
      "That changes the drive. Summer visitors complain the animals are too close to the road. December visitors sometimes think the habitat is empty and drive too fast. The park is asking cars to keep the posted crawl even when the first meadow looks quiet. Bison and deer remain the reliable sighting. Wolves are more often heard than seen once the wind picks up.",
      "The question at the gate is almost always whether the bears are hibernating yet. The short answer the staff give: not the way you mean, and not all at once. A storm that drops real snow will push more of them under the pines by afternoon.",
    ],
  },
  {
    slug: "vikings-hoops",
    section: "sports",
    title: "A loud gym, a short bench, and a home stand that matters",
    dek: "Williams opens a three-game home stretch Tuesday with more heart than height, and a crowd that already knows the rotations.",
    place: "Williams High School",
    lat: 35.2446257,
    lng: -112.1932758,
    author: "Chris Yazzie",
    date: "2026-12-06T21:00:00-07:00",
    image: "/photos/gym.jpg",
    imageAlt:
      "A small high-school gym at warmups, wooden bleachers filling with people in winter coats under warm overhead lights.",
    caption: "The foyer never quite heats up in December. The bleachers do.",
    body: [
      "The Williams High gym sounds bigger than it is. Tuesday’s tip is the first of three home games in eight days, and the bleachers were already spoken for by Sunday night in the way a town of a few thousand speaks for them: group texts, not tickets.",
      "Coach Dana Ruiz said the rotation is honest. Eight players can give real minutes, and two of them are freshmen who will learn the press in public. She does not intend to hide the short bench, or let it become the excuse.",
      "The student section is painting the east rail this afternoon. Admission is the usual few dollars at the door, with the booster club selling coffee because the foyer never quite heats up. Tip is 7 p.m. If the mountain roads ice over, the school will post a delay before 3.",
    ],
  },
  {
    slug: "winter-market",
    section: "business",
    title: "The farm stand moves inside and shortens the week",
    dek: "Honey, squash, and a thinner produce list will be off Railroad Avenue three days a week until the ground thaws.",
    place: "Winter market, Railroad Avenue",
    lat: 35.2506,
    lng: -112.1896,
    author: "Benito Cruz",
    date: "2026-12-05T11:00:00-07:00",
    image: "/photos/market.jpg",
    imageAlt:
      "An indoor winter farm stand with crates of squash, jars of honey, bread, and apples on a worn wood counter.",
    caption: "The winter list is short on purpose. Tomatoes can wait.",
    body: [
      "By Saturday the crates will be indoors. The growers who have sold from the sidewalk table since June are taking a narrow storefront off Railroad Avenue, two doors from the visitor center, and cutting the schedule to Thursday, Friday, and Saturday.",
      "The reason is ordinary. Squash stores. Lettuce does not. Nobody wants to weigh honey with gloves on. The winter list is honey, winter squash, dried beans, a few crates of apples, and bread from the bakery that already closes at two.",
      "They are not pretending it is a summer market. The stand will post the week’s list on the door each Thursday morning, which is also when the first train crowd tends to wander west looking for coffee. The city permit for the indoor use runs through March.",
    ],
  },
  {
    slug: "opinion-gateway",
    section: "opinion",
    title: "A gateway town owes its visitors a paper they can read",
    dek: "The Ledger’s view: Williams lives on people who do not arrive speaking English, and the morning edition should meet them.",
    place: "The newsroom, Railroad Avenue",
    lat: 35.2499,
    lng: -112.191,
    author: "The Editorial Board",
    authorKey: "authorBoard",
    date: "2026-12-07T06:00:00-07:00",
    imageAlt: "",
    caption: "",
    pull: "A gateway that cannot be read is just an exit with nicer signs.",
    body: [
      "Stand on the depot platform any morning the train is full and count the languages. You will lose count before the whistle. Families step onto the same bricks, and for years the only thing this town handed them in their own language was a menu.",
      "That is a strange way to run the gateway to the Grand Canyon. The news that actually changes a day in Williams — a road closed on the mountain, a parking trial, a train that is sold out — is the news a visitor needs before a postcard. A shopkeeper needs it too, including the shopkeeper who reads the morning in Spanish and still gets the rumor secondhand.",
      "The reporting starts in English, because that is the newsroom we have. The promise is that the story you open will be the same story in the language you chose. If we are late, or clumsy, write to us. A gateway that cannot be read is just an exit with nicer signs.",
    ],
  },
];

export const places: PlacePin[] = [
  {
    id: "visitor",
    name: "Williams and Forest Service Visitor Center",
    detail: "Maps, the winter road sheet, and the hours desk. 200 West Railroad Avenue.",
    lat: 35.251062,
    lng: -112.188998,
  },
  {
    id: "monument",
    name: "Bill Williams Monument",
    detail: "The bronze of Old Bill, namesake of the town and the mountain.",
    lat: 35.24859,
    lng: -112.19572,
  },
  {
    id: "cataract",
    name: "Cataract Lake",
    detail: "The closer winter walk. Shaded coves ice over before the middle of the lake.",
    lat: 35.2504816,
    lng: -112.2166879,
  },
  {
    id: "petes",
    name: "Pete’s Route 66 Gas Station Museum",
    detail: "The east-end museum stop on the historic highway.",
    lat: 35.24945,
    lng: -112.1879,
  },
];

export const events: EventItem[] = [
  {
    id: "council",
    start: "2026-12-08T17:30:00-07:00",
    title: "Council hearing on winter parking",
    place: "Williams City Hall",
    lat: 35.24822,
    lng: -112.19105,
  },
  {
    id: "tipoff",
    start: "2026-12-08T19:00:00-07:00",
    title: "Vikings home opener",
    place: "Williams High School",
    lat: 35.2446257,
    lng: -112.1932758,
  },
  {
    id: "market",
    start: "2026-12-10T09:00:00-07:00",
    title: "Winter market opens indoors",
    place: "Railroad Avenue",
    lat: 35.2506,
    lng: -112.1896,
  },
  {
    id: "cars",
    start: "2026-12-12T16:00:00-07:00",
    title: "Classic-car loop on Railroad Avenue",
    place: "Historic Route 66",
    lat: 35.24985,
    lng: -112.1902,
  },
];

export const frontLayout = {
  lead: "route-66-weekends",
  photos: ["railway-holiday", "bears-winter", "winter-market"],
  rail: ["forest-roads", "council-parking", "vikings-hoops", "opinion-gateway"],
};

export function articleBySlug(slug: string) {
  return articles.find((article) => article.slug === slug);
}

export const townCenter = { lat: 35.2495, lng: -112.19 };
