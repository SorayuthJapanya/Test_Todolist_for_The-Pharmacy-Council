import { getAllTasks, getTask } from "@/libs/api/task";
import type { getAllTasksType, TaskId } from "@/types/task";
import { useQuery } from "@tanstack/react-query";

export const GETTASKS = "getAllTasks";
export const GETTASK = "getTask";

export const useAllTasks = (data: getAllTasksType) => {
  return useQuery({
    queryKey: [GETTASKS, data],
    queryFn: () => getAllTasks(data),
    staleTime: Infinity,
  });
};

export const useGetTask = (taskId: TaskId["taskId"]) => {
  return useQuery({
    queryKey: [GETTASK],
    queryFn: () => getTask({ taskId }),
  });
};
