import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Editor from '@monaco-editor/react';
import { lessons } from '../data/lessons';
import useUserStore from '../store/userStore';
import { 
  Play, 
  RotateCcw, 
  Lightbulb, 
  CheckCircle, 
  ArrowRight, 
  ArrowLeft,
  Book,
  Trophy,
  Zap,
  Video
} from 'lucide-react';
import VideoPlayer from './VideoPlayer';

const LessonPage = () => {
  const { lessonId } = useParams();
  const navigate = useNavigate();
  const { 
    completeLesson, 
    isLessonCompleted, 
    isLessonUnlocked,
    user 
  } = useUserStore();

  const lesson = lessons.find(l => l.id === parseInt(lessonId));
  const [code, setCode] = useState('');
  const [output, setOutput] = useState('');
  const [isRunning, setIsRunning] = useState(false);
  const [showHints, setShowHints] = useState(false);
  const [currentHint, setCurrentHint] = useState(0);
  const [isCompleted, setIsCompleted] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  useEffect(() => {
    if (lesson) {
      setCode(lesson.initialCode);
      setIsCompleted(isLessonCompleted(lesson.id));
    }
  }, [lesson, isLessonCompleted]);

  useEffect(() => {
    if (!lesson || !isLessonUnlocked(lesson.id)) {
      navigate('/lessons');
    }
  }, [lesson, isLessonUnlocked, navigate]);

  if (!lesson) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-white mb-4">الدرس غير موجود</h2>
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

  const runCode = async () => {
    setIsRunning(true);
    setOutput('');

    try {
      // Create a safe execution environment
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

      const result = logs.join('\n');
      setOutput(result);

      // Check if the output matches expected output
      if (result.trim() === lesson.expectedOutput.trim() && !isCompleted) {
        const completionResult = completeLesson(lesson.id, lesson.xpReward);
        setIsCompleted(true);
        setShowSuccess(true);
        
        // Hide success message after 3 seconds
        setTimeout(() => setShowSuccess(false), 3000);
      }

    } catch (error) {
      setOutput(`خطأ: ${error.message}`);
    } finally {
      setIsRunning(false);
    }
  };

  const resetCode = () => {
    setCode(lesson.initialCode);
    setOutput('');
  };

  const nextHint = () => {
    if (currentHint < lesson.hints.length - 1) {
      setCurrentHint(currentHint + 1);
    }
  };

  const prevHint = () => {
    if (currentHint > 0) {
      setCurrentHint(currentHint - 1);
    }
  };

  const goToNextLesson = () => {
    const nextLesson = lessons.find(l => l.id === lesson.id + 1);
    if (nextLesson) {
      navigate(`/lesson/${nextLesson.id}`);
    } else {
      navigate('/lessons');
    }
  };

  const goToPrevLesson = () => {
    const prevLesson = lessons.find(l => l.id === lesson.id - 1);
    if (prevLesson) {
      navigate(`/lesson/${prevLesson.id}`);
    }
  };

  return (
    <div className="min-h-screen p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-4 space-x-reverse">
            <button 
              onClick={() => navigate('/lessons')}
              className="btn-secondary"
            >
              <ArrowLeft className="w-5 h-5 mr-2" />
              العودة للدروس
            </button>
            <div>
              <h1 className="text-2xl font-game font-bold text-white">
                {lesson.title}
              </h1>
              <p className="text-gray-300">
                {lesson.category} - المستوى {lesson.level}
              </p>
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

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Left Panel - Theory and Instructions */}
          <div className="space-y-6">
            {/* Mentor Message */}
            <div className="card p-6">
              <div className="flex items-start space-x-4 space-x-reverse">
                <div className="text-4xl">{lesson.mentor.avatar}</div>
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-white mb-2">
                    {lesson.mentor.name}
                  </h3>
                  <p className="text-gray-300 bg-gray-800/50 p-4 rounded-lg">
                    {lesson.mentor.message}
                  </p>
                </div>
              </div>
            </div>

            {/* Video Player */}
            {lesson.videoUrl && (
              <VideoPlayer 
                videoUrl={lesson.videoUrl} 
                title={lesson.title}
              />
            )}

            {/* Theory */}
            <div className="card p-6">
              <h3 className="text-xl font-semibold text-white mb-4 flex items-center">
                <Book className="w-5 h-5 mr-2 text-blue-400" />
                {lesson.theory.title}
              </h3>
              <div className="text-gray-300 prose prose-invert max-w-none">
                <div dangerouslySetInnerHTML={{ 
                  __html: lesson.theory.content.replace(/\n/g, '<br>').replace(/`([^`]+)`/g, '<code class="bg-gray-800 px-2 py-1 rounded text-yellow-400">$1</code>')
                }} />
              </div>
            </div>

            {/* Task Description */}
            <div className="card p-6">
              <h3 className="text-xl font-semibold text-white mb-4">
                المطلوب منك:
              </h3>
              <p className="text-gray-300 mb-4">
                {lesson.description}
              </p>
              <div className="bg-blue-900/30 border border-blue-500/50 rounded-lg p-4">
                <h4 className="text-blue-300 font-semibold mb-2">النتيجة المتوقعة:</h4>
                <code className="text-green-400 bg-gray-900 p-2 rounded block">
                  {lesson.expectedOutput}
                </code>
              </div>
            </div>

            {/* Hints */}
            <div className="card p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xl font-semibold text-white flex items-center">
                  <Lightbulb className="w-5 h-5 mr-2 text-yellow-400" />
                  تلميحات
                </h3>
                <button
                  onClick={() => setShowHints(!showHints)}
                  className="text-yellow-400 hover:text-yellow-300 text-sm"
                >
                  {showHints ? 'إخفاء' : 'إظهار'} التلميحات
                </button>
              </div>
              
              {showHints && (
                <div className="bg-yellow-900/20 border border-yellow-500/30 rounded-lg p-4">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-yellow-300 text-sm">
                      تلميح {currentHint + 1} من {lesson.hints.length}
                    </span>
                    <div className="flex space-x-2 space-x-reverse">
                      <button
                        onClick={prevHint}
                        disabled={currentHint === 0}
                        className="text-yellow-400 hover:text-yellow-300 disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        <ArrowLeft className="w-4 h-4" />
                      </button>
                      <button
                        onClick={nextHint}
                        disabled={currentHint === lesson.hints.length - 1}
                        className="text-yellow-400 hover:text-yellow-300 disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                  <p className="text-yellow-200">
                    {lesson.hints[currentHint]}
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Right Panel - Code Editor and Output */}
          <div className="space-y-6">
            {/* Code Editor */}
            <div className="card p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xl font-semibold text-white">
                  محرر الكود
                </h3>
                <div className="flex space-x-2 space-x-reverse">
                  <button
                    onClick={resetCode}
                    className="btn-secondary text-sm px-3 py-2"
                  >
                    <RotateCcw className="w-4 h-4 mr-1" />
                    إعادة تعيين
                  </button>
                  <button
                    onClick={runCode}
                    disabled={isRunning}
                    className="btn-success text-sm px-4 py-2"
                  >
                    {isRunning ? (
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-1"></div>
                    ) : (
                      <Play className="w-4 h-4 mr-1" />
                    )}
                    {isRunning ? 'تشغيل...' : 'تشغيل الكود'}
                  </button>
                </div>
              </div>
              
              <div className="code-editor-container">
                <Editor
                  height="300px"
                  defaultLanguage="javascript"
                  value={code}
                  onChange={(value) => setCode(value || '')}
                  theme="vs-dark"
                  options={{
                    minimap: { enabled: false },
                    fontSize: 14,
                    lineNumbers: 'on',
                    roundedSelection: false,
                    scrollBeyondLastLine: false,
                    automaticLayout: true,
                    tabSize: 2,
                  }}
                />
              </div>
            </div>

            {/* Output */}
            <div className="card p-6">
              <h3 className="text-xl font-semibold text-white mb-4">
                النتيجة
              </h3>
              <div className="bg-gray-900 rounded-lg p-4 min-h-[100px] font-mono">
                {output ? (
                  <pre className="text-green-400 whitespace-pre-wrap">{output}</pre>
                ) : (
                  <p className="text-gray-500">اضغط على "تشغيل الكود" لرؤية النتيجة</p>
                )}
              </div>
            </div>

            {/* Navigation */}
            <div className="flex justify-between">
              <button
                onClick={goToPrevLesson}
                disabled={lesson.id === 1}
                className="btn-secondary disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <ArrowLeft className="w-5 h-5 mr-2" />
                الدرس السابق
              </button>
              
              {isCompleted && (
                <button
                  onClick={goToNextLesson}
                  className="btn-primary"
                >
                  الدرس التالي
                  <ArrowRight className="w-5 h-5 ml-2" />
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LessonPage;