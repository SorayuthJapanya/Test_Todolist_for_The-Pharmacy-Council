import { ClipboardCheck } from "lucide-react";

import { CompletedTaskCard } from "../cards/CompletedTaskCard";

export const CompletedTask = () => {
  return (
    <div className="flex flex-col p-2 rounded-xl bg-base-100 shadow-white shadow-sm">
      {/* Header */}
      <div className="flex items-center gap-1 px-4 py-3">
        <ClipboardCheck className="size-4 md:size-5" />
        <p className="text-xs md:text-sm text-secondary">Completed Task</p>
      </div>

      {/* Completed Task Card */}
      <div className="px-4 py-2">
        <CompletedTaskCard />
      </div>
    </div>
  );
};
