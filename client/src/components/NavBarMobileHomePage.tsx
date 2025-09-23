import { useState } from "react";
import { NavBarButton } from "./common/NavBarButton";
import { AnimatePresence, motion } from "framer-motion";
import { FlipLink } from "./common/FlipLink";
import { Link } from "react-router";

export const NavBarMobileHomePage = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <div className="relative block sm:hidden px-4">
      <div className="flex items-center">
        <NavBarButton menuOpen={menuOpen} setMenuOpen={setMenuOpen} />
        <AnimatePresence initial={false}>
          {menuOpen && (
            <motion.div
              initial={{ opacity: 0, scale: 0, originX: 1, originY: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0 }}
              transition={{ type: "spring", duration: 1 }}
              className="absolute top-10 right-6 w-48 h-max rounded-md bg-neutral py-8 px-4 z-50"
            >
              <div className="flex flex-col items-center justify-center h-max w-full">
                <div className="flex flex-col gap-4 items-center">
                  <FlipLink name="Login" path="/login" />
                  <Link
                    to={"/login"}
                    className="btn bg-gradient-to-r from-secondary to-primary hover:from-purple-500 hover:to-pink-500 ease-in-out transition-transform transform hover:-translate-y-1 duration-300"
                  >
                    Start for free
                  </Link>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};
