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
  { id: "italie-vespa", name: "Italie",     src: "/covers/italie-vespa.png" },
  { id: "thailande",   name: "Thaïlande",   src: "/covers/thailande.png" },
  { id: "vietnam",     name: "Vietnam",     src: "/covers/vietnam.png" },
  { id: "grece",       name: "Grèce",       src: "/covers/grece.png" },
  { id: "mexique-vert",     name: "Mexique",     src: "/covers/mexique-vert.png" },
  { id: "egypte",      name: "Égypte",      src: "/covers/egypte.png" },
  { id: "pays-bas",    name: "Pays-Bas",    src: "/covers/pays-bas.png" },
  { id: "brazil",      name: "Brésil",      src: "/covers/bresil.png" },
  { id: "argentine-1", name: "Argentine",   src: "/covers/argentine.png" },
];
