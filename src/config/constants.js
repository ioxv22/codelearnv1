// App Constants
export const APP_CONFIG = {
  name: "كود لرن",
  description: "منصة تعلم البرمجة بأسلوب الألعاب",
  version: "1.0.0",
  author: "فريق كود لرن",
  supportEmail: "support@codelearn.com"
};

// XP and Level System
export const XP_SYSTEM = {
  xpPerLevel: 100,
  lessonXP: 10,
  testXP: 50,
  achievementXP: {
    first_lesson: 5,
    first_test: 10,
    level_up: 15,
    streak_7: 25,
    perfect_score: 20,
    lessons_10: 50,
    lessons_50: 200,
    xp_1000: 100,
    level_5: 150,
    streak_30: 300
  }
};

// Lesson Categories
export const LESSON_CATEGORIES = {
  JS_BASICS: "JS Basics",
  WEB_DEV: "Web Development",
  REACT: "React",
  NODE: "Node.js",
  PYTHON: "Python",
  DATA_STRUCTURES: "Data Structures",
  ALGORITHMS: "Algorithms"
};

// Difficulty Levels
export const DIFFICULTY_LEVELS = {
  BEGINNER: "مبتدئ",
  INTERMEDIATE: "متوسط",
  ADVANCED: "متقدم",
  EXPERT: "خبير"
};

// Achievement Categories
export const ACHIEVEMENT_CATEGORIES = {
  LEARNING: "إنجازات التعلم",
  PROGRESS: "إنجازات التقدم", 
  COMMITMENT: "إنجازات الالتزام",
  EXCELLENCE: "إنجازات التميز"
};

// UI Constants
export const UI_CONFIG = {
  maxLessonsPerPage: 12,
  maxAchievementsPerRow: 3,
  animationDuration: 300,
  toastDuration: 3000,
  autoSaveInterval: 30000 // 30 seconds
};

// Code Editor Settings
export const EDITOR_CONFIG = {
  theme: "vs-dark",
  fontSize: 14,
  tabSize: 2,
  wordWrap: "on",
  minimap: { enabled: false },
  scrollBeyondLastLine: false,
  automaticLayout: true,
  lineNumbers: "on",
  roundedSelection: false
};

// Test Configuration
export const TEST_CONFIG = {
  timeLimit: 600, // 10 minutes in seconds
  passingScore: 60,
  questionsPerTest: 5,
  maxAttempts: 3
};

// Local Storage Keys
export const STORAGE_KEYS = {
  USER_PROGRESS: "gamified-code-learning-user",
  THEME: "gamified-code-learning-theme",
  LANGUAGE: "gamified-code-learning-language",
  SETTINGS: "gamified-code-learning-settings"
};

// API Endpoints (if needed for future features)
export const API_ENDPOINTS = {
  LEADERBOARD: "/api/leaderboard",
  USER_STATS: "/api/user/stats",
  ACHIEVEMENTS: "/api/achievements",
  LESSONS: "/api/lessons",
  TESTS: "/api/tests"
};

// Social Features (for future implementation)
export const SOCIAL_CONFIG = {
  maxCommentLength: 500,
  maxUsernameLength: 20,
  allowedImageTypes: ["image/jpeg", "image/png", "image/gif"],
  maxImageSize: 5 * 1024 * 1024 // 5MB
};

// Gamification Elements
export const GAMIFICATION = {
  streakBonusMultiplier: 1.1,
  perfectScoreBonus: 20,
  firstAttemptBonus: 5,
  dailyLoginBonus: 5,
  weeklyGoalXP: 500,
  monthlyGoalXP: 2000
};

export default {
  APP_CONFIG,
  XP_SYSTEM,
  LESSON_CATEGORIES,
  DIFFICULTY_LEVELS,
  ACHIEVEMENT_CATEGORIES,
  UI_CONFIG,
  EDITOR_CONFIG,
  TEST_CONFIG,
  STORAGE_KEYS,
  API_ENDPOINTS,
  SOCIAL_CONFIG,
  GAMIFICATION
};