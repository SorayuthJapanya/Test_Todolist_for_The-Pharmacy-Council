import mongoose, { Schema, Types, model } from "mongoose";

export interface TaskDocument extends mongoose.Document {
  taskPic: string;
  author: Types.ObjectId;
  title: string;
  description: string;
  status: "pendding" | "in-process" | "completed";
  completedOn?: Date | null;
  createdAt: Date;
  updatedAt: Date;
}

const taskSchema = new Schema<TaskDocument>(
  {
    taskPic: {
      type: String,
      required: [true, "Task picture is required"],
    },
    author: {
      type: Schema.Types.ObjectId,
      required: [true, "Author is required"],
    },
    title: {
      type: String,
      required: [true, "Title is required"],
      trim: true,
    },
    description: {
      type: String,
    },
    status: {
      type: String,
      enum: ["pendding", "in-process", "completed"],
      default: "pendding",
      required: true,
    },
    completedOn: {
      type: Date,
      default: null,
    },
  },
  { timestamps: true }
);

taskSchema.pre("save", function (next) {
  if (this.isModified("status")) {
    if (this.status === "completed") {
      this.completedOn = new Date();
    } else {
      this.completedOn = null;
    }
  }
  next();
});

const TaskModel = model<TaskDocument>("Task", taskSchema);
export default TaskModel;
