import React from 'react';
import TaskCard from './TaskCard';
import { FiInbox } from 'react-icons/fi';

const TaskList = ({ tasks, toggleStatus, deleteTask }) => {
  if (tasks.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16 px-4">
        <div className="bg-gray-100 dark:bg-gray-800 rounded-full p-6 mb-4">
          <FiInbox className="w-12 h-12 text-gray-400 dark:text-gray-500" />
        </div>
        <h3 className="text-xl font-semibold text-gray-700 dark:text-gray-300 mb-2">
          No tasks found
        </h3>
        <p className="text-gray-500 dark:text-gray-400 text-center">
          {tasks.length === 0 
            ? "Start by adding a new task above!" 
            : "Try adjusting your search or filter to find what you're looking for."}
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {tasks.map((task) => (
        <div key={task.id} className="bounce-in">
          <TaskCard
            task={task}
            toggleStatus={toggleStatus}
            deleteTask={deleteTask}
          />
        </div>
      ))}
    </div>
  );
};

export default TaskList;