import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import useUserStore from '../store/userStore';
import { Code, User, Zap } from 'lucide-react';

const DemoLoginPage = () => {
  const [loading, setLoading] = useState(false);
  const { setUser } = useUserStore();
  const navigate = useNavigate();

  const handleDemoLogin = async () => {
    setLoading(true);

    // محاكاة تأخير تسجيل الدخول
    setTimeout(() => {
      // إنشاء مستخدم تجريبي
      const demoUser = {
        uid: 'demo-user-123',
        displayName: 'مستخدم تجريبي',
        email: 'demo@example.com',
        photoURL: 'https://via.placeholder.com/150/4F46E5/FFFFFF?text=Demo',
        createdAt: new Date().toISOString(),
        lastLoginAt: new Date().toISOString(),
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

      setUser(demoUser);
      setLoading(false);
      navigate('/dashboard');
    }, 1500);
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-12">
      <div className="max-w-md w-full">
        {/* Logo and Title */}
        <div className="text-center mb-8">
          <div className="w-20 h-20 bg-gradient-to-r from-primary-500 to-secondary-500 rounded-full flex items-center justify-center mx-auto mb-6">
            <Code className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-3xl font-game font-bold text-white mb-2">
            النسخة التجريبية
          </h1>
          <p className="text-gray-300">
            جرب المنصة بدون تسجيل دخول حقيقي
          </p>
        </div>

        {/* Demo Login Card */}
        <div className="card p-8">
          <div className="text-center mb-6">
            <h2 className="text-2xl font-semibold text-white mb-2">
              دخول تجريبي
            </h2>
            <p className="text-gray-300">
              استكشف جميع مميزات المنصة بحساب تجريبي
            </p>
          </div>

          <div className="bg-yellow-500/20 border border-yellow-500/50 rounded-lg p-4 mb-6">
            <div className="flex items-center">
              <Zap className="w-5 h-5 text-yellow-400 mr-3" />
              <div>
                <p className="text-yellow-300 text-sm font-medium">
                  هذا حساب تجريبي
                </p>
                <p className="text-yellow-200 text-xs">
                  البيانات لن يتم حفظها بشكل دائم
                </p>
              </div>
            </div>
          </div>

          <button
            onClick={handleDemoLogin}
            disabled={loading}
            className="w-full bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white font-semibold py-4 px-6 rounded-lg shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200 flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
          >
            {loading ? (
              <div className="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin mr-3"></div>
            ) : (
              <User className="w-6 h-6 mr-3" />
            )}
            {loading ? 'جاري إنشاء الحساب التجريبي...' : 'دخول تجريبي'}
          </button>

          <div className="mt-6 text-center">
            <p className="text-sm text-gray-400">
              للحصول على تجربة كاملة مع حفظ التقدم،{' '}
              <button 
                onClick={() => navigate('/login')}
                className="text-primary-400 hover:text-primary-300 underline"
              >
                سجل دخولك بـ Google
              </button>
            </p>
          </div>
        </div>

        {/* Features */}
        <div className="mt-8">
          <h3 className="text-lg font-semibold text-white text-center mb-4">
            ما يمكنك تجربته:
          </h3>
          <div className="space-y-2 text-sm">
            <div className="flex items-center text-gray-300">
              <div className="w-2 h-2 bg-primary-400 rounded-full mr-3"></div>
              جميع الدروس التفاعلية (5 دروس)
            </div>
            <div className="flex items-center text-gray-300">
              <div className="w-2 h-2 bg-primary-400 rounded-full mr-3"></div>
              محرر الكود مع التشغيل المباشر
            </div>
            <div className="flex items-center text-gray-300">
              <div className="w-2 h-2 bg-primary-400 rounded-full mr-3"></div>
              الاختبارات التقييمية
            </div>
            <div className="flex items-center text-gray-300">
              <div className="w-2 h-2 bg-primary-400 rounded-full mr-3"></div>
              نظام النقاط والمستويات
            </div>
            <div className="flex items-center text-gray-300">
              <div className="w-2 h-2 bg-primary-400 rounded-full mr-3"></div>
              الإنجازات والشارات
            </div>
          </div>
        </div>

        {/* Back to Home */}
        <div className="mt-8 text-center">
          <button
            onClick={() => navigate('/')}
            className="text-primary-400 hover:text-primary-300 transition-colors"
          >
            ← العودة للصفحة الرئيسية
          </button>
        </div>
      </div>
    </div>
  );
};

export default DemoLoginPage;