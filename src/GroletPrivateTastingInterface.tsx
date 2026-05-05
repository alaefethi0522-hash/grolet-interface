import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, Play, Heart, Headphones, Sparkles, Box, CalendarDays, QrCode, Volume2 } from "lucide-react";

const desserts = [
  { name: "The Orange", image: "/orange.jpg" },
  { name: "The Cherry", image: "/cherry.jpg" },
  { name: "The Cake", image: "/figue.jpg" },
  { name: "The Flower", image: "/flower.jpg" },
];

const appScreens = [
  { title: "Bienvenue", subtitle: "Votre expérience privée commence ici.", image: "/chef.jpg", cta: "Commencer" },
  { title: "Regardez", subtitle: "Observez chaque détail de la création.", image: "/lemon.jpg", cta: "Suivant" },
  { title: "Cassez", subtitle: "Révélez les textures cachées.", image: "/cut.jpg", cta: "Découvrir" },
  { title: "Goûtez", subtitle: "Laissez-vous guider couche par couche.", image: "/taste.jpg", cta: "Continuer" },
  { title: "Partagez", subtitle: "Gardez une trace de votre moment.", image: "/share.jpg", cta: "Partager" },
];

function PhoneScreen({ screen, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: index * 0.08 }}
      className="relative h-[470px] w-[230px] shrink-0 rounded-[2.2rem] border border-white/15 bg-black shadow-2xl overflow-hidden p-5"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(245,202,84,0.18),transparent_38%)]" />
      <div className="relative z-10 flex h-full flex-col justify-between">
        <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.35em] text-white/50">
          <span>Le Citron</span>
          <span>{String(index + 1).padStart(2, "0")}</span>
        </div>

        <div className="text-center">
          <div className="mb-7 h-44 overflow-hidden rounded-[1.5rem] border border-white/10">
  <img
    src={screen.image}
    alt={screen.title}
    className="h-full w-full object-cover"
  />
</div>
          <h3 className="font-serif text-3xl text-white">{screen.title}</h3>
          <p className="mx-auto mt-3 max-w-[170px] text-xs leading-5 text-white/65">{screen.subtitle}</p>
        </div>

        <div>
          <div className="mb-5 flex justify-center gap-1.5">
            {appScreens.map((_, dot) => (
              <span key={dot} className={`h-1.5 rounded-full ${dot === index ? "w-5 bg-[#f5ca54]" : "w-1.5 bg-white/25"}`} />
            ))}
          </div>
          <button className="mx-auto flex items-center gap-2 rounded-full border border-[#f5ca54]/50 px-4 py-2 text-[10px] uppercase tracking-[0.25em] text-[#f5ca54]">
            {screen.cta} <ArrowRight size={12} />
          </button>
        </div>
      </div>
    </motion.div>
  );
}

function DessertPill({ dessert }: { dessert: { name: string; image: string } }) {
  return (
    <div className="group relative h-72 overflow-hidden rounded-[1.8rem] border border-white/10 bg-white/[0.04]">
      <img
        src={dessert.image}
        alt={dessert.name}
        className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-105"
      />

      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/45 to-transparent" />

      <div className="absolute bottom-5 left-5">
        <p className="font-serif text-2xl text-white">{dessert.name}</p>
        <p className="mt-1 text-xs uppercase tracking-[0.25em] text-white/45">
          Création
        </p>
      </div>

      <button className="absolute bottom-5 right-5 rounded-full border border-white/20 p-3 text-white/70 transition group-hover:bg-white group-hover:text-black">
        →
      </button>
    </div>
  );
}

