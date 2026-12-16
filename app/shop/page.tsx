"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Nav from "@/app/components/Nav";
import Footer from "@/app/components/Footer";
import { REGION_TABS, filterByRegion } from "@/app/lib/coverRegions";

// ── Illustrated cover templates ───────────────────────────────────────────
interface IllustratedCover {
  id: string;
  name: string;
  src: string;
}

const ILLUSTRATED_COVERS: IllustratedCover[] = [
  { id: "espagne",   name: "Espagne",   src: "/covers/espagne-v2.png" },
  { id: "montenegro",  name: "Monténégro",  src: "/covers/Montenegro.png" },
  { id: "angleterre",  name: "Angleterre",  src: "/covers/angleterre.png" },
  { id: "japon-fuji",  name: "Japon",       src: "/covers/japon-fuji.png" },
  { id: "portugal",    name: "Portugal",    src: "/covers/portugal.png" },
  { id: "namibie-sans-tente", name: "Namibie",    src: "/covers/namibie-sans-tente.png" },
  { id: "italie-vespa", name: "Italie",     src: "/covers/italie-vespa.png" },
  { id: "thailande",   name: "Thaïlande",   src: "/covers/thailande.png" },
  { id: "vietnam",     name: "Vietnam",     src: "/covers/vietnam.png" },
  { id: "grece",       name: "Grèce",       src: "/covers/grece.png" },
  { id: "mexique-vert",     name: "Mexique",     src: "/covers/mexique-vert.png" },
  { id: "egypte",      name: "Égypte",      src: "/covers/egypte.png" },
  { id: "pays-bas",    name: "Pays-Bas",    src: "/covers/pays-bas.png" },
  { id: "maroc-riad", name: "Maroc", src: "/covers/maroc-riad.png" },
  { id: "islande-v2", name: "Islande", src: "/covers/islande-v2.png" },
  { id: "croatie-v2", name: "Croatie", src: "/covers/croatie-v2.png" },
  { id: "perou-v2", name: "Pérou", src: "/covers/perou-v2.png" },
  { id: "inde-v2", name: "Inde", src: "/covers/inde-v2.png" },
  { id: "bali-v2", name: "Bali", src: "/covers/bali-v2.png" },
  { id: "new-york-v2", name: "New York", src: "/covers/new-york-v2.png" },
  { id: "ecosse-v2", name: "Écosse", src: "/covers/ecosse-v2.png" },
  { id: "turquie-v2", name: "Turquie", src: "/covers/turquie-v2.png" },
  { id: "cuba-v2", name: "Cuba", src: "/covers/cuba-v2.png" },
  { id: "canada-orignal", name: "Canada", src: "/covers/canada-orignal.png" },
  { id: "australie-kangourou", name: "Australie", src: "/covers/australie-kangourou.png" },
  { id: "irlande-pub", name: "Irlande", src: "/covers/irlande-pub.png" },
  { id: "norvege", name: "Norvège", src: "/covers/norvege.png" },
  { id: "suisse", name: "Suisse", src: "/covers/suisse.png" },
  { id: "chine", name: "Chine", src: "/covers/chine.png" },
  { id: "coree", name: "Corée du Sud", src: "/covers/coree.png" },
  { id: "kenya", name: "Kenya", src: "/covers/kenya.png" },
  { id: "senegal", name: "Sénégal", src: "/covers/senegal.png" },
  { id: "costa-rica", name: "Costa Rica", src: "/covers/costa-rica.png" },
  { id: "sri-lanka", name: "Sri Lanka", src: "/covers/sri-lanka.png" },
  { id: "tahiti", name: "Tahiti", src: "/covers/tahiti.png" },
  { id: "madagascar", name: "Madagascar", src: "/covers/madagascar.png" },
  { id: "france", name: "France", src: "/covers/france.png" },
  { id: "etats-unis", name: "États-Unis", src: "/covers/etats-unis.png" },
  { id: "allemagne-v2", name: "Allemagne", src: "/covers/allemagne-v2.png" },
  { id: "belgique-v2", name: "Belgique", src: "/covers/belgique-v2.png" },
  { id: "autriche", name: "Autriche", src: "/covers/autriche.png" },
  { id: "suede", name: "Suède", src: "/covers/suede.png" },
  { id: "finlande", name: "Finlande", src: "/covers/finlande.png" },
  { id: "malte", name: "Malte", src: "/covers/malte.png" },
  { id: "tunisie", name: "Tunisie", src: "/covers/tunisie.png" },
  { id: "jordanie", name: "Jordanie", src: "/covers/jordanie.png" },
  { id: "afrique-du-sud", name: "Afrique du Sud", src: "/covers/afrique-du-sud.png" },
  { id: "tanzanie", name: "Tanzanie", src: "/covers/tanzanie.png" },
  { id: "maurice", name: "Île Maurice", src: "/covers/maurice.png" },
  { id: "reunion", name: "La Réunion", src: "/covers/reunion.png" },
  { id: "martinique", name: "Martinique", src: "/covers/martinique.png" },
  { id: "maldives", name: "Maldives", src: "/covers/maldives.png" },
  { id: "cambodge", name: "Cambodge", src: "/covers/cambodge.png" },
  { id: "philippines", name: "Philippines", src: "/covers/philippines.png" },
  { id: "nouvelle-zelande", name: "Nouvelle-Zélande", src: "/covers/nouvelle-zelande.png" },
  { id: "colombie-v2", name: "Colombie", src: "/covers/colombie-v2.png" },
  { id: "paris-v2", name: "Paris", src: "/covers/paris-v2.png" },
  { id: "londres", name: "Londres", src: "/covers/londres.png" },
  { id: "corse", name: "Corse", src: "/covers/corse.png" },
  { id: "bretagne", name: "Bretagne", src: "/covers/bretagne.png" },
  { id: "provence-v2", name: "Provence", src: "/covers/provence-v2.png" },
  { id: "alpes", name: "Alpes", src: "/covers/alpes.png" },
  { id: "danemark", name: "Danemark", src: "/covers/danemark.png" },
  { id: "pologne", name: "Pologne", src: "/covers/pologne.png" },
  { id: "hongrie", name: "Hongrie", src: "/covers/hongrie.png" },
  { id: "slovenie", name: "Slovénie", src: "/covers/slovenie.png" },
  { id: "sicile", name: "Sicile", src: "/covers/sicile.png" },
  { id: "laos", name: "Laos", src: "/covers/laos.png" },
  { id: "nepal", name: "Népal", src: "/covers/nepal.png" },
  { id: "chili", name: "Chili", src: "/covers/chili.png" },
  { id: "guatemala", name: "Guatemala", src: "/covers/guatemala.png" },
  { id: "equateur", name: "Équateur", src: "/covers/equateur.png" },
  { id: "guadeloupe", name: "Guadeloupe", src: "/covers/guadeloupe.png" },
  { id: "nouvelle-caledonie", name: "Nouvelle-Calédonie", src: "/covers/nouvelle-caledonie.png" },
  { id: "prague", name: "Prague", src: "/covers/prague.png" },
  { id: "lisbonne", name: "Lisbonne", src: "/covers/lisbonne.png" },
  { id: "venise", name: "Venise", src: "/covers/venise.png" },
  { id: "seville", name: "Séville", src: "/covers/seville.png" },
  { id: "ouzbekistan", name: "Ouzbékistan", src: "/covers/ouzbekistan.png" },
  { id: "mongolie", name: "Mongolie", src: "/covers/mongolie.png" },
  { id: "armenie", name: "Arménie", src: "/covers/armenie.png" },
  { id: "bolivie", name: "Bolivie", src: "/covers/bolivie.png" },
  { id: "panama", name: "Panama", src: "/covers/panama.png" },
  { id: "cap-vert", name: "Cap-Vert", src: "/covers/cap-vert.png" },
  { id: "jamaique", name: "Jamaïque", src: "/covers/jamaique.png" },
  { id: "seychelles", name: "Seychelles", src: "/covers/seychelles.png" },
  { id: "hawai", name: "Hawaï", src: "/covers/hawai.png" },
  { id: "georgie", name: "Géorgie", src: "/covers/georgie.png" },
  { id: "roumanie", name: "Roumanie", src: "/covers/roumanie.png" },
  { id: "albanie", name: "Albanie", src: "/covers/albanie.png" },
  { id: "kyoto", name: "Kyoto", src: "/covers/kyoto.png" },
  { id: "berlin2", name: "Berlin", src: "/covers/berlin2.png" },
  { id: "marrakech3", name: "Marrakech", src: "/covers/marrakech3.png" },
  { id: "rio", name: "Rio", src: "/covers/rio.png" },
  { id: "los-angeles", name: "Los Angeles", src: "/covers/los-angeles.png" },
  { id: "florence", name: "Florence", src: "/covers/florence.png" },
  { id: "naples", name: "Naples", src: "/covers/naples.png" },
  { id: "budapest", name: "Budapest", src: "/covers/budapest.png" },
  { id: "bruxelles", name: "Bruxelles", src: "/covers/bruxelles.png" },
  { id: "bruges", name: "Bruges", src: "/covers/bruges.png" },
  { id: "oman", name: "Oman", src: "/covers/oman.png" },
  { id: "zanzibar", name: "Zanzibar", src: "/covers/zanzibar.png" },
  { id: "botswana", name: "Botswana", src: "/covers/botswana.png" },
  { id: "taiwan", name: "Taïwan", src: "/covers/taiwan.png" },
  { id: "malaisie", name: "Malaisie", src: "/covers/malaisie.png" },
  { id: "uruguay", name: "Uruguay", src: "/covers/uruguay.png" },
  { id: "republique-dominicaine", name: "République dominicaine", src: "/covers/republique-dominicaine.png" },
  { id: "fidji", name: "Fidji", src: "/covers/fidji.png" },
  { id: "bulgarie", name: "Bulgarie", src: "/covers/bulgarie.png" },
  { id: "estonie", name: "Estonie", src: "/covers/estonie.png" },
  { id: "quebec", name: "Québec", src: "/covers/quebec.png" },
  { id: "hong-kong", name: "Hong Kong", src: "/covers/hong-kong.png" },
  { id: "marseille", name: "Marseille", src: "/covers/marseille.png" },
  { id: "nice", name: "Nice", src: "/covers/nice.png" },
  { id: "bordeaux", name: "Bordeaux", src: "/covers/bordeaux.png" },
  { id: "lyon", name: "Lyon", src: "/covers/lyon.png" },
  { id: "san-francisco", name: "San Francisco", src: "/covers/san-francisco.png" },
  { id: "miami2", name: "Miami", src: "/covers/miami2.png" },
  { id: "etats-unis-v3", name: "États-Unis", src: "/covers/etats-unis-v3.png" },
  { id: "japon-v3", name: "Japon", src: "/covers/japon-v3.png" },
  { id: "grece-v3", name: "Grèce", src: "/covers/grece-v3.png" },
  { id: "espagne-v3", name: "Espagne", src: "/covers/espagne-v3.png" },
  { id: "italie-v3", name: "Italie", src: "/covers/italie-v3.png" },
  { id: "mexique-v4", name: "Mexique", src: "/covers/mexique-v4.png" },
  { id: "bresil-v3", name: "Brésil", src: "/covers/bresil-v3.png" },
  { id: "portugal-v3", name: "Portugal", src: "/covers/portugal-v3.png" },
  { id: "thailande-v3", name: "Thaïlande", src: "/covers/thailande-v3.png" },
  { id: "inde-v3", name: "Inde", src: "/covers/inde-v3.png" },
  { id: "maroc-v3", name: "Maroc", src: "/covers/maroc-v3.png" },
  { id: "canada-v3", name: "Canada", src: "/covers/canada-v3.png" },
  { id: "australie-v3", name: "Australie", src: "/covers/australie-v3.png" },
  { id: "islande-v3", name: "Islande", src: "/covers/islande-v3.png" },
  { id: "perou-v3", name: "Pérou", src: "/covers/perou-v3.png" },
  { id: "egypte-v2", name: "Égypte", src: "/covers/egypte-v2.png" },
  { id: "vietnam-v2", name: "Vietnam", src: "/covers/vietnam-v2.png" },
  { id: "paris-v3", name: "Paris", src: "/covers/paris-v3.png" },
  { id: "new-york-v3", name: "New York", src: "/covers/new-york-v3.png" },
  { id: "londres-v2", name: "Londres", src: "/covers/londres-v2.png" },
  { id: "irlande-v3", name: "Irlande", src: "/covers/irlande-v3.png" },
  { id: "ecosse-v3", name: "Écosse", src: "/covers/ecosse-v3.png" },
  { id: "suisse-v2", name: "Suisse", src: "/covers/suisse-v2.png" },
  { id: "norvege-v2", name: "Norvège", src: "/covers/norvege-v2.png" },
  { id: "croatie-v3", name: "Croatie", src: "/covers/croatie-v3.png" },
  { id: "turquie-v3", name: "Turquie", src: "/covers/turquie-v3.png" },
  { id: "chine-v2", name: "Chine", src: "/covers/chine-v2.png" },
  { id: "coree-v2", name: "Corée du Sud", src: "/covers/coree-v2.png" },
  { id: "kenya-v2", name: "Kenya", src: "/covers/kenya-v2.png" },
  { id: "suede-v2", name: "Suède", src: "/covers/suede-v2.png" },
  { id: "argentine-2", name: "Argentine", src: "/covers/argentine-2.png" },
  { id: "colombie-v3", name: "Colombie", src: "/covers/colombie-v3.png" },
  { id: "cuba-v3", name: "Cuba", src: "/covers/cuba-v3.png" },
  { id: "nouvelle-zelande-v2", name: "Nouvelle-Zélande", src: "/covers/nouvelle-zelande-v2.png" },
  { id: "tokyo-v2", name: "Tokyo", src: "/covers/tokyo-v2.png" },
  { id: "rome-v2", name: "Rome", src: "/covers/rome-v2.png" },
  { id: "amsterdam-v2", name: "Amsterdam", src: "/covers/amsterdam-v2.png" },
  { id: "barcelone-v2", name: "Barcelone", src: "/covers/barcelone-v2.png" },
  { id: "venise-v2", name: "Venise", src: "/covers/venise-v2.png" },
  { id: "lisbonne-v2", name: "Lisbonne", src: "/covers/lisbonne-v2.png" },
  { id: "rome", name: "Rome", src: "/covers/rome.png" },
  { id: "barcelone", name: "Barcelone", src: "/covers/barcelone.png" },
  { id: "amsterdam", name: "Amsterdam", src: "/covers/amsterdam.png" },
  { id: "bangkok", name: "Bangkok", src: "/covers/bangkok.png" },
  { id: "dubai", name: "Dubaï", src: "/covers/dubai.png" },
  { id: "singapour", name: "Singapour", src: "/covers/singapour.png" },
  { id: "istanbul-v2", name: "Istanbul", src: "/covers/istanbul-v2.png" },
  { id: "tokyo", name: "Tokyo", src: "/covers/tokyo.png" },
  { id: "brazil",    name: "Brésil",    src: "/covers/bresil.png" },
  { id: "argentine-1", name: "Argentine",  src: "/covers/argentine.png" },
];

