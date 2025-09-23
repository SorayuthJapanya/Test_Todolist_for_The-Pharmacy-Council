import { Link, useLocation } from "react-router";
import { CurrentDateDisplay } from "./common/CurrentDateDisplay";
import { navBarItems } from "@/libs/navBarItems";
import { NavBarMobile } from "./NavBarMobile";
import { FlipLink } from "./common/FlipLink";
import { motion } from "framer-motion";
import { useMutation } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { logoutApi } from "@/libs/api/auth";

export const NavBar = () => {
  const location = useLocation();
  const currentPath = location.pathname;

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
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.2 }}
      className="navbar bg-neutral/50 md:px-16 shadow-sm md:min-h-20"
    >
      <div className="w-full flex items-center justify-start">
        {/* Logo */}
        <div className="flex-1">
          <Link to={"/"} className="btn btn-ghost text-xl justify-start">
            {currentPath === "/dashboard" ? (
              <p>
                Dash<span className="text-secondary">Board</span>
              </p>
            ) : (
              <p>
                To<span className="text-secondary">-Do</span>
              </p>
            )}
          </Link>
        </div>

        <div className="hidden sm:flex items-center gap-8">
          {/* Menu */}
          <div className="flex items-center gap-6">
            {navBarItems.map((item, index) => (
              <FlipLink name={item.name} path={item.path} key={index} />
            ))}
          </div>

          {/* Logout Button */}
          <motion.button
            initial="initial"
            whileHover="hovered"
            whileTap={{ scale: 0.8 }}
            transition={{ type: "spring" }}
            onClick={handleClickLogOut}
            className="relative block overflow-hidden whitespace-nowrap uppercase text-sm md:text-base cursor-pointer"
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

          {/* Date Dispaly */}
          <div className="px-4">
            <CurrentDateDisplay
              container="flex flex-col"
              daysClassname="text-sm md:text-base"
              dateClassname="text-xs md:text-sm"
            />
          </div>
        </div>

        {/* Reponsice navBar */}
        <NavBarMobile />
      </div>
    </motion.div>
  );
};
