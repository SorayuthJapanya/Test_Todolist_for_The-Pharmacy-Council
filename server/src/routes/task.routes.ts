import { Router } from "express";
import { authenticate } from "../middlewares/auth.middleware";
import {
  getAllTasksHandler,
  createTaskHandler,
  getTaskHandler,
  updateTaskHandler,
  deleteTaskHandler,
} from "../controllers/task.controller";
import multer from "multer";
import { uploadTaskPic } from "../middlewares/uploadTaskPicture";

const taskRoutes = Router();
const taskPicUpload = multer()

// Get all task using userID
taskRoutes.get("/", authenticate, getAllTasksHandler);

// Get task using task Id
taskRoutes.get("/:id", authenticate, getTaskHandler);

// Create Task
taskRoutes.post(
  "/",
  authenticate,
  taskPicUpload.single("taskPic"),
  uploadTaskPic('post'),
  createTaskHandler
);

// Update task
taskRoutes.put(
  "/:id",
  authenticate,
  taskPicUpload.single("taskPic"),
  uploadTaskPic('put'),
  updateTaskHandler
);

// Delete task
taskRoutes.delete("/:id", authenticate, deleteTaskHandler)

export default taskRoutes;
