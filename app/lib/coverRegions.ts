// Rangement des couvertures illustrées : onglet « Populaires » + onglets par région.
// Une couverture non listée ici n'apparaît que dans « Toutes » (et dans la recherche).

export const REGION_TABS = [
  "Populaires",
  "Europe",
  "Afrique & Moyen-Orient",
  "Asie",
  "Amériques",
  "Îles & Océanie",
  "Villes",
  "Toutes",
] as const;

export type RegionTab = (typeof REGION_TABS)[number];

// Couvertures mises en avant par défaut (ordre d'affichage).
export const POPULAR_COVER_IDS = [
  "france", "italie-vespa", "espagne", "grece", "portugal", "maroc-riad",
  "japon-fuji", "thailande", "etats-unis", "bali-v2", "islande-v2", "croatie-v2",
  "paris-v2", "new-york-v2", "tokyo", "londres",
];

const REGION_BY_ID: Record<string, RegionTab> = {
  // Europe
  "espagne": "Europe", "montenegro": "Europe", "angleterre": "Europe", "portugal": "Europe",
  "italie-vespa": "Europe", "grece": "Europe", "pays-bas": "Europe", "islande-v2": "Europe",
  "croatie-v2": "Europe", "ecosse-v2": "Europe", "turquie-v2": "Europe", "irlande-pub": "Europe",
  "norvege": "Europe", "suisse": "Europe", "france": "Europe", "allemagne-v2": "Europe",
  "belgique-v2": "Europe", "autriche": "Europe", "suede": "Europe", "finlande": "Europe",
  "malte": "Europe",
  // Afrique & Moyen-Orient
  "namibie-sans-tente": "Afrique & Moyen-Orient", "egypte": "Afrique & Moyen-Orient",
  "maroc-riad": "Afrique & Moyen-Orient", "kenya": "Afrique & Moyen-Orient",
  "senegal": "Afrique & Moyen-Orient", "tunisie": "Afrique & Moyen-Orient",
  "jordanie": "Afrique & Moyen-Orient", "afrique-du-sud": "Afrique & Moyen-Orient",
  "tanzanie": "Afrique & Moyen-Orient",
  // Asie
  "japon-fuji": "Asie", "thailande": "Asie", "vietnam": "Asie", "inde-v2": "Asie",
  "chine": "Asie", "coree": "Asie", "sri-lanka": "Asie", "cambodge": "Asie", "philippines": "Asie",
  // Amériques
  "brazil": "Amériques", "mexique-vert": "Amériques", "perou-v2": "Amériques",
  "cuba-v2": "Amériques", "canada-orignal": "Amériques", "costa-rica": "Amériques",
  "etats-unis": "Amériques", "colombie-v2": "Amériques", "argentine-1": "Amériques",
  // Îles & Océanie
  "bali-v2": "Îles & Océanie", "australie-kangourou": "Îles & Océanie", "tahiti": "Îles & Océanie",
  "madagascar": "Îles & Océanie", "maurice": "Îles & Océanie", "reunion": "Îles & Océanie",
  "martinique": "Îles & Océanie", "maldives": "Îles & Océanie", "nouvelle-zelande": "Îles & Océanie",
  // Villes
  "new-york-v2": "Villes", "paris-v2": "Villes", "londres": "Villes", "rome": "Villes",
  "barcelone": "Villes", "amsterdam": "Villes", "bangkok": "Villes", "dubai": "Villes",
  "singapour": "Villes", "istanbul-v2": "Villes", "tokyo": "Villes",
  // Lot 20 (déc. 2026)
  "corse": "Europe",
  "bretagne": "Europe",
  "provence-v2": "Europe",
  "alpes": "Europe",
  "danemark": "Europe",
  "pologne": "Europe",
  "hongrie": "Europe",
  "slovenie": "Europe",
  "sicile": "Europe",
  "laos": "Asie",
  "nepal": "Asie",
  "chili": "Amériques",
  "guatemala": "Amériques",
  "equateur": "Amériques",
  "guadeloupe": "Îles & Océanie",
  "nouvelle-caledonie": "Îles & Océanie",
  "prague": "Villes",
  "lisbonne": "Villes",
  "venise": "Villes",
  "seville": "Villes",
  "ouzbekistan": "Asie",
  "mongolie": "Asie",
  "armenie": "Asie",
  "bolivie": "Amériques",
  "panama": "Amériques",
  "cap-vert": "Îles & Océanie",
  "jamaique": "Îles & Océanie",
  "seychelles": "Îles & Océanie",
  "hawai": "Îles & Océanie",
  "georgie": "Europe",
  "roumanie": "Europe",
  "albanie": "Europe",
  "kyoto": "Villes",
  "berlin2": "Villes",
  "marrakech3": "Villes",
  "rio": "Villes",
  "los-angeles": "Villes",
  "florence": "Villes",
  "naples": "Villes",
  "budapest": "Villes",
  "bruxelles": "Villes",
  "bruges": "Villes",
  "oman": "Afrique & Moyen-Orient",
  "zanzibar": "Îles & Océanie",
  "botswana": "Afrique & Moyen-Orient",
  "taiwan": "Asie",
  "malaisie": "Asie",
  "uruguay": "Amériques",
  "republique-dominicaine": "Îles & Océanie",
  "fidji": "Îles & Océanie",
  "bulgarie": "Europe",
  "estonie": "Europe",
  "quebec": "Amériques",
  "hong-kong": "Villes",
  "marseille": "Villes",
  "nice": "Villes",
  "bordeaux": "Villes",
  "lyon": "Villes",
  "san-francisco": "Villes",
  "miami2": "Villes",
  "etats-unis-v3": "Amériques",
  "japon-v3": "Asie",
  "grece-v3": "Europe",
  "espagne-v3": "Europe",
  "italie-v3": "Europe",
  "mexique-v4": "Amériques",
  "bresil-v3": "Amériques",
  "portugal-v3": "Europe",
  "thailande-v3": "Asie",
  "inde-v3": "Asie",
  "maroc-v3": "Afrique & Moyen-Orient",
  "canada-v3": "Amériques",
  "australie-v3": "Îles & Océanie",
  "islande-v3": "Europe",
  "perou-v3": "Amériques",
  "egypte-v2": "Afrique & Moyen-Orient",
  "vietnam-v2": "Asie",
  "paris-v3": "Villes",
  "new-york-v3": "Villes",
  "londres-v2": "Villes",
  "irlande-v3": "Europe",
  "ecosse-v3": "Europe",
  "suisse-v2": "Europe",
  "norvege-v2": "Europe",
  "croatie-v3": "Europe",
  "turquie-v3": "Europe",
  "chine-v2": "Asie",
  "coree-v2": "Asie",
  "kenya-v2": "Afrique & Moyen-Orient",
  "suede-v2": "Europe",
  "argentine-2": "Amériques",
  "colombie-v3": "Amériques",
  "cuba-v3": "Amériques",
  "nouvelle-zelande-v2": "Îles & Océanie",
  "tokyo-v2": "Villes",
  "rome-v2": "Villes",
  "amsterdam-v2": "Villes",
  "barcelone-v2": "Villes",
  "venise-v2": "Villes",
  "lisbonne-v2": "Villes",
};

export function regionOf(id: string): RegionTab | undefined {
  return REGION_BY_ID[id];
}

/** Filtre une liste de couvertures selon l'onglet choisi (Populaires gardé dans l'ordre défini). */
export function filterByRegion<T extends { id: string }>(covers: T[], tab: string): T[] {
  if (tab === "Toutes" || tab === "Tous") return covers;
  if (tab === "Populaires") {
    const byId = new Map(covers.map(c => [c.id, c]));
    return POPULAR_COVER_IDS.map(id => byId.get(id)).filter((c): c is T => !!c);
  }
  return covers.filter(c => REGION_BY_ID[c.id] === tab);
}
