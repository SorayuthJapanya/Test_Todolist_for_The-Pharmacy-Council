import { useEffect, useState } from "react";
import { TodoStatus, ToDoStatusText } from "../common/TodoStatus";
import { CreatedTaskDate } from "../common/CreatedTaskDate";
import type { Task } from "@/types/task";
import { TaskDetailsModal } from "../modals/TaskDetailsModal";
import { AnimatePresence, motion } from "framer-motion";
import { useAllTasks } from "@/hooks/useAllTasks";

export const ToDoCard = () => {
  const [tasksData, setTaskData] = useState<Task[]>([]);
  const [selectedTaskId, setSelectedTaskId] = useState<string | null>(null);

  const { data: tasks } = useAllTasks({
    title: "",
    status: ["pendding", "in-process"],
    page: "",
    limit: "3",
  });

  const handleShowTaskDetail = (taskId: string) => {
    setSelectedTaskId(taskId);
  };

  const handleClosrTaskDetail = () => {
    setSelectedTaskId(null);
  };

  useEffect(() => {
    if (tasks) setTaskData(tasks.task);
  }, [setTaskData, tasks]);

  return (
    <div>
      {tasksData.map((task) => (
        <div
          key={task._id}
          onClick={() => handleShowTaskDetail(task._id)}
          className="group relative px-8 py-6 rounded-xl border mb-4 shadow-neutral shadow-sm hover:shadow-xl duration-300 transition-all space-y-4 cursor-pointer"
        >
          {/* status */}
          <div className="absolute top-2 left-2">
            <TodoStatus status={task.status} />
          </div>

          {/* Body */}
          <div className="flex flex-col">
            <h2 className="text-lg font-semibold">{task.title}</h2>
            <div className="flex flex-col lg:flex-row items-start gap-4 lg:gap-2">
              <p className="flex-1 text-sm text-gray-400">{task.description}</p>
              <div className="flex-none w-full lg:w-30 h-40 md:h-30">
                <motion.img
                  src={task.taskPic}
                  alt={task.title}
                  className="w-full h-full object-cover rounded-md group-hover:scale-110 transition-all duration-300"
                />
              </div>
            </div>
          </div>

          {/* Bottom */}
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between">
            <ToDoStatusText status={task.status} />
            <CreatedTaskDate createdAt={task.createdAt} />
          </div>
        </div>
      ))}

      {/* Modal */}
      <AnimatePresence initial={false}>
        {selectedTaskId && (
            <TaskDetailsModal
              taskId={selectedTaskId}
              onClose={handleClosrTaskDetail}
            />
        )}
      </AnimatePresence>
    </div>
  );
};
