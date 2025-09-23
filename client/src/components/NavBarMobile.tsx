import { navBarItems } from "@/libs/navBarItems";
import { useState } from "react";
import { NavBarButton } from "./common/NavBarButton";
import { CurrentDateDisplay } from "./common/CurrentDateDisplay";
import { FlipLink } from "./common/FlipLink";
import { AnimatePresence, motion } from "framer-motion";
import { useMutation } from "@tanstack/react-query";
import { logoutApi } from "@/libs/api/auth";
import toast from "react-hot-toast";

export const NavBarMobile = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const { mutate: logoutHandler } = useMutation({
    mutationFn: logoutApi,
    onSuccess: (res) => {
      toast.success(res.message);
      window.location.reload();
    },
    onError: (error) => {
      toast.error(error.message);
    },
  });

  const handleClickLogOut = () => {
    logoutHandler();
  };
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
              className="absolute -top-1 right-2 w-64 min-h-64 rounded-md bg-neutral py-10 px-8 z-10"
            >
              <div className="flex flex-col items-start justify-between h-45 w-full">
                <div className="flex flex-col gap-4">
                  <ul className="flex flex-col gap-4 flex-1">
                    {navBarItems.map((item, index) => (
                      <FlipLink name={item.name} path={item.path} key={index} />
                    ))}
                  </ul>

                  {/* Logout Button */}
                  <motion.button
                    initial="initial"
                    whileHover="hovered"
                    whileTap={{ scale: 0.8 }}
                    transition={{ type: "spring" }}
                    onClick={handleClickLogOut}
                    className="relative block overflow-hidden whitespace-nowrap uppercase text-start text-sm md:text-base cursor-pointer"
                  >
                    {/* Before hovered */}
                    <motion.div
                      variants={{
                        initial: { y: 0 },
                        hovered: { y: "-100%" },
                      }}
                    >
                      Logout
                    </motion.div>

                    {/* After hovered */}
                    <motion.div
                      className="absolute inset-0 text-secondary"
                      variants={{
                        initial: { y: "100%" },
                        hovered: { y: "0%" },
                      }}
                    >
                      Logout
                    </motion.div>
                  </motion.button>
                </div>

                <CurrentDateDisplay
                  container="flex gap-2 items-center"
                  daysClassname="text-md text-secondary font-medium"
                  dateClassname="text-sm"
                />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};
