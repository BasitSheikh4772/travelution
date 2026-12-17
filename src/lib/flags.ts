/** ISO country codes by slug, used to show a flag on visa / insurance cards. */
const CODES: Record<string, string> = {
  algeria: "dz", australia: "au", austria: "at", bahrain: "bh", belgium: "be", brazil: "br", brunei: "bn", bulgaria: "bg",
  canada: "ca", china: "cn", cyprus: "cy", dubai: "ae", uae: "ae", egypt: "eg", france: "fr", germany: "de", indonesia: "id",
  ireland: "ie", italy: "it", japan: "jp", kenya: "ke", malaysia: "my", morocco: "ma", poland: "pl", schengen: "eu",
  singapore: "sg", "south-africa": "za", "south-korea": "kr", spain: "es", thailand: "th", turkey: "tr", turkiye: "tr",
  uk: "gb", "united-kingdom": "gb", usa: "us", "united-states": "us", ukraine: "ua", azerbaijan: "az",
  greece: "gr", switzerland: "ch", netherlands: "nl", portugal: "pt", sweden: "se", norway: "no", denmark: "dk", finland: "fi",
  "saudi-arabia": "sa", qatar: "qa", oman: "om", kuwait: "kw", jordan: "jo", maldives: "mv", "sri-lanka": "lk", nepal: "np",
  vietnam: "vn", philippines: "ph", russia: "ru", georgia: "ge", "new-zealand": "nz", mexico: "mx", tanzania: "tz", nigeria: "ng",
};

const slugify = (v: string) => v.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/\(.*?\)/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

/** Flag image URL for a slug or country name, or null when unknown. */
export function flagUrl(key: string, width: 80 | 160 | 320 | 640 = 160): string | null {
  const s = slugify(key);
  const code = CODES[s] ?? CODES[s.split("-")[0]];
  return code ? `https://flagcdn.com/w${width}/${code}.png` : null;
}
