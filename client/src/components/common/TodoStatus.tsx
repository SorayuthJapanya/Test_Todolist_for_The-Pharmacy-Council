import type { TodoStatusType } from "@/types/task";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { Circle } from "lucide-react";
import { useEffect } from "react";

interface TodoStatusProps {
  status: TodoStatusType;
}

interface TodoStatusBarProps {
  status: TodoStatusType;
  percentage: number;
}

export const TodoStatus: React.FC<TodoStatusProps> = ({ status }) => {
  const statusColor: Record<TodoStatusProps["status"], string> = {
    pendding: "text-accent",
    "in-process": "text-info",
    completed: "text-success",
  };

  return <Circle className={`size-4 ${statusColor[status]}`} />;
};

export const ToDoStatusText: React.FC<TodoStatusProps> = ({ status }) => {
  const statusColor: Record<TodoStatusProps["status"], string> = {
    pendding: "text-accent",
    "in-process": "text-info",
    completed: "text-success",
  };
  return (
    <p className="text-sm">
      Status: <span className={`${statusColor[status]}`}>{status}</span>
    </p>
  );
};

export const ToDoStatusBar: React.FC<TodoStatusBarProps> = ({
  status,
  percentage,
}) => {
  const statusColor: Record<TodoStatusProps["status"], string> = {
    pendding: "text-accent fill-accent",
    "in-process": "text-info fill-info",
    completed: "text-success fill-success",
  };

  // motion value
  const progress = useMotionValue(0);

  // ทำให้ค่า smooth ด้วย spring
  const smoothProgress = useSpring(progress, { stiffness: 100, damping: 20 });

  // แปลง motion value เป็นตัวเลข integer
  const progressText = useTransform(smoothProgress, (val) => Math.round(val));

  useEffect(() => {
    progress.set(percentage);
  }, [percentage, progress]);

  return (
    <div className="flex flex-col gap-4 w-full justify-center items-center">
      <motion.div
        className={`radial-progress ${statusColor[status]} flex items-center gap-1`}
        style={
          {
            "--value": smoothProgress as unknown as string,
          } as React.CSSProperties
        }
        aria-valuenow={percentage}
        role="progressbar"
      >
        <motion.span>{progressText}</motion.span> %
      </motion.div>

      <div className="flex items-center gap-2 text-xs md:text-sm">
        <Circle className={`size-3 ${statusColor[status]}`} />
        <p>{status}</p>
      </div>
    </div>
  );
};
