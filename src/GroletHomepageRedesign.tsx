import { motion } from "framer-motion";
import { ArrowRight, Menu } from "lucide-react";

export default function GroletHomepageRedesign() {
  return (
    <main className="min-h-screen bg-[#070707] text-white">
      <section className="relative h-screen overflow-hidden">
        <img
          src="/lemon.jpg"
          alt="Dessert citron"
          className="absolute inset-0 h-full w-full object-cover opacity-80"
        />

        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/50 to-transparent" />

        <header className="relative z-10 flex items-center justify-between px-10 py-8">
          <div className="text-xs uppercase tracking-[0.35em]">Shop</div>

          <div className="text-center">
            <div className="font-serif text-4xl">CG</div>
            <div className="mt-1 text-xs uppercase tracking-[0.4em]">
              Cédric Grolet
            </div>
          </div>

          <Menu size={28} />
        </header>

        <div className="relative z-10 flex h-[75vh] items-center px-10">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="max-w-xl"
          >
            <h1 className="font-serif text-7xl leading-none">
              This is <br /> not a fruit.
            </h1>

            <p className="mt-6 text-sm uppercase tracking-[0.35em] text-white/70">
              It’s an illusion.
            </p>

            <button className="mt-10 flex items-center gap-3 rounded-full border border-white/40 px-6 py-3 text-xs uppercase tracking-[0.25em] hover:bg-white hover:text-black transition duration-300">
              Discover the illusion <ArrowRight size={16} />
            </button>
          </motion.div>
        </div>

        <div className="absolute bottom-10 left-10 text-xs uppercase tracking-[0.35em] text-white/50">
          Scroll to discover
        </div>
      </section>
    </main>
  );
}