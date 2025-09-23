import { Request, Response } from "express";
import {
  createTaskService,
  getAllTasksById,
  getTaskByTaskId,
  updateTask,
} from "../services/task.service";
import TaskModel from "../models/task.model";
import UserModel from "../models/user.model";
import { Types } from "mongoose";

type createdTaskType = {
  taskPic: string;
  title: string;
  description: string;
};

type TaskStatus = "pendding" | "in-process" | "completed";

type updateTaskType = {
  taskPic: string;
  title: string;
  description: string;
  status?: string;
};

export const getAllTasksHandler = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    // get request
    const userId = req.userId;
    const title = (req.query.title as string) || "";
    const status = (req.query.status as TaskStatus) || "";
    const page = parseInt(req.query.page as string) || 1;
    const limit = parseInt(req.query.limit as string) || 10;
    const skip = (page - 1) * limit;

    // request data
    const data = {
      author: userId,
      title,
      page,
      limit,
      skip,
      status,
    };

    // getAlltask with userId
    const { task, totalTask, taskStatus } = await getAllTasksById(data);
    res.status(200).json({ page, totalTask, taskStatus, task: task });
  } catch (err) {
    console.log("Error in getAllTasks controller");
    const errorMessage = err instanceof Error && err.message;
    res
      .status(500)
      .json({ message: errorMessage || "Internal Server Error!!" });
  }
};

export const getTaskHandler = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    // get params
    const taskId = req.params.id;

    // get task using taskId
    const task = await getTaskByTaskId(taskId);

    // return task
    res.status(200).json(task);
  } catch (error) {
    console.log("Error in getTaskHanlder controller");
    const errorMessage = error instanceof Error && error.message;
    res
      .status(500)
      .json({ message: errorMessage || "Internal Server Error!!" });
  }
};

export const createTaskHandler = async (req: Request, res: Response) => {
  try {
    // receive request
    const userId = req.userId;
    const taskData: createdTaskType = req.body;
    // set up data
    const data = {
      ...taskData,
      author: userId,
    };

    // createTask
    const newTask = await createTaskService(data);

    // // return message and resposne
    res.status(201).json({ message: "Task created successfully", newTask });
  } catch (error) {
    console.log("Error in createTask controller");
    const errorMessage = error instanceof Error && error.message;
    res
      .status(500)
      .json({ message: errorMessage || "Internal Server Error!!" });
  }
};

export const updateTaskHandler = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    // get request
    const taskId = req.params.id as string;
    const userId = req.userId;
    const updateData: updateTaskType = req.body;

    const data = {
      ...updateData,
      taskId,
      author: userId,
      status: (req.body.status as TaskStatus) || "pendding",
    };
    
    const editTask = await updateTask(data);
    res.status(200).json({ message: "Task updated succesfully", editTask });
  } catch (error) {
    console.log("Error in updateTaskHandler controller");
    const errorMessage = error instanceof Error && error.message;
    res
      .status(500)
      .json({ message: errorMessage || "Internal Server Error!!" });
  }
};

export const deleteTaskHandler = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const taskId = req.params.id;
    const userId = req.userId;

    const task = await TaskModel.findById(taskId);
    const user = await UserModel.findById(userId);

    if (!task) res.status(400).json({ message: "Task not found" });
    if (!user) res.status(400).json({ message: "User not found" });

    if (!(task?.author as Types.ObjectId).equals(user?._id as Types.ObjectId)) {
      res
        .status(403)
        .json({ message: "Access denied, insufficient permission" });
    }

    await TaskModel.deleteOne(task?._id as Types.ObjectId);
    res.status(200).json({ message: "Task deleted successfully" });
  } catch (error) {
    console.log("Error in deleteTaskHandler controller");
    const errorMessage = error instanceof Error && error.message;
    res
      .status(500)
      .json({ message: errorMessage || "Internal Server Error!!" });
  }
};
