import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { lessons, tests } from '../data/lessons';
import useUserStore from '../store/userStore';
import { 
  BookOpen, 
  CheckCircle, 
  Lock, 
  Play, 
  Trophy, 
  Zap,
  Filter,
  Search,
  Star,
  Clock
} from 'lucide-react';

const LessonsListPage = () => {
  const { 
    isLessonCompleted, 
    isLessonUnlocked, 
    currentLevel,
    completedLessons 
  } = useUserStore();

  const [selectedLevel, setSelectedLevel] = useState('all');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  // Get unique levels and categories
  const levels = [...new Set(lessons.map(lesson => lesson.level))].sort();
  const categories = [...new Set(lessons.map(lesson => lesson.category))];

  // Filter lessons
  const filteredLessons = lessons.filter(lesson => {
    const matchesLevel = selectedLevel === 'all' || lesson.level === parseInt(selectedLevel);
    const matchesCategory = selectedCategory === 'all' || lesson.category === selectedCategory;
    const matchesSearch = lesson.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         lesson.description.toLowerCase().includes(searchTerm.toLowerCase());
    
    return matchesLevel && matchesCategory && matchesSearch;
  });

  // Group lessons by level
  const lessonsByLevel = filteredLessons.reduce((acc, lesson) => {
    if (!acc[lesson.level]) {
      acc[lesson.level] = [];
    }
    acc[lesson.level].push(lesson);
    return acc;
  }, {});

  const getDifficultyColor = (difficulty) => {
    switch (difficulty) {
      case 'مبتدئ': return 'text-green-400 bg-green-400/20';
      case 'متوسط': return 'text-yellow-400 bg-yellow-400/20';
      case 'متقدم': return 'text-red-400 bg-red-400/20';
      default: return 'text-gray-400 bg-gray-400/20';
    }
  };

  const getLessonStatus = (lesson) => {
    if (isLessonCompleted(lesson.id)) {
      return { status: 'completed', icon: CheckCircle, color: 'text-green-400' };
    } else if (isLessonUnlocked(lesson.id)) {
      return { status: 'available', icon: Play, color: 'text-blue-400' };
    } else {
      return { status: 'locked', icon: Lock, color: 'text-gray-500' };
    }
  };

  const getTestsForLevel = (level) => {
    return tests.filter(test => test.level === level);
  };

  return (
    <div className="min-h-screen p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-game font-bold text-white mb-4">
            دروس البرمجة التفاعلية
          </h1>
          <p className="text-xl text-gray-300 mb-6">
            اختر الدرس الذي تريد تعلمه وابدأ رحلتك في عالم البرمجة
          </p>

          {/* Progress Overview */}
          <div className="grid md:grid-cols-4 gap-4 mb-8">
            <div className="card p-4 text-center">
              <div className="text-2xl font-bold text-green-400 mb-1">
                {completedLessons.length}
              </div>
              <div className="text-gray-300 text-sm">دروس مكتملة</div>
            </div>
            <div className="card p-4 text-center">
              <div className="text-2xl font-bold text-blue-400 mb-1">
                {lessons.length - completedLessons.length}
              </div>
              <div className="text-gray-300 text-sm">دروس متبقية</div>
            </div>
            <div className="card p-4 text-center">
              <div className="text-2xl font-bold text-purple-400 mb-1">
                {currentLevel}
              </div>
              <div className="text-gray-300 text-sm">المستوى الحالي</div>
            </div>
            <div className="card p-4 text-center">
              <div className="text-2xl font-bold text-yellow-400 mb-1">
                {Math.round((completedLessons.length / lessons.length) * 100)}%
              </div>
              <div className="text-gray-300 text-sm">التقدم الإجمالي</div>
            </div>
          </div>
        </div>

        {/* Filters */}
        <div className="card p-6 mb-8">
          <div className="flex items-center mb-4">
            <Filter className="w-5 h-5 text-primary-400 mr-2" />
            <h3 className="text-lg font-semibold text-white">تصفية الدروس</h3>
          </div>
          
          <div className="grid md:grid-cols-3 gap-4">
            {/* Search */}
            <div className="relative">
              <Search className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
              <input
                type="text"
                placeholder="ابحث عن درس..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full bg-gray-800 border border-gray-600 rounded-lg py-3 pl-10 pr-4 text-white placeholder-gray-400 focus:outline-none focus:border-primary-500"
              />
            </div>

            {/* Level Filter */}
            <select
              value={selectedLevel}
              onChange={(e) => setSelectedLevel(e.target.value)}
              className="bg-gray-800 border border-gray-600 rounded-lg py-3 px-4 text-white focus:outline-none focus:border-primary-500"
            >
              <option value="all">جميع المستويات</option>
              {levels.map(level => (
                <option key={level} value={level}>المستوى {level}</option>
              ))}
            </select>

            {/* Category Filter */}
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="bg-gray-800 border border-gray-600 rounded-lg py-3 px-4 text-white focus:outline-none focus:border-primary-500"
            >
              <option value="all">جميع الفئات</option>
              {categories.map(category => (
                <option key={category} value={category}>{category}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Lessons by Level */}
        <div className="space-y-8">
          {Object.keys(lessonsByLevel).sort().map(level => (
            <div key={level} className="card p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-game font-bold text-white flex items-center">
                  <Star className="w-6 h-6 text-yellow-400 mr-3" />
                  المستوى {level}
                </h2>
                <div className="text-gray-300">
                  {lessonsByLevel[level].filter(l => isLessonCompleted(l.id)).length} / {lessonsByLevel[level].length} مكتمل
                </div>
              </div>

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
                {lessonsByLevel[level].map(lesson => {
                  const { status, icon: StatusIcon, color } = getLessonStatus(lesson);
                  
                  return (
                    <div
                      key={lesson.id}
                      className={`card-dark p-4 transition-all duration-200 ${
                        status === 'available' ? 'hover:scale-105 cursor-pointer' : 
                        status === 'locked' ? 'opacity-60' : ''
                      }`}
                    >
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex items-center space-x-2 space-x-reverse">
                          <StatusIcon className={`w-5 h-5 ${color}`} />
                          <span className="text-sm text-gray-400">درس {lesson.id}</span>
                        </div>
                        <div className={`px-2 py-1 rounded-full text-xs ${getDifficultyColor(lesson.difficulty)}`}>
                          {lesson.difficulty}
                        </div>
                      </div>

                      <h3 className="text-lg font-semibold text-white mb-2">
                        {lesson.title}
                      </h3>
                      
                      <p className="text-gray-300 text-sm mb-4 line-clamp-2">
                        {lesson.description}
                      </p>

                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-2 space-x-reverse text-sm text-gray-400">
                          <Zap className="w-4 h-4 text-yellow-400" />
                          <span>{lesson.xpReward} XP</span>
                        </div>
                        
                        {status === 'available' ? (
                          <Link
                            to={`/lesson/${lesson.id}`}
                            className="btn-primary text-sm px-4 py-2"
                          >
                            {status === 'completed' ? 'مراجعة' : 'ابدأ'}
                          </Link>
                        ) : status === 'completed' ? (
                          <Link
                            to={`/lesson/${lesson.id}`}
                            className="btn-success text-sm px-4 py-2"
                          >
                            مراجعة
                          </Link>
                        ) : (
                          <button
                            disabled
                            className="btn-secondary opacity-50 cursor-not-allowed text-sm px-4 py-2"
                          >
                            مقفل
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Level Tests */}
              {getTestsForLevel(parseInt(level)).map(test => (
                <div key={test.id} className="bg-gradient-to-r from-purple-900/30 to-blue-900/30 rounded-lg p-4 border border-purple-500/30">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3 space-x-reverse">
                      <Trophy className="w-6 h-6 text-purple-400" />
                      <div>
                        <h4 className="text-lg font-semibold text-white">
                          {test.title}
                        </h4>
                        <p className="text-gray-300 text-sm">
                          {test.questions.length} أسئلة - {test.xpReward} XP
                        </p>
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-3 space-x-reverse">
                      <div className="text-sm text-gray-400">
                        بعد الدرس {test.afterLesson}
                      </div>
                      {isLessonCompleted(test.afterLesson) ? (
                        <Link
                          to={`/test/${test.id}`}
                          className="btn-secondary text-sm px-4 py-2"
                        >
                          ابدأ الاختبار
                        </Link>
                      ) : (
                        <button
                          disabled
                          className="btn-secondary opacity-50 cursor-not-allowed text-sm px-4 py-2"
                        >
                          مقفل
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ))}
        </div>

        {filteredLessons.length === 0 && (
          <div className="text-center py-12">
            <BookOpen className="w-16 h-16 text-gray-500 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-white mb-2">
              لا توجد دروس تطابق البحث
            </h3>
            <p className="text-gray-400">
              جرب تغيير معايير البحث أو التصفية
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default LessonsListPage;