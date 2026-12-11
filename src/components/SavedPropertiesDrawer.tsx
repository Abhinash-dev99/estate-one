import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Heart, MapPin, Trash2, X } from 'lucide-react';
import { Property } from '../types/property';
import { formatINR } from '../utils/format';

interface SavedPropertiesDrawerProps {
  open: boolean;
  onClose: () => void;
  properties: Property[];
  onRemove: (id: string) => void;
  onClearAll: () => void;
}

export function SavedPropertiesDrawer({
  open,
  onClose,
  properties,
  onRemove,
  onClearAll,
}: SavedPropertiesDrawerProps) {
  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-50 bg-navy/60 backdrop-blur-xs"
          />
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'tween', duration: 0.28 }}
            aria-label="Saved Properties"
            className="fixed inset-y-0 right-0 z-50 flex w-full max-w-md flex-col bg-white shadow-elevated"
          >
            <div className="flex items-center justify-between border-b border-stone-line px-6 py-5">
              <div className="flex items-center gap-2.5">
                <Heart className="h-5 w-5 fill-gold text-gold" />
                <h2 className="font-heading text-lg font-bold text-navy">
                  Saved Properties ({properties.length})
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close saved properties"
                className="flex h-9 w-9 items-center justify-center border border-stone-line text-navy hover:border-navy"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6">
              {properties.length === 0 ? (
                <div className="py-16 text-center">
                  <Heart className="mx-auto h-10 w-10 text-stone-line" />
                  <p className="mt-4 font-heading text-base font-semibold text-navy">
                    No saved properties yet
                  </p>
                  <p className="mt-1.5 text-sm text-navy/60">
                    Tap the heart icon on any listing to shortlist properties for comparison.
                  </p>
                </div>
              ) : (
                <div className="space-y-4">
                  {properties.map((item) => (
                    <div
                      key={item.id}
                      className="flex gap-3.5 border border-stone-line bg-ivory/40 p-3"
                    >
                      <Link
                        to={`/property/${item.slug}`}
                        onClick={onClose}
                        className="h-20 w-24 shrink-0 overflow-hidden bg-navy/10"
                      >
                        <img
                          src={item.images[0]}
                          alt={item.title}
                          className="h-full w-full object-cover"
                        />
                      </Link>
                      <div className="min-w-0 flex-1">
                        <Link
                          to={`/property/${item.slug}`}
                          onClick={onClose}
                          className="block truncate font-heading text-sm font-bold text-navy hover:text-gold"
                        >
                          {item.title}
                        </Link>
                        <p className="mt-0.5 flex items-center gap-1 text-xs text-navy/60">
                          <MapPin className="h-3 w-3 text-gold" />
                          {item.locality}
                        </p>
                        <p className="mt-2 font-heading text-sm font-bold text-navy">
                          {formatINR(item.price, item.category)}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => onRemove(item.id)}
                        aria-label={`Remove ${item.title}`}
                        className="self-start p-1 text-navy/45 hover:text-red-600"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {properties.length > 0 && (
              <div className="flex items-center justify-between border-t border-stone-line px-6 py-4">
                <button
                  type="button"
                  onClick={onClearAll}
                  className="text-xs font-semibold uppercase tracking-wider text-navy/60 hover:text-red-600"
                >
                  Clear All
                </button>
                <Link to="/contact" onClick={onClose} className="btn-primary py-2.5 text-xs">
                  Schedule Site Visits
                </Link>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
