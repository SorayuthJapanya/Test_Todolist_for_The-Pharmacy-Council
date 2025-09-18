import { uploadToCloudinary } from "../config/cloudinary";
import TaskModel from "../models/task.model";

import type { Request, Response, NextFunction } from "express";
import type { UploadApiErrorResponse } from "cloudinary";

export const uploadTaskPic = (method: "post" | "put") => {
  return async (req: Request, res: Response, next: NextFunction) => {
    if (method === "put" && !req.file) {
      return next();
    }

    if (!req.file || !req.file.buffer) {
      return res.status(400).json({ message: "Task picture is required " });
    }

    try {
      const taskId = req.params.id
      const task = await TaskModel.findById(taskId).select('taskPic').exec()
      const publicId = task?.taskPic.replace("todolist-api/", '')
      const buffer = req.file?.buffer;
      const result = await uploadToCloudinary(buffer, publicId);

      if (!result)
        return res.status(500).json({ message: "Internal Server Error" });

      const taskPicUrl = result.url;

      req.body.taskPic = taskPicUrl;
      next();
    } catch (error: UploadApiErrorResponse | any) {
      res.status(error.http_code).json({
        message: error.message || "Upload Error",
      });
    }
  };
};
