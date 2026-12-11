import { motion } from 'framer-motion';

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
  align?: 'left' | 'center';
  light?: boolean;
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = 'left',
  light = false,
}: SectionHeadingProps) {
  const isCentered = align === 'center';

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.55, ease: 'easeOut' }}
      className={isCentered ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'}
    >
      <div
        className={`mb-3 inline-flex items-center gap-3 ${
          isCentered ? 'justify-center' : ''
        }`}
      >
        <span className="h-[1px] w-8 bg-gold" aria-hidden="true" />
        <span className="text-xs font-semibold uppercase tracking-[0.22em] text-gold">
          {eyebrow}
        </span>
      </div>
      <h2
        className={`font-heading text-3xl font-bold tracking-tight sm:text-4xl ${
          light ? 'text-white' : 'text-navy'
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={`mt-4 text-base leading-relaxed ${
            light ? 'text-white/75' : 'text-navy/70'
          }`}
        >
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
