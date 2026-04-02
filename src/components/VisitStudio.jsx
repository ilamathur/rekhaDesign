import { motion } from 'framer-motion';
import { Clock3, MapPin, Phone } from 'lucide-react';

function VisitStudio() {
  return (
    <section className="mx-auto max-w-xl px-4 pb-14 pt-4 sm:px-5 md:max-w-5xl md:pb-20">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.35 }}
        transition={{ duration: 0.35 }}
        className="overflow-hidden rounded-3xl bg-jamun-900 text-jamun-50 shadow-aura"
      >
        <div className="grid grid-cols-1 md:grid-cols-2">
          <div className="bg-gradient-to-br from-rang-700 via-rang-600 to-jamun-700 p-7 md:p-10">
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-rang-100">Visit Our Boutique</p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-white">Rekha Design Atelier</h2>
            <p className="mt-3 text-base leading-relaxed text-rang-100">
              Private styling appointments, custom fittings, and festive capsule previews available all week.
            </p>
            <button
              type="button"
              className="mt-6 inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full bg-white px-6 py-3 text-base font-semibold text-rang-800 transition-all duration-200 hover:brightness-95 active:scale-[0.98]"
            >
              Schedule Appointment
            </button>
          </div>

          <div className="space-y-4 p-7 text-base md:p-10">
            <div className="flex items-start gap-3">
              <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-rang-300" />
              <p className="leading-relaxed">
                27 Gulmohar Lane, Banjara Hills
                <br />
                Hyderabad, India
              </p>
            </div>
            <div className="flex items-start gap-3">
              <Clock3 className="mt-0.5 h-5 w-5 shrink-0 text-rang-300" />
              <p className="leading-relaxed">
                Mon-Sat: 11:00 AM - 8:30 PM
                <br />
                Sunday: 12:00 PM - 6:00 PM
              </p>
            </div>
            <div className="flex items-start gap-3">
              <Phone className="mt-0.5 h-5 w-5 shrink-0 text-rang-300" />
              <p className="leading-relaxed">+91 98765 44210</p>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}

export default VisitStudio;
