import { 
  doc, 
  setDoc, 
  getDoc, 
  updateDoc, 
  collection, 
  query, 
  where, 
  orderBy, 
  limit, 
  getDocs,
  increment,
  serverTimestamp 
} from 'firebase/firestore';
import { db } from './config';

// User Services
export const createUserProfile = async (user, additionalData = {}) => {
  if (!user) return;
  
  const userRef = doc(db, 'users', user.uid);
  const userDoc = await getDoc(userRef);
  
  if (!userDoc.exists()) {
    const { displayName, email, photoURL } = user;
    const createdAt = serverTimestamp();
    
    const userData = {
      displayName,
      email,
      photoURL,
      createdAt,
      lastLoginAt: createdAt,
      currentLevel: 1,
      totalXP: 0,
      completedLessons: [],
      currentLesson: 1,
      unlockedLevels: [1],
      achievements: [],
      streak: 1,
      lastStreakDate: new Date().toDateString(),
      stats: {
        lessonsCompleted: 0,
        testsCompleted: 0,
        totalCodeRuns: 0,
        averageScore: 0,
        timeSpent: 0,
        loginDays: 1
      },
      preferences: {
        theme: 'dark',
        language: 'ar',
        notifications: true,
        sound: true
      },
      ...additionalData
    };
    
    await setDoc(userRef, userData);
    return userData;
  }
  
  return userDoc.data();
};

export const getUserProfile = async (userId) => {
  if (!userId) return null;
  
  const userRef = doc(db, 'users', userId);
  const userDoc = await getDoc(userRef);
  
  return userDoc.exists() ? userDoc.data() : null;
};

export const updateUserProfile = async (userId, updates) => {
  if (!userId) return;
  
  const userRef = doc(db, 'users', userId);
  await updateDoc(userRef, {
    ...updates,
    updatedAt: serverTimestamp()
  });
};

export const updateUserStats = async (userId, statUpdates) => {
  if (!userId) return;
  
  const userRef = doc(db, 'users', userId);
  const updates = {};
  
  // Convert stat updates to increment operations
  Object.keys(statUpdates).forEach(key => {
    if (key.startsWith('stats.')) {
      updates[key] = increment(statUpdates[key]);
    } else {
      updates[key] = statUpdates[key];
    }
  });
  
  updates.updatedAt = serverTimestamp();
  
  await updateDoc(userRef, updates);
};

// Lesson Progress Services
export const saveLessonProgress = async (userId, lessonId, progress) => {
  if (!userId) return;
  
  const progressRef = doc(db, 'progress', `${userId}_${lessonId}`);
  await setDoc(progressRef, {
    userId,
    lessonId,
    ...progress,
    updatedAt: serverTimestamp()
  });
};

export const getLessonProgress = async (userId, lessonId) => {
  if (!userId) return null;
  
  const progressRef = doc(db, 'progress', `${userId}_${lessonId}`);
  const progressDoc = await getDoc(progressRef);
  
  return progressDoc.exists() ? progressDoc.data() : null;
};

export const getUserProgress = async (userId) => {
  if (!userId) return [];
  
  const progressQuery = query(
    collection(db, 'progress'),
    where('userId', '==', userId),
    orderBy('updatedAt', 'desc')
  );
  
  const progressDocs = await getDocs(progressQuery);
  return progressDocs.docs.map(doc => doc.data());
};

// Test Results Services
export const saveTestResult = async (userId, testId, result) => {
  if (!userId) return;
  
  const resultRef = doc(db, 'testResults', `${userId}_${testId}_${Date.now()}`);
  await setDoc(resultRef, {
    userId,
    testId,
    ...result,
    submittedAt: serverTimestamp()
  });
};

export const getTestResults = async (userId, testId = null) => {
  if (!userId) return [];
  
  let testQuery = query(
    collection(db, 'testResults'),
    where('userId', '==', userId),
    orderBy('submittedAt', 'desc')
  );
  
  if (testId) {
    testQuery = query(
      collection(db, 'testResults'),
      where('userId', '==', userId),
      where('testId', '==', testId),
      orderBy('submittedAt', 'desc')
    );
  }
  
  const resultDocs = await getDocs(testQuery);
  return resultDocs.docs.map(doc => doc.data());
};

