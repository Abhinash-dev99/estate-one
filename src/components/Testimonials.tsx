import { motion } from 'framer-motion';
import { Quote, Star } from 'lucide-react';
import { TESTIMONIALS } from '../data/properties';
import { SectionHeading } from './SectionHeading';

export function Testimonials() {
  return (
    <section className="bg-white py-20 lg:py-24">
      <div className="container-luxury">
        <SectionHeading
          eyebrow="Client Perspectives"
          title="Trusted by Indore’s Homeowners & Investors"
          subtitle="Long-standing relationships built on discretion, verified titles, and deep neighbourhood insight."
          align="center"
        />

        <div className="mt-14 grid grid-cols-1 gap-7 md:grid-cols-3">
          {TESTIMONIALS.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="flex flex-col justify-between border border-stone-line bg-ivory/60 p-7"
            >
              <div>
                <div className="flex items-center justify-between">
                  <Quote className="h-7 w-7 text-gold/60" />
                  <div className="flex items-center gap-0.5" aria-label={`${item.rating} out of 5 stars`}>
                    {Array.from({ length: item.rating }).map((_, i) => (
                      <Star key={i} className="h-3.5 w-3.5 fill-gold text-gold" />
                    ))}
                  </div>
                </div>
                <p className="mt-5 text-sm leading-relaxed text-navy/80">“{item.quote}”</p>
              </div>

              <div className="mt-6 border-t border-stone-line pt-4">
                <p className="font-heading text-sm font-bold text-navy">{item.name}</p>
                <p className="text-xs text-navy/60">
                  {item.role} · {item.locality}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
