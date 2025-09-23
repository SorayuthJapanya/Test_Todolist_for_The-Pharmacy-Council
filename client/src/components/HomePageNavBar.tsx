import { Link } from "react-router";
import { FlipLink } from "./common/FlipLink";
import { motion } from "framer-motion";
import { NavBarMobileHomePage } from "./NavBarMobileHomePage";

export const HomePageNavBar = () => {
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
            <p className="text-secondary">Task Management</p>
          </Link>
        </div>

        <div className="hidden sm:flex items-center gap-8">
          <FlipLink name="Login" path="/login" />
          <Link
            to={"/login"}
            className="btn bg-gradient-to-r from-secondary to-primary hover:from-purple-500 hover:to-pink-500 ease-in-out transition-transform transform hover:-translate-y-1 duration-300"
          >
            Start for free
          </Link>
        </div>
      </div>

      {/* Reponsice navBar */}
      <NavBarMobileHomePage />
    </motion.div>
  );
};
