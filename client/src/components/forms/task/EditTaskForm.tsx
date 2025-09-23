import { ImageDropzone } from "@/components/common/ImageDropzone";
import { GETTASK, GETTASKS, useGetTask } from "@/hooks/useAllTasks";
import { updateTaskApi } from "@/libs/api/task";
import type { updateTaskPayload } from "@/types/task";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Loader2 } from "lucide-react";
import React, {
  useEffect,
  useState,
  type ChangeEvent,
  type FormEvent,
} from "react";
import toast from "react-hot-toast";

interface EditTaskFormProps {
  taskId: string | null;
  onClose: () => void;
}

export const EditTaskForm: React.FC<EditTaskFormProps> = ({
  taskId,
  onClose,
}) => {
  const [editTaskData, setEditTaskData] = useState<updateTaskPayload>({
    taskId: "",
    taskPic: null,
    title: "",
    description: "",
    status: "",
  });
  const queryClient = useQueryClient();

  const { data: taskData, isLoading } = useGetTask(taskId);
  const { mutate: updateTask, isPending } = useMutation({
    mutationFn: (data: updateTaskPayload) => updateTaskApi(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [GETTASKS] });
      queryClient.invalidateQueries({ queryKey: [GETTASK] });
      toast.success("Task updated successfully");
      onClose();
    },
    onError: () => {
      toast.error("Update status failed");
    },
  });

  const handleInputChange = (e: ChangeEvent<HTMLInputElement>) => {
    setEditTaskData({
      ...editTaskData,
      [e.target.name]: e.target.value,
    });
  };

  const handleTextAreaChange = (e: ChangeEvent<HTMLTextAreaElement>) => {
    setEditTaskData({
      ...editTaskData,
      [e.target.name]: e.target.value,
    });
  };

  const handleEditTaskSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    updateTask(editTaskData);
  };

  useEffect(() => {
    if (taskData) {
      setEditTaskData({
        taskId: taskId,
        taskPic: taskData.taskPic,
        title: taskData.title,
        description: taskData.description,
        status: taskData.status,
      });
    }
  }, [taskId, taskData, setEditTaskData]);

  return isLoading ? (
    <div className="flex items-center justify-center">
      <Loader2 className="size-5 animate-spin" />
    </div>
  ) : (
    <form
      onSubmit={handleEditTaskSubmit}
      className="border border-gray-400 p-4 rounded-md w-full h-max space-y-6"
    >
      <div className="grid grid-cols-1 sm:grid-cols-[55%_45%] gap-4">
        {/* Input text & Text area*/}
        <div className="flex flex-col gap-4">
          {/* Title */}
          <div className="flex flex-col gap-2">
            <p>Title</p>
            <label className="input outline-none w-full flex items-center gap-2 hover:input-secondary duration-200">
              <input
                type="text"
                name="title"
                value={editTaskData?.title}
                onChange={handleInputChange}
                required
                placeholder="Enter task title (e.g., Fix login bug)"
                title="Only letters, numbers or dash"
              />
            </label>
          </div>

          {/* Description */}
          <div className="flex flex-col gap-2">
            <p>Description</p>
            <textarea
              name="description"
              value={editTaskData?.description}
              onChange={handleTextAreaChange}
              className="textarea textarea-md hover:textarea-secondary duration-200 w-full  h-36 sm:h-48"
              placeholder="Add more details or steps for this task"
            ></textarea>
          </div>
        </div>

        {/* Picture Input */}
        <ImageDropzone
          taskPic={editTaskData?.taskPic ? editTaskData?.taskPic : ""}
          onFileSelect={(file) =>
            setEditTaskData((prev) => ({ ...prev, taskPic: file }))
          }
        />
      </div>

      <button
        type="submit"
        className="btn btn-secondary text-white mt-12 sm:mt-0"
      >
        {isPending ? <Loader2 className="size-4 animate-spin" /> : "Done"}
      </button>
    </form>
  );
};
