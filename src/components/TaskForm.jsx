import React, { useState } from 'react';
import { v4 as uuidv4 } from 'uuid';
import { CATEGORIES, PRIORITIES } from '../utils/taskUtils';
import { FiPlus } from 'react-icons/fi';

const TaskForm = ({ addTask }) => {
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState(CATEGORIES[0]);
  const [priority, setPriority] = useState(PRIORITIES[1]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) return;

    const newTask = {
      id: uuidv4(),
      title: title.trim(),
      category,
      priority,
      status: 'Pending',
      createdAt: new Date().toISOString()
    };

    addTask(newTask);
    setTitle('');
    setCategory(CATEGORIES[0]);
    setPriority(PRIORITIES[1]);
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 mb-8">
      <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">Add New Task</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="md:col-span-2">
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Task title..."
            className="input-field"
            required
          />
        </div>

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="input-field"
        >
          {CATEGORIES.map(cat => (
            <option key={cat} value={cat}>{cat}</option>
          ))}
        </select>

        <select
          value={priority}
          onChange={(e) => setPriority(e.target.value)}
          className="input-field"
        >
          {PRIORITIES.map(pri => (
            <option key={pri} value={pri}>{pri}</option>
          ))}
        </select>
      </div>

      <button
        type="submit"
        className="btn-primary w-full mt-4 flex items-center justify-center space-x-2"
      >
        <FiPlus className="w-5 h-5" />
        <span>Add Task</span>
      </button>
    </form>
  );
};

export default TaskForm;