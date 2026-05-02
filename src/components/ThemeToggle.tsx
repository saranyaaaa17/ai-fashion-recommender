import React from 'react';
import { Moon, Sun } from 'lucide-react';
import { useFashionStore } from '../store/useFashionStore';

export const ThemeToggle: React.FC = () => {
  const { isDarkMode, toggleDarkMode } = useFashionStore();

  return (
    <button
      onClick={toggleDarkMode}
      className="p-3 rounded-full bg-gray-100 dark:bg-gray-800 text-gray-800 dark:text-gray-100 transition-all hover:scale-110 active:scale-95"
    >
      {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
    </button>
  );
};