export default function ShopPage() {
  const [selectedCoverId, setSelectedCoverId] = useState("espagne");
  const [openAccordion, setOpenAccordion] = useState<string | null>(null);
  const [coverTab, setCoverTab] = useState<string>("Populaires");
  const tabCovers = filterByRegion(ILLUSTRATED_COVERS, coverTab);

  const cover = ILLUSTRATED_COVERS.find(c => c.id === selectedCoverId)!;

  return (
    <main className="min-h-screen bg-white text-slate-900">
      <Nav />

      <section className="mx-auto max-w-6xl px-6 py-12 sm:py-20">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">

          {/* ── Left: visual ── */}
          <div className="flex flex-col gap-5">
            <div className="book3d-scene mx-auto w-full max-w-[340px]">
              <div className="book3d" style={{ aspectRatio: "210/297" }}>
                {/* Quatrième de couverture (derrière) */}
                <div className="book3d-face book3d-back" />
                {/* Pile de pages crème (épaisseur du livre) */}
                {Array.from({ length: 18 }).map((_, i) => (
                  <div
                    key={i}
                    className="book3d-page"
                    style={{
                      transform: `translateZ(${(i + 1) * 1.2}px)`,
                      background: i % 2 ? "#efe7d6" : "#e3d9c2",
                    }}
                  />
                ))}
                {/* Dos / reliure */}
                <div className="book3d-spine" />
                {/* Couverture (devant) */}
                <div className="book3d-face book3d-cover">
                  <Image src={cover.src} alt={cover.name} fill sizes="700px" loading="eager" fetchPriority="high" className="object-cover" style={{ objectPosition: "right center", transform: "scale(1.14)" }} />
                  {/* Ombre du pli côté reliure */}
                  <div className="absolute inset-y-0 left-0 w-3" style={{ background: "linear-gradient(to right, rgba(0,0,0,0.35), transparent)" }} />
                </div>
              </div>
            </div>

            <div>
              <p className="mb-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">Couvertures illustrées</p>
              <div className="mb-3 flex gap-1.5 overflow-x-auto pb-1">
                {REGION_TABS.filter(t => filterByRegion(ILLUSTRATED_COVERS, t).length > 0).map(t => (
                  <button
                    key={t}
                    onClick={() => setCoverTab(t)}
                    className={`shrink-0 rounded-full border px-3 py-1 text-xs font-medium transition ${
                      coverTab === t ? "border-slate-900 bg-slate-900 text-white" : "border-gray-200 bg-white text-slate-600 hover:border-slate-400"
                    }`}
                  >
                    {t === "Toutes" ? `Toutes (${ILLUSTRATED_COVERS.length})` : t}
                  </button>
                ))}
              </div>
              <div className="grid grid-cols-4 gap-2 sm:grid-cols-7">
                {tabCovers.map(c => (
                  <button
                    key={c.id}
                    onClick={() => setSelectedCoverId(c.id)}
                    title={c.name}
                    className={`relative overflow-hidden rounded-md transition-all ${
                      selectedCoverId === c.id
                        ? "ring-2 ring-slate-900 ring-offset-2 scale-105"
                        : "hover:ring-1 hover:ring-slate-300 hover:ring-offset-1"
                    }`}
                    style={{ aspectRatio: "210/297" }}
                  >
                    <Image src={c.src} alt={c.name} fill sizes="(max-width: 639px) 160px, (max-width: 1023px) 270px, 140px" className="object-cover" style={{ objectPosition: "right center", transform: "scale(1.14)" }} />
                  </button>
                ))}
              </div>
              <p className="mt-3 text-center text-[11px] text-slate-400">
                De nouvelles couvertures chaque mois
              </p>
            </div>
          </div>

          {/* ── Right: product info ── */}
          <div className="flex flex-col gap-6">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">L&apos;Instantané</p>
              <h1 className="mt-2 font-[family-name:var(--font-playfair)] text-3xl text-slate-900 sm:text-4xl">
                Album Photo Premium
              </h1>
              <div className="mt-3 flex items-center gap-3 flex-wrap">
                <span className="inline-flex items-center gap-1 rounded-full bg-green-50 px-2.5 py-1 text-xs font-medium text-green-700">✓ Imprimé en Europe</span>
                <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-600">🔒 Paiement sécurisé</span>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-slate-500">
                Format 21×28 cm · Papier photo 170g/m² · Couverture rigide · De 32 à 200 pages
              </p>
            </div>

            {/* Price */}
            <div className="rounded-2xl border border-gray-200 bg-[#f8f7f4] p-6">
              <div className="flex items-baseline gap-2">
                <span className="font-[family-name:var(--font-playfair)] text-4xl font-bold text-slate-900">44 €</span>
                <span className="text-sm font-medium text-emerald-600">livraison offerte</span>
              </div>
              <p className="mt-2 text-xs text-slate-500">32 pages incluses · 0,50 € par page supplémentaire</p>
              <ul className="mt-4 space-y-2 text-sm text-slate-600">
                <li className="flex items-center gap-2"><span className="text-green-500">✓</span>Livre imprimé finition premium</li>
                <li className="flex items-center gap-2"><span className="text-green-500">✓</span>Papier satiné 170g/m²</li>
                <li className="flex items-center gap-2"><span className="text-green-500">✓</span>Couverture rigide personnalisée</li>
                <li className="flex items-center gap-2"><span className="text-green-500">✓</span>Livraison suivie offerte</li>
              </ul>
            </div>

            {/* Template indicator */}
            <div>
              <p className="mb-2.5 text-sm font-medium text-slate-700">Couverture sélectionnée</p>
              <div className="flex items-center gap-3 rounded-xl border border-gray-200 px-4 py-3">
                <div className="relative h-11 w-8 shrink-0 overflow-hidden rounded" style={{ border: "1px solid rgba(0,0,0,0.07)" }}>
                  <Image src={cover.src} alt={cover.name} fill sizes="64px" className="object-cover" style={{ objectPosition: "right center", transform: "scale(1.14)" }} />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-slate-900">{cover.name}</p>
                  <p className="text-xs text-slate-400">Personnalisable dans l&apos;éditeur</p>
                </div>
                <button
                  onClick={() => document.querySelector<HTMLElement>(".grid-cols-7")?.scrollIntoView({ behavior: "smooth", block: "center" })}
                  className="text-xs font-medium text-slate-500 underline underline-offset-2 hover:text-slate-900 transition"
                >
                  Changer
                </button>
              </div>
            </div>

            {/* CTA */}
            <Link
              href="/create"
              className="inline-flex w-full items-center justify-center rounded-full bg-slate-900 py-4 text-sm font-semibold text-white transition hover:bg-slate-700"
            >
              Créer mon album — 44 € →
            </Link>

            {/* Trust */}
            <div className="flex flex-wrap justify-center gap-x-5 gap-y-1.5 text-xs text-slate-400">
              <span>🔒 Paiement sécurisé Stripe</span>
              <span>↩️ Réimprimé ou remboursé</span>
              <span>📦 Livraison offerte</span>
            </div>

            {/* Accordions */}
            <div className="divide-y divide-gray-100 rounded-2xl border border-gray-100">
              {[
                {
                  key: "format",
                  title: "Format & Qualité",
                  content: "Album au format A4 (21 × 28 cm), papier photo satiné 170g/m², couverture rigide personnalisée. De 32 à 200 pages selon le nombre de photos.",
                },
                {
                  key: "livraison",
                  title: "Livraison & Retours",
                  content: "Livraison suivie offerte en France, Belgique, Suisse et Luxembourg (supplément pour Monaco), sous 7 à 12 jours ouvrés. Garantie Album Parfait : défaut, colis abîmé ou rendu différent de l'aperçu → réimprimé ou remboursé, au choix, pendant 30 jours. Une photo suffit, rien à renvoyer.",
                },
              ].map(item => (
                <div key={item.key}>
                  <button
                    onClick={() => setOpenAccordion(openAccordion === item.key ? null : item.key)}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition hover:bg-[#f8f7f4]"
                    aria-expanded={openAccordion === item.key}
                  >
                    <span className="text-sm font-medium text-slate-900">{item.title}</span>
                    <span className={`text-lg text-slate-400 transition-transform duration-200 ${openAccordion === item.key ? "rotate-45" : ""}`}>+</span>
                  </button>
                  {openAccordion === item.key && (
                    <div className="px-5 pb-5 pt-1 text-sm leading-relaxed text-slate-500">{item.content}</div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Founder promise ─────────────────────────────────────────── */}
      <section className="bg-[#f8f7f4] py-16">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <span className="mb-4 inline-flex items-center gap-2 rounded-full bg-white px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-500 shadow-sm">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" /> Promesse fondateur
          </span>
          <h2 className="font-[family-name:var(--font-playfair)] text-2xl italic text-slate-900 sm:text-3xl">
            Si l&apos;album n&apos;est pas parfait, on le réimprime ou on te rembourse.
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-sm leading-relaxed text-slate-600">
            On lance L&apos;Instantané avec une obsession : la qualité du livre. Si à la réception un défaut t&apos;a échappé ou que le rendu ne correspond pas à l&apos;aperçu validé, tu as 30 jours pour nous le signaler : on le réimprime ou on te rembourse, au choix. Une photo suffit, rien à renvoyer.
          </p>
          <div className="mt-8 grid gap-3 sm:grid-cols-3">
            {[
              { v: "100 %", l: "Aperçu avant achat" },
              { v: "7–12 j", l: "Livraison France" },
              { v: "30 j",  l: "Réimprimé ou remboursé" },
            ].map(s => (
              <div key={s.l} className="rounded-2xl border border-gray-200 bg-white px-3 py-4">
                <p className="font-[family-name:var(--font-playfair)] text-xl font-bold text-slate-900">{s.v}</p>
                <p className="mt-1 text-[11px] uppercase tracking-wider text-slate-400">{s.l}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
