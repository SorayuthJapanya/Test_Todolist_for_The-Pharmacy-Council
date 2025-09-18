import { Types } from "mongoose";
import UserModel from "../models/user.model";
import cloudinary from "../config/cloudinary";
import TaskModel from "../models/task.model";

export type getAllTasksByIdParams = {
  author: Types.ObjectId;
  title?: string;
  page: number;
  limit: number;
  skip: number;
};

export type CreateTaskParams = {
  taskPic: string;
  author: Types.ObjectId;
  title: string;
  description: string;
};

type TaskStatus = "pendding" | "in-process" | "completed";

export type UpdateTaskParams = {
  taskPic: string;
  taskId: string;
  author: Types.ObjectId;
  title: string;
  description: string;
  status: TaskStatus;
};

export const getAllTasksById = async (data: getAllTasksByIdParams) => {
  // verify userId
  const user = await UserModel.findById(data.author);
  console.log(user?._id);
  if (!user) throw new Error("User not found");

  // get query title
  const title = data.title as string;
  let query: Record<string, any> = {};
  if (title && title.trim() !== "") {
    query.title = { $regex: title.trim(), $options: "i" };
  }

  // get task
  const task = await TaskModel.find({ ...query, author: user._id })
    .sort({ createdAt: -1 })
    .skip(data.skip)
    .limit(data.limit);

  const totalTask = await TaskModel.countDocuments({
    author: user._id,
  });

  if (task.length === 0) throw new Error("No task found");

  return { task, totalTask };
};

export const getTaskByTaskId = async (val: string) => {
  const task = await TaskModel.findById({ _id: val });
  if (!task) throw new Error("Not found this task");
  return task;
};

export const createTaskService = async (data: CreateTaskParams) => {
  // verify author
  const user = await UserModel.findById(data.author);
  if (!user) throw new Error("User not found");

  // Create task
  const newTask = await TaskModel.create({
    taskPic: data.taskPic,
    author: user._id,
    title: data.title,
    description: data.description,
  });

  return newTask;
};

export const updateTask = async (data: UpdateTaskParams) => {
  const task = await TaskModel.findById(data.taskId);
  const user = await UserModel.findById(data.author);

  if (!task) throw new Error("Task not found");
  if (!user) throw new Error("User not found");
  if (!(task.author as Types.ObjectId).equals(user?._id as Types.ObjectId)) {
    throw new Error("Access denied, insufficient permission");
  }

  if (data.taskPic) task.taskPic = data.taskPic;
  if (data.title) task.title = data.title;
  if (data.description) task.description = data.description;
  if (data.status) task.status = data.status;

  const editTask = await task.save();
  return editTask;
};
