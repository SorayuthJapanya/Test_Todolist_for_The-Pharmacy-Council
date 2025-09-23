import { motion } from 'framer-motion'
import React from 'react'
import { EditTaskForm } from '../forms/task/EditTaskForm'

interface EditTaskModalProps {
    taskId: string | null
    onClose: () => void
}

export const EditTaskModal: React.FC<EditTaskModalProps> = ({onClose, taskId}) => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6 }}
      className="fixed inset-0 flex items-center justify-center bg-black/50 z-50 px-8"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0 }}
        transition={{ duration: 0.8, type: "spring" }}
        className="bg-neutral w-full max-w-4xl min-h-[20vh] p-4 rounded-xl shadow-gray-400 shadow-md space-y-6"
      >
        {/* Header */}
        <div className="flex items-center gap-4 justify-between">
          <h3 className="font-semibold text-md md:text-lg underline underline-offset-4 decoration-2 decoration-secondary">
            Edit Task
          </h3>
          <button
            onClick={onClose}
            className="p-1.5 rounded-md bg-base-100 hover:bg-base-300 duration-300 cursor-pointer font-medium hover:scale-105"
          >
            Close
          </button>
        </div>

        {/* Add Task Form */}
        <EditTaskForm taskId={taskId} onClose={onClose}/>
      </motion.div>
    </motion.div>
  )
}
