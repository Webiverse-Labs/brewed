export const NAV_LINKS = [
  { id: "discover", label: "Discover", href: "#discover" },
  { id: "explore-map", label: "Explore Map", href: "#explore-map" },
  { id: "visit-log", label: "Visit Log", href: "#visit-log" },
  { id: "how-it-works", label: "How it works", href: "#how-it-works" },
];

export const HERO_VISIT_LOGS = [
  {
    id: "solstice",
    shortDate: "DEC 10",
    timestamp: "Today · 9:15 AM",
    cafeName: "Solstice Coffee",
    shortName: "Solstice Coffee",
    subtitle: "Roastery & Slow Bar",
    location: "Tala, North Caloocan",
    shortMeta: "5.0 · Tala",
    rating: "5.0",
    highlightOrder: "Oat Cortado",
    highlightTone: "amber",
    orders: ["Iced Oat Cortado", "Almond Croissant"],
    note: '"Silky oat cortado with toasted almond croissant by the sunny corner window. Quiet playlist and fast pour."',
    authorInitial: "M",
    authorName: "Margot Reyes",
    authorMeta: "14 visits logged",
    defaultSaved: true,
  },
  {
    id: "ssoluz",
    shortDate: "NOV 28",
    timestamp: "Nov 28 · 3:40 PM",
    cafeName: "Ssoluz Cafe & Studio",
    shortName: "Ssoluz Cafe",
    subtitle: "Cafe & Studio",
    location: "Bagumbong Rd, Caloocan",
    shortMeta: "4.6 · Caloocan",
    rating: "4.6",
    highlightOrder: "Oat Flat White",
    highlightTone: "amber",
    orders: ["Oat Flat White", "V60 Single Origin"],
    note: '"Bright citrus notes on the pour-over bar and calm minimalist seating with plenty of natural light."',
    authorInitial: "M",
    authorName: "Margot Reyes",
    authorMeta: "14 visits logged",
    defaultSaved: true,
  },
  {
    id: "lucias",
    shortDate: "NOV 30",
    timestamp: "Nov 30 · 10:20 AM",
    cafeName: "Lucia's Kitchen & Cafe",
    shortName: "Lucia's Cafe",
    subtitle: "Kitchen & Bake",
    location: "Noah's Square, Bagumbong",
    shortMeta: "4.8 · Bagumbong",
    rating: "4.8",
    highlightOrder: "Matcha & Brioche",
    highlightTone: "slate",
    orders: ["Matcha Latte", "Brioche & Filter"],
    note: '"Warm flaky brioche straight from the oven paired with a clean hand-whisked ceremonial matcha."',
    authorInitial: "M",
    authorName: "Margot Reyes",
    authorMeta: "14 visits logged",
    defaultSaved: false,
  },
];

export const CURATED_CAFES = [
  {
    id: "solstice",
    name: "Solstice Coffee",
    tag: "Slow Bar",
    location: "Tala, North Caloocan",
    ratingText: "5.0 (42)",
    signature: "Oat Cortado",
    defaultSaved: true,
  },
  {
    id: "lucias",
    name: "Lucia's Kitchen & Cafe",
    tag: "Kitchen & Bake",
    location: "Noah's Square, Bagumbong",
    ratingText: "4.8 (31)",
    signature: "Brioche & Filter",
    defaultSaved: false,
  },
  {
    id: "ssoluz",
    name: "Ssoluz Cafe & Studio",
    tag: "Cafe & Studio",
    location: "Bagumbong Rd, Caloocan",
    ratingText: "4.6 (19)",
    signature: "V60 Single Origin",
    defaultSaved: true,
  },
  {
    id: "francisco",
    name: "Francisco Coffee",
    tag: "Espresso Bar",
    location: "Saranay Rd, Metro Manila",
    ratingText: "4.7 (27)",
    signature: "Double Ristretto",
    defaultSaved: false,
  },
];

export const MAP_PINS = [
  {
    id: "solstice",
    label: "Solstice Coffee",
    name: "Solstice Coffee",
    meta: "5.0 beans · 0.4 km away",
    positionClass: "left-1/2 top-[96px] -translate-x-1/2",
  },
  {
    id: "lucias",
    label: "Lucia's",
    name: "Lucia's Kitchen & Cafe",
    meta: "4.8 beans · 0.9 km away",
    positionClass: "left-[14%] top-[56px]",
  },
  {
    id: "ssoluz",
    label: "Ssoluz",
    name: "Ssoluz Cafe & Studio",
    meta: "4.6 beans · 1.2 km away",
    positionClass: "right-[10%] top-[112px]",
  },
];

export const RECEIPT_MODES = {
  cafe: {
    title: "SOLSTICE COFFEE",
    meta: "DEC 10 · 09:15 AM · #0412",
    chips: ["Iced Oat Cortado", "Almond Croissant"],
    items: [
      { id: "cortado", label: "1× Iced Oat Cortado", price: 185, chip: "Iced Oat Cortado" },
      { id: "croissant", label: "1× Almond Croissant", price: 145, chip: "Almond Croissant" },
      { id: "v60", label: "1× V60 Ethiopia", price: 210, chip: null },
    ],
  },
  home: {
    title: "HOME BREW BAR",
    meta: "DEC 10 · 07:45 AM · #0411",
    chips: ["V60 Ethiopia", "18g · 93°C"],
    items: [
      { id: "beans", label: "18g Ethiopia Guji", price: 95, chip: "V60 Ethiopia" },
      { id: "oat", label: "120ml Barista Oat", price: 45, chip: "18g · 93°C" },
      { id: "filter", label: "1× Hario 02 Paper", price: 10, chip: null },
    ],
  },
};

export const SAVED_TRAIL_ITEMS = [
  {
    id: "solstice",
    name: "Solstice Coffee",
    meta: "Tala, North Caloocan · 5.0 beans",
  },
  {
    id: "lucias",
    name: "Lucia's Kitchen & Cafe",
    meta: "Noah's Square, Bagumbong · 4.8 beans",
  },
  {
    id: "ssoluz",
    name: "Ssoluz Cafe & Studio",
    meta: "Bagumbong Rd, Caloocan · 4.6 beans",
  },
];
