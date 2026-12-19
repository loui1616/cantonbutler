export const placeSections = [
  { id: "districts", title: "Districts" },
  { id: "historic-places", title: "Historic places" },
  { id: "food", title: "Food" },
  { id: "culture", title: "Culture" },
  { id: "souvenirs", title: "Souvenirs" },
  { id: "events", title: "Events" },
  { id: "shopping", title: "Shopping" },
  { id: "museums", title: "Museums" },
  { id: "hotels", title: "Hotels" },
  { id: "hospitals", title: "Hospitals" },
] as const;

export type PlaceSectionTitle = (typeof placeSections)[number]["title"];
