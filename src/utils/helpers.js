// Date and Time Utilities
export const formatDate = (date) => {
  return new Intl.DateTimeFormat('ar-SA', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  }).format(new Date(date));
};

export const formatTime = (seconds) => {
  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = seconds % 60;
  return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
};

export const getTimeAgo = (date) => {
  const now = new Date();
  const diffInSeconds = Math.floor((now - new Date(date)) / 1000);
  
  if (diffInSeconds < 60) return 'منذ لحظات';
  if (diffInSeconds < 3600) return `منذ ${Math.floor(diffInSeconds / 60)} دقيقة`;
  if (diffInSeconds < 86400) return `منذ ${Math.floor(diffInSeconds / 3600)} ساعة`;
  if (diffInSeconds < 2592000) return `منذ ${Math.floor(diffInSeconds / 86400)} يوم`;
  return formatDate(date);
};

// XP and Level Calculations
export const calculateLevel = (totalXP) => {
  return Math.floor(totalXP / 100) + 1;
};

export const getXPForLevel = (level) => {
  return (level - 1) * 100;
};

export const getXPForNextLevel = (currentLevel) => {
  return currentLevel * 100;
};

export const getLevelProgress = (totalXP, currentLevel) => {
  const currentLevelXP = getXPForLevel(currentLevel);
  const nextLevelXP = getXPForNextLevel(currentLevel);
  const progressXP = totalXP - currentLevelXP;
  return Math.min((progressXP / (nextLevelXP - currentLevelXP)) * 100, 100);
};

// String Utilities
export const truncateText = (text, maxLength) => {
  if (text.length <= maxLength) return text;
  return text.substring(0, maxLength) + '...';
};

export const capitalizeFirst = (str) => {
  return str.charAt(0).toUpperCase() + str.slice(1);
};

export const slugify = (text) => {
  return text
    .toLowerCase()
    .replace(/[^\w\s-]/g, '')
    .replace(/[\s_-]+/g, '-')
    .replace(/^-+|-+$/g, '');
};

// Array Utilities
export const shuffleArray = (array) => {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
};

export const groupBy = (array, key) => {
  return array.reduce((groups, item) => {
    const group = item[key];
    groups[group] = groups[group] || [];
    groups[group].push(item);
    return groups;
  }, {});
};

// Validation Utilities
export const isValidEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

export const isValidCode = (code) => {
  return code && code.trim().length > 0;
};

// Local Storage Utilities
export const saveToLocalStorage = (key, data) => {
  try {
    localStorage.setItem(key, JSON.stringify(data));
    return true;
  } catch (error) {
    console.error('Error saving to localStorage:', error);
    return false;
  }
};

export const loadFromLocalStorage = (key, defaultValue = null) => {
  try {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : defaultValue;
  } catch (error) {
    console.error('Error loading from localStorage:', error);
    return defaultValue;
  }
};

export const removeFromLocalStorage = (key) => {
  try {
    localStorage.removeItem(key);
    return true;
  } catch (error) {
    console.error('Error removing from localStorage:', error);
    return false;
  }
};

// Code Execution Utilities
export const executeJavaScript = (code) => {
  return new Promise((resolve, reject) => {
    try {
      const logs = [];
      const originalLog = console.log;
      
      // Override console.log to capture output
      console.log = (...args) => {
        logs.push(args.map(arg => 
          typeof arg === 'object' ? JSON.stringify(arg) : String(arg)
        ).join(' '));
      };

      // Execute the code
      const func = new Function(code);
      func();

      // Restore console.log
      console.log = originalLog;

      resolve(logs.join('\n'));
    } catch (error) {
      reject(error);
    }
  });
};

// Achievement Utilities
export const checkAchievementUnlock = (achievementId, userStats) => {
  const { completedLessons, currentLevel, totalXP, streak, stats } = userStats;
  
  switch (achievementId) {
    case 'first_lesson':
      return completedLessons.length >= 1;
    case 'first_test':
      return stats.testsCompleted >= 1;
    case 'level_up':
      return currentLevel >= 2;
    case 'streak_7':
      return streak >= 7;
    case 'perfect_score':
      return stats.averageScore === 100;
    case 'lessons_10':
      return completedLessons.length >= 10;
    case 'lessons_50':
      return completedLessons.length >= 50;
    case 'xp_1000':
      return totalXP >= 1000;
    case 'level_5':
      return currentLevel >= 5;
    case 'streak_30':
      return streak >= 30;
    default:
      return false;
  }
};

// Progress Utilities
export const calculateProgress = (completed, total) => {
  if (total === 0) return 0;
  return Math.round((completed / total) * 100);
};

export const getProgressColor = (percentage) => {
  if (percentage >= 80) return 'text-green-400';
  if (percentage >= 60) return 'text-yellow-400';
  if (percentage >= 40) return 'text-orange-400';
  return 'text-red-400';
};

// Theme Utilities
export const getThemeColors = (theme = 'dark') => {
  const themes = {
    dark: {
      primary: 'from-slate-900 via-purple-900 to-slate-900',
      card: 'bg-white/10 backdrop-blur-md border border-white/20',
      text: 'text-white',
      textSecondary: 'text-gray-300'
    },
    light: {
      primary: 'from-blue-50 via-purple-50 to-blue-50',
      card: 'bg-white/80 backdrop-blur-md border border-gray-200',
      text: 'text-gray-900',
      textSecondary: 'text-gray-600'
    }
  };
  
  return themes[theme] || themes.dark;
};

// Error Handling Utilities
export const handleError = (error, context = '') => {
  console.error(`Error in ${context}:`, error);
  
  // You can extend this to send errors to a logging service
  return {
    message: error.message || 'حدث خطأ غير متوقع',
    code: error.code || 'UNKNOWN_ERROR',
    context
  };
};

// Performance Utilities
export const debounce = (func, wait) => {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
};

export const throttle = (func, limit) => {
  let inThrottle;
  return function() {
    const args = arguments;
    const context = this;
    if (!inThrottle) {
      func.apply(context, args);
      inThrottle = true;
      setTimeout(() => inThrottle = false, limit);
    }
  };
};

export default {
  formatDate,
  formatTime,
  getTimeAgo,
  calculateLevel,
  getXPForLevel,
  getXPForNextLevel,
  getLevelProgress,
  truncateText,
  capitalizeFirst,
  slugify,
  shuffleArray,
  groupBy,
  isValidEmail,
  isValidCode,
  saveToLocalStorage,
  loadFromLocalStorage,
  removeFromLocalStorage,
  executeJavaScript,
  checkAchievementUnlock,
  calculateProgress,
  getProgressColor,
  getThemeColors,
  handleError,
  debounce,
  throttle
};