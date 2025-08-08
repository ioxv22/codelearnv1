import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { lessons } from '../data/lessons';
import useUserStore from '../store/userStore';
import VideoPlayer from './VideoPlayer';
import { 
  ArrowRight, 
  ArrowLeft,
  Book,
  Trophy,
  CheckCircle,
  Lightbulb,
  Code,
  Target,
  Clock,
  Star,
  Play
} from 'lucide-react';

const TheoreticalLessonPage = () => {
  const { lessonId } = useParams();
  const navigate = useNavigate();
  const { 
    completeLesson, 
    isLessonCompleted, 
    user 
  } = useUserStore();

  const lesson = lessons.find(l => l.id === parseInt(lessonId));
  const [isCompleted, setIsCompleted] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [currentSection, setCurrentSection] = useState(0);

  useEffect(() => {
    if (lesson) {
      setIsCompleted(isLessonCompleted(lesson.id));
    }
  }, [lesson, isLessonCompleted]);

  if (!lesson) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-white mb-4">الدرس غير موجود</h1>
          <button 
            onClick={() => navigate('/lessons')}
            className="btn-primary"
          >
            العودة للدروس
          </button>
        </div>
      </div>
    );
  }

  const handleCompleteLesson = () => {
    if (!isCompleted) {
      const result = completeLesson(lesson.id, lesson.xpReward);
      setIsCompleted(true);
      setShowSuccess(true);
      
      setTimeout(() => {
        setShowSuccess(false);
      }, 3000);
    }
  };

  const nextLesson = lessons.find(l => l.id === lesson.id + 1);
  const prevLesson = lessons.find(l => l.id === lesson.id - 1);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 p-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center space-x-4 space-x-reverse">
            <button 
              onClick={() => navigate('/lessons')}
              className="btn-secondary"
            >
              <ArrowLeft className="w-5 h-5 mr-2" />
              العودة للدروس
            </button>
            <div>
              <h1 className="text-3xl font-game font-bold text-white">
                {lesson.title}
              </h1>
              <div className="flex items-center space-x-4 space-x-reverse text-gray-300 mt-2">
                <span className="flex items-center">
                  <Book className="w-4 h-4 mr-1" />
                  {lesson.category}
                </span>
                <span className="flex items-center">
                  <Star className="w-4 h-4 mr-1" />
                  المستوى {lesson.level}
                </span>
                <span className="flex items-center">
                  <Clock className="w-4 h-4 mr-1" />
                  {lesson.duration}
                </span>
                <span className="flex items-center">
                  <Target className="w-4 h-4 mr-1" />
                  {lesson.difficulty}
                </span>
              </div>
            </div>
          </div>
          
          <div className="flex items-center space-x-4 space-x-reverse">
            {isCompleted && (
              <div className="flex items-center space-x-2 space-x-reverse text-green-400">
                <CheckCircle className="w-5 h-5" />
                <span>مكتمل</span>
              </div>
            )}
            <div className="level-badge">
              {lesson.xpReward} XP
            </div>
          </div>
        </div>

        {/* Success Message */}
        {showSuccess && (
          <div className="fixed top-4 right-4 bg-green-500 text-white p-4 rounded-lg shadow-lg z-50 animate-bounce">
            <div className="flex items-center space-x-2 space-x-reverse">
              <Trophy className="w-6 h-6" />
              <div>
                <div className="font-bold">أحسنت! 🎉</div>
                <div className="text-sm">حصلت على {lesson.xpReward} XP</div>
              </div>
            </div>
          </div>
        )}

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Video Player */}
            {lesson.videoUrl && (
              <VideoPlayer 
                videoUrl={lesson.videoUrl} 
                title={lesson.title}
              />
            )}

            {/* Introduction */}
            <div className="card p-6">
              <h2 className="text-2xl font-semibold text-white mb-4 flex items-center">
                <Play className="w-6 h-6 mr-2 text-blue-400" />
                مقدمة الدرس
              </h2>
              <p className="text-gray-300 text-lg leading-relaxed">
                {lesson.content.introduction}
              </p>
            </div>

            {/* Sections */}
            <div className="space-y-4">
              <h2 className="text-2xl font-semibold text-white flex items-center">
                <Book className="w-6 h-6 mr-2 text-purple-400" />
                محتوى الدرس
              </h2>
              
              {lesson.content.sections.map((section, index) => (
                <div key={index} className="card p-6">
                  <h3 className="text-xl font-semibold text-white mb-4 flex items-center">
                    <span className="bg-blue-600 text-white rounded-full w-8 h-8 flex items-center justify-center text-sm mr-3">
                      {index + 1}
                    </span>
                    {section.title}
                  </h3>
                  
                  <div className="text-gray-300 mb-4 leading-relaxed">
                    {section.content}
                  </div>
                  
                  {section.example && (
                    <div className="bg-gray-900 rounded-lg p-4 border border-gray-700">
                      <h4 className="text-green-400 font-semibold mb-2 flex items-center">
                        <Code className="w-4 h-4 mr-2" />
                        مثال عملي:
                      </h4>
                      <pre className="text-gray-300 text-sm overflow-x-auto">
                        <code>{section.example}</code>
                      </pre>
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Key Points */}
            <div className="card p-6">
              <h2 className="text-2xl font-semibold text-white mb-4 flex items-center">
                <Lightbulb className="w-6 h-6 mr-2 text-yellow-400" />
                النقاط المهمة
              </h2>
              <ul className="space-y-3">
                {lesson.content.keyPoints.map((point, index) => (
                  <li key={index} className="flex items-start space-x-3 space-x-reverse">
                    <span className="bg-yellow-500 text-black rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold mt-0.5">
                      {index + 1}
                    </span>
                    <span className="text-gray-300 leading-relaxed">{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Practical Tips */}
            {lesson.content.practicalTips && (
              <div className="card p-6 bg-gradient-to-r from-green-900/20 to-blue-900/20 border border-green-500/30">
                <h2 className="text-2xl font-semibold text-white mb-4 flex items-center">
                  <Target className="w-6 h-6 mr-2 text-green-400" />
                  نصائح عملية
                </h2>
                <ul className="space-y-3">
                  {lesson.content.practicalTips.map((tip, index) => (
                    <li key={index} className="flex items-start space-x-3 space-x-reverse">
                      <span className="text-green-400 text-xl">💡</span>
                      <span className="text-gray-300 leading-relaxed">{tip}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Complete Lesson Button */}
            <div className="text-center">
              <button
                onClick={handleCompleteLesson}
                disabled={isCompleted}
                className={`btn-primary text-lg px-8 py-4 ${
                  isCompleted 
                    ? 'bg-green-600 cursor-not-allowed' 
                    : 'hover:scale-105 transform transition-all'
                }`}
              >
                {isCompleted ? (
                  <>
                    <CheckCircle className="w-6 h-6 mr-2" />
                    تم إكمال الدرس
                  </>
                ) : (
                  <>
                    <Trophy className="w-6 h-6 mr-2" />
                    إكمال الدرس (+{lesson.xpReward} XP)
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Lesson Info */}
            <div className="card p-6">
              <h3 className="text-lg font-semibold text-white mb-4">معلومات الدرس</h3>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-400">المدة:</span>
                  <span className="text-white">{lesson.duration}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">الصعوبة:</span>
                  <span className="text-white">{lesson.difficulty}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">النقاط:</span>
                  <span className="text-yellow-400">{lesson.xpReward} XP</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">النوع:</span>
                  <span className="text-white">درس نظري</span>
                </div>
              </div>
            </div>

            {/* Navigation */}
            <div className="card p-6">
              <h3 className="text-lg font-semibold text-white mb-4">التنقل</h3>
              <div className="space-y-3">
                {prevLesson && (
                  <button
                    onClick={() => navigate(`/lesson/${prevLesson.id}`)}
                    className="w-full btn-secondary text-sm"
                  >
                    <ArrowRight className="w-4 h-4 mr-2" />
                    الدرس السابق
                  </button>
                )}
                
                {nextLesson && (
                  <button
                    onClick={() => navigate(`/lesson/${nextLesson.id}`)}
                    className="w-full btn-primary text-sm"
                  >
                    الدرس التالي
                    <ArrowLeft className="w-4 h-4 ml-2" />
                  </button>
                )}
                
                <button
                  onClick={() => navigate('/lessons')}
                  className="w-full btn-secondary text-sm"
                >
                  <Book className="w-4 h-4 mr-2" />
                  جميع الدروس
                </button>
              </div>
            </div>

            {/* Progress */}
            <div className="card p-6">
              <h3 className="text-lg font-semibold text-white mb-4">التقدم</h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-400">الحالة:</span>
                  <span className={isCompleted ? "text-green-400" : "text-yellow-400"}>
                    {isCompleted ? "مكتمل" : "قيد التعلم"}
                  </span>
                </div>
                
                {isCompleted && (
                  <div className="bg-green-900/30 border border-green-500/50 rounded-lg p-3">
                    <div className="flex items-center text-green-400 text-sm">
                      <Trophy className="w-4 h-4 mr-2" />
                      حصلت على {lesson.xpReward} نقطة خبرة!
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TheoreticalLessonPage;