import { motion } from 'framer-motion';
import { Leaf, Sparkles, Hand } from 'lucide-react';

const storyPoints = [
  {
    title: 'Textiles with Heritage',
    text: 'We source Chanderi, modal silk, and handloom cotton directly from artisan clusters in India.',
    icon: Leaf,
  },
  {
    title: 'Modern Silhouette Lab',
    text: 'Each drape, jacket, and coord set is pattern-cut for effortless movement and all-day comfort.',
    icon: Sparkles,
  },
  {
    title: 'Made in Small Batches',
    text: 'Every drop is intentionally limited, so each piece feels collectible and personal.',
    icon: Hand,
  },
];

function CraftStory() {
  return (
    <section className="bg-white">
      <div className="mx-auto max-w-xl px-4 py-10 sm:px-5 md:max-w-5xl md:py-16">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.35 }}
          className="rounded-3xl bg-gradient-to-br from-rang-50 via-white to-zariya-50 p-7 shadow-lg md:p-10"
        >
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-rang-700">The Rekha Promise</p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-zinc-900 md:text-4xl">Tradition, Tailored Forward</h2>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-zinc-700">
            Rekha Design is a boutique for women who love the soul of Indian craft and the ease of contemporary style.
            We bridge both worlds with versatile pieces that transition from daytime chic to festive elegance.
          </p>

          <div className="mt-7 grid grid-cols-1 gap-4 md:grid-cols-3">
            {storyPoints.map((point, index) => {
              const Icon = point.icon;
              return (
                <motion.div
                  key={point.title}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.35 }}
                  transition={{ duration: 0.3, delay: index * 0.1 }}
                  className="rounded-2xl bg-white p-5 shadow-md"
                >
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-jamun-100 text-jamun-700">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-3 text-lg font-semibold text-zinc-900">{point.title}</h3>
                  <p className="mt-2 text-base leading-relaxed text-zinc-700">{point.text}</p>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default CraftStory;
