import {axiosInstance} from "@/config/axiosInstace";
import type { AddNewTaskPayload, getAllTasksType, TaskId, updateTaskPayload } from "@/types/task";

export const getAllTasks = async ({
  title,
  status,
  page,
  limit,
}: getAllTasksType) => {
  const params = new URLSearchParams();

  if (title) params.append("title", title);

  if (Array.isArray(status)) {
    status.forEach((s) => params.append("status", s));
  } else if (status) {
    params.append("status", status);
  }

  params.append("page", page.toString());
  params.append("limit", limit.toString());
  const res = await axiosInstance.get(`/api/tasks?${params.toString()}`);
  return res.data;
};

export const getTask = async ({ taskId }: TaskId) => {
  const res = await axiosInstance.get(`/api/tasks/${taskId}`);
  return res.data;
};

export const addNewTaskApi = async (data: AddNewTaskPayload) => {
  console.log(data);
  const res = await axiosInstance.post("/api/tasks", data, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
  return res.data;
};

export const updateTaskApi = async (data: updateTaskPayload) => {
  const res = await axiosInstance.put(`/api/tasks/${data.taskId}`, data, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
  return res.data;
};

export const deleteTaskApi = async ({ taskId }: TaskId) => {
  const res = await axiosInstance.delete(`/api/tasks/${taskId}`);
  return res.data;
};
