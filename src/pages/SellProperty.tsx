import { FormEvent, useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, FileCheck2, Handshake, TrendingUp } from 'lucide-react';
import { SectionHeading } from '../components/SectionHeading';
import { WhatsAppButton } from '../components/WhatsAppButton';
import { INDORE_LOCALITIES, PROPERTY_TYPES } from '../data/properties';

const SELLER_BENEFITS = [
  {
    icon: TrendingUp,
    title: 'Data-Backed Valuation',
    text: 'Accurate market pricing benchmarked against recent Indore locality closures.',
  },
  {
    icon: FileCheck2,
    title: 'Qualified Buyer Screening',
    text: 'We arrange viewings strictly with financially pre-qualified buyers and corporate tenants.',
  },
  {
    icon: Handshake,
    title: 'Discreet End-to-End Closure',
    text: 'Complete coordination from photography and marketing to legal documentation and registry.',
  },
];

export function SellProperty() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    ownerName: '',
    phone: '',
    email: '',
    intent: 'Sell',
    propertyType: PROPERTY_TYPES[0],
    locality: INDORE_LOCALITIES[0],
    areaSqFt: '',
    expectedPrice: '',
    details: '',
  });

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const whatsappSummary = `Hello EstateOne, I want to ${formData.intent.toLowerCase()} my ${formData.propertyType} in ${formData.locality}, Indore (${
    formData.areaSqFt || 'area TBD'
  } sq. ft.). Expected price: ${formData.expectedPrice || 'Discuss on call'}. Name: ${
    formData.ownerName || 'Property Owner'
  }.`;

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.35 }}
      className="pt-28 pb-20 lg:pt-32 lg:pb-24"
    >
      <div className="container-luxury">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Left Narrative */}
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow="Owner Representation"
              title="Sell or Lease Your Indore Property with Confidence"
              subtitle="Partner with EstateOne for bespoke marketing, verified buyer outreach, and seamless transaction execution."
            />

            <div className="mt-10 space-y-6">
              {SELLER_BENEFITS.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="flex gap-4 border border-stone-line bg-white p-5"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center bg-navy text-gold">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="font-heading text-base font-bold text-navy">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-sm leading-relaxed text-navy/70">{item.text}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Form */}
          <div className="lg:col-span-7">
            <div className="border border-stone-line bg-white p-6 shadow-subtle sm:p-10">
              {submitted ? (
                <div className="py-10 text-center">
                  <div className="mx-auto flex h-14 w-14 items-center justify-center bg-gold/15 text-gold">
                    <CheckCircle2 className="h-8 w-8" />
                  </div>
                  <h3 className="mt-5 font-heading text-2xl font-bold text-navy">
                    Property Listing Request Received
                  </h3>
                  <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-navy/70">
                    Thank you, <span className="font-semibold text-navy">{formData.ownerName}</span>.
                    Our Indore valuation specialist will contact you within 2 business hours.
                  </p>
                  <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
                    <WhatsAppButton
                      message={whatsappSummary}
                      label="Share Photos on WhatsApp"
                      variant="solid"
                      className="w-full py-3 sm:w-auto"
                    />
                    <button
                      type="button"
                      onClick={() => setSubmitted(false)}
                      className="btn-outline w-full py-3 sm:w-auto"
                    >
                      Submit Another Property
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="border-b border-stone-line pb-4">
                    <h2 className="font-heading text-2xl font-bold text-navy">
                      Submit Property Details
                    </h2>
                    <p className="mt-1 text-sm text-navy/65">
                      Share your property specifications for a complimentary market appraisal.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="sell-name" className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-navy/65">
                        Full Name *
                      </label>
                      <input
                        id="sell-name"
                        type="text"
                        required
                        value={formData.ownerName}
                        onChange={(e) => setFormData({ ...formData, ownerName: e.target.value })}
                        placeholder="Your full name"
                        className="input-luxury"
                      />
                    </div>

                    <div>
                      <label htmlFor="sell-phone" className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-navy/65">
                        Phone / WhatsApp *
                      </label>
                      <input
                        id="sell-phone"
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="+91 98XXX XXXXX"
                        className="input-luxury"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                    <div>
                      <label htmlFor="sell-intent" className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-navy/65">
                        I Want To
                      </label>
                      <select
                        id="sell-intent"
                        value={formData.intent}
                        onChange={(e) => setFormData({ ...formData, intent: e.target.value })}
                        className="input-luxury"
                      >
                        <option value="Sell">Sell</option>
                        <option value="Rent / Lease">Rent / Lease</option>
                      </select>
                    </div>

                    <div>
                      <label htmlFor="sell-type" className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-navy/65">
                        Property Type
                      </label>
                      <select
                        id="sell-type"
                        value={formData.propertyType}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            propertyType: e.target.value as (typeof PROPERTY_TYPES)[number],
                          })
                        }
                        className="input-luxury"
                      >
                        {PROPERTY_TYPES.map((t) => (
                          <option key={t} value={t}>
                            {t}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label htmlFor="sell-locality" className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-navy/65">
                        Indore Locality
                      </label>
                      <select
                        id="sell-locality"
                        value={formData.locality}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            locality: e.target.value as (typeof INDORE_LOCALITIES)[number],
                          })
                        }
                        className="input-luxury"
                      >
                        {INDORE_LOCALITIES.map((loc) => (
                          <option key={loc} value={loc}>
                            {loc}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="sell-area" className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-navy/65">
                        Approximate Area (sq. ft.)
                      </label>
                      <input
                        id="sell-area"
                        type="text"
                        value={formData.areaSqFt}
                        onChange={(e) => setFormData({ ...formData, areaSqFt: e.target.value })}
                        placeholder="e.g. 2400 sq. ft."
                        className="input-luxury"
                      />
                    </div>

                    <div>
                      <label htmlFor="sell-price" className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-navy/65">
                        Expected Price / Rent (INR)
                      </label>
                      <input
                        id="sell-price"
                        type="text"
                        value={formData.expectedPrice}
                        onChange={(e) =>
                          setFormData({ ...formData, expectedPrice: e.target.value })
                        }
                        placeholder="e.g. ₹1.45 Cr or ₹45,000/mo"
                        className="input-luxury"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="sell-details" className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-navy/65">
                      Additional Property Highlights
                    </label>
                    <textarea
                      id="sell-details"
                      rows={4}
                      value={formData.details}
                      onChange={(e) => setFormData({ ...formData, details: e.target.value })}
                      placeholder="Mention BHK configuration, facing, floor, RERA status, or possession timeline..."
                      className="input-luxury resize-none"
                    />
                  </div>

                  <div className="flex flex-col gap-3 pt-2 sm:flex-row">
                    <button type="submit" className="btn-primary flex-1">
                      Request Valuation & Listing
                    </button>
                    <WhatsAppButton
                      message={whatsappSummary}
                      label="Send via WhatsApp"
                      variant="outline"
                      className="py-3.5"
                    />
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
