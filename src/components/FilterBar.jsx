import React from 'react';
import { FiSearch, FiFilter } from 'react-icons/fi';

const FilterBar = ({ filter, setFilter, searchTerm, setSearchTerm }) => {
  const filters = [
    { value: 'All', label: 'All Tasks', color: 'bg-primary-600' },
    { value: 'Pending', label: 'Pending', color: 'bg-yellow-500' },
    { value: 'Done', label: 'Completed', color: 'bg-green-500' }
  ];

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 mb-8">
      <div className="flex flex-col md:flex-row gap-4">
        {/* Search Bar */}
        <div className="flex-1 relative">
          <FiSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search tasks by title..."
            className="input-field pl-10"
          />
        </div>

        {/* Filter Buttons */}
        <div className="flex items-center space-x-2">
          <FiFilter className="text-gray-400 w-5 h-5" />
          <div className="flex flex-wrap gap-2">
            {filters.map((f) => (
              <button
                key={f.value}
                onClick={() => setFilter(f.value)}
                className={`px-4 py-2 rounded-lg font-medium transition-all duration-200
                          ${filter === f.value
                            ? `${f.color} text-white shadow-md`
                            : 'bg-gray-100 text-gray-700 dark:bg-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
                          }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default FilterBar;