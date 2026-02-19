export const CATEGORIES = ['Work', 'Personal', 'Study', 'Health', 'Shopping', 'Other'];
export const PRIORITIES = ['Low', 'Medium', 'High'];

export const getPriorityColor = (priority) => {
  const colors = {
    Low: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200',
    Medium: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200',
    High: 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'
  };
  return colors[priority] || colors.Low;
};

export const getCategoryColor = (category) => {
  const colors = {
    Work: 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200',
    Personal: 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200',
    Study: 'bg-indigo-100 text-indigo-800 dark:bg-indigo-900 dark:text-indigo-200',
    Health: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200',
    Shopping: 'bg-pink-100 text-pink-800 dark:bg-pink-900 dark:text-pink-200',
    Other: 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200'
  };
  return colors[category] || colors.Other;
};