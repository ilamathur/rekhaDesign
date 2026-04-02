import { motion } from 'framer-motion';
import { Sparkles, ShoppingBag } from 'lucide-react';

function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-jamun-800 via-jamun-700 to-rang-700 text-white">
      <div className="absolute -left-10 top-8 h-40 w-40 rounded-full bg-rang-300/30 blur-2xl" />
      <div className="absolute -right-16 bottom-0 h-52 w-52 rounded-full bg-zariya-300/30 blur-2xl" />
      <div className="relative mx-auto max-w-xl px-4 py-12 sm:px-5 md:max-w-5xl md:py-20">
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-2 text-sm font-medium backdrop-blur"
        >
          <Sparkles className="h-4 w-4" />
          Rekha Design Studio
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.08 }}
          className="mt-5 text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl"
        >
          Indo-Western Fusion
          <span className="block text-rang-100">for everyday celebrations.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.15 }}
          className="mt-4 max-w-lg text-base leading-relaxed text-jamun-100"
        >
          Handcrafted silhouettes that blend Indian textiles with modern tailoring. From festive brunches to sangeet
          nights, every look is made to move with you.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.22 }}
          className="mt-7 flex flex-col gap-3 sm:flex-row"
        >
          <button
            type="button"
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center gap-2 rounded-full bg-rang-200 px-6 py-3 text-base font-semibold text-rang-900 transition-all duration-200 hover:brightness-105 active:scale-[0.98]"
          >
            <ShoppingBag className="h-5 w-5" />
            Shop New Arrivals
          </button>
          <button
            type="button"
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full bg-white/15 px-6 py-3 text-base font-semibold text-white transition-all duration-200 hover:bg-white/25 active:scale-[0.98]"
          >
            Book Studio Visit
          </button>
        </motion.div>
      </div>
    </section>
  );
}

export default HeroSection;