// Achievement Services
export const unlockAchievement = async (userId, achievementId) => {
  if (!userId) return;
  
  const achievementRef = doc(db, 'userAchievements', `${userId}_${achievementId}`);
  await setDoc(achievementRef, {
    userId,
    achievementId,
    unlockedAt: serverTimestamp()
  });
};

export const getUserAchievements = async (userId) => {
  if (!userId) return [];
  
  const achievementsQuery = query(
    collection(db, 'userAchievements'),
    where('userId', '==', userId),
    orderBy('unlockedAt', 'desc')
  );
  
  const achievementDocs = await getDocs(achievementsQuery);
  return achievementDocs.docs.map(doc => doc.data());
};

// Leaderboard Services
export const getLeaderboard = async (limitCount = 10) => {
  const leaderboardQuery = query(
    collection(db, 'users'),
    orderBy('totalXP', 'desc'),
    limit(limitCount)
  );
  
  const leaderboardDocs = await getDocs(leaderboardQuery);
  return leaderboardDocs.docs.map(doc => ({
    id: doc.id,
    ...doc.data()
  }));
};

export const getUserRank = async (userId) => {
  if (!userId) return null;
  
  const user = await getUserProfile(userId);
  if (!user) return null;
  
  const higherRankedQuery = query(
    collection(db, 'users'),
    where('totalXP', '>', user.totalXP)
  );
  
  const higherRankedDocs = await getDocs(higherRankedQuery);
  return higherRankedDocs.size + 1;
};

// Analytics Services
export const logUserActivity = async (userId, activity) => {
  if (!userId) return;
  
  const activityRef = doc(collection(db, 'userActivity'));
  await setDoc(activityRef, {
    userId,
    ...activity,
    timestamp: serverTimestamp()
  });
};

export const getUserActivity = async (userId, limitCount = 50) => {
  if (!userId) return [];
  
  const activityQuery = query(
    collection(db, 'userActivity'),
    where('userId', '==', userId),
    orderBy('timestamp', 'desc'),
    limit(limitCount)
  );
  
  const activityDocs = await getDocs(activityQuery);
  return activityDocs.docs.map(doc => doc.data());
};

// Batch Operations
export const batchUpdateUserProgress = async (userId, updates) => {
  if (!userId || !updates.length) return;
  
  const batch = writeBatch(db);
  const userRef = doc(db, 'users', userId);
  
  updates.forEach(update => {
    batch.update(userRef, update);
  });
  
  await batch.commit();
};

// Error Handling Wrapper
export const withErrorHandling = (fn) => {
  return async (...args) => {
    try {
      return await fn(...args);
    } catch (error) {
      console.error(`Firebase service error:`, error);
      throw error;
    }
  };
};

// Export all services with error handling
export default {
  createUserProfile: withErrorHandling(createUserProfile),
  getUserProfile: withErrorHandling(getUserProfile),
  updateUserProfile: withErrorHandling(updateUserProfile),
  updateUserStats: withErrorHandling(updateUserStats),
  saveLessonProgress: withErrorHandling(saveLessonProgress),
  getLessonProgress: withErrorHandling(getLessonProgress),
  getUserProgress: withErrorHandling(getUserProgress),
  saveTestResult: withErrorHandling(saveTestResult),
  getTestResults: withErrorHandling(getTestResults),
  unlockAchievement: withErrorHandling(unlockAchievement),
  getUserAchievements: withErrorHandling(getUserAchievements),
  getLeaderboard: withErrorHandling(getLeaderboard),
  getUserRank: withErrorHandling(getUserRank),
  logUserActivity: withErrorHandling(logUserActivity),
  getUserActivity: withErrorHandling(getUserActivity),
  batchUpdateUserProgress: withErrorHandling(batchUpdateUserProgress)
};