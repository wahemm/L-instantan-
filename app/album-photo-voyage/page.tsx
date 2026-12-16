import type { Metadata } from "next";
import Nav from "@/app/components/Nav";
import Footer from "@/app/components/Footer";
import Link from "next/link";
import Image from "next/image";

export const metadata: Metadata = {
  title: "Album photo voyage personnalisé",
  description: "Crée ton album photo voyage sur-mesure. Couvertures Italie, Japon, Mexique, Grèce, Vietnam… Imprimé en France, livré en 7-12 jours. 44 €, livraison offerte.",
  alternates: { canonical: "/album-photo-voyage" },
  openGraph: {
    title: "Album photo voyage personnalisé",
    description: "L'album photo de tes plus beaux voyages, imprimé avec soin. Des couvertures illustrées par destination, et de nouvelles chaque mois.",
    images: ["/covers/espagne-v2.png"],
  },
};

const DESTINATIONS = [
  { name: "Italie", src: "/covers/italie-vespa.png" },
  { name: "Espagne", src: "/covers/espagne-v2.png" },
  { name: "Japon", src: "/covers/japon-fuji.png" },
  { name: "Portugal", src: "/covers/portugal.png" },
  { name: "Angleterre", src: "/covers/angleterre.png" },
  { name: "Brésil", src: "/covers/bresil.png" },
  { name: "Argentine", src: "/covers/argentine.png" },
  { name: "Monténégro", src: "/covers/Montenegro.png" },
  { name: "Namibie", src: "/covers/namibie-sans-tente.png" },
  { name: "Thaïlande", src: "/covers/thailande.png" },
  { name: "Vietnam", src: "/covers/vietnam.png" },
  { name: "Grèce", src: "/covers/grece.png" },
  { name: "Mexique", src: "/covers/mexique-vert.png" },
  { name: "Égypte", src: "/covers/egypte.png" },
  { name: "Pays-Bas", src: "/covers/pays-bas.png" },
  { name: "Maroc", src: "/covers/maroc-riad.png" },
  { name: "Islande", src: "/covers/islande-v2.png" },
  { name: "Croatie", src: "/covers/croatie-v2.png" },
  { name: "Pérou", src: "/covers/perou-v2.png" },
  { name: "Inde", src: "/covers/inde-v2.png" },
  { name: "Bali", src: "/covers/bali-v2.png" },
  { name: "New York", src: "/covers/new-york-v2.png" },
  { name: "Écosse", src: "/covers/ecosse-v2.png" },
  { name: "Turquie", src: "/covers/turquie-v2.png" },
  { name: "Cuba", src: "/covers/cuba-v2.png" },
  { name: "Canada", src: "/covers/canada-orignal.png" },
  { name: "Australie", src: "/covers/australie-kangourou.png" },
  { name: "Irlande", src: "/covers/irlande-pub.png" },
  { name: "Norvège", src: "/covers/norvege.png" },
  { name: "Suisse", src: "/covers/suisse.png" },
  { name: "Chine", src: "/covers/chine.png" },
  { name: "Corée du Sud", src: "/covers/coree.png" },
  { name: "Kenya", src: "/covers/kenya.png" },
  { name: "Sénégal", src: "/covers/senegal.png" },
  { name: "Costa Rica", src: "/covers/costa-rica.png" },
  { name: "Sri Lanka", src: "/covers/sri-lanka.png" },
  { name: "Tahiti", src: "/covers/tahiti.png" },
  { name: "Madagascar", src: "/covers/madagascar.png" },
  { name: "France", src: "/covers/france.png" },
  { name: "États-Unis", src: "/covers/etats-unis.png" },
  { name: "Allemagne", src: "/covers/allemagne-v2.png" },
  { name: "Belgique", src: "/covers/belgique-v2.png" },
  { name: "Autriche", src: "/covers/autriche.png" },
  { name: "Suède", src: "/covers/suede.png" },
  { name: "Finlande", src: "/covers/finlande.png" },
  { name: "Malte", src: "/covers/malte.png" },
  { name: "Tunisie", src: "/covers/tunisie.png" },
  { name: "Jordanie", src: "/covers/jordanie.png" },
  { name: "Afrique du Sud", src: "/covers/afrique-du-sud.png" },
  { name: "Tanzanie", src: "/covers/tanzanie.png" },
  { name: "Île Maurice", src: "/covers/maurice.png" },
  { name: "La Réunion", src: "/covers/reunion.png" },
  { name: "Martinique", src: "/covers/martinique.png" },
  { name: "Maldives", src: "/covers/maldives.png" },
  { name: "Cambodge", src: "/covers/cambodge.png" },
  { name: "Philippines", src: "/covers/philippines.png" },
  { name: "Nouvelle-Zélande", src: "/covers/nouvelle-zelande.png" },
  { name: "Colombie", src: "/covers/colombie-v2.png" },
  { name: "Paris", src: "/covers/paris-v2.png" },
  { name: "Londres", src: "/covers/londres.png" },
  { name: "Corse", src: "/covers/corse.png" },
  { name: "Bretagne", src: "/covers/bretagne.png" },
  { name: "Provence", src: "/covers/provence-v2.png" },
  { name: "Alpes", src: "/covers/alpes.png" },
  { name: "Danemark", src: "/covers/danemark.png" },
  { name: "Pologne", src: "/covers/pologne.png" },
  { name: "Hongrie", src: "/covers/hongrie.png" },
  { name: "Slovénie", src: "/covers/slovenie.png" },
  { name: "Sicile", src: "/covers/sicile.png" },
  { name: "Laos", src: "/covers/laos.png" },
  { name: "Népal", src: "/covers/nepal.png" },
  { name: "Chili", src: "/covers/chili.png" },
  { name: "Guatemala", src: "/covers/guatemala.png" },
  { name: "Équateur", src: "/covers/equateur.png" },
  { name: "Guadeloupe", src: "/covers/guadeloupe.png" },
  { name: "Nouvelle-Calédonie", src: "/covers/nouvelle-caledonie.png" },
  { name: "Prague", src: "/covers/prague.png" },
  { name: "Lisbonne", src: "/covers/lisbonne.png" },
  { name: "Venise", src: "/covers/venise.png" },
  { name: "Séville", src: "/covers/seville.png" },
  { name: "Ouzbékistan", src: "/covers/ouzbekistan.png" },
  { name: "Mongolie", src: "/covers/mongolie.png" },
  { name: "Arménie", src: "/covers/armenie.png" },
  { name: "Bolivie", src: "/covers/bolivie.png" },
  { name: "Panama", src: "/covers/panama.png" },
  { name: "Cap-Vert", src: "/covers/cap-vert.png" },
  { name: "Jamaïque", src: "/covers/jamaique.png" },
  { name: "Seychelles", src: "/covers/seychelles.png" },
  { name: "Hawaï", src: "/covers/hawai.png" },
  { name: "Géorgie", src: "/covers/georgie.png" },
  { name: "Roumanie", src: "/covers/roumanie.png" },
  { name: "Albanie", src: "/covers/albanie.png" },
  { name: "Kyoto", src: "/covers/kyoto.png" },
  { name: "Berlin", src: "/covers/berlin2.png" },
  { name: "Marrakech", src: "/covers/marrakech3.png" },
  { name: "Rio", src: "/covers/rio.png" },
  { name: "Los Angeles", src: "/covers/los-angeles.png" },
  { name: "Florence", src: "/covers/florence.png" },
  { name: "Naples", src: "/covers/naples.png" },
  { name: "Budapest", src: "/covers/budapest.png" },
  { name: "Bruxelles", src: "/covers/bruxelles.png" },
  { name: "Bruges", src: "/covers/bruges.png" },
  { name: "Oman", src: "/covers/oman.png" },
  { name: "Zanzibar", src: "/covers/zanzibar.png" },
  { name: "Botswana", src: "/covers/botswana.png" },
  { name: "Taïwan", src: "/covers/taiwan.png" },
  { name: "Malaisie", src: "/covers/malaisie.png" },
  { name: "Uruguay", src: "/covers/uruguay.png" },
  { name: "République dominicaine", src: "/covers/republique-dominicaine.png" },
  { name: "Fidji", src: "/covers/fidji.png" },
  { name: "Bulgarie", src: "/covers/bulgarie.png" },
  { name: "Estonie", src: "/covers/estonie.png" },
  { name: "Québec", src: "/covers/quebec.png" },
  { name: "Hong Kong", src: "/covers/hong-kong.png" },
  { name: "Marseille", src: "/covers/marseille.png" },
  { name: "Nice", src: "/covers/nice.png" },
  { name: "Bordeaux", src: "/covers/bordeaux.png" },
  { name: "Lyon", src: "/covers/lyon.png" },
  { name: "San Francisco", src: "/covers/san-francisco.png" },
  { name: "Miami", src: "/covers/miami2.png" },
  { name: "États-Unis", src: "/covers/etats-unis-v3.png" },
  { name: "Japon", src: "/covers/japon-v3.png" },
  { name: "Grèce", src: "/covers/grece-v3.png" },
  { name: "Espagne", src: "/covers/espagne-v3.png" },
  { name: "Italie", src: "/covers/italie-v3.png" },
  { name: "Mexique", src: "/covers/mexique-v4.png" },
  { name: "Brésil", src: "/covers/bresil-v3.png" },
  { name: "Portugal", src: "/covers/portugal-v3.png" },
  { name: "Thaïlande", src: "/covers/thailande-v3.png" },
  { name: "Inde", src: "/covers/inde-v3.png" },
  { name: "Maroc", src: "/covers/maroc-v3.png" },
  { name: "Canada", src: "/covers/canada-v3.png" },
  { name: "Australie", src: "/covers/australie-v3.png" },
  { name: "Islande", src: "/covers/islande-v3.png" },
  { name: "Pérou", src: "/covers/perou-v3.png" },
  { name: "Égypte", src: "/covers/egypte-v2.png" },
  { name: "Vietnam", src: "/covers/vietnam-v2.png" },
  { name: "Paris", src: "/covers/paris-v3.png" },
  { name: "New York", src: "/covers/new-york-v3.png" },
  { name: "Londres", src: "/covers/londres-v2.png" },
  { name: "Irlande", src: "/covers/irlande-v3.png" },
  { name: "Écosse", src: "/covers/ecosse-v3.png" },
  { name: "Suisse", src: "/covers/suisse-v2.png" },
  { name: "Norvège", src: "/covers/norvege-v2.png" },
  { name: "Croatie", src: "/covers/croatie-v3.png" },
  { name: "Turquie", src: "/covers/turquie-v3.png" },
  { name: "Chine", src: "/covers/chine-v2.png" },
  { name: "Corée du Sud", src: "/covers/coree-v2.png" },
  { name: "Kenya", src: "/covers/kenya-v2.png" },
  { name: "Suède", src: "/covers/suede-v2.png" },
  { name: "Argentine", src: "/covers/argentine-2.png" },
  { name: "Colombie", src: "/covers/colombie-v3.png" },
  { name: "Cuba", src: "/covers/cuba-v3.png" },
  { name: "Nouvelle-Zélande", src: "/covers/nouvelle-zelande-v2.png" },
  { name: "Tokyo", src: "/covers/tokyo-v2.png" },
  { name: "Rome", src: "/covers/rome-v2.png" },
  { name: "Amsterdam", src: "/covers/amsterdam-v2.png" },
  { name: "Barcelone", src: "/covers/barcelone-v2.png" },
  { name: "Venise", src: "/covers/venise-v2.png" },
  { name: "Lisbonne", src: "/covers/lisbonne-v2.png" },
  { name: "Rome", src: "/covers/rome.png" },
  { name: "Barcelone", src: "/covers/barcelone.png" },
  { name: "Amsterdam", src: "/covers/amsterdam.png" },
  { name: "Bangkok", src: "/covers/bangkok.png" },
  { name: "Dubaï", src: "/covers/dubai.png" },
  { name: "Singapour", src: "/covers/singapour.png" },
  { name: "Istanbul", src: "/covers/istanbul-v2.png" },
  { name: "Tokyo", src: "/covers/tokyo.png" },
];

const FAQ_ITEMS = [
  { q: "Combien de photos maximum dans un album voyage ?", a: "L'album de base fait 32 pages. Tu peux ajouter des pages supplémentaires facturées à l'unité. Pour un voyage d'une semaine, 32 à 40 pages est un bon compromis." },
  { q: "Mes photos viennent de mon téléphone, est-ce que ça rendra bien ?", a: "Oui, la plupart des smartphones récents prennent des photos suffisamment résolues pour un tirage A4. Évite juste les photos fortement zoomées ou prises en très basse lumière." },
  { q: "Je n'ai pas trouvé ma destination dans les couvertures.", a: "De nouvelles illustrations arrivent chaque mois. En attendant, tu peux choisir une couverture sans thème et ajouter ton propre titre (ex: Portugal 2025)." },
  { q: "Puis-je commander plusieurs exemplaires du même album ?", a: "Oui — pratique pour offrir à la famille ou aux amis avec qui tu es parti. Contacte-nous pour les tarifs volume." },
];

export default function AlbumPhotoVoyagePage() {
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQ_ITEMS.map(i => ({ "@type": "Question", name: i.q, acceptedAnswer: { "@type": "Answer", text: i.a } })),
  };
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Accueil", item: "https://linstantane.fr" },
      { "@type": "ListItem", position: 2, name: "Album photo voyage", item: "https://linstantane.fr/album-photo-voyage" },
    ],
  };
  return (
    <main className="min-h-screen bg-white text-slate-900">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <Nav />

      {/* Hero */}
      <section className="mx-auto max-w-5xl px-6 pt-16 pb-12 text-center">
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">Spécialité voyage</p>
        <h1 className="font-[family-name:var(--font-playfair)] text-3xl sm:text-5xl text-slate-900 leading-tight">
          Ton album photo voyage,<br/>imprimé avec soin.
        </h1>
        <p className="mx-auto mt-5 max-w-2xl text-base text-slate-500 leading-relaxed">
          Tes souvenirs de vacances méritent mieux que ton téléphone. Crée en quelques minutes un beau livre photo personnalisé, avec une couverture illustrée à l&apos;image de ta destination.
        </p>
        <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center">
          <Link href="/create" className="rounded-full bg-slate-900 px-8 py-4 text-sm font-semibold text-white hover:bg-slate-700 transition">Créer mon album de voyage →</Link>
          <Link href="/shop" className="rounded-full border border-slate-300 px-8 py-4 text-sm font-semibold text-slate-900 hover:border-slate-900 transition">Voir les couvertures</Link>
        </div>
        <p className="mt-4 text-xs text-slate-400">44 € livraison offerte · 7–12j · Réimprimé ou remboursé 30 j</p>
      </section>

      {/* Destinations grid */}
      <section className="bg-[#faf8f4] py-16">
        <div className="mx-auto max-w-6xl px-6">
          <h2 className="font-[family-name:var(--font-playfair)] text-2xl sm:text-3xl text-center text-slate-900 mb-2">Une couverture pour chaque destination</h2>
          <p className="text-center text-sm text-slate-500 mb-10 max-w-xl mx-auto">168 illustrations exclusives. Italie, Japon, Mexique, Grèce, Vietnam, Thaïlande… et de nouvelles chaque mois.</p>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {DESTINATIONS.slice(0, 16).map(d => (
              <div key={d.src} className="overflow-hidden rounded-2xl shadow-md bg-white">
                <Image src={d.src} alt={`Album photo ${d.name}`} width={400} height={280} className="w-full h-auto" />
                <p className="text-center py-2 text-xs font-semibold text-slate-700">{d.name}</p>
              </div>
            ))}
          </div>
          <div className="text-center mt-8">
            <Link href="/shop" className="text-sm text-slate-600 underline hover:text-slate-900">Voir les 168 couvertures →</Link>
          </div>
        </div>
      </section>

      {/* Why */}
      <section className="py-16">
        <div className="mx-auto max-w-4xl px-6">
          <h2 className="font-[family-name:var(--font-playfair)] text-2xl sm:text-3xl text-center text-slate-900 mb-10">Pourquoi choisir L&apos;Instantané pour ton album voyage</h2>
          <div className="grid gap-6 sm:grid-cols-2">
            <div className="rounded-2xl border border-slate-200 p-6">
              <p className="text-2xl mb-3">🎨</p>
              <h3 className="font-semibold text-slate-900 mb-2">Des couvertures uniques par destination</h3>
              <p className="text-sm text-slate-600 leading-relaxed">Contrairement aux albums génériques, nos couvertures sont illustrées pour coller à l&apos;esprit de ta destination — citron pour l&apos;Italie, cerisier pour le Japon, cactus pour le Mexique.</p>
            </div>
            <div className="rounded-2xl border border-slate-200 p-6">
              <p className="text-2xl mb-3">✨</p>
              <h3 className="font-semibold text-slate-900 mb-2">Papier photo satiné 170g/m²</h3>
              <p className="text-sm text-slate-600 leading-relaxed">Rendu couleur fidèle à ce que tu vois sur ton écran. Les paysages, couchers de soleil et plats locaux ressortent magnifiquement.</p>
            </div>
            <div className="rounded-2xl border border-slate-200 p-6">
              <p className="text-2xl mb-3">📖</p>
              <h3 className="font-semibold text-slate-900 mb-2">Format A4 qui tient bien en main</h3>
              <p className="text-sm text-slate-600 leading-relaxed">21×28 cm, couverture rigide. Assez grand pour valoriser tes photos, assez compact pour aller sur une étagère ou offrir facilement.</p>
            </div>
            <div className="rounded-2xl border border-slate-200 p-6">
              <p className="text-2xl mb-3">🚚</p>
              <h3 className="font-semibold text-slate-900 mb-2">Livré chez toi en 7-12 jours</h3>
              <p className="text-sm text-slate-600 leading-relaxed">Impression à la demande, livraison en France, Belgique, Suisse, Luxembourg et Monaco. Pas de stock, zéro gaspillage.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Tips */}
      <section className="bg-[#faf8f4] py-16">
        <div className="mx-auto max-w-3xl px-6">
          <h2 className="font-[family-name:var(--font-playfair)] text-2xl sm:text-3xl text-center text-slate-900 mb-10">3 conseils pour un bel album voyage</h2>
          <div className="space-y-6">
            <div className="flex gap-5">
              <span className="shrink-0 flex h-10 w-10 items-center justify-center rounded-full bg-slate-900 text-white font-semibold">1</span>
              <div>
                <h3 className="font-semibold text-slate-900 mb-1">Trie avant de commencer</h3>
                <p className="text-sm text-slate-600 leading-relaxed">Mieux vaut 40 belles photos que 200 moyennes. Fais le tri par journée, garde les moments forts : paysages, rencontres, plats, détails.</p>
              </div>
            </div>
            <div className="flex gap-5">
              <span className="shrink-0 flex h-10 w-10 items-center justify-center rounded-full bg-slate-900 text-white font-semibold">2</span>
              <div>
                <h3 className="font-semibold text-slate-900 mb-1">Alterne les formats</h3>
                <p className="text-sm text-slate-600 leading-relaxed">Une grande photo pleine page pour un paysage marquant, puis une grille de 4 photos pour les détails d&apos;une même journée. Ça donne du rythme au livre.</p>
              </div>
            </div>
            <div className="flex gap-5">
              <span className="shrink-0 flex h-10 w-10 items-center justify-center rounded-full bg-slate-900 text-white font-semibold">3</span>
              <div>
                <h3 className="font-semibold text-slate-900 mb-1">Ajoute quelques légendes courtes</h3>
                <p className="text-sm text-slate-600 leading-relaxed">Le nom d&apos;un lieu, une date, une anecdote en 5 mots. Pas besoin de long texte — ce sont tes photos qui racontent l&apos;histoire.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16">
        <div className="mx-auto max-w-3xl px-6">
          <h2 className="font-[family-name:var(--font-playfair)] text-2xl sm:text-3xl text-center text-slate-900 mb-10">Questions fréquentes</h2>
          <div className="space-y-6">
            <div>
              <h3 className="font-semibold text-slate-900 mb-2">Combien de photos maximum dans un album voyage ?</h3>
              <p className="text-sm text-slate-600 leading-relaxed">L&apos;album de base fait 32 pages. Tu peux ajouter des pages supplémentaires facturées à l&apos;unité. Pour un voyage d&apos;une semaine, 32 à 40 pages est un bon compromis.</p>
            </div>
            <div>
              <h3 className="font-semibold text-slate-900 mb-2">Mes photos viennent de mon téléphone, est-ce que ça rendra bien ?</h3>
              <p className="text-sm text-slate-600 leading-relaxed">Oui, la plupart des smartphones récents prennent des photos suffisamment résolues pour un tirage A4. Évite juste les photos fortement zoomées ou prises en très basse lumière.</p>
            </div>
            <div>
              <h3 className="font-semibold text-slate-900 mb-2">Je n&apos;ai pas trouvé ma destination dans les couvertures.</h3>
              <p className="text-sm text-slate-600 leading-relaxed">De nouvelles illustrations arrivent chaque mois. En attendant, tu peux choisir une couverture sans thème et ajouter ton propre titre (ex: &quot;Portugal 2025&quot;).</p>
            </div>
            <div>
              <h3 className="font-semibold text-slate-900 mb-2">Puis-je commander plusieurs exemplaires du même album ?</h3>
              <p className="text-sm text-slate-600 leading-relaxed">Oui — pratique pour offrir à la famille ou aux amis avec qui tu es parti. Contacte-nous pour les tarifs volume.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA final */}
      <section className="bg-slate-900 text-white py-20">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <h2 className="font-[family-name:var(--font-playfair)] text-2xl sm:text-4xl mb-4">Prêt à immortaliser ton voyage ?</h2>
          <p className="text-slate-300 mb-8">Ça prend 10 minutes. Livré chez toi en une semaine.</p>
          <Link href="/create" className="inline-block rounded-full bg-white px-8 py-4 text-sm font-semibold text-slate-900 hover:bg-slate-100 transition">Créer mon album →</Link>
          <p className="mt-4 text-xs text-slate-400">Paiement sécurisé · Garantie Album Parfait 30 jours</p>
        </div>
      </section>

      <Footer />
    </main>
  );
}
