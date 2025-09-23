import { useAllTasks } from "@/hooks/useAllTasks";
import type { Task } from "@/types/task";
import { useEffect, useState } from "react";
import { TodoStatus, ToDoStatusText } from "../common/TodoStatus";
import { CompletedOnDate } from "../common/CompletedDate";

export const CompletedTaskCard = () => {
  const [completedTask, setCompletedTask] = useState<Task[]>([]);
  const { data: tasks } = useAllTasks({
    title: "",
    status: "completed",
    page: "",
    limit: "3",
  });

  useEffect(() => {
    if (tasks) setCompletedTask(tasks.task);
  }, [setCompletedTask, tasks]);

  return (
    <>
      {completedTask.slice(0, 3).map((task, index) => (
        <div
          key={index}
          className="relative px-8 py-6 rounded-xl border mb-4 shadow-neutral shadow-sm space-y-4"
        >
          {/* status */}
          <div className="absolute top-2 left-2">
            <TodoStatus status={task.status} />
          </div>

          {/* Body */}
          <div className="flex flex-col">
            <h2 className="text-lg font-semibold">{task.title}</h2>
            <div className="flex flex-col lg:flex-row items-start gap-4 lg:gap-2 mb-4">
              <p className="flex-1 text-sm text-gray-400">{task.description}</p>
              <div className="flex-none w-full lg:w-30 h-40 md:h-30">
                <img
                  src={task.taskPic}
                  alt={task.title}
                  className="w-full h-full object-cover rounded-md"
                />
              </div>
            </div>

            <ToDoStatusText status={task.status} />
          </div>

          {/* Bottom */}
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between">
            <CompletedOnDate completedOn={task.completedOn} />
          </div>
        </div>
      ))}
    </>
  );
};
