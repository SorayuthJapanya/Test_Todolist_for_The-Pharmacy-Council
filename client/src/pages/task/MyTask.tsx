import { CurrentDateDisplay } from "@/components/common/CurrentDateDisplay";
import { CurrentGreetingDisplay } from "@/components/common/CurrentGreetingDisplay";
import { AddTaskModal } from "@/components/modals/AddTaskModal";
import { TaskDetailsModal } from "@/components/modals/TaskDetailsModal";
import { AllToDolist } from "@/components/section/AllToDolist";
import useAuthUser from "@/hooks/useAuthUser";
import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";
import { useState } from "react";

export const MyTask = () => {
  const [addTaskOpen, setAddTaskOpen] = useState(false);
  const [selectedTask, setSelectedTask] = useState<string | null>(null);

  const { data: authUser } = useAuthUser();

  const handleCloseAddTask = () => {
    setAddTaskOpen(false);
  };

  const handleCloseSelectedTask = () => {
    setSelectedTask(null);
  };

  const handleShowTaskDetail = (taskId: string | null) => {
    setSelectedTask((prev) => (prev === taskId ? null : taskId));
  };

  return (
    <div className="w-full min-h-[60vh] flex flex-col gap-6">
      {/* Header */}
      <motion.div
      initial={{ opacity: 0, y: 60 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.2 }}
        className="flex flex-col"
      >
        <CurrentGreetingDisplay username={authUser.username} />
        <CurrentDateDisplay
          container="flex gap-2 items-center"
          daysClassname="text-md text-gray-300"
          dateClassname="text-sm text-gray-300"
        />
      </motion.div>

      {/* Alltasks */}
      <div className="flex items-start justify-start gap-8">
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="flex-1 border border-gray-500 rounded-md shadow-sm p-2 space-y-6"
        >
          {/* Add task button */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            transition={{ type: "spring" }}
            className="btn btn-ghost hover:bg-neutral flex items-center gap-2"
            onClick={() => {
              setAddTaskOpen(true);
            }}
          >
            <Plus className="size-4" />
            <p className="text-xs md:text-sm text-secondary">Add Task</p>
          </motion.button>

          {/* To do list */}
          <AllToDolist onSelected={handleShowTaskDetail} />
        </motion.div>
      </div>

      {/* Task Details */}
      <AnimatePresence initial={false}>
        {selectedTask && (
          <TaskDetailsModal
            onClose={handleCloseSelectedTask}
            taskId={selectedTask}
          />
        )}
      </AnimatePresence>

      {/* Add Task Modal */}
      <AnimatePresence initial={false}>
        {addTaskOpen && <AddTaskModal onClose={handleCloseAddTask} />}
      </AnimatePresence>
    </div>
  );
};
