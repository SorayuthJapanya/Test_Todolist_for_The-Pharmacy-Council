import { ImageDropzone } from "@/components/common/ImageDropzone";
import { GETTASKS } from "@/hooks/useAllTasks";
import { addNewTaskApi } from "@/libs/api/task";
import type { AddNewTaskPayload } from "@/types/task";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Loader2 } from "lucide-react";
import { useState, type ChangeEvent, type FormEvent } from "react";
import toast from "react-hot-toast";

interface AddTaskFromProps {
  onClose: () => void;
}

export const AddTaskForm: React.FC<AddTaskFromProps> = ({ onClose }) => {
  const [addTaskData, setAddTaskData] = useState<AddNewTaskPayload>({
    taskPic: null,
    title: "",
    description: "",
  });
  const queryClient = useQueryClient();

  const { mutate: addNewTask, isPending } = useMutation({
    mutationFn: addNewTaskApi,
    onSuccess: (res) => {
      queryClient.invalidateQueries({ queryKey: [GETTASKS] });
      toast.success(res.message);
      onClose();
    },
    onError: () => {
      toast.error("Create task failed");
    },
  });

  const handleInputChange = (e: ChangeEvent<HTMLInputElement>) => {
    setAddTaskData({
      ...addTaskData,
      [e.target.name]: e.target.value,
    });
  };

  const handleTextAreaChange = (e: ChangeEvent<HTMLTextAreaElement>) => {
    setAddTaskData({
      ...addTaskData,
      [e.target.name]: e.target.value,
    });
  };

  const handleAddNewSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (
      !addTaskData.title ||
      !addTaskData.description ||
      !addTaskData.taskPic
    ) {
      return toast.error("All feilds are required");
    }

    addNewTask(addTaskData);
  };

  return (
    <form
      onSubmit={handleAddNewSubmit}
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
                value={addTaskData?.title}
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
              onChange={handleTextAreaChange}
              className="textarea textarea-md hover:textarea-secondary duration-200 w-full h-36 sm:h-48"
              placeholder="Add more details or steps for this task"
            ></textarea>
          </div>
        </div>

        {/* Picture Input */}
        <ImageDropzone
          taskPic={addTaskData?.taskPic ? addTaskData?.taskPic : ""}
          onFileSelect={(file) =>
            setAddTaskData((prev) => ({ ...prev, taskPic: file }))
          }
        />
      </div>

      <button type="submit" className="btn btn-secondary text-white mt-12 sm:mt-0">
        {isPending ? <Loader2 className="size-4 animate-spin" /> : "Done"}
      </button>
    </form>
  );
};
