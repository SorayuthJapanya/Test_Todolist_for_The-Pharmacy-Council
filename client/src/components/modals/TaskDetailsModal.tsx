import { deleteTaskApi, getTask } from "@/libs/api/task";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { AnimatePresence, motion } from "framer-motion";
import { Edit, Loader2, Trash2 } from "lucide-react";
import { ToDoStatusText } from "../common/TodoStatus";
import { CreatedTaskDate } from "../common/CreatedTaskDate";
import Swal from "sweetalert2";
import toast from "react-hot-toast";
import { GETTASKS } from "@/hooks/useAllTasks";
import { ChangeStatusButton } from "../common/ChangeStatusButton";
import { useState } from "react";
import { EditTaskModal } from "./EditTaskModal";

interface TaskDetailsModal {
  taskId: string;
  onClose: () => void;
}

export const TaskDetailsModal: React.FC<TaskDetailsModal> = ({
  taskId,
  onClose,
}) => {
  const [selectedTask, setSelectedTask] = useState<string | null>(null);
  const queryClient = useQueryClient();

  // Get task
  const { data: task, isLoading } = useQuery({
    queryKey: ["getTask"],
    queryFn: () => getTask({ taskId }),
  });

  // deleteTask
  const { mutate: deleteTask } = useMutation({
    mutationFn: (taskId: string) => deleteTaskApi({ taskId }),
    onSuccess: (res) => {
      queryClient.invalidateQueries({ queryKey: [GETTASKS] });
      toast.success(res.message);
      onClose();
    },
    onError: (error) => {
      toast.error(error.message);
    },
  });

  const handleClickEdit = (taskId: string) => {
    setSelectedTask(taskId);
  };

  const handleCloseEdit = () => {
    setSelectedTask(null);
  };

  const handleDeleteTask = async (taskId: string) => {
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

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6 }}
      className="fixed inset-0 flex items-center justify-center bg-black/50 z-50 px-8"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0 }}
        transition={{ duration: 0.8, type: "spring" }}
        className="bg-neutral w-full max-w-xl min-h-[40vh] p-4 rounded-xl shadow-white shadow-sm"
      >
        {isLoading ? (
          <div className="flex items-center justify-center">
            <Loader2 className="size-5 animate-spin" />
          </div>
        ) : (
          <div className="flex flex-col gap-6">
            {/* Image & Title */}
            <div className="flex flex-col sm:flex-row items-start gap-4 sm:gap-8">
              {/* Image */}
              <div className="w-full sm:w-full h-50">
                <img
                  src={task.taskPic}
                  alt={task.title}
                  className="w-full h-full object-cover rounded-xl hover:scale-105 duration-300 cursor-pointer"
                />
              </div>
              {/* Title */}
              <div className="flex flex-col justify-end items-center sm:items-start w-full gap-4">
                <h2 className="font-semibold text-xl sm:text-2xl">
                  {task.title}
                </h2>
                <ToDoStatusText status={task.status} />
                <CreatedTaskDate createdAt={task.createdAt} />
              </div>
            </div>

            {/* Description */}
            <p className="text-xs sm:text-sm text-gray-300">
              {task.description}
            </p>

            {/* Buttom */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 md:">
              {/* Status Action */}
              <ChangeStatusButton taskId={task._id} statusInput={task.status} />
              {/* Button Action */}
              <div className="flex items-center gap-2">
                {/* Delete Action */}
                <button
                  onClick={() => handleDeleteTask(taskId)}
                  className="p-1.5 rounded-md bg-red-400 hover:scale-105 hover:bg-red-500 cursor-pointer duration-200"
                >
                  <Trash2 className="size-5" />
                </button>
                {/* Edit Action */}
                <button
                  onClick={() => handleClickEdit(task._id)}
                  className="p-1.5 rounded-md bg-blue-500 hover:scale-105 hover:bg-blue-600 cursor-pointer duration-200"
                >
                  <Edit className="size-5" />
                </button>
                {/* Close */}
                <button
                  onClick={onClose}
                  className="p-1.5 rounded-md bg-base-100 hover:bg-base-300 duration-300 cursor-pointer font-medium hover:scale-105"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        )}

        <AnimatePresence initial={false}>
          {selectedTask && (
            <EditTaskModal onClose={handleCloseEdit} taskId={selectedTask} />
          )}
        </AnimatePresence>
      </motion.div>
    </motion.div>
  );
};
