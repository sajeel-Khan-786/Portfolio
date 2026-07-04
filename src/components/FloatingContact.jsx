import { motion } from "framer-motion";
import { HiOutlineChatAlt2 } from "react-icons/hi";

// A persistent floating "Contact Us" button, visible on every page/section
// so visitors can always reach out no matter where they scroll to.
export default function FloatingContact() {
  return (
    <motion.a
      href="#contact"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 1 }}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.97 }}
      className="fixed bottom-5 right-5 md:bottom-8 md:right-8 z-[60] inline-flex items-center gap-2 bg-gold text-ink font-mono text-xs md:text-sm uppercase tracking-widest px-5 py-3.5 md:px-6 md:py-4 rounded-full shadow-gold hover:bg-gold-light transition-colors"
    >
      <HiOutlineChatAlt2 className="text-base md:text-lg" />
      Contact Us
    </motion.a>
  );
}
