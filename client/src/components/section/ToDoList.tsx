import { AnimatePresence, motion } from "framer-motion";
import { CircleChevronDown, ClipboardClock, Plus } from "lucide-react";
import { ToDoCard } from "../cards/ToDoCard";
import { useState } from "react";
import { AddTaskModal } from "../modals/AddTaskModal";
import { useNavigate } from "react-router";

export const ToDoList = () => {
  const [addTaskOpen, setAddTaskOpen] = useState(false);
  const navigate = useNavigate()

  const handleCloseAddTask = () => {
    setAddTaskOpen(false);
  };

  const handleSeeMore = () => {
    navigate("/tasks")
    window.scrollTo(0, 0);
  }

  return (
    <div className="flex flex-col p-2 rounded-xl bg-base-100 shadow-white shadow-sm">
      {/* Header */}
      <div className="w-full flex items-center justify-between">
        <div className="flex items-center gap-1 pl-4">
          <ClipboardClock className="size-4 md:size-5" />
          <p className="text-xs md:text-sm text-secondary">To-Do</p>
        </div>

        {/* Add Task */}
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
      </div>

      {/* Todo Card */}
      <div className="px-4 py-2">
        <ToDoCard />
      </div>

      {/* See more button */}
      <div className="px-4">
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.9 }}
          className="btn bg-base-100 shadow-white shadow-sm flex items-center gap-2 w-full"
          onClick={handleSeeMore}
        >
          <CircleChevronDown className="size-4" />
          <p>See More</p>
        </motion.button>
      </div>

      <AnimatePresence initial={false}>
        {addTaskOpen && <AddTaskModal onClose={handleCloseAddTask} />}
      </AnimatePresence>
    </div>
  );
};
