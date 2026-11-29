/** Locations drawn on the home-page globe. Stored (as JSON) in the content key `home.globe.data`. */
export type GlobePlace = { name: string; lat: number; lng: number };
export type GlobeData = { hub: GlobePlace; places: GlobePlace[] };

export const DEFAULT_GLOBE: GlobeData = {
  hub: { name: "Karachi", lat: 24.86, lng: 67.01 },
  places: [
    { name: "Dubai", lat: 25.2, lng: 55.27 },
    { name: "Istanbul", lat: 41.01, lng: 28.97 },
    { name: "Baku", lat: 40.41, lng: 49.87 },
    { name: "Maldives", lat: 4.17, lng: 73.51 },
    { name: "Makkah", lat: 21.42, lng: 39.83 },
  ],
};
export const DEFAULT_GLOBE_JSON = JSON.stringify(DEFAULT_GLOBE);
export const MAX_GLOBE_PLACES = 40;

const place = (v: unknown): GlobePlace | null => {
  const p = v as Partial<GlobePlace> | null;
  const lat = Number(p?.lat), lng = Number(p?.lng);
  const name = String(p?.name ?? "").trim().slice(0, 40);
  if (!name || !Number.isFinite(lat) || !Number.isFinite(lng) || Math.abs(lat) > 90 || Math.abs(lng) > 180) return null;
  return { name, lat, lng };
};

/** Safe parse: bad / empty data falls back to the defaults. */
export function parseGlobe(json: string | undefined): GlobeData {
  try {
    const raw = JSON.parse(json || "") as { hub?: unknown; places?: unknown[] };
    const hub = place(raw.hub) ?? DEFAULT_GLOBE.hub;
    const places = (Array.isArray(raw.places) ? raw.places : []).map(place).filter((p): p is GlobePlace => !!p).slice(0, MAX_GLOBE_PLACES);
    return { hub, places };
  } catch {
    return DEFAULT_GLOBE;
  }
}

/** Popular cities so the admin never has to look up coordinates: [name, latitude, longitude]. */
export const CITIES: [string, number, number][] = [
  ["Karachi", 24.86, 67.01], ["Lahore", 31.55, 74.34], ["Islamabad", 33.68, 73.05], ["Peshawar", 34.01, 71.58], ["Quetta", 30.18, 66.99], ["Multan", 30.2, 71.47], ["Faisalabad", 31.42, 73.08],
  ["Skardu", 35.3, 75.63], ["Gilgit", 35.92, 74.31], ["Hunza", 36.32, 74.65], ["Swat", 35.22, 72.43], ["Murree", 33.91, 73.39], ["Naran", 34.9, 73.65], ["Muzaffarabad", 34.37, 73.47],
  ["Makkah", 21.42, 39.83], ["Madinah", 24.47, 39.61], ["Jeddah", 21.49, 39.19], ["Riyadh", 24.71, 46.68],
  ["Dubai", 25.2, 55.27], ["Abu Dhabi", 24.45, 54.38], ["Sharjah", 25.35, 55.42], ["Doha", 25.29, 51.53], ["Muscat", 23.59, 58.41], ["Kuwait City", 29.38, 47.99], ["Manama", 26.23, 50.59],
  ["Istanbul", 41.01, 28.97], ["Ankara", 39.93, 32.86], ["Antalya", 36.9, 30.7], ["Cappadocia", 38.64, 34.83], ["Trabzon", 41.0, 39.72],
  ["Baku", 40.41, 49.87], ["Tbilisi", 41.72, 44.79], ["Tashkent", 41.3, 69.24], ["Samarkand", 39.65, 66.96], ["Almaty", 43.24, 76.89], ["Bishkek", 42.87, 74.59],
  ["Maldives", 4.17, 73.51], ["Colombo", 6.93, 79.86], ["Kathmandu", 27.72, 85.32], ["Dhaka", 23.81, 90.41], ["Delhi", 28.61, 77.21],
  ["Bangkok", 13.76, 100.5], ["Phuket", 7.88, 98.39], ["Kuala Lumpur", 3.14, 101.69], ["Langkawi", 6.35, 99.8], ["Singapore", 1.35, 103.82], ["Bali", -8.41, 115.19], ["Jakarta", -6.2, 106.85],
  ["Hanoi", 21.03, 105.85], ["Ho Chi Minh City", 10.82, 106.63], ["Hong Kong", 22.32, 114.17], ["Tokyo", 35.68, 139.69], ["Seoul", 37.57, 126.98], ["Beijing", 39.9, 116.4], ["Shanghai", 31.23, 121.47], ["Manila", 14.6, 120.98],
  ["Tehran", 35.69, 51.39], ["Mashhad", 36.3, 59.6], ["Baghdad", 33.31, 44.36], ["Najaf", 32.0, 44.34], ["Karbala", 32.62, 44.02], ["Amman", 31.95, 35.93], ["Jerusalem", 31.77, 35.21],
  ["Cairo", 30.04, 31.24], ["Casablanca", 33.57, -7.59], ["Marrakech", 31.63, -8.01], ["Tunis", 36.8, 10.18], ["Zanzibar", -6.16, 39.2], ["Nairobi", -1.29, 36.82], ["Cape Town", -33.92, 18.42], ["Mauritius", -20.16, 57.5], ["Seychelles", -4.62, 55.45],
  ["London", 51.51, -0.13], ["Manchester", 53.48, -2.24], ["Birmingham", 52.49, -1.89], ["Paris", 48.86, 2.35], ["Amsterdam", 52.37, 4.9], ["Brussels", 50.85, 4.35], ["Frankfurt", 50.11, 8.68], ["Berlin", 52.52, 13.4], ["Munich", 48.14, 11.58],
  ["Zurich", 47.38, 8.54], ["Vienna", 48.21, 16.37], ["Rome", 41.9, 12.5], ["Milan", 45.46, 9.19], ["Venice", 45.44, 12.32], ["Barcelona", 41.39, 2.17], ["Madrid", 40.42, -3.7], ["Lisbon", 38.72, -9.14], ["Athens", 37.98, 23.73],
  ["Prague", 50.08, 14.44], ["Budapest", 47.5, 19.04], ["Oslo", 59.91, 10.75], ["Stockholm", 59.33, 18.07], ["Copenhagen", 55.68, 12.57], ["Helsinki", 60.17, 24.94], ["Moscow", 55.76, 37.62], ["Sarajevo", 43.86, 18.41],
  ["New York", 40.71, -74.01], ["Toronto", 43.65, -79.38], ["Los Angeles", 34.05, -118.24], ["Chicago", 41.88, -87.63], ["Houston", 29.76, -95.37], ["Washington DC", 38.91, -77.04], ["Vancouver", 49.28, -123.12], ["Mexico City", 19.43, -99.13], ["São Paulo", -23.55, -46.63],
  ["Sydney", -33.87, 151.21], ["Melbourne", -37.81, 144.96], ["Auckland", -36.85, 174.76],
];
