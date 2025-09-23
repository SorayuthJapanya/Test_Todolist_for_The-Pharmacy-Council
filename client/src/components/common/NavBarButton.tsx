import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";

interface NavBarItemsToggleProps {
  menuOpen: boolean;
  setMenuOpen: (_: boolean) => void;
}

export const NavBarButton: React.FC<NavBarItemsToggleProps> = ({
  menuOpen,
  setMenuOpen,
}) => {
  return (
    <motion.div
      initial={{ y: 0 }}
      whileHover={{ rotate: 180 }}
      className="p-1.5 rounded-full hover:border hover:border-secondary hover:text-secondary cursor-pointer duration-50 z-20"
      onClick={() => setMenuOpen(!menuOpen)}
    >
      <AnimatePresence mode="wait" initial={false}>
        {menuOpen ? (
          <motion.div
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0.5, scale: 0, rotate: 180 }}
            key="X"
          >
            <X className="size-6" />
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0.5, scale: 0, rotate: 180 }}
            key="Menu"
          >
            <Menu className="size-6" />
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};
