import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { onAuthStateChanged } from 'firebase/auth';
import { doc, getDoc } from 'firebase/firestore';
import { auth, db } from './firebase/config';
import useUserStore from './store/userStore';

// Components
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomePage from './components/HomePage';
import EnhancedLoginPage from './components/EnhancedLoginPage';
import DemoLoginPage from './components/DemoLoginPage';
import Dashboard from './components/Dashboard';
import LessonsListPage from './components/LessonsListPage';
import SmartLessonPage from './components/SmartLessonPage';
import TestPage from './components/TestPage';
import AchievementsPage from './components/AchievementsPage';
import AdminDashboard from './components/AdminDashboard';
import AdminLoginPage from './components/AdminLoginPage';
import ProtectedRoute from './components/ProtectedRoute';
import AdminProtectedRoute from './components/AdminProtectedRoute';
import AdminShortcut from './components/AdminShortcut';
import LoadingScreen from './components/LoadingScreen';

function App() {
  const { setUser, setLoading, loading, updateStreak } = useUserStore();

  useEffect(() => {
    setLoading(true);
    
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (user) {
        try {
          // Get user data from Firestore
          const userDocRef = doc(db, 'users', user.uid);
          const userDoc = await getDoc(userDocRef);
          
          if (userDoc.exists()) {
            const userData = userDoc.data();
            setUser(userData);
            updateStreak();
          } else {
            // If user document doesn't exist, create basic user data
            const basicUserData = {
              uid: user.uid,
              displayName: user.displayName,
              email: user.email,
              photoURL: user.photoURL,
              currentLevel: 1,
              totalXP: 0,
              completedLessons: [],
              currentLesson: 1,
              unlockedLevels: [1],
              achievements: [],
              streak: 1,
              stats: {
                lessonsCompleted: 0,
                testsCompleted: 0,
                totalCodeRuns: 0,
                averageScore: 0,
                timeSpent: 0,
              }
            };
            setUser(basicUserData);
          }
        } catch (error) {
          console.error('Error fetching user data:', error);
          // في حالة فشل Firestore، استخدم البيانات الأساسية من Firebase Auth
          const basicUserData = {
            uid: user.uid,
            displayName: user.displayName || 'مستخدم جديد',
            email: user.email || '',
            photoURL: user.photoURL || '',
            currentLevel: 1,
            totalXP: 0,
            completedLessons: [],
            currentLesson: 1,
            unlockedLevels: [1],
            achievements: [],
            streak: 1,
            stats: {
              lessonsCompleted: 0,
              testsCompleted: 0,
              totalCodeRuns: 0,
              averageScore: 0,
              timeSpent: 0,
            }
          };
          setUser(basicUserData);
        }
      } else {
        setUser(null);
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, [setUser, setLoading, updateStreak]);

  if (loading) {
    return <LoadingScreen />;
  }

  return (
    <Router>
      <div className="App min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex flex-col">
        <Navbar />
        <main className="flex-1">
          <Routes>
            {/* Public Routes */}
            <Route path="/" element={<HomePage />} />
            <Route path="/login" element={<EnhancedLoginPage />} />
            <Route path="/demo" element={<DemoLoginPage />} />
            <Route path="/lessons" element={<LessonsListPage />} />
            
            {/* Protected Routes */}
            <Route 
              path="/dashboard" 
              element={
                <ProtectedRoute>
                  <Dashboard />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/lesson/:lessonId" 
              element={
                <ProtectedRoute>
                  <SmartLessonPage />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/test/:testId" 
              element={
                <ProtectedRoute>
                  <TestPage />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/achievements" 
              element={
                <ProtectedRoute>
                  <AchievementsPage />
                </ProtectedRoute>
              } 
            />
            <Route path="/admin-login" element={<AdminLoginPage />} />
            <Route 
              path="/admin" 
              element={
                <AdminProtectedRoute>
                  <AdminDashboard />
                </AdminProtectedRoute>
              } 
            />
            
            {/* 404 Page */}
            <Route 
              path="*" 
              element={
                <div className="min-h-screen flex items-center justify-center">
                  <div className="text-center">
                    <h1 className="text-6xl font-game font-bold text-white mb-4">404</h1>
                    <p className="text-xl text-gray-300 mb-8">الصفحة غير موجودة</p>
                    <a href="/" className="btn-primary">
                      العودة للرئيسية
                    </a>
                  </div>
                </div>
              } 
            />
          </Routes>
        </main>
        <Footer />
        <AdminShortcut />
      </div>
    </Router>
  );
}

export default App;