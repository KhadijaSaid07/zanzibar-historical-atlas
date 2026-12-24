import { MessageCircle } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';

const WHATSAPP_NUMBER = '255675788310';
const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
  'Hello Zanzibar Historical Atlas team, I would like to chat with you.'
)}`;

/**
 * Floating WhatsApp chat pill connected to +255 675 788 310.
 */
export function ChatButton() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp at +255 675 788 310"
      initial={prefersReducedMotion ? false : { opacity: 0, y: 20, scale: 0.9 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      whileHover={prefersReducedMotion ? undefined : { scale: 1.05, y: -3 }}
      whileTap={prefersReducedMotion ? undefined : { scale: 0.96 }}
      transition={{ type: 'spring', stiffness: 360, damping: 22 }}
      className="fixed right-5 bottom-5 z-40 inline-flex items-center gap-2.5 rounded-full bg-charcoal px-4.5 py-3 text-sm font-medium text-soft-white shadow-[0_18px_40px_-10px_rgba(15,61,62,0.55)] ring-1 ring-sandstone/45 transition-colors hover:bg-heritage sm:right-6 sm:bottom-6"
    >
      <span className="relative flex h-2.5 w-2.5">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-sandstone opacity-75" />
        <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-gold" />
      </span>
      <MessageCircle className="h-4.5 w-4.5 text-sandstone" aria-hidden="true" />
      <span className="hidden sm:inline">Chat with us</span>
    </motion.a>
  );
}
