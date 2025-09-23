import { motion } from "framer-motion";

interface FlipLinkProps {
  name: string;
  path: string;
}

export const FlipLink: React.FC<FlipLinkProps> = ({ name, path }) => {
  return (
    <motion.a
      initial="initial"
      whileHover="hovered"
      whileTap={{ scale: 0.8 }}
      transition={{type: "spring"}}
      href={path}
      className="relative bloce overflow-hidden whitespace-nowrap uppercase text-sm md:text-base"
    >
      {/* Before hovered */}
      <motion.div
        variants={{
          initial: { y: 0 },
          hovered: { y: "-100%" },
        }}
      >
        {name}
      </motion.div>

      {/* After hovered */}
      <motion.div
        className="absolute inset-0 text-secondary"
        variants={{
          initial: { y: "100%" },
          hovered: { y: "0%" },
        }}
      >
        {name}
      </motion.div>
    </motion.a>
  );
};
