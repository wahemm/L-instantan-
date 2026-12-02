export interface Cover {
  id: string;
  name: string;
  src: string;
}

// Toutes les couvertures illustrées (source unique, réutilisée par le coverflow accueil)
export const ALL_COVERS: Cover[] = [
  { id: "espagne",     name: "Espagne",     src: "/covers/espagne-v2.png" },
  { id: "montenegro",  name: "Monténégro",  src: "/covers/Montenegro.png" },
  { id: "angleterre",  name: "Angleterre",  src: "/covers/angleterre.png" },
  { id: "japon-fuji",  name: "Japon",       src: "/covers/japon-fuji.png" },
  { id: "portugal",    name: "Portugal",    src: "/covers/portugal.png" },
  { id: "namibie-sable", name: "Namibie",    src: "/covers/namibie-sable.png" },
  { id: "namibie-corail", name: "Namibie",    src: "/covers/namibie-corail.png" },
  { id: "namibie-brique", name: "Namibie",    src: "/covers/namibie-brique.png" },
  { id: "namibie-bordeaux", name: "Namibie",    src: "/covers/namibie-bordeaux.png" },
  { id: "italie-vespa", name: "Italie",     src: "/covers/italie-vespa.png" },
  { id: "thailande",   name: "Thaïlande",   src: "/covers/thailande.png" },
  { id: "vietnam",     name: "Vietnam",     src: "/covers/vietnam.png" },
  { id: "grece",       name: "Grèce",       src: "/covers/grece.png" },
  { id: "mexique-vert",     name: "Mexique",     src: "/covers/mexique-vert.png" },
  { id: "egypte",      name: "Égypte",      src: "/covers/egypte.png" },
  { id: "pays-bas",    name: "Pays-Bas",    src: "/covers/pays-bas.png" },
  { id: "maroc-riad", name: "Maroc", src: "/covers/maroc-riad.png" },
  { id: "islande-macareux", name: "Islande", src: "/covers/islande-macareux.png" },
  { id: "croatie-dubrovnik", name: "Croatie", src: "/covers/croatie-dubrovnik.png" },
  { id: "perou-lama", name: "Pérou", src: "/covers/perou-lama.png" },
  { id: "inde-taj-mahal", name: "Inde", src: "/covers/inde-taj-mahal.png" },
  { id: "bali-temple", name: "Bali", src: "/covers/bali-temple.png" },
  { id: "new-york", name: "New York", src: "/covers/new-york.png" },
  { id: "ecosse-highland", name: "Écosse", src: "/covers/ecosse-highland.png" },
  { id: "turquie-cappadoce", name: "Turquie", src: "/covers/turquie-cappadoce.png" },
  { id: "cuba-havane", name: "Cuba", src: "/covers/cuba-havane.png" },
  { id: "canada-orignal", name: "Canada", src: "/covers/canada-orignal.png" },
  { id: "australie-kangourou", name: "Australie", src: "/covers/australie-kangourou.png" },
  { id: "irlande-pub", name: "Irlande", src: "/covers/irlande-pub.png" },
  { id: "brazil",      name: "Brésil",      src: "/covers/bresil.png" },
  { id: "argentine-1", name: "Argentine",   src: "/covers/argentine.png" },
];
