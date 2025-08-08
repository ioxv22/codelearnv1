import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';

const useUserStore = create(
  persist(
    (set, get) => ({
      // User state
      user: null,
      isAuthenticated: false,
      loading: false,
      
      // Game progress
      currentLevel: 1,
      totalXP: 0,
      completedLessons: [],
      currentLesson: 1,
      unlockedLevels: [1],
      achievements: [],
      streak: 0,
      lastLoginDate: null,
      
      // User stats
      stats: {
        lessonsCompleted: 0,
        testsCompleted: 0,
        totalCodeRuns: 0,
        averageScore: 0,
        timeSpent: 0, // in minutes
      },
      
      // Actions
      setUser: (user) => {
        if (user) {
          // عند تسجيل دخول مستخدم جديد، استرجع تقدمه الخاص
          const savedProgress = localStorage.getItem(`user-progress-${user.uid}`);
          if (savedProgress) {
            const progress = JSON.parse(savedProgress);
            set({ 
              user, 
              isAuthenticated: true,
              currentLevel: progress.currentLevel || 1,
              totalXP: progress.totalXP || 0,
              completedLessons: progress.completedLessons || [],
              currentLesson: progress.currentLesson || 1,
              unlockedLevels: progress.unlockedLevels || [1],
              achievements: progress.achievements || [],
              streak: progress.streak || 0,
              lastLoginDate: progress.lastLoginDate || null,
              stats: progress.stats || {
                lessonsCompleted: 0,
                testsCompleted: 0,
                totalCodeRuns: 0,
                averageScore: 0,
                timeSpent: 0,
              }
            });
          } else {
            // مستخدم جديد - ابدأ من الصفر
            set({ 
              user, 
              isAuthenticated: true,
              currentLevel: 1,
              totalXP: 0,
              completedLessons: [],
              currentLesson: 1,
              unlockedLevels: [1],
              achievements: [],
              streak: 0,
              lastLoginDate: null,
              stats: {
                lessonsCompleted: 0,
                testsCompleted: 0,
                totalCodeRuns: 0,
                averageScore: 0,
                timeSpent: 0,
              }
            });
          }
        } else {
          set({ user: null, isAuthenticated: false });
        }
      },
      
      // حفظ التقدم للمستخدم الحالي
      saveProgress: () => {
        const state = get();
        if (state.user?.uid) {
          const progress = {
            currentLevel: state.currentLevel,
            totalXP: state.totalXP,
            completedLessons: state.completedLessons,
            currentLesson: state.currentLesson,
            unlockedLevels: state.unlockedLevels,
            achievements: state.achievements,
            streak: state.streak,
            lastLoginDate: state.lastLoginDate,
            stats: state.stats
          };
          localStorage.setItem(`user-progress-${state.user.uid}`, JSON.stringify(progress));
        }
      },
      
      setLoading: (loading) => set({ loading }),
      
      logout: () => {
        // احفظ التقدم قبل تسجيل الخروج
        get().saveProgress();
        set({
          user: null,
          isAuthenticated: false,
          // إعادة تعيين للقيم الافتراضية
          currentLevel: 1,
          totalXP: 0,
          completedLessons: [],
          currentLesson: 1,
          unlockedLevels: [1],
          achievements: [],
          streak: 0,
          lastLoginDate: null,
          stats: {
            lessonsCompleted: 0,
            testsCompleted: 0,
            totalCodeRuns: 0,
            averageScore: 0,
            timeSpent: 0,
          }
        });
      },
      
      // إعادة تعيين كامل للبيانات (للاختبار أو البداية من جديد)
      resetAllData: () => set({
        user: null,
        isAuthenticated: false,
        currentLevel: 1,
        totalXP: 0,
        completedLessons: [],
        currentLesson: 1,
        unlockedLevels: [1],
        achievements: [],
        streak: 0,
        lastLoginDate: null,
        stats: {
          lessonsCompleted: 0,
          testsCompleted: 0,
          totalCodeRuns: 0,
          averageScore: 0,
          timeSpent: 0,
        }
      }),
      
      // XP and Level Management
      addXP: (xp) => {
        const currentXP = get().totalXP;
        const newXP = currentXP + xp;
        const newLevel = Math.floor(newXP / 100) + 1; // Every 100 XP = 1 level
        
        set((state) => ({
          totalXP: newXP,
          currentLevel: newLevel,
          unlockedLevels: newLevel > state.currentLevel 
            ? [...state.unlockedLevels, newLevel]
            : state.unlockedLevels
        }));
        
        // احفظ التقدم
        get().saveProgress();
        
        // Check for level up
        if (newLevel > get().currentLevel) {
          return { leveledUp: true, newLevel };
        }
        return { leveledUp: false };
      },
      
      // Lesson Management
      completeLesson: (lessonId, xpEarned = 10) => {
        const { completedLessons, stats } = get();
        
        if (!completedLessons.includes(lessonId)) {
          const result = get().addXP(xpEarned);
          
          set((state) => ({
            completedLessons: [...state.completedLessons, lessonId],
            currentLesson: Math.max(state.currentLesson, lessonId + 1),
            stats: {
              ...state.stats,
              lessonsCompleted: state.stats.lessonsCompleted + 1,
              totalCodeRuns: state.stats.totalCodeRuns + 1,
            }
          }));
          
          // احفظ التقدم
          get().saveProgress();
          
          return result;
        }
        return { leveledUp: false };
      },
      
      // Test Management
      completeTest: (testId, score, maxScore = 100) => {
        const xpEarned = Math.floor((score / maxScore) * 50); // Max 50 XP per test
        const result = get().addXP(xpEarned);
        
        set((state) => ({
          stats: {
            ...state.stats,
            testsCompleted: state.stats.testsCompleted + 1,
            averageScore: (state.stats.averageScore * state.stats.testsCompleted + score) / (state.stats.testsCompleted + 1),
          }
        }));
        
        return { ...result, xpEarned };
      },
      
      // Achievement Management
      unlockAchievement: (achievementId) => {
        const { achievements } = get();
        if (!achievements.includes(achievementId)) {
          set((state) => ({
            achievements: [...state.achievements, achievementId]
          }));
          return true;
        }
        return false;
      },
      
      // Streak Management
      updateStreak: () => {
        const today = new Date().toDateString();
        const lastLogin = get().lastLoginDate;
        
        if (lastLogin) {
          const lastLoginDate = new Date(lastLogin).toDateString();
          const yesterday = new Date(Date.now() - 86400000).toDateString();
          
          if (lastLoginDate === yesterday) {
            // Continue streak
            set((state) => ({
              streak: state.streak + 1,
              lastLoginDate: today
            }));
          } else if (lastLoginDate !== today) {
            // Reset streak
            set({ streak: 1, lastLoginDate: today });
          }
        } else {
          // First login
          set({ streak: 1, lastLoginDate: today });
        }
      },
      
      // Utility functions
      getXPForNextLevel: () => {
        const { currentLevel } = get();
        return currentLevel * 100;
      },
      
      getCurrentLevelProgress: () => {
        const { totalXP, currentLevel } = get();
        const currentLevelXP = (currentLevel - 1) * 100;
        const nextLevelXP = currentLevel * 100;
        const progress = ((totalXP - currentLevelXP) / (nextLevelXP - currentLevelXP)) * 100;
        return Math.min(progress, 100);
      },
      
      isLessonCompleted: (lessonId) => {
        return get().completedLessons.includes(lessonId);
      },
      
      isLessonUnlocked: (lessonId) => {
        const { currentLesson } = get();
        return lessonId <= currentLesson;
      },
    }),
    {
      name: 'gamified-code-learning-user',
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        user: state.user,
        isAuthenticated: state.isAuthenticated,
        currentLevel: state.currentLevel,
        totalXP: state.totalXP,
        completedLessons: state.completedLessons,
        currentLesson: state.currentLesson,
        unlockedLevels: state.unlockedLevels,
        achievements: state.achievements,
        streak: state.streak,
        lastLoginDate: state.lastLoginDate,
        stats: state.stats,
      }),
    }
  )
);

export default useUserStore;