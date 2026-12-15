/** Where the pins sit, as [lon, lat]. Mumbai is home; the rest are continents with profiles. */
export const GLOBE_PLACES = {
  home: { label: "Mumbai", lonlat: [72.88, 19.07] },
  asia: { label: "Asia", lonlat: [104, 34] },
  europe: { label: "Europe", lonlat: [12, 49] },
  northAmerica: { label: "North America", lonlat: [-100, 41] },
  southAmerica: { label: "South America", lonlat: [-60, -14] },
  africa: { label: "Africa", lonlat: [20, 4] },
  oceania: { label: "Oceania", lonlat: [134, -25] },
} as const;
