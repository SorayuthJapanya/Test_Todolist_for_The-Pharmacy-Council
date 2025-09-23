export type TodoStatusType = "pendding" | "in-process" | "completed";

export interface getAllTasksType {
  title?: string;
  status?: TodoStatusType | TodoStatusType[] | "";
  page: string;
  limit: string;
}

export interface Task {
  _id: string;
  taskPic: string;
  title: string;
  description: string;
  status: "pendding" | "in-process" | "completed";
  createdAt: Date;
  completedOn: Date;
}

export interface TaskId {
  taskId: string | null;
}

export interface AddNewTaskPayload {
  taskPic: File | null;
  title: string;
  description: string;
}

export interface updateTaskPayload {
  taskId: string | null;
  taskPic?: File | null;
  title?: string;
  description?: string;
  status?: "pendding" | "in-process" | "completed" | "";
}
