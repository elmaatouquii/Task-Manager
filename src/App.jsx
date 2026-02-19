import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import TaskForm from './components/TaskForm';
import TaskList from './components/TaskList';
import FilterBar from './components/FilterBar';
import { useLocalStorage } from './hooks/useLocalStorage';
import { FiBarChart2, FiCheckCircle, FiClock, FiStar } from 'react-icons/fi';
import './App.css';

function App() {
  const [tasks, setTasks] = useLocalStorage('tasks', []);
  const [filter, setFilter] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');
  const [darkMode, setDarkMode] = useState(false);
  const [stats, setStats] = useState({
    total: 0,
    pending: 0,
    done: 0,
    highPriority: 0
  });

  // Update statistics
  useEffect(() => {
    const pending = tasks.filter(t => t.status === 'Pending').length;
    const done = tasks.filter(t => t.status === 'Done').length;
    const highPriority = tasks.filter(t => t.priority === 'High' && t.status === 'Pending').length;
    
    setStats({
      total: tasks.length,
      pending,
      done,
      highPriority
    });
  }, [tasks]);

  // Dark mode effect
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  const toggleDarkMode = () => setDarkMode(!darkMode);

  const addTask = (newTask) => {
    setTasks([newTask, ...tasks]);
  };

  const toggleTaskStatus = (taskId) => {
    setTasks(tasks.map(task =>
      task.id === taskId
        ? { ...task, status: task.status === 'Pending' ? 'Done' : 'Pending' }
        : task
    ));
  };

  const deleteTask = (taskId) => {
    setTasks(tasks.filter(task => task.id !== taskId));
  };

  const clearCompleted = () => {
    if (window.confirm('Are you sure you want to delete all completed tasks?')) {
      setTasks(tasks.filter(task => task.status !== 'Done'));
    }
  };

  // Filter and search tasks
  const filteredTasks = tasks
    .filter(task => {
      if (filter === 'All') return true;
      if (filter === 'Pending') return task.status === 'Pending';
      if (filter === 'Done') return task.status === 'Done';
      return true;
    })
    .filter(task => 
      task.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      task.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
      task.priority.toLowerCase().includes(searchTerm.toLowerCase())
    );

  // Sort tasks: pending first, then by priority
  const sortedTasks = [...filteredTasks].sort((a, b) => {
    if (a.status === 'Pending' && b.status === 'Done') return -1;
    if (a.status === 'Done' && b.status === 'Pending') return 1;
    
    const priorityOrder = { High: 3, Medium: 2, Low: 1 };
    return priorityOrder[b.priority] - priorityOrder[a.priority];
  });

  return (
    <div className="h-screen flex flex-col bg-gradient-to-br from-gray-50 via-gray-50 to-gray-100 
                    dark:from-gray-900 dark:via-gray-900 dark:to-gray-800 
                    transition-colors duration-300 overflow-hidden">
      
      {/* Background decorative elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-blue-400 rounded-full 
                        mix-blend-multiply filter blur-3xl opacity-20 dark:opacity-10 
                        animate-pulse-slow" />
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-indigo-400 rounded-full 
                        mix-blend-multiply filter blur-3xl opacity-20 dark:opacity-10 
                        animate-pulse-slow animation-delay-2000" />
      </div>

      {/* Navbar - Fixed at top */}
      <div className="flex-shrink-0">
        <Navbar darkMode={darkMode} toggleDarkMode={toggleDarkMode} />
      </div>
      
      {/* Main Content - Scrollable */}
      <main className="flex-1 overflow-y-auto min-h-0">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          
          {/* Welcome section */}
          <div className="mb-6 animate-slide-in">
            <h2 className="text-2xl font-bold text-gray-800 dark:text-white">
              Welcome Back! 👋
            </h2>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Here's your productivity overview
            </p>
          </div>

          {/* Statistics Cards - Compact Grid */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-6">
            {/* Total Tasks */}
            <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-lg rounded-xl p-4 
                          shadow-lg hover:shadow-xl transition-all duration-300
                          border border-white/20 dark:border-gray-700/30
                          hover:-translate-y-1 group">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs text-gray-600 dark:text-gray-400">Total</p>
                  <p className="text-xl font-bold text-gray-800 dark:text-white">{stats.total}</p>
                </div>
                <div className="p-2 bg-blue-100 dark:bg-blue-900/30 rounded-lg 
                              group-hover:scale-110 transition-transform duration-300">
                  <FiBarChart2 className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                </div>
              </div>
            </div>

            {/* Pending */}
            <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-lg rounded-xl p-4 
                          shadow-lg hover:shadow-xl transition-all duration-300
                          border border-white/20 dark:border-gray-700/30
                          hover:-translate-y-1 group">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs text-gray-600 dark:text-gray-400">Pending</p>
                  <p className="text-xl font-bold text-yellow-600 dark:text-yellow-400">
                    {stats.pending}
                  </p>
                </div>
                <div className="p-2 bg-yellow-100 dark:bg-yellow-900/30 rounded-lg 
                              group-hover:scale-110 transition-transform duration-300">
                  <FiClock className="w-4 h-4 text-yellow-600 dark:text-yellow-400" />
                </div>
              </div>
            </div>

            {/* Completed */}
            <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-lg rounded-xl p-4 
                          shadow-lg hover:shadow-xl transition-all duration-300
                          border border-white/20 dark:border-gray-700/30
                          hover:-translate-y-1 group">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs text-gray-600 dark:text-gray-400">Done</p>
                  <p className="text-xl font-bold text-green-600 dark:text-green-400">
                    {stats.done}
                  </p>
                </div>
                <div className="p-2 bg-green-100 dark:bg-green-900/30 rounded-lg 
                              group-hover:scale-110 transition-transform duration-300">
                  <FiCheckCircle className="w-4 h-4 text-green-600 dark:text-green-400" />
                </div>
              </div>
            </div>

            {/* High Priority */}
            <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-lg rounded-xl p-4 
                          shadow-lg hover:shadow-xl transition-all duration-300
                          border border-white/20 dark:border-gray-700/30
                          hover:-translate-y-1 group">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs text-gray-600 dark:text-gray-400">High Priority</p>
                  <p className="text-xl font-bold text-red-600 dark:text-red-400">
                    {stats.highPriority}
                  </p>
                </div>
                <div className="p-2 bg-red-100 dark:bg-red-900/30 rounded-lg 
                              group-hover:scale-110 transition-transform duration-300">
                  <FiStar className="w-4 h-4 text-red-600 dark:text-red-400" />
                </div>
              </div>
            </div>
          </div>

          {/* Main content - Fixed height with internal scroll */}
          <div className="space-y-4">
            <TaskForm addTask={addTask} />
            
            <FilterBar
              filter={filter}
              setFilter={setFilter}
              searchTerm={searchTerm}
              setSearchTerm={setSearchTerm}
            />

            {/* Clear completed button */}
            {stats.done > 0 && (
              <div className="flex justify-end">
                <button
                  onClick={clearCompleted}
                  className="px-3 py-1.5 text-xs text-gray-600 dark:text-gray-400
                           hover:text-red-600 dark:hover:text-red-400
                           transition-colors duration-200
                           border border-gray-200 dark:border-gray-700 rounded-lg
                           hover:border-red-200 dark:hover:border-red-800
                           flex items-center space-x-1"
                >
                  <FiCheckCircle className="w-3 h-3" />
                  <span>Clear Completed</span>
                </button>
              </div>
            )}

            {/* Tasks Container - Fixed height with scroll */}
            <div className="bg-white/50 dark:bg-gray-800/50 backdrop-blur-sm rounded-xl p-4
                          border border-gray-200 dark:border-gray-700">
              <div className="max-h-[350px] overflow-y-auto pr-2 custom-scrollbar">
                <TaskList
                  tasks={sortedTasks}
                  toggleStatus={toggleTaskStatus}
                  deleteTask={deleteTask}
                />
              </div>
            </div>

            {/* Footer with stats */}
            <div className="pt-3 border-t border-gray-200 dark:border-gray-800">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                <div className="flex items-center space-x-3">
                  <span className="text-gray-600 dark:text-gray-400">
                    Total: <strong className="text-gray-800 dark:text-white">{tasks.length}</strong>
                  </span>
                  <span className="text-gray-600 dark:text-gray-400">
                    Pending: <strong className="text-yellow-600 dark:text-yellow-400">{stats.pending}</strong>
                  </span>
                  <span className="text-gray-600 dark:text-gray-400">
                    Done: <strong className="text-green-600 dark:text-green-400">{stats.done}</strong>
                  </span>
                </div>
                
                <div className="text-gray-500 dark:text-gray-500">
                  Showing {filteredTasks.length} of {tasks.length}
                </div>
              </div>

              {/* Progress bar */}
              {tasks.length > 0 && (
                <div className="mt-2">
                  <div className="flex justify-between text-xs text-gray-600 dark:text-gray-400 mb-1">
                    <span>Progress</span>
                    <span>{Math.round((stats.done / tasks.length) * 100)}%</span>
                  </div>
                  <div className="w-full h-1.5 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-gradient-to-r from-blue-500 to-indigo-500 
                               rounded-full transition-all duration-500"
                      style={{ width: `${(stats.done / tasks.length) * 100}%` }}
                    />
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>

      {/* Custom scrollbar styles */}
      <style jsx>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 6px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #cbd5e1;
          border-radius: 3px;
        }
        .dark .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #4b5563;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: #94a3b8;
        }
        .dark .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: #6b7280;
        }
      `}</style>
    </div>
  );
}

export default App;