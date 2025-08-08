import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import useUserStore from '../store/userStore';
import { 
  User, 
  Trophy, 
  Zap, 
  BookOpen, 
  Target, 
  Calendar,
  TrendingUp,
  Award,
  Play,
  Clock
} from 'lucide-react';

const Dashboard = () => {
  const { 
    user, 
    currentLevel, 
    totalXP, 
    completedLessons, 
    currentLesson,
    achievements,
    streak,
    stats,
    getCurrentLevelProgress,
    getXPForNextLevel
  } = useUserStore();

  const levelProgress = getCurrentLevelProgress();
  const xpForNextLevel = getXPForNextLevel();
  const currentLevelXP = (currentLevel - 1) * 100;
  const xpInCurrentLevel = totalXP - currentLevelXP;

  const quickStats = [
    {
      icon: <Trophy className="w-6 h-6" />,
      label: "المستوى الحالي",
      value: currentLevel,
      color: "from-yellow-500 to-orange-500"
    },
    {
      icon: <Zap className="w-6 h-6" />,
      label: "نقاط XP",
      value: totalXP,
      color: "from-blue-500 to-purple-500"
    },
    {
      icon: <BookOpen className="w-6 h-6" />,
      label: "الدروس المكتملة",
      value: completedLessons.length,
      color: "from-green-500 to-teal-500"
    },
    {
      icon: <Calendar className="w-6 h-6" />,
      label: "أيام متتالية",
      value: streak,
      color: "from-red-500 to-pink-500"
    }
  ];

  const recentAchievements = achievements.slice(-3);

  return (
    <div className="min-h-screen p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center space-x-4 space-x-reverse mb-6">
            <img 
              src={user?.photoURL} 
              alt={user?.displayName}
              className="w-16 h-16 rounded-full border-4 border-primary-500"
            />
            <div>
              <h1 className="text-3xl font-game font-bold text-white">
                مرحباً، {user?.displayName?.split(' ')[0]}! 👋
              </h1>
              <p className="text-gray-300">
                مستعد لمتابعة رحلة التعلم؟
              </p>
            </div>
          </div>

          {/* Level Progress */}
          <div className="card p-6 mb-6">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-3 space-x-reverse">
                <div className="level-badge">
                  المستوى {currentLevel}
                </div>
                <span className="text-white font-semibold">
                  {xpInCurrentLevel} / {100} XP
                </span>
              </div>
              <div className="text-gray-300">
                {100 - xpInCurrentLevel} XP للمستوى التالي
              </div>
            </div>
            <div className="w-full bg-gray-700 rounded-full h-4">
              <div 
                className="xp-bar h-4 rounded-full transition-all duration-500"
                style={{ width: `${levelProgress}%` }}
              ></div>
            </div>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {quickStats.map((stat, index) => (
            <div key={index} className="card p-6 text-center">
              <div className={`w-12 h-12 bg-gradient-to-r ${stat.color} rounded-full flex items-center justify-center mx-auto mb-4 text-white`}>
                {stat.icon}
              </div>
              <div className="text-2xl font-bold text-white mb-1">
                {stat.value}
              </div>
              <div className="text-gray-300 text-sm">
                {stat.label}
              </div>
            </div>
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Continue Learning */}
          <div className="lg:col-span-2">
            <div className="card p-6 mb-6">
              <h2 className="text-2xl font-semibold text-white mb-4 flex items-center">
                <Play className="w-6 h-6 mr-3 text-primary-400" />
                متابعة التعلم
              </h2>
              
              <div className="bg-gradient-to-r from-primary-900/50 to-secondary-900/50 rounded-lg p-6">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h3 className="text-xl font-semibold text-white mb-2">
                      الدرس التالي: أساسيات JavaScript
                    </h3>
                    <p className="text-gray-300">
                      الدرس {currentLesson} - تعلم المتغيرات والدوال
                    </p>
                  </div>
                  <div className="text-right">
                    <div className="text-sm text-gray-400 mb-1">التقدم</div>
                    <div className="text-2xl font-bold text-primary-400">
                      {Math.round((completedLessons.length / 300) * 100)}%
                    </div>
                  </div>
                </div>
                
                <div className="flex space-x-4 space-x-reverse">
                  <Link 
                    to={`/lesson/${currentLesson}`}
                    className="btn-primary flex-1 text-center"
                  >
                    <Play className="w-5 h-5 mr-2" />
                    متابعة الدرس
                  </Link>
                  <Link 
                    to="/lessons"
                    className="btn-secondary"
                  >
                    <BookOpen className="w-5 h-5 mr-2" />
                    جميع الدروس
                  </Link>
                </div>
              </div>
            </div>

            {/* Recent Activity */}
            <div className="card p-6">
              <h2 className="text-2xl font-semibold text-white mb-4 flex items-center">
                <TrendingUp className="w-6 h-6 mr-3 text-green-400" />
                النشاط الأخير
              </h2>
              
              <div className="space-y-4">
                {completedLessons.slice(-5).map((lessonId, index) => (
                  <div key={index} className="flex items-center justify-between py-3 border-b border-gray-700 last:border-b-0">
                    <div className="flex items-center space-x-3 space-x-reverse">
                      <div className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center">
                        <BookOpen className="w-5 h-5 text-white" />
                      </div>
                      <div>
                        <div className="text-white font-medium">
                          أكملت الدرس {lessonId}
                        </div>
                        <div className="text-gray-400 text-sm">
                          حصلت على 10 XP
                        </div>
                      </div>
                    </div>
                    <div className="text-gray-400 text-sm">
                      منذ {index + 1} ساعة
                    </div>
                  </div>
                ))}
                
                {completedLessons.length === 0 && (
                  <div className="text-center py-8">
                    <BookOpen className="w-12 h-12 text-gray-500 mx-auto mb-4" />
                    <p className="text-gray-400">
                      لم تكمل أي درس بعد. ابدأ رحلتك الآن!
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Achievements */}
            <div className="card p-6">
              <h3 className="text-xl font-semibold text-white mb-4 flex items-center">
                <Award className="w-5 h-5 mr-2 text-yellow-400" />
                الإنجازات الأخيرة
              </h3>
              
              <div className="space-y-3">
                {recentAchievements.length > 0 ? (
                  recentAchievements.map((achievement, index) => (
                    <div key={index} className="flex items-center space-x-3 space-x-reverse p-3 bg-yellow-500/10 rounded-lg">
                      <div className="text-2xl">🏆</div>
                      <div>
                        <div className="text-white font-medium text-sm">
                          إنجاز جديد!
                        </div>
                        <div className="text-gray-300 text-xs">
                          {achievement}
                        </div>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="text-center py-4">
                    <Trophy className="w-8 h-8 text-gray-500 mx-auto mb-2" />
                    <p className="text-gray-400 text-sm">
                      لا توجد إنجازات بعد
                    </p>
                  </div>
                )}
              </div>
              
              <Link 
                to="/achievements" 
                className="block text-center text-primary-400 hover:text-primary-300 mt-4 text-sm"
              >
                عرض جميع الإنجازات →
              </Link>
            </div>

            {/* Study Stats */}
            <div className="card p-6">
              <h3 className="text-xl font-semibold text-white mb-4 flex items-center">
                <Target className="w-5 h-5 mr-2 text-blue-400" />
                إحصائيات الدراسة
              </h3>
              
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-gray-300">الدروس المكتملة</span>
                  <span className="text-white font-semibold">{stats.lessonsCompleted}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-300">الاختبارات المكتملة</span>
                  <span className="text-white font-semibold">{stats.testsCompleted}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-300">مرات تشغيل الكود</span>
                  <span className="text-white font-semibold">{stats.totalCodeRuns}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-300">متوسط النتائج</span>
                  <span className="text-white font-semibold">{stats.averageScore.toFixed(1)}%</span>
                </div>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="card p-6">
              <h3 className="text-xl font-semibold text-white mb-4">
                إجراءات سريعة
              </h3>
              
              <div className="space-y-3">
                <Link 
                  to="/lessons" 
                  className="block w-full text-center py-3 bg-primary-600 hover:bg-primary-700 text-white rounded-lg transition-colors"
                >
                  تصفح الدروس
                </Link>
                <Link 
                  to="/tests" 
                  className="block w-full text-center py-3 bg-secondary-600 hover:bg-secondary-700 text-white rounded-lg transition-colors"
                >
                  الاختبارات
                </Link>
                <Link 
                  to="/leaderboard" 
                  className="block w-full text-center py-3 bg-green-600 hover:bg-green-700 text-white rounded-lg transition-colors"
                >
                  لوحة المتصدرين
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;