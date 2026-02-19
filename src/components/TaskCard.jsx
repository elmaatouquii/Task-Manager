import React, { useState } from 'react';
import { FiCheckCircle, FiCircle, FiTrash2, FiCalendar, FiClock, FiFlag } from 'react-icons/fi';

const TaskCard = ({ task, toggleStatus, deleteTask }) => {
  const [isDeleting, setIsDeleting] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  const handleDelete = () => {
    setIsDeleting(true);
    setTimeout(() => {
      deleteTask(task.id);
    }, 300);
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const today = new Date();
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);

    if (date.toDateString() === today.toDateString()) {
      return 'Today';
    } else if (date.toDateString() === yesterday.toDateString()) {
      return 'Yesterday';
    } else {
      return date.toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: date.getFullYear() !== today.getFullYear() ? 'numeric' : undefined
      }).replace(',', '');
    }
  };

  const getPriorityColor = (priority) => {
    const colors = {
      Low: {
        bg: 'bg-gradient-to-r from-green-400 to-green-500',
        text: 'text-white',
        icon: <FiFlag className="w-3 h-3" />
      },
      Medium: {
        bg: 'bg-gradient-to-r from-yellow-400 to-orange-400',
        text: 'text-white',
        icon: <FiFlag className="w-3 h-3" />
      },
      High: {
        bg: 'bg-gradient-to-r from-red-500 to-pink-500',
        text: 'text-white',
        icon: <FiFlag className="w-3 h-3" />
      }
    };
    return colors[priority] || colors.Low;
  };

  const getCategoryColor = (category) => {
    const colors = {
      Work: 'bg-gradient-to-r from-blue-500 to-indigo-500 text-white',
      Personal: 'bg-gradient-to-r from-purple-500 to-pink-500 text-white',
      Study: 'bg-gradient-to-r from-indigo-500 to-blue-500 text-white',
      Health: 'bg-gradient-to-r from-green-500 to-emerald-500 text-white',
      Shopping: 'bg-gradient-to-r from-pink-500 to-rose-500 text-white',
      Other: 'bg-gradient-to-r from-gray-500 to-slate-500 text-white'
    };
    return colors[category] || colors.Other;
  };

  const priorityStyle = getPriorityColor(task.priority);
  const categoryStyle = getCategoryColor(task.category);

  return (
    <div
      className={`group relative bg-white dark:bg-gray-800 rounded-2xl shadow-lg hover:shadow-2xl 
                  transition-all duration-300 overflow-hidden
                  ${isDeleting ? 'opacity-0 scale-75 rotate-3' : 'opacity-100 scale-100 rotate-0'}
                  ${task.status === 'Done' ? 'opacity-75' : ''}
                  hover:-translate-y-1 hover:shadow-blue-500/10 dark:hover:shadow-blue-500/5`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Gradient border effect */}
      <div className="absolute inset-0 bg-gradient-to-r from-blue-500/20 to-indigo-500/20 opacity-0 
                      group-hover:opacity-100 transition-opacity duration-300" />
      
      {/* Status indicator line */}
      <div className={`absolute top-0 left-0 w-full h-1 
                      ${task.status === 'Done' 
                        ? 'bg-gradient-to-r from-green-500 to-emerald-500' 
                        : 'bg-gradient-to-r from-yellow-500 to-orange-500'}`} />
      
      <div className="relative p-6">
        {/* Header with title and delete button */}
        <div className="flex justify-between items-start mb-4">
          <div className="flex-1">
            <h3 className={`text-xl font-bold mb-2 transition-all duration-200
                          ${task.status === 'Done' 
                            ? 'line-through text-gray-400 dark:text-gray-500' 
                            : 'text-gray-800 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400'}`}>
              {task.title}
            </h3>
          </div>
          
          {/* Delete button */}
          <button
            onClick={handleDelete}
            className={`p-2 rounded-lg transition-all duration-200
                       ${isHovered 
                         ? 'bg-red-50 dark:bg-red-900/30 text-red-500 rotate-12 scale-110' 
                         : 'bg-gray-100 dark:bg-gray-700 text-gray-400 dark:text-gray-500'}`}
            aria-label="Delete task"
          >
            <FiTrash2 className="w-4 h-4" />
          </button>
        </div>

        {/* Tags section */}
        <div className="flex flex-wrap gap-2 mb-4">
          {/* Priority badge */}
          <div className={`inline-flex items-center space-x-1 px-3 py-1.5 rounded-full text-xs font-semibold 
                          ${priorityStyle.bg} ${priorityStyle.text} shadow-md`}>
            {priorityStyle.icon}
            <span>{task.priority}</span>
          </div>

          {/* Category badge */}
          <div className={`inline-flex items-center px-3 py-1.5 rounded-full text-xs font-semibold 
                          ${categoryStyle} shadow-md`}>
            {task.category}
          </div>

          {/* Date badge */}
          <div className="inline-flex items-center space-x-1 px-3 py-1.5 rounded-full text-xs font-medium
                          bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300">
            <FiCalendar className="w-3 h-3" />
            <span>{formatDate(task.createdAt)}</span>
          </div>

          {/* Time badge (if recent) */}
          {new Date(task.createdAt) > new Date(Date.now() - 24*60*60*1000) && (
            <div className="inline-flex items-center space-x-1 px-3 py-1.5 rounded-full text-xs font-medium
                          bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400">
              <FiClock className="w-3 h-3" />
              <span>New</span>
            </div>
          )}
        </div>

        {/* Footer with status toggle */}
        <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-100 dark:border-gray-700">
          <button
            onClick={() => toggleStatus(task.id)}
            className={`flex items-center space-x-2 px-4 py-2 rounded-xl transition-all duration-200
                       ${task.status === 'Done' 
                         ? 'bg-green-50 dark:bg-green-900/30 text-green-600 dark:text-green-400 hover:bg-green-100 dark:hover:bg-green-900/50' 
                         : 'bg-yellow-50 dark:bg-yellow-900/30 text-yellow-600 dark:text-yellow-400 hover:bg-yellow-100 dark:hover:bg-yellow-900/50'}
                       hover:scale-105 active:scale-95`}
          >
            {task.status === 'Done' ? (
              <FiCheckCircle className="w-5 h-5" />
            ) : (
              <FiCircle className="w-5 h-5" />
            )}
            <span className="font-medium">{task.status}</span>
          </button>

          {/* Task ID (for reference) */}
          <span className="text-xs text-gray-400 dark:text-gray-600">
            #{task.id.slice(0, 4)}
          </span>
        </div>

        {/* Progress indicator for pending tasks */}
        {task.status === 'Pending' && (
          <div className="absolute bottom-0 left-0 w-full h-1 bg-gray-100 dark:bg-gray-700">
            <div className="h-full w-1/3 bg-gradient-to-r from-blue-500 to-indigo-500 
                          rounded-full animate-pulse-slow" />
          </div>
        )}
      </div>
    </div>
  );
};

export default TaskCard;