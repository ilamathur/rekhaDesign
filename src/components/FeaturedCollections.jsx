import { motion } from 'framer-motion';
import { Shirt, Gem, Scissors } from 'lucide-react';

const collections = [
  {
    name: 'Banarasi Blazer Set',
    description: 'Structured ivory blazer with woven zari lapels and draped pants.',
    price: '$189',
    icon: Shirt,
    tone: 'from-rang-100 to-rang-50 text-rang-900',
  },
  {
    name: 'Mirrorwork Cocktail Saree',
    description: 'Pre-stitched saree with a sequined crop blouse for effortless glam.',
    price: '$220',
    icon: Gem,
    tone: 'from-jamun-100 to-jamun-50 text-jamun-900',
  },
  {
    name: 'Nehru Denim Coord',
    description: 'Indigo denim kurta shirt with cropped waistcoat and tapered trousers.',
    price: '$156',
    icon: Scissors,
    tone: 'from-zariya-100 to-zariya-50 text-zariya-900',
  },
];

function FeaturedCollections() {
  return (
    <section className="mx-auto max-w-xl px-4 py-10 sm:px-5 md:max-w-5xl md:py-14">
      <div className="flex items-end justify-between gap-3">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-jamun-600">Featured Curation</p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-jamun-900 md:text-4xl">Signature Looks</h2>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-3">
        {collections.map((item, index) => {
          const Icon = item.icon;
          return (
            <motion.article
              key={item.name}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.35, delay: index * 0.08 }}
              className={`rounded-2xl bg-gradient-to-b p-6 shadow-aura transition-all duration-200 hover:-translate-y-1 hover:shadow-xl ${item.tone}`}
            >
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-white/70">
                <Icon className="h-6 w-6" />
              </div>
              <h3 className="mt-4 text-xl font-semibold">{item.name}</h3>
              <p className="mt-2 text-base leading-relaxed opacity-90">{item.description}</p>
              <p className="mt-5 text-lg font-bold">{item.price}</p>
              <button
                type="button"
                className="mt-5 inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full bg-white/80 px-5 py-2.5 text-base font-semibold transition-all duration-200 hover:brightness-95 active:scale-[0.98]"
              >
                View Details
              </button>
            </motion.article>
          );
        })}
      </div>
    </section>
  );
}

export default FeaturedCollections;
