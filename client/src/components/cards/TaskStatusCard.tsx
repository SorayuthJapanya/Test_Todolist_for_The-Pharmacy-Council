import { useAllTasks } from "@/hooks/useAllTasks";
import { ClipboardCopy } from "lucide-react";
import { useEffect, useState } from "react";
import { ToDoStatusBar } from "../common/TodoStatus";
import type { TodoStatusType } from "@/types/task";

interface TaskStatus {
  status: TodoStatusType;
  percentage: number;
}

export const TaskStatusCard = () => {
  const [taskStausState, setTaskStatusState] = useState<TaskStatus[]>([]);
  const { data: task } = useAllTasks({
    title: "",
    status: "",
    page: "",
    limit: "",
  });

  useEffect(() => {
    if (task) setTaskStatusState(task.taskStatus);
  }, [setTaskStatusState, task]);
  return (
    <div className="flex flex-col p-2 rounded-xl bg-base-100 shadow-white shadow-sm">
      {/* Header */}
      <div className="flex items-center gap-1 px-4 py-3">
        <ClipboardCopy className="size-4 md:size-5" />
        <p className="text-xs md:text-sm text-secondary">Task Status</p>
      </div>

      {/* Status */}
      <div className="w-full p-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 items-cetner gap-6 md:gap-4 lg:gap-2">
        {taskStausState.map((item, index) => (
          <ToDoStatusBar
            key={index}
            status={item.status}
            percentage={item.percentage}
          />
        ))}
      </div>
    </div>
  );
};