export default function GroletPrivateTastingInterface() {
  return (
    <main className="min-h-screen bg-[#070707] text-white">
      <section className="relative overflow-hidden border-b border-white/10">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(245,202,84,0.18),transparent_32%),radial-gradient(circle_at_85%_35%,rgba(255,255,255,0.08),transparent_26%)]" />
        <div className="relative mx-auto grid max-w-7xl grid-cols-1 gap-10 px-6 py-10 lg:grid-cols-[0.9fr_1.1fr] lg:px-10 lg:py-16">
          <div className="flex flex-col justify-between">
            <div>
              <div className="mb-10 flex items-center gap-3">
                <div className="grid h-12 w-12 place-items-center rounded-full border border-[#f5ca54]/50 font-serif text-2xl text-[#f5ca54]">CG</div>
                <div>
                  <p className="text-xs uppercase tracking-[0.45em] text-white/70">Cédric Grolet</p>
                  <p className="text-[10px] uppercase tracking-[0.35em] text-[#f5ca54]">Private Tasting</p>
                </div>
              </div>
              <p className="mb-4 text-xs uppercase tracking-[0.45em] text-[#f5ca54]">Nouveau service</p>
              <h1 className="max-w-xl font-serif text-6xl leading-[0.95] md:text-7xl">Une dégustation privée. Chez vous.</h1>
              <p className="mt-6 max-w-md text-sm leading-7 text-white/65">Un coffret d'exception accompagné d'une interface digitale sensorielle : regarder, casser, goûter, partager.</p>
            </div>
            <div className="mt-10 flex flex-wrap gap-3">
              <button className="rounded-full bg-[#f5ca54] px-6 py-3 text-xs font-semibold uppercase tracking-[0.25em] text-black">Réserver</button>
              <button className="rounded-full border border-white/20 px-6 py-3 text-xs uppercase tracking-[0.25em] text-white/80">Découvrir</button>
            </div>
          </div>

          <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8 }} className="relative rounded-[2.5rem] border border-white/10 bg-[#111] p-5 shadow-2xl">
            <div className="rounded-[2rem] border border-white/10 bg-black p-6">
              <div className="rounded-t-[1.5rem] border border-white/10 bg-[#0b0b0b] p-8 text-center">
                <div className="mb-4 font-serif text-5xl text-[#f5ca54]">CG</div>
                <p className="text-xs uppercase tracking-[0.4em] text-white/80">This is not a fruit.</p>
                <p className="mt-2 text-[10px] uppercase tracking-[0.3em] text-[#f5ca54]">It's an experience.</p>
              </div>
              <div className="grid grid-cols-4 gap-3 bg-[#050505] p-5">
                {desserts.map((d) => (
  <div key={d.name} className="aspect-square overflow-hidden rounded-2xl bg-white/[0.04] shadow-inner">
    <img
      src={d.image}
      alt={d.name}
      className="h-full w-full object-cover"
    />
  </div>
))}
              </div>
              <div className="grid grid-cols-2 gap-4 rounded-b-[1.5rem] bg-[#080808] p-5">
                <div className="rounded-2xl border border-white/10 p-5">
                  <Box className="mb-8 text-[#f5ca54]" size={22} />
                  <p className="text-xs uppercase tracking-[0.3em] text-white/70">Guide privé</p>
                </div>
                <div className="rounded-2xl border border-[#f5ca54]/30 p-5">
                  <QrCode className="mb-8 text-[#f5ca54]" size={22} />
                  <p className="text-xs uppercase tracking-[0.3em] text-white/70">Scanner pour commencer</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-16 lg:px-10">
        <div className="mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="mb-3 text-xs uppercase tracking-[0.45em] text-[#f5ca54]">Interface associée</p>
            <h2 className="font-serif text-5xl">L'expérience digitale guidée</h2>
          </div>
          <p className="max-w-md text-sm leading-7 text-white/55">Une série d'écrans mobiles accompagne le coffret : introduction, observation, geste, dégustation et partage.</p>
        </div>
        <div className="flex gap-5 overflow-x-auto pb-6">
          {appScreens.map((screen, index) => <PhoneScreen key={screen.title} screen={screen} index={index} />)}
        </div>
      </section>

      <section className="border-y border-white/10 bg-white/[0.03]">
        <div className="mx-auto grid max-w-7xl gap-8 px-6 py-14 lg:grid-cols-4 lg:px-10">
          {[
            { icon: Headphones, title: "Guidé par le chef", text: "Des conseils exclusifs pour une dégustation parfaite." },
            { icon: Volume2, title: "Sons sensoriels", text: "Crack, texture, ambiance : l'expérience devient vivante." },
            { icon: Play, title: "Contenu exclusif", text: "Accès aux coulisses et vidéos inédites." },
            { icon: Sparkles, title: "Collectionnez", text: "Retrouvez vos expériences et créations préférées." },
          ].map((item) => (
            <div key={item.title} className="rounded-[1.6rem] border border-white/10 bg-black/30 p-6">
              <item.icon className="mb-8 text-[#f5ca54]" size={26} />
              <h3 className="text-sm uppercase tracking-[0.25em] text-white">{item.title}</h3>
              <p className="mt-4 text-sm leading-6 text-white/55">{item.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-10 px-6 py-16 lg:grid-cols-[0.8fr_1.2fr] lg:px-10">
        <div>
          <p className="mb-3 text-xs uppercase tracking-[0.45em] text-[#f5ca54]">Dans votre coffret</p>
          <h2 className="font-serif text-5xl leading-tight">Unboxing ritualisé, pas une simple livraison.</h2>
          <p className="mt-6 text-sm leading-7 text-white/60">Chaque élément a un rôle : créer l'attente, guider la dégustation et prolonger l'expérience après le moment.</p>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          {[
            ["Guide de dégustation", "Conseils du chef et ordre de dégustation."],
            ["Carte des créations", "Illustrations, saveurs et histoire du dessert."],
            ["QR code privé", "Accès à l'expérience digitale immersive."],
            ["Accessoires", "Cuillère signature et finition premium."],
          ].map(([title, text]) => (
            <div key={title} className="rounded-[1.5rem] border border-white/10 bg-white/[0.04] p-6">
              <p className="text-sm uppercase tracking-[0.25em] text-[#f5ca54]">{title}</p>
              <p className="mt-4 text-sm leading-6 text-white/55">{text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-16 lg:px-10">
        <div className="rounded-[2rem] border border-white/10 bg-[#0d0d0d] p-6 md:p-10">
          <div className="mb-8 flex items-center justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.4em] text-[#f5ca54]">Contenus exclusifs</p>
              <h2 className="mt-3 font-serif text-4xl">Après la dégustation</h2>
            </div>
            <button className="hidden rounded-full border border-white/15 px-5 py-3 text-xs uppercase tracking-[0.25em] text-white/70 md:block">Voir tout</button>
          </div>
          <div className="grid gap-5 md:grid-cols-4">
            {desserts.map((dessert) => <DessertPill key={dessert.name} dessert={dessert} />)}
          </div>
          <div className="mt-8 flex flex-col gap-4 rounded-[1.5rem] border border-[#f5ca54]/20 bg-[#f5ca54]/5 p-5 md:flex-row md:items-center md:justify-between">
            <div className="flex items-center gap-4">
              <CalendarDays className="text-[#f5ca54]" />
              <div>
                <p className="text-sm uppercase tracking-[0.25em] text-white">Prochaine expérience</p>
                <p className="mt-1 text-sm text-white/55">Réservez votre prochaine dégustation privée.</p>
              </div>
            </div>
            <button className="flex items-center justify-center gap-2 rounded-full bg-[#f5ca54] px-6 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-black">Réserver <ArrowRight size={14} /></button>
          </div>
        </div>
      </section>

      <footer className="border-t border-white/10 px-6 py-8 text-center text-[10px] uppercase tracking-[0.4em] text-white/35">
        Digital Tasting Experience — Luxury service concept
      </footer>
    </main>
  );
}
