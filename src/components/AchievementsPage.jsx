import React from 'react';
import { achievements } from '../data/lessons';
import useUserStore from '../store/userStore';
import { Trophy, Lock, Star, Zap, Target, Calendar, Award, BookOpen } from 'lucide-react';

const AchievementsPage = () => {
  const { 
    achievements: userAchievements, 
    completedLessons, 
    currentLevel, 
    totalXP,
    streak,
    stats 
  } = useUserStore();

  // Check if achievement is unlocked
  const isAchievementUnlocked = (achievementId) => {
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
        return userAchievements.includes(achievementId);
    }
  };

  // Extended achievements list
  const allAchievements = [
    ...achievements,
    {
      id: "lessons_10",
      title: "المتعلم النشط",
      description: "أكمل 10 دروس",
      icon: "📚",
      xpReward: 50
    },
    {
      id: "lessons_50",
      title: "الخبير",
      description: "أكمل 50 درس",
      icon: "🎓",
      xpReward: 200
    },
    {
      id: "xp_1000",
      title: "جامع النقاط",
      description: "اجمع 1000 نقطة XP",
      icon: "💎",
      xpReward: 100
    },
    {
      id: "level_5",
      title: "المحترف",
      description: "وصل إلى المستوى 5",
      icon: "👑",
      xpReward: 150
    },
    {
      id: "streak_30",
      title: "الملتزم",
      description: "سجل دخول لمدة 30 يوم متتالي",
      icon: "🔥",
      xpReward: 300
    }
  ];

  const unlockedAchievements = allAchievements.filter(achievement => 
    isAchievementUnlocked(achievement.id)
  );

  const lockedAchievements = allAchievements.filter(achievement => 
    !isAchievementUnlocked(achievement.id)
  );

  const totalXPFromAchievements = unlockedAchievements.reduce((total, achievement) => 
    total + achievement.xpReward, 0
  );

  const achievementCategories = [
    {
      title: "إنجازات التعلم",
      icon: <Trophy className="w-6 h-6" />,
      achievements: allAchievements.filter(a => 
        ['first_lesson', 'lessons_10', 'lessons_50', 'first_test'].includes(a.id)
      )
    },
    {
      title: "إنجازات التقدم",
      icon: <Star className="w-6 h-6" />,
      achievements: allAchievements.filter(a => 
        ['level_up', 'level_5', 'xp_1000'].includes(a.id)
      )
    },
    {
      title: "إنجازات الالتزام",
      icon: <Calendar className="w-6 h-6" />,
      achievements: allAchievements.filter(a => 
        ['streak_7', 'streak_30'].includes(a.id)
      )
    },
    {
      title: "إنجازات التميز",
      icon: <Award className="w-6 h-6" />,
      achievements: allAchievements.filter(a => 
        ['perfect_score'].includes(a.id)
      )
    }
  ];

  return (
    <div className="min-h-screen p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-game font-bold text-white mb-4">
            🏆 الإنجازات والشارات
          </h1>
          <p className="text-xl text-gray-300 mb-6">
            اجمع الشارات واكسب نقاط XP إضافية من خلال إنجازاتك
          </p>
        </div>

        {/* Stats Overview */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <div className="card p-6 text-center">
            <div className="text-3xl mb-2">🏆</div>
            <div className="text-2xl font-bold text-yellow-400 mb-1">
              {unlockedAchievements.length}
            </div>
            <div className="text-gray-300 text-sm">إنجازات مفتوحة</div>
          </div>
          
          <div className="card p-6 text-center">
            <div className="text-3xl mb-2">🔒</div>
            <div className="text-2xl font-bold text-gray-400 mb-1">
              {lockedAchievements.length}
            </div>
            <div className="text-gray-300 text-sm">إنجازات مقفلة</div>
          </div>
          
          <div className="card p-6 text-center">
            <div className="text-3xl mb-2">⚡</div>
            <div className="text-2xl font-bold text-blue-400 mb-1">
              {totalXPFromAchievements}
            </div>
            <div className="text-gray-300 text-sm">XP من الإنجازات</div>
          </div>
          
          <div className="card p-6 text-center">
            <div className="text-3xl mb-2">📊</div>
            <div className="text-2xl font-bold text-green-400 mb-1">
              {Math.round((unlockedAchievements.length / allAchievements.length) * 100)}%
            </div>
            <div className="text-gray-300 text-sm">نسبة الإكمال</div>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="card p-6 mb-8">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-xl font-semibold text-white">التقدم الإجمالي</h3>
            <span className="text-gray-300">
              {unlockedAchievements.length} / {allAchievements.length}
            </span>
          </div>
          <div className="w-full bg-gray-700 rounded-full h-4">
            <div 
              className="bg-gradient-to-r from-yellow-400 to-orange-500 h-4 rounded-full transition-all duration-500"
              style={{ width: `${(unlockedAchievements.length / allAchievements.length) * 100}%` }}
            ></div>
          </div>
        </div>

        {/* Achievement Categories */}
        <div className="space-y-8">
          {achievementCategories.map((category, categoryIndex) => (
            <div key={categoryIndex} className="card p-6">
              <h2 className="text-2xl font-semibold text-white mb-6 flex items-center">
                <div className="text-primary-400 mr-3">
                  {category.icon}
                </div>
                {category.title}
              </h2>
              
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {category.achievements.map((achievement) => {
                  const isUnlocked = isAchievementUnlocked(achievement.id);
                  
                  return (
                    <div
                      key={achievement.id}
                      className={`relative p-6 rounded-xl border-2 transition-all duration-300 ${
                        isUnlocked
                          ? 'bg-gradient-to-br from-yellow-900/30 to-orange-900/30 border-yellow-500/50 hover:scale-105'
                          : 'bg-gray-800/50 border-gray-600/50 opacity-75'
                      }`}
                    >
                      {/* Achievement Icon */}
                      <div className="text-center mb-4">
                        <div className={`text-6xl mb-2 ${isUnlocked ? 'animate-pulse' : 'grayscale'}`}>
                          {achievement.icon}
                        </div>
                        {isUnlocked && (
                          <div className="absolute top-2 right-2">
                            <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
                              <Trophy className="w-5 h-5 text-white" />
                            </div>
                          </div>
                        )}
                        {!isUnlocked && (
                          <div className="absolute top-2 right-2">
                            <div className="w-8 h-8 bg-gray-600 rounded-full flex items-center justify-center">
                              <Lock className="w-5 h-5 text-gray-400" />
                            </div>
                          </div>
                        )}
                      </div>

                      {/* Achievement Info */}
                      <div className="text-center">
                        <h3 className={`text-lg font-semibold mb-2 ${
                          isUnlocked ? 'text-yellow-300' : 'text-gray-400'
                        }`}>
                          {achievement.title}
                        </h3>
                        <p className={`text-sm mb-4 ${
                          isUnlocked ? 'text-gray-300' : 'text-gray-500'
                        }`}>
                          {achievement.description}
                        </p>
                        
                        {/* XP Reward */}
                        <div className={`flex items-center justify-center space-x-2 space-x-reverse ${
                          isUnlocked ? 'text-blue-400' : 'text-gray-500'
                        }`}>
                          <Zap className="w-4 h-4" />
                          <span className="font-semibold">{achievement.xpReward} XP</span>
                        </div>

                        {/* Status */}
                        <div className="mt-4">
                          {isUnlocked ? (
                            <div className="bg-green-500/20 text-green-400 px-3 py-1 rounded-full text-xs font-semibold">
                              ✅ مكتمل
                            </div>
                          ) : (
                            <div className="bg-gray-600/20 text-gray-400 px-3 py-1 rounded-full text-xs">
                              🔒 مقفل
                            </div>
                          )}
                        </div>
                      </div>

                      {/* Sparkle Effect for Unlocked Achievements */}
                      {isUnlocked && (
                        <>
                          <div className="absolute top-4 left-4 w-2 h-2 bg-yellow-400 rounded-full animate-ping"></div>
                          <div className="absolute bottom-4 right-4 w-1 h-1 bg-blue-400 rounded-full animate-ping" style={{animationDelay: '0.5s'}}></div>
                          <div className="absolute top-1/2 left-2 w-1 h-1 bg-green-400 rounded-full animate-ping" style={{animationDelay: '1s'}}></div>
                        </>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        {/* Motivational Message */}
        <div className="text-center mt-12">
          <div className="card p-8">
            <h3 className="text-2xl font-semibold text-white mb-4">
              استمر في التعلم! 🚀
            </h3>
            <p className="text-gray-300 mb-6">
              كل درس تكمله يقربك من إنجاز جديد. واصل رحلتك في تعلم البرمجة!
            </p>
            <div className="flex justify-center space-x-4 space-x-reverse">
              <a href="/lessons" className="btn-primary">
                <BookOpen className="w-5 h-5 mr-2" />
                متابعة التعلم
              </a>
              <a href="/dashboard" className="btn-secondary">
                <Target className="w-5 h-5 mr-2" />
                لوحة التحكم
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AchievementsPage;