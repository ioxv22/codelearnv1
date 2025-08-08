import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { tests } from '../data/lessons';
import useUserStore from '../store/userStore';
import { 
  Clock, 
  CheckCircle, 
  XCircle, 
  Trophy, 
  ArrowLeft,
  ArrowRight,
  AlertCircle
} from 'lucide-react';

const TestPage = () => {
  const { testId } = useParams();
  const navigate = useNavigate();
  const { completeTest, isLessonCompleted } = useUserStore();

  const test = tests.find(t => t.id === parseInt(testId));
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState({});
  const [showResults, setShowResults] = useState(false);
  const [timeLeft, setTimeLeft] = useState(600); // 10 minutes
  const [isSubmitted, setIsSubmitted] = useState(false);

  useEffect(() => {
    if (!test || !isLessonCompleted(test.afterLesson)) {
      navigate('/lessons');
      return;
    }

    // Timer
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          handleSubmitTest();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [test, isLessonCompleted, navigate]);

  if (!test) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-white mb-4">الاختبار غير موجود</h2>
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

  const formatTime = (seconds) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
  };

  const handleAnswerSelect = (questionId, answerIndex) => {
    setAnswers(prev => ({
      ...prev,
      [questionId]: answerIndex
    }));
  };

  const calculateScore = () => {
    let correct = 0;
    test.questions.forEach(question => {
      if (answers[question.id] === question.correctAnswer) {
        correct++;
      }
    });
    return (correct / test.questions.length) * 100;
  };

  const handleSubmitTest = () => {
    if (isSubmitted) return;
    
    setIsSubmitted(true);
    const score = calculateScore();
    const result = completeTest(test.id, score);
    setShowResults(true);
  };

  const nextQuestion = () => {
    if (currentQuestion < test.questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    }
  };

  const prevQuestion = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
    }
  };

  const goToQuestion = (index) => {
    setCurrentQuestion(index);
  };

  if (showResults) {
    const score = calculateScore();
    const passed = score >= test.passingScore;
    const correctAnswers = test.questions.filter(q => answers[q.id] === q.correctAnswer).length;

    return (
      <div className="min-h-screen p-6">
        <div className="max-w-4xl mx-auto">
          <div className="card p-8 text-center">
            <div className={`w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 ${
              passed ? 'bg-green-500' : 'bg-red-500'
            }`}>
              {passed ? (
                <Trophy className="w-10 h-10 text-white" />
              ) : (
                <XCircle className="w-10 h-10 text-white" />
              )}
            </div>

            <h1 className="text-3xl font-bold text-white mb-4">
              {passed ? 'تهانينا! 🎉' : 'حاول مرة أخرى 💪'}
            </h1>

            <div className="text-6xl font-bold mb-4">
              <span className={passed ? 'text-green-400' : 'text-red-400'}>
                {score.toFixed(0)}%
              </span>
            </div>

            <p className="text-xl text-gray-300 mb-8">
              أجبت على {correctAnswers} من {test.questions.length} أسئلة بشكل صحيح
            </p>

            {passed && (
              <div className="bg-green-900/30 border border-green-500/50 rounded-lg p-4 mb-6">
                <p className="text-green-300">
                  حصلت على {test.xpReward} نقطة XP!
                </p>
              </div>
            )}

            <div className="space-y-4">
              <button
                onClick={() => navigate('/lessons')}
                className="btn-primary w-full sm:w-auto"
              >
                العودة للدروس
              </button>
              
              {!passed && (
                <button
                  onClick={() => window.location.reload()}
                  className="btn-secondary w-full sm:w-auto ml-4"
                >
                  إعادة المحاولة
                </button>
              )}
            </div>

            {/* Detailed Results */}
            <div className="mt-8 text-right">
              <h3 className="text-xl font-semibold text-white mb-4">تفاصيل الإجابات:</h3>
              <div className="space-y-4">
                {test.questions.map((question, index) => {
                  const userAnswer = answers[question.id];
                  const isCorrect = userAnswer === question.correctAnswer;
                  
                  return (
                    <div key={question.id} className="card-dark p-4">
                      <div className="flex items-start space-x-3 space-x-reverse">
                        <div className={`w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 ${
                          isCorrect ? 'bg-green-500' : 'bg-red-500'
                        }`}>
                          {isCorrect ? (
                            <CheckCircle className="w-4 h-4 text-white" />
                          ) : (
                            <XCircle className="w-4 h-4 text-white" />
                          )}
                        </div>
                        
                        <div className="flex-1">
                          <h4 className="text-white font-medium mb-2">
                            {index + 1}. {question.question}
                          </h4>
                          
                          <div className="text-sm space-y-1">
                            <div className={`${isCorrect ? 'text-green-400' : 'text-red-400'}`}>
                              إجابتك: {question.options[userAnswer] || 'لم تجب'}
                            </div>
                            {!isCorrect && (
                              <div className="text-green-400">
                                الإجابة الصحيحة: {question.options[question.correctAnswer]}
                              </div>
                            )}
                            <div className="text-gray-400 mt-2">
                              {question.explanation}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const currentQ = test.questions[currentQuestion];
  const progress = ((currentQuestion + 1) / test.questions.length) * 100;
  const answeredQuestions = Object.keys(answers).length;

  return (
    <div className="min-h-screen p-6">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-game font-bold text-white">
              {test.title}
            </h1>
            <p className="text-gray-300">
              السؤال {currentQuestion + 1} من {test.questions.length}
            </p>
          </div>
          
          <div className="flex items-center space-x-4 space-x-reverse">
            <div className="flex items-center space-x-2 space-x-reverse text-yellow-400">
              <Clock className="w-5 h-5" />
              <span className="font-mono text-lg">{formatTime(timeLeft)}</span>
            </div>
            <button
              onClick={() => navigate('/lessons')}
              className="btn-secondary"
            >
              <ArrowLeft className="w-5 h-5 mr-2" />
              إلغاء
            </button>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex justify-between text-sm text-gray-400 mb-2">
            <span>التقدم</span>
            <span>{answeredQuestions} / {test.questions.length} أجبت</span>
          </div>
          <div className="w-full bg-gray-700 rounded-full h-3">
            <div 
              className="bg-gradient-to-r from-primary-500 to-secondary-500 h-3 rounded-full transition-all duration-300"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
        </div>

        <div className="grid lg:grid-cols-4 gap-8">
          {/* Question Navigation */}
          <div className="lg:col-span-1">
            <div className="card p-4 sticky top-24">
              <h3 className="text-lg font-semibold text-white mb-4">الأسئلة</h3>
              <div className="grid grid-cols-5 lg:grid-cols-3 gap-2">
                {test.questions.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => goToQuestion(index)}
                    className={`w-10 h-10 rounded-lg text-sm font-semibold transition-colors ${
                      index === currentQuestion
                        ? 'bg-primary-600 text-white'
                        : answers[test.questions[index].id] !== undefined
                        ? 'bg-green-600 text-white'
                        : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                    }`}
                  >
                    {index + 1}
                  </button>
                ))}
              </div>
              
              <div className="mt-4 text-sm text-gray-400">
                <div className="flex items-center space-x-2 space-x-reverse mb-2">
                  <div className="w-3 h-3 bg-primary-600 rounded"></div>
                  <span>السؤال الحالي</span>
                </div>
                <div className="flex items-center space-x-2 space-x-reverse mb-2">
                  <div className="w-3 h-3 bg-green-600 rounded"></div>
                  <span>تم الإجابة</span>
                </div>
                <div className="flex items-center space-x-2 space-x-reverse">
                  <div className="w-3 h-3 bg-gray-700 rounded"></div>
                  <span>لم يتم الإجابة</span>
                </div>
              </div>
            </div>
          </div>

          {/* Question Content */}
          <div className="lg:col-span-3">
            <div className="card p-8">
              <div className="mb-6">
                <h2 className="text-2xl font-semibold text-white mb-4">
                  {currentQ.question}
                </h2>
              </div>

              <div className="space-y-4 mb-8">
                {currentQ.options.map((option, index) => (
                  <button
                    key={index}
                    onClick={() => handleAnswerSelect(currentQ.id, index)}
                    className={`w-full text-right p-4 rounded-lg border-2 transition-all ${
                      answers[currentQ.id] === index
                        ? 'border-primary-500 bg-primary-500/20 text-white'
                        : 'border-gray-600 bg-gray-800/50 text-gray-300 hover:border-gray-500 hover:bg-gray-700/50'
                    }`}
                  >
                    <div className="flex items-center space-x-3 space-x-reverse">
                      <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                        answers[currentQ.id] === index
                          ? 'border-primary-500 bg-primary-500'
                          : 'border-gray-500'
                      }`}>
                        {answers[currentQ.id] === index && (
                          <CheckCircle className="w-4 h-4 text-white" />
                        )}
                      </div>
                      <span className="flex-1">{option}</span>
                    </div>
                  </button>
                ))}
              </div>

              {/* Navigation */}
              <div className="flex justify-between items-center">
                <button
                  onClick={prevQuestion}
                  disabled={currentQuestion === 0}
                  className="btn-secondary disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <ArrowLeft className="w-5 h-5 mr-2" />
                  السابق
                </button>

                <div className="flex space-x-4 space-x-reverse">
                  {currentQuestion === test.questions.length - 1 ? (
                    <button
                      onClick={handleSubmitTest}
                      disabled={answeredQuestions < test.questions.length}
                      className="btn-success disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      <Trophy className="w-5 h-5 mr-2" />
                      إنهاء الاختبار
                    </button>
                  ) : (
                    <button
                      onClick={nextQuestion}
                      className="btn-primary"
                    >
                      التالي
                      <ArrowRight className="w-5 h-5 ml-2" />
                    </button>
                  )}
                </div>
              </div>

              {/* Warning if not all questions answered */}
              {currentQuestion === test.questions.length - 1 && answeredQuestions < test.questions.length && (
                <div className="mt-4 bg-yellow-900/30 border border-yellow-500/50 rounded-lg p-4">
                  <div className="flex items-center space-x-2 space-x-reverse text-yellow-300">
                    <AlertCircle className="w-5 h-5" />
                    <span>
                      لم تجب على جميع الأسئلة ({test.questions.length - answeredQuestions} أسئلة متبقية)
                    </span>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TestPage;