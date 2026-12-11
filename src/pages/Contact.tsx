import { FormEvent, useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Clock, Mail, MapPin, Phone } from 'lucide-react';
import { SectionHeading } from '../components/SectionHeading';
import { WhatsAppButton } from '../components/WhatsAppButton';
import { DEALER_CONFIG } from '../utils/format';

export function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    interest: 'Buying a Property',
    message: '',
  });

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.35 }}
      className="pt-28 pb-20 lg:pt-32 lg:pb-24"
    >
      <div className="container-luxury">
        <SectionHeading
          eyebrow="Get in Touch"
          title="Connect with Our Indore Advisory Team"
          subtitle="Visit our Vijay Nagar office, schedule a private site tour, or message us directly on WhatsApp."
        />

        <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Contact Details */}
          <div className="space-y-6 lg:col-span-5">
            <div className="border border-stone-line bg-navy p-8 text-white">
              <h2 className="font-heading text-xl font-bold">Indore Flagship Office</h2>
              <ul className="mt-6 space-y-5 text-sm text-white/80">
                <li className="flex items-start gap-3.5">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-gold" />
                  <span>{DEALER_CONFIG.officeAddress}</span>
                </li>
                <li className="flex items-center gap-3.5">
                  <Phone className="h-5 w-5 shrink-0 text-gold" />
                  <a
                    href={`tel:${DEALER_CONFIG.whatsappNumber}`}
                    className="transition-colors hover:text-gold"
                  >
                    {DEALER_CONFIG.phoneDisplay}
                  </a>
                </li>
                <li className="flex items-center gap-3.5">
                  <Mail className="h-5 w-5 shrink-0 text-gold" />
                  <a
                    href={`mailto:${DEALER_CONFIG.email}`}
                    className="transition-colors hover:text-gold"
                  >
                    {DEALER_CONFIG.email}
                  </a>
                </li>
                <li className="flex items-center gap-3.5">
                  <Clock className="h-5 w-5 shrink-0 text-gold" />
                  <span>{DEALER_CONFIG.workingHours}</span>
                </li>
              </ul>

              <div className="mt-8">
                <WhatsAppButton
                  message="Hello EstateOne, I would like to speak with an advisor regarding real estate in Indore."
                  label="Instant WhatsApp Chat"
                  variant="solid"
                  className="w-full py-3.5"
                />
              </div>
            </div>

            {/* Embedded Vijay Nagar Indore Map */}
            <div className="aspect-[16/10] w-full overflow-hidden border border-stone-line bg-white">
              <iframe
                title="EstateOne Vijay Nagar Indore Office"
                src="https://maps.google.com/maps?q=22.7533,75.8937&z=14&output=embed"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-full w-full border-0"
              />
            </div>
          </div>

          {/* Enquiry Form */}
          <div className="lg:col-span-7">
            <div className="border border-stone-line bg-white p-6 shadow-subtle sm:p-10">
              {submitted ? (
                <div className="py-12 text-center">
                  <div className="mx-auto flex h-14 w-14 items-center justify-center bg-gold/15 text-gold">
                    <CheckCircle2 className="h-8 w-8" />
                  </div>
                  <h3 className="mt-5 font-heading text-2xl font-bold text-navy">
                    Enquiry Sent Successfully
                  </h3>
                  <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-navy/70">
                    Thank you for reaching out, <span className="font-semibold text-navy">{form.name}</span>.
                    A senior EstateOne advisor will get back to you shortly.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="btn-outline mt-7"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="border-b border-stone-line pb-4">
                    <h2 className="font-heading text-2xl font-bold text-navy">
                      Schedule a Consultation
                    </h2>
                    <p className="mt-1 text-sm text-navy/65">
                      Tell us what you are looking for and our team will prepare a tailored
                      shortlist.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="contact-name" className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-navy/65">
                        Your Name *
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        placeholder="Full name"
                        className="input-luxury"
                      />
                    </div>

                    <div>
                      <label htmlFor="contact-phone" className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-navy/65">
                        Phone Number *
                      </label>
                      <input
                        id="contact-phone"
                        type="tel"
                        required
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        placeholder="+91 98XXX XXXXX"
                        className="input-luxury"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="contact-email" className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-navy/65">
                        Email Address
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        placeholder="you@example.com"
                        className="input-luxury"
                      />
                    </div>

                    <div>
                      <label htmlFor="contact-interest" className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-navy/65">
                        How Can We Help?
                      </label>
                      <select
                        id="contact-interest"
                        value={form.interest}
                        onChange={(e) => setForm({ ...form, interest: e.target.value })}
                        className="input-luxury"
                      >
                        <option>Buying a Property</option>
                        <option>Renting / Leasing</option>
                        <option>Selling My Property</option>
                        <option>Commercial / Investment Advisory</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="contact-message" className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-navy/65">
                      Requirements / Preferred Localities *
                    </label>
                    <textarea
                      id="contact-message"
                      rows={5}
                      required
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      placeholder="Share your preferred Indore locality, property type, budget, and timeline..."
                      className="input-luxury resize-none"
                    />
                  </div>

                  <button type="submit" className="btn-primary w-full sm:w-auto">
                    Submit Enquiry
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
