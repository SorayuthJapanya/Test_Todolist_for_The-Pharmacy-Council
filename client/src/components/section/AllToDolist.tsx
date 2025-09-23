import { GETTASKS, useAllTasks } from "@/hooks/useAllTasks";
import type { Task, TodoStatusType, updateTaskPayload } from "@/types/task";
import { useEffect, useState } from "react";
import { CreatedTaskDate } from "../common/CreatedTaskDate";
import { Edit, EllipsisVertical, Loader2, Trash2 } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { deleteTaskApi, updateTaskApi } from "@/libs/api/task";
import toast from "react-hot-toast";
import Swal from "sweetalert2";
import { EditTaskModal } from "../modals/EditTaskModal";

interface AllToDoListProps {
  onSelected: (taskId: string | null) => void;
}

export const AllToDolist: React.FC<AllToDoListProps> = ({ onSelected }) => {
  const [allTasksData, setAllTasksData] = useState<Task[]>([]);
  const [isTaskMenuOpen, setIsTaskMenuOpen] = useState<number | null>(null);
  const [seletedEditTask, setSelectedEdittask] = useState<string | null>(null);
  const [activeTaskId, setActiveTaskId] = useState<string | null>(null);

  const { data: allTasks, isLoading } = useAllTasks({
    title: "",
    status: ["pendding", "in-process"],
    page: "",
    limit: "",
  });

  const queryClient = useQueryClient();

  // deleteTask
  const { mutate: deleteTask } = useMutation({
    mutationFn: (taskId: string) => deleteTaskApi({ taskId }),
    onSuccess: (res) => {
      toast.success(res.message);
      queryClient.invalidateQueries({ queryKey: [GETTASKS] });
      setIsTaskMenuOpen(null);
    },
    onError: (error) => {
      toast.error(error.message);
    },
  });

  // update status
  const { mutate: updateStatus, isPending } = useMutation({
    mutationFn: (data: updateTaskPayload) => updateTaskApi(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [GETTASKS] });
      queryClient.invalidateQueries({ queryKey: ["getTask"] });
      toast.success("Status Updated");
    },
    onError: () => {
      toast.error("Update status failed");
    },
  });

  const handleSelectedTask = (taskId: string) => {
    onSelected(taskId);
  };

  const handleCheckCompleted = (taskId: string, status: TodoStatusType) => {
    setActiveTaskId(taskId);
    updateStatus(
      { taskId, status },
      {
        onSettled: () => setActiveTaskId(null),
      }
    );
  };

  const handleOpenTaskMenu = (
    e: React.MouseEvent<HTMLButtonElement>,
    index: number
  ) => {
    e.stopPropagation();
    setIsTaskMenuOpen((prev) => (prev === index ? null : index));
  };

  const handleClickEditTask = (
    e: React.MouseEvent<HTMLDivElement>,
    taskId: string
  ) => {
    e.stopPropagation();
    setSelectedEdittask(taskId);
    setIsTaskMenuOpen(null);
  };

  const handleCloseEditTask = () => {
    setSelectedEdittask(null);
  };

  const handleClickDeleteTask = async (
    e: React.MouseEvent<HTMLDivElement>,
    taskId: string
  ) => {
    e.stopPropagation();
    console.log(taskId);

    const result = await Swal.fire({
      title: "Are you sure?",
      text: "Do you want to delete this task?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Yes, delete it!",
    });

    if (result.isConfirmed) {
      deleteTask(taskId);
    }
  };

  useEffect(() => {
    if (allTasks) setAllTasksData(allTasks.task);
  }, [setAllTasksData, allTasks]);

  return (
    <div className="px-4 pb-4 space-y-4">
      {isLoading ? (
        <div className="flex items-center justify-center">
          <Loader2 className="size-5 animate-spin" />
        </div>
      ) : (
        <>
          {allTasksData.map((task, index) => (
            <div
              key={index}
              onClick={() => handleSelectedTask(task._id)}
              className="bg-base-100 shadow-gray-500 shadow-sm p-4 rounded-md cursor-pointer hover:bg-base-200 duration-300 hover:shadow-md"
            >
              <div className="flex items-center justify-between">
                {/* Left content */}
                <div className="flex items-center gap-4">
                  {isPending && activeTaskId === task._id ? (
                    <Loader2 className="size-4 animate-spin" />
                  ) : (
                    <input
                      type="checkbox"
                      onClick={(e) => e.stopPropagation()}
                      onChange={() =>
                        handleCheckCompleted(
                          task._id,
                          task.status === "completed" ? "pendding" : "completed"
                        )
                      }
                      className="checkbox checkbox-sm"
                      checked={task.status === "completed"}
                    />
                  )}

                  <h2 className="text-md md:text-lg font-medium">
                    {task.title}
                  </h2>
                </div>

                {/* Right content */}
                <div className="relative flex items-center gap-2">
                  {/* Date */}
                  <CreatedTaskDate createdAt={task.createdAt} />
                  {/* Action  Button */}
                  <button
                    onClick={(e) => handleOpenTaskMenu(e, index)}
                    className="hover:bg-neutral rounded-full p-1.5 duration-300 cursor-pointer"
                  >
                    <EllipsisVertical className="size-4 text-gray-300" />
                  </button>

                  <AnimatePresence initial={false}>
                    {isTaskMenuOpen === index && (
                      <motion.div
                        initial={{
                          opacity: 0,
                          scale: 0,
                          originX: 1,
                          originY: 0,
                        }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0 }}
                        transition={{ type: "spring", duration: 0.6 }}
                        className="absolute right-2 top-8 w-max min-h-16 bg-neutral rounded-md z-10 space-y-2 py-2"
                      >
                        {/* Edit Action */}
                        <div
                          onClick={(e) => handleClickEditTask(e, task._id)}
                          className="w-full p-2 hover:bg-base-100 duration-300 cursor-pointer"
                        >
                          <div className="flex items-center gap-2 text-gray-300">
                            <Edit className="size-4" />
                            <p>Edit</p>
                          </div>
                        </div>

                        {/* Delete Action */}
                        <div
                          onClick={(e) => handleClickDeleteTask(e, task._id)}
                          className="w-full p-2 hover:bg-base-100 duration-300 cursor-pointer"
                        >
                          <div className="flex items-center gap-2 text-gray-300">
                            <Trash2 className="size-4" />
                            <p>Deleted</p>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </div>
          ))}
        </>
      )}

      {/* Edit Task Modal */}
      <AnimatePresence initial={false}>
        {seletedEditTask && (
          <EditTaskModal
            taskId={seletedEditTask}
            onClose={handleCloseEditTask}
          />
        )}
      </AnimatePresence>
    </div>
  );
};
