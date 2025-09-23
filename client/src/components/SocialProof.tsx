import { animate, motion, useMotionValue, useTransform } from "framer-motion";
import { useEffect } from "react";

export const SocialProof = () => {
  const Count = ({ from = 0, to }: { from?: number; to: number }) => {
    const count = useMotionValue(from);
    const rounded = useTransform(count, (lastest) => Math.floor(lastest));

    useEffect(() => {
      const controls = animate(count, to, { duration: 2 });
      return controls.stop;
    });

    return <motion.span>{rounded}</motion.span>;
  };
  return (
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      className="flex items-center space-x-6 pt-8 border-t border-white/20"
    >
      <div className="text-center">
        <div className="text-2xl font-bold text-white">
          <Count to={99} />%
        </div>
        <div className="text-sm text-gray-400">Uptime</div>
      </div>
      <div className="text-center">
        <div className="text-2xl font-bold text-white">
          <Count to={4.9} />★
        </div>
        <div className="text-sm text-gray-400">Rating</div>
      </div>
      <div className="text-center">
        <div className="text-2xl font-bold text-white">
          <Count to={5000} /> +
        </div>
        <div className="text-sm text-gray-400">Users</div>
      </div>
    </motion.div>
  );
};
