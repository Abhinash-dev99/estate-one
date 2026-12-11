import { MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl } from '../utils/format';

interface WhatsAppButtonProps {
  message: string;
  label?: string;
  variant?: 'solid' | 'outline' | 'floating';
  className?: string;
}

export function WhatsAppButton({
  message,
  label = 'WhatsApp',
  variant = 'solid',
  className = '',
}: WhatsAppButtonProps) {
  const href = buildWhatsAppUrl(message);

  if (variant === 'floating') {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Enquire on WhatsApp"
        className={`fixed bottom-6 right-6 z-40 inline-flex items-center gap-2.5 border border-gold/40 bg-navy px-4 py-3 text-sm font-medium text-white shadow-elevated transition-all duration-300 hover:border-gold hover:bg-gold hover:text-navy ${className}`}
      >
        <MessageCircle className="h-5 w-5" />
        <span className="hidden sm:inline">WhatsApp Advisory</span>
      </a>
    );
  }

  const baseStyles =
    variant === 'solid'
      ? 'bg-[#1D7A46] text-white hover:bg-[#166237]'
      : 'border border-stone-line bg-white text-navy hover:border-[#1D7A46] hover:text-[#1D7A46]';

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium transition-all duration-200 ${baseStyles} ${className}`}
    >
      <MessageCircle className="h-4 w-4 shrink-0" />
      <span>{label}</span>
    </a>
  );
}
