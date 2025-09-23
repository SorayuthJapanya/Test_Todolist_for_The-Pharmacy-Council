
import { LoginForm } from "@/components/forms/auth/LoginForm";
import { motion } from "framer-motion";

export const Login = () => {
  return (
     <div className="flex flex-col gap-2">
      <motion.h1
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="text-2xl md:text-3xl lg:text-4xl font-semibold"
      >
        Login
      </motion.h1>
      <motion.div
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="card w-full min-w-80 md:min-w-96 bg-base-100 shadow-md"
      >
        <LoginForm />
      </motion.div>
    </div>
  )
}
