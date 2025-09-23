import { GETTASKS } from "@/hooks/useAllTasks";
import { updateTaskApi } from "@/libs/api/task";
import type { TodoStatusType, updateTaskPayload } from "@/types/task";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Circle, Loader2 } from "lucide-react";
import toast from "react-hot-toast";

interface ChangeStatusButtonProps {
  taskId: string;
  statusInput: TodoStatusType;
}

export const ChangeStatusButton: React.FC<ChangeStatusButtonProps> = ({
  statusInput,
  taskId,
}) => {
  const statuses: TodoStatusType[] = ["pendding", "in-process", "completed"];
  const queryClient = useQueryClient();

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

  // กำหนดสีตามสถานะ
  const textColor: Record<TodoStatusType, string> = {
    pendding: "text-accent",
    "in-process": "text-info",
    completed: "text-success",
  };

  const fillColor: Record<TodoStatusType, string> = {
    pendding: "fill-accent",
    "in-process": "fill-info",
    completed: "fill-success",
  };

  const handleChangeStatus = (status: TodoStatusType) => {
    if (status === statusInput) return; // ไม่ต้องอัปเดตถ้าเลือก status เดิม
    updateStatus({ taskId, status });
  };

  return (
    <>
      {isPending ? (
        <div className="flex items-center justify-center gap-2">
          <p>Uploading...</p>
          <Loader2 className="size-3 animate-spin" />
        </div>
      ) : (
        <div className="flex items-center gap-2">
          {statuses.map((status) => (
            <div
              key={status}
              onClick={() => handleChangeStatus(status)}
              className="flex items-center gap-2 text-xs md:text-sm cursor-pointer"
            >
              <Circle
                className={`size-3 ${textColor[status]} ${
                  statusInput === status ? fillColor[statusInput] : ""
                }`}
              />
              <p>{status}</p>
            </div>
          ))}
        </div>
      )}
    </>
  );
};
