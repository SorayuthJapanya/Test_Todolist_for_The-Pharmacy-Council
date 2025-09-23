import { AllTaskDetails } from "@/components/dashboard/AllTaskDetails";
import useAuthUser from "@/hooks/useAuthUser";
import { motion } from "framer-motion";

export const Dashboard = () => {
  const { data: authUser } = useAuthUser();

  return (
    <div className="flex flex-col gap-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 60 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="text-xl sm:text-2xl md:text-3xl font-bold"
      >
        <h1>Welcome back, {authUser.username} 👋</h1>
      </motion.div>

      <AllTaskDetails />
    </div>
  );
};
