import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Award, Building, MapPinned, Users } from 'lucide-react';
import { SectionHeading } from '../components/SectionHeading';

const METRICS = [
  { value: '12+', label: 'Years in Indore Real Estate' },
  { value: '₹850 Cr+', label: 'Advisory Transaction Volume' },
  { value: '420+', label: 'Families & Investors Placed' },
  { value: '100%', label: 'Title & RERA Verified Inventory' },
];

const PILLARS = [
  {
    icon: MapPinned,
    title: 'Hyper-Local Indore Mastery',
    description:
      'We track infrastructure growth across Vijay Nagar, Scheme 140, Super Corridor, Nipania, Bicholi Mardana, and Rau down to individual street valuations.',
  },
  {
    icon: Building,
    title: 'Curated, Never Cluttered',
    description:
      'Rather than listing thousands of unverified ads, we represent a vetted collection of architectural homes, clear-title plots, and commercial assets.',
  },
  {
    icon: Users,
    title: 'Dedicated Relationship Advisors',
    description:
      'Every client works with one senior point of contact who coordinates shortlists, private viewings, financial paperwork, and smooth handover.',
  },
  {
    icon: Award,
    title: 'Ethical, Transparent Counsel',
    description:
      'Honest advice on pros, cons, and long-term appreciation—so you invest with complete peace of mind.',
  },
];

export function About() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.35 }}
      className="pt-28 pb-20 lg:pt-32 lg:pb-24"
    >
      <div className="container-luxury">
        {/* Intro Split */}
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <SectionHeading
              eyebrow="About EstateOne"
              title="Redefining Real Estate Advisory in Central India’s Finest City"
              subtitle="Founded in Indore, EstateOne was created to bring institutional professionalism, architectural taste, and absolute transparency to property buying, leasing, and investing."
            />
            <p className="mt-6 text-sm leading-7 text-navy/75">
              Indore is rapidly evolving—with India’s cleanest urban infrastructure, a booming
              IT and startup ecosystem along the Super Corridor, and refined residential
              enclaves in Vijay Nagar, Scheme 140, and Palasia. We help families, NRIs, and
              enterprises navigate this market with clarity and confidence.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link to="/buy" className="btn-primary">
                Explore Our Portfolio
              </Link>
              <Link to="/contact" className="btn-outline">
                Meet Our Advisors
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative overflow-hidden border border-stone-line bg-navy">
              <img
                src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1400&q=85"
                alt="Modern luxury architecture curated by EstateOne Indore"
                className="aspect-[4/3] w-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* Key Metrics Strip */}
        <div className="mt-16 grid grid-cols-2 gap-6 border-y border-stone-line bg-white px-6 py-10 sm:px-10 lg:grid-cols-4">
          {METRICS.map((m) => (
            <div key={m.label} className="text-center">
              <p className="font-heading text-3xl font-bold text-navy sm:text-4xl">
                {m.value}
              </p>
              <p className="mt-2 text-xs font-semibold uppercase tracking-[0.14em] text-gold-dark">
                {m.label}
              </p>
            </div>
          ))}
        </div>

        {/* Core Pillars */}
        <div className="mt-20">
          <SectionHeading
            eyebrow="Our Philosophy"
            title="Four Pillars of the EstateOne Experience"
            align="center"
          />
          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="border border-stone-line bg-white p-7 shadow-subtle"
                >
                  <div className="flex h-11 w-11 items-center justify-center bg-navy text-gold">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-5 font-heading text-lg font-bold text-navy">
                    {pillar.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-navy/70">
                    {pillar.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
