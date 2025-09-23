import { useAllTasks } from "@/hooks/useAllTasks";
import { Loader2 } from "lucide-react";
import { ToDoList } from "../section/ToDoList";
import { TaskStatusCard } from "../cards/TaskStatusCard";
import { CompletedTask } from "../section/CompletedTask";
import { motion } from "framer-motion";

export const AllTaskDetails = () => {
  const { isLoading } = useAllTasks({
    title: "",
    status: "",
    page: "",
    limit: "",
  });
  return isLoading ? (
    <div className="flex items-center justify-center">
      <Loader2 className="size-5 animate-spin" />
    </div>
  ) : (
    <motion.div
      initial={{ opacity: 0, y: 60 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.3 }}
      className="p-8 rounded-sm border min-h-96 shadow-white shadow-sm "
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* All task */}
        <ToDoList />
        {/* Status & Completed task */}
        <div className="flex flex-col gap-6">
          <TaskStatusCard />
          <CompletedTask />
        </div>
      </div>
    </motion.div>
  );
};
