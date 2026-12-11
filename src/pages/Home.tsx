import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Award, Building2, Compass, ShieldCheck } from 'lucide-react';
import { Hero } from '../components/Hero';
import { PropertyGrid } from '../components/PropertyGrid';
import { SectionHeading } from '../components/SectionHeading';
import { Testimonials } from '../components/Testimonials';
import { WhatsAppButton } from '../components/WhatsAppButton';
import { PROPERTIES } from '../data/properties';

interface HomeProps {
  isFavorite: (id: string) => boolean;
  onToggleFavorite: (id: string) => void;
}

const WHY_CHOOSE_ITEMS = [
  {
    icon: ShieldCheck,
    title: '100% RERA & Title Verified',
    description:
      'Every apartment, villa, and plot undergoes strict legal due diligence, T&CP verification, and clear-title checks before listing.',
  },
  {
    icon: Compass,
    title: 'Deep Indore Micro-Market Insight',
    description:
      'From Vijay Nagar and Scheme 140 to Super Corridor’s growth belt, our advisors guide you with real transaction benchmarks.',
  },
  {
    icon: Award,
    title: 'Private & Transparent Negotiation',
    description:
      'Direct developer access and discreet owner representation ensure fair market pricing with zero hidden brokerage surprises.',
  },
  {
    icon: Building2,
    title: 'End-to-End Advisory & Handover',
    description:
      'From curated site tours and home-loan coordination to registry and interior introductions, we stay with you until key handover.',
  },
];

export function Home({ isFavorite, onToggleFavorite }: HomeProps) {
  const featuredProperties = PROPERTIES.filter((p) => p.featured).slice(0, 6);
  const latestProperties = [...PROPERTIES]
    .sort((a, b) => b.listedDate.localeCompare(a.listedDate))
    .slice(0, 3);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.35 }}
    >
      <Hero />

      {/* Featured Properties */}
      <section className="py-20 lg:py-24">
        <div className="container-luxury">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <SectionHeading
              eyebrow="Curated Portfolio"
              title="Featured Properties in Indore"
              subtitle="Handpicked residences, architectural villas, and prime plots across Indore’s most sought-after neighbourhoods."
            />
            <Link to="/buy" className="btn-outline shrink-0 self-start sm:self-auto">
              <span>View All Listings</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-12">
            <PropertyGrid
              properties={featuredProperties}
              isFavorite={isFavorite}
              onToggleFavorite={onToggleFavorite}
            />
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="border-y border-stone-line bg-navy py-20 text-white lg:py-24">
        <div className="container-luxury">
          <SectionHeading
            eyebrow="The EstateOne Standard"
            title="Real Estate Advisory Built on Discretion & Precision"
            subtitle="We pair Indore’s most trusted local network with institutional-grade diligence for buyers, tenants, and investors."
            light
          />

          <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {WHY_CHOOSE_ITEMS.map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: idx * 0.08 }}
                  className="border border-white/10 bg-navy-light/50 p-7 transition-colors duration-300 hover:border-gold/50"
                >
                  <div className="flex h-11 w-11 items-center justify-center border border-gold/40 bg-navy text-gold">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-6 font-heading text-lg font-bold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-white/70">
                    {item.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Latest Listings */}
      <section className="py-20 lg:py-24">
        <div className="container-luxury">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <SectionHeading
              eyebrow="Fresh on the Market"
              title="Latest Property Listings"
              subtitle="Newly verified residential and commercial opportunities added this week across Indore."
            />
            <Link to="/rent" className="btn-outline shrink-0 self-start sm:self-auto">
              <span>Explore Rentals</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-12">
            <PropertyGrid
              properties={latestProperties}
              isFavorite={isFavorite}
              onToggleFavorite={onToggleFavorite}
            />
          </div>
        </div>
      </section>

      {/* Customer Testimonials */}
      <Testimonials />

      {/* Premium Call-to-Action Section */}
      <section className="relative overflow-hidden bg-navy py-20 lg:py-24">
        <div className="absolute inset-0 opacity-20">
          <img
            src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1800&q=80"
            alt=""
            aria-hidden="true"
            className="h-full w-full object-cover"
          />
        </div>
        <div className="container-luxury relative z-10">
          <div className="mx-auto max-w-3xl border border-gold/30 bg-navy/90 p-8 text-center backdrop-blur-md sm:p-12 lg:p-16">
            <span className="text-xs font-semibold uppercase tracking-[0.22em] text-gold">
              Private Consultation
            </span>
            <h2 className="mt-3 font-heading text-3xl font-bold text-white sm:text-4xl">
              Planning to Buy, Lease, or Sell in Indore?
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-white/75">
              Speak directly with a senior EstateOne advisor for off-market inventory,
              accurate property valuations, and private site visits.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Link to="/sell" className="btn-gold w-full sm:w-auto">
                List Your Property
              </Link>
              <WhatsAppButton
                message="Hello EstateOne, I would like to schedule a private real estate consultation in Indore."
                label="Chat on WhatsApp"
                variant="solid"
                className="w-full py-3.5 sm:w-auto"
              />
            </div>
          </div>
        </div>
      </section>
    </motion.div>
  );
}
