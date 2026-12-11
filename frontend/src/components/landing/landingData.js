export const NAV_LINKS = [
  { id: "discover", label: "Discover", href: "#discover" },
  { id: "curated", label: "Cafés", href: "#curated" },
  { id: "how-it-works", label: "How it works", href: "#how-it-works" },
];

export const HERO_VISIT_LOGS = [
  {
    id: "solstice",
    shortDate: "Today",
    timestamp: "Today · 9:15 AM",
    cafeName: "Solstice Coffee",
    shortName: "Solstice Coffee",
    subtitle: "Roastery & Slow Bar",
    area: "Tala, North Caloocan",
    shortMeta: "5.0 · Tala",
    rating: 5,
    highlightOrder: "Oat Cortado",
    orders: [
      { name: "Iced Oat Cortado", rating: 5 },
      { name: "Almond Croissant", rating: 5 },
    ],
    note: "Silky oat cortado with a warm toasted almond croissant by the sunny corner window. Quiet playlist and fast pour.",
    authorName: "Margot Chen",
    authorMeta: "14 visits logged",
    defaultSaved: true,
  },
  {
    id: "ssoluz",
    shortDate: "Nov 28",
    timestamp: "Nov 28 · 3:40 PM",
    cafeName: "Ssoluz Cafe & Studio",
    shortName: "Ssoluz Cafe",
    subtitle: "Cafe & Studio",
    area: "Bagumbong Rd, Caloocan",
    shortMeta: "4.6 · Caloocan",
    rating: 4.6,
    highlightOrder: "Oat Flat White",
    orders: [
      { name: "Oat Flat White", rating: 5 },
      { name: "V60 Single Origin", rating: 4 },
    ],
    note: "Bright citrus notes on the pour-over bar and calm minimalist seating with plenty of natural light.",
    authorName: "Margot Chen",
    authorMeta: "14 visits logged",
    defaultSaved: true,
  },
  {
    id: "lucias",
    shortDate: "Nov 30",
    timestamp: "Nov 30 · 10:20 AM",
    cafeName: "Lucia's Kitchen & Cafe",
    shortName: "Lucia's Cafe",
    subtitle: "Kitchen & Bake",
    area: "Noah's Square, Bagumbong",
    shortMeta: "4.8 · Bagumbong",
    rating: 4.8,
    highlightOrder: "Matcha & Brioche",
    orders: [
      { name: "Matcha Latte", rating: 5 },
      { name: "Brioche & Filter", rating: 5 },
    ],
    note: "Warm flaky brioche straight from the oven paired with a clean hand-whisked ceremonial matcha.",
    authorName: "Margot Chen",
    authorMeta: "14 visits logged",
    defaultSaved: false,
  },
];

export const FALLBACK_CURATED_CAFES = [
  {
    id: "solstice",
    name: "Solstice Coffee",
    tags: ["Slow Bar"],
    area: "Tala, North Caloocan",
    description: "Warm neighborhood slow bar known for silky oat cortados and quiet morning pours.",
    rating: 5.0,
    visits: 42,
    signature: "Oat Cortado",
    defaultSaved: true,
  },
  {
    id: "lucias",
    name: "Lucia's Kitchen & Cafe",
    tags: ["Kitchen & Bake"],
    area: "Noah's Square, Bagumbong",
    description: "Cozy bakehouse and café pairing freshly baked brioche with clean filter coffee.",
    rating: 4.8,
    visits: 31,
    signature: "Brioche & Filter",
    defaultSaved: false,
  },
  {
    id: "ssoluz",
    name: "Ssoluz Cafe & Studio",
    tags: ["Cafe & Studio"],
    area: "Bagumbong Rd, Caloocan",
    description: "Sunlit minimalist coffee studio serving bright single-origin V60s and flat whites.",
    rating: 4.6,
    visits: 19,
    signature: "V60 Single Origin",
    defaultSaved: true,
  },
  {
    id: "francisco",
    name: "Francisco Coffee",
    tags: ["Espresso Bar"],
    area: "Saranay Rd, Metro Manila",
    description: "Laid-back espresso bar pulling syrupy double ristrettos and iced lattes all day.",
    rating: 4.7,
    visits: 27,
    signature: "Double Ristretto",
    defaultSaved: false,
  },
];

export const MAP_PINS = [
  {
    id: "solstice",
    label: "Solstice Coffee",
    name: "Solstice Coffee",
    area: "Tala, North Caloocan",
    rating: 5.0,
    distance: "0.4 km away",
    positionClass: "left-1/2 top-[38%] -translate-x-1/2",
  },
  {
    id: "lucias",
    label: "Lucia's",
    name: "Lucia's Kitchen & Cafe",
    area: "Noah's Square, Bagumbong",
    rating: 4.8,
    distance: "0.9 km away",
    positionClass: "left-[16%] top-[22%]",
  },
  {
    id: "ssoluz",
    label: "Ssoluz",
    name: "Ssoluz Cafe & Studio",
    area: "Bagumbong Rd, Caloocan",
    rating: 4.6,
    distance: "1.2 km away",
    positionClass: "right-[12%] top-[46%]",
  },
];

export const LOG_PREVIEW_ENTRIES = {
  review: {
    cafeName: "Solstice Coffee",
    date: "Today · Public Review",
    note: "Balanced espresso pull with sweet oat microfoam. Sunny window counter has great morning light.",
    items: [
      { name: "Iced Oat Cortado", rating: 5 },
      { name: "Almond Croissant", rating: 5 },
    ],
  },
  diary: {
    cafeName: "Solstice Coffee",
    date: "Today · Private Diary",
    note: "Came here to finish reading before noon. Note to self: ask for the Ethiopian single-origin pour-over next time.",
    items: [
      { name: "V60 Ethiopia", rating: 5 },
      { name: "Butter Kouign-Amann", rating: 4 },
    ],
  },
};

export const SAVED_TRAIL_ITEMS = [
  {
    id: "solstice",
    name: "Solstice Coffee",
    area: "Tala, North Caloocan",
    rating: 5.0,
  },
  {
    id: "lucias",
    name: "Lucia's Kitchen & Cafe",
    area: "Noah's Square, Bagumbong",
    rating: 4.8,
  },
  {
    id: "ssoluz",
    name: "Ssoluz Cafe & Studio",
    area: "Bagumbong Rd, Caloocan",
    rating: 4.6,
  },
];
