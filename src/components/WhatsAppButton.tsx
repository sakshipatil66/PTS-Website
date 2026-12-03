import React from "react";
import { motion } from "framer-motion";

/**
 * Normalizes a phone number to WhatsApp international format (digits only, prefixed with country code 91 for India if 10 digits).
 */
export const getCleanWhatsAppNumber = (raw?: string): string => {
  const input = (raw || import.meta.env.VITE_WHATSAPP_PHONE_NUMBER || "9096649556")
    .toString()
    .trim();
  const digitsOnly = input.replace(/\D/g, "");

  if (digitsOnly.length === 10) {
    return `91${digitsOnly}`;
  }
  return digitsOnly || "919096649556";
};

export const getWhatsAppUrl = (customMessage?: string): string => {
  const number = getCleanWhatsAppNumber();
  const message =
    customMessage ||
    import.meta.env.VITE_WHATSAPP_DEFAULT_MESSAGE ||
    "Hello Pawar Technology Services, I would like to enquire about your services.";

  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
};

interface WhatsAppButtonProps {
  className?: string;
}

export const WhatsAppButton: React.FC<WhatsAppButtonProps> = ({
  className = "",
}) => {
  const [isHovered, setIsHovered] = React.useState(false);
  const [visibleOnScroll, setVisibleOnScroll] = React.useState(false);
  const whatsappUrl = getWhatsAppUrl();

  React.useEffect(() => {
    const sync = () => {
      const distFromBottom =
        document.documentElement.scrollHeight -
        (window.scrollY + window.innerHeight);
      setVisibleOnScroll(window.scrollY > 420 && distFromBottom > 260);
    };
    sync();
    window.addEventListener("scroll", sync, { passive: true });
    window.addEventListener("resize", sync, { passive: true });
    return () => {
      window.removeEventListener("scroll", sync);
      window.removeEventListener("resize", sync);
    };
  }, []);

  return (
    <div
      className={`fixed bottom-3 right-3 z-40 items-center gap-3 sm:bottom-4 sm:right-5 ${
        visibleOnScroll ? "flex" : "hidden"
      } ${className}`}
    >
      {/* Subtle tooltip on hover (desktop) */}
      <motion.div
        initial={{ opacity: 0, x: 8 }}
        animate={{ opacity: isHovered ? 1 : 0, x: isHovered ? 0 : 8 }}
        transition={{ duration: 0.18 }}
        className="pointer-events-none hidden rounded-lg border border-[#00D9FF]/40 bg-[#071525]/95 px-3.5 py-2 shadow-[0_12px_32px_rgba(4,10,19,0.75)] backdrop-blur-md md:block"
      >
        <p className="text-xs font-semibold text-[#FFFFFF]">
          WhatsApp Advisory
        </p>
        <p className="font-mono text-xs text-[#35E6FF]">+91 90966 49556</p>
      </motion.div>

      <motion.a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Pawar Technology Services on WhatsApp"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        whileHover={{ scale: 1.06 }}
        whileTap={{ scale: 0.96 }}
        className="group relative flex h-10 w-10 items-center justify-center rounded-full border border-[#00D9FF]/50 bg-[#128C7E] text-white shadow-[0_10px_28px_rgba(4,10,19,0.7)] transition-colors hover:bg-[#149f8f] sm:h-11 sm:w-11"
      >
        <svg
          className="h-5 w-5 fill-white transition-transform duration-300 group-hover:scale-105 sm:h-6 sm:w-6"
          viewBox="0 0 24 24"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L0 24l6.335-1.662c1.746.953 3.71 1.456 5.711 1.457h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
        </svg>
      </motion.a>
    </div>
  );
};

export default WhatsAppButton;
