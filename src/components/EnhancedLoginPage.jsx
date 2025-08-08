import React, { useState } from 'react';
import { signInWithPopup, signInWithPhoneNumber, RecaptchaVerifier } from 'firebase/auth';
import { doc, setDoc, getDoc } from 'firebase/firestore';
import { auth, googleProvider, db } from '../firebase/config';
import useUserStore from '../store/userStore';
import { useNavigate } from 'react-router-dom';
import { LogIn, Code, Shield, Zap, Phone, Mail } from 'lucide-react';

const EnhancedLoginPage = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [loginMethod, setLoginMethod] = useState('google'); // 'google', 'phone', 'demo'
  const [phoneNumber, setPhoneNumber] = useState('');
  const [verificationCode, setVerificationCode] = useState('');
  const [confirmationResult, setConfirmationResult] = useState(null);
  const [step, setStep] = useState('login'); // 'login', 'verify'
  
  const { setUser, updateStreak } = useUserStore();
  const navigate = useNavigate();

  // إعداد reCAPTCHA للتحقق من رقم الهاتف
  const setupRecaptcha = () => {
    if (!window.recaptchaVerifier) {
      window.recaptchaVerifier = new RecaptchaVerifier(auth, 'recaptcha-container', {
        size: 'invisible',
        callback: () => {
          // reCAPTCHA solved
        }
      });
    }
  };

  // تسجيل الدخول بـ Google
  const handleGoogleLogin = async () => {
    setLoading(true);
    setError('');

    try {
      const result = await signInWithPopup(auth, googleProvider);
      await createOrUpdateUser(result.user);
      navigate('/dashboard');
    } catch (error) {
      console.error('Google login error:', error);
      setError('فشل في تسجيل الدخول بـ Google. جرب النسخة التجريبية.');
    } finally {
      setLoading(false);
    }
  };

  // تسجيل الدخول برقم الهاتف
  const handlePhoneLogin = async () => {
    if (!phoneNumber) {
      setError('يرجى إدخال رقم الهاتف');
      return;
    }

    setLoading(true);
    setError('');

    try {
      setupRecaptcha();
      const confirmation = await signInWithPhoneNumber(auth, phoneNumber, window.recaptchaVerifier);
      setConfirmationResult(confirmation);
      setStep('verify');
      setError('');
    } catch (error) {
      console.error('Phone login error:', error);
      setError('فشل في إرسال رمز التحقق. تأكد من رقم الهاتف.');
    } finally {
      setLoading(false);
    }
  };

  // التحقق من رمز الهاتف
  const handleVerifyCode = async () => {
    if (!verificationCode) {
      setError('يرجى إدخال رمز التحقق');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const result = await confirmationResult.confirm(verificationCode);
      await createOrUpdateUser(result.user);
      navigate('/dashboard');
    } catch (error) {
      console.error('Verification error:', error);
      setError('رمز التحقق غير صحيح');
    } finally {
      setLoading(false);
    }
  };

  // الدخول التجريبي
  const handleDemoLogin = () => {
    setLoading(true);
    
    setTimeout(() => {
      const demoUser = {
        uid: 'demo-user-' + Date.now(),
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
    }, 1000);
  };

  // إنشاء أو تحديث بيانات المستخدم
  const createOrUpdateUser = async (user) => {
    try {
      const userDocRef = doc(db, 'users', user.uid);
      const userDoc = await getDoc(userDocRef);

      const userData = {
        uid: user.uid,
        displayName: user.displayName || user.phoneNumber || 'مستخدم جديد',
        email: user.email || '',
        phoneNumber: user.phoneNumber || '',
        photoURL: user.photoURL || '',
        createdAt: userDoc.exists() ? userDoc.data().createdAt : new Date().toISOString(),
        lastLoginAt: new Date().toISOString(),
      };

      if (!userDoc.exists()) {
        const initialGameData = {
          ...userData,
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

        await setDoc(userDocRef, initialGameData);
        setUser(initialGameData);
      } else {
        const existingData = userDoc.data();
        const updatedData = { ...existingData, ...userData };
        await setDoc(userDocRef, updatedData, { merge: true });
        setUser(updatedData);
      }

      updateStreak();
    } catch (error) {
      console.error('Error creating/updating user:', error);
      // في حالة فشل Firestore، استخدم البيانات المحلية
      const localUserData = {
        uid: user.uid,
        displayName: user.displayName || user.phoneNumber || 'مستخدم جديد',
        email: user.email || '',
        phoneNumber: user.phoneNumber || '',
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
      setUser(localUserData);
    }
  };

  const loginMethods = [
    {
      id: 'google',
      name: 'Google',
      icon: <Mail className="w-5 h-5" />,
      color: 'bg-red-500 hover:bg-red-600'
    },
    {
      id: 'phone',
      name: 'رقم الهاتف',
      icon: <Phone className="w-5 h-5" />,
      color: 'bg-green-500 hover:bg-green-600'
    },
    {
      id: 'demo',
      name: 'تجريبي',
      icon: <Code className="w-5 h-5" />,
      color: 'bg-yellow-500 hover:bg-yellow-600'
    }
  ];

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-12">
      <div className="max-w-md w-full">
        {/* Logo and Title */}
        <div className="text-center mb-8">
          <div className="w-20 h-20 bg-gradient-to-r from-primary-500 to-secondary-500 rounded-full flex items-center justify-center mx-auto mb-6">
            <Code className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-3xl font-game font-bold text-white mb-2">
            مرحباً بك!
          </h1>
          <p className="text-gray-300">
            اختر طريقة تسجيل الدخول المفضلة لديك
          </p>
        </div>

        {/* Login Methods Selection */}
        <div className="card p-6 mb-6">
          <div className="grid grid-cols-3 gap-2 mb-6">
            {loginMethods.map((method) => (
              <button
                key={method.id}
                onClick={() => setLoginMethod(method.id)}
                className={`p-3 rounded-lg transition-all duration-200 flex flex-col items-center space-y-2 ${
                  loginMethod === method.id
                    ? method.color + ' text-white'
                    : 'bg-gray-700 hover:bg-gray-600 text-gray-300'
                }`}
              >
                {method.icon}
                <span className="text-xs font-medium">{method.name}</span>
              </button>
            ))}
          </div>

          {error && (
            <div className="bg-red-500/20 border border-red-500/50 rounded-lg p-4 mb-6">
              <p className="text-red-300 text-center text-sm">{error}</p>
            </div>
          )}

          {/* Google Login */}
          {loginMethod === 'google' && (
            <div>
              <h3 className="text-lg font-semibold text-white mb-4 text-center">
                تسجيل الدخول بـ Google
              </h3>
              <button
                onClick={handleGoogleLogin}
                disabled={loading}
                className="w-full bg-white hover:bg-gray-100 text-gray-800 font-semibold py-3 px-6 rounded-lg shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200 flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
              >
                {loading ? (
                  <div className="w-5 h-5 border-2 border-gray-600 border-t-transparent rounded-full animate-spin mr-3"></div>
                ) : (
                  <svg className="w-5 h-5 mr-3" viewBox="0 0 24 24">
                    <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                    <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                    <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                    <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                  </svg>
                )}
                {loading ? 'جاري تسجيل الدخول...' : 'متابعة مع Google'}
              </button>
            </div>
          )}

          {/* Phone Login */}
          {loginMethod === 'phone' && (
            <div>
              <h3 className="text-lg font-semibold text-white mb-4 text-center">
                تسجيل الدخول برقم الهاتف
              </h3>
              
              {step === 'login' ? (
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      رقم الهاتف (مع رمز البلد)
                    </label>
                    <input
                      type="tel"
                      value={phoneNumber}
                      onChange={(e) => setPhoneNumber(e.target.value)}
                      placeholder="+966501234567"
                      className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                      dir="ltr"
                    />
                  </div>
                  <button
                    onClick={handlePhoneLogin}
                    disabled={loading}
                    className="w-full bg-green-500 hover:bg-green-600 text-white font-semibold py-3 px-6 rounded-lg shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200 flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
                  >
                    {loading ? (
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-3"></div>
                    ) : (
                      <Phone className="w-5 h-5 mr-3" />
                    )}
                    {loading ? 'جاري الإرسال...' : 'إرسال رمز التحقق'}
                  </button>
                </div>
              ) : (
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      رمز التحقق
                    </label>
                    <input
                      type="text"
                      value={verificationCode}
                      onChange={(e) => setVerificationCode(e.target.value)}
                      placeholder="123456"
                      className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent text-center text-2xl tracking-widest"
                      maxLength="6"
                    />
                  </div>
                  <button
                    onClick={handleVerifyCode}
                    disabled={loading}
                    className="w-full bg-green-500 hover:bg-green-600 text-white font-semibold py-3 px-6 rounded-lg shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200 flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
                  >
                    {loading ? (
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-3"></div>
                    ) : (
                      <Shield className="w-5 h-5 mr-3" />
                    )}
                    {loading ? 'جاري التحقق...' : 'تأكيد الرمز'}
                  </button>
                  <button
                    onClick={() => setStep('login')}
                    className="w-full text-gray-400 hover:text-white transition-colors text-sm"
                  >
                    ← تغيير رقم الهاتف
                  </button>
                </div>
              )}
            </div>
          )}

          {/* Demo Login */}
          {loginMethod === 'demo' && (
            <div>
              <h3 className="text-lg font-semibold text-white mb-4 text-center">
                الدخول التجريبي
              </h3>
              <div className="bg-yellow-500/20 border border-yellow-500/50 rounded-lg p-4 mb-4">
                <div className="flex items-center">
                  <Zap className="w-5 h-5 text-yellow-400 mr-3" />
                  <div>
                    <p className="text-yellow-300 text-sm font-medium">
                      حساب تجريبي - البيانات مؤقتة
                    </p>
                    <p className="text-yellow-200 text-xs">
                      جرب جميع المميزات بدون تسجيل
                    </p>
                  </div>
                </div>
              </div>
              <button
                onClick={handleDemoLogin}
                disabled={loading}
                className="w-full bg-yellow-500 hover:bg-yellow-600 text-white font-semibold py-3 px-6 rounded-lg shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200 flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
              >
                {loading ? (
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-3"></div>
                ) : (
                  <Code className="w-5 h-5 mr-3" />
                )}
                {loading ? 'جاري إنشاء الحساب...' : 'دخول تجريبي'}
              </button>
            </div>
          )}
        </div>

        {/* reCAPTCHA container */}
        <div id="recaptcha-container"></div>

        {/* Back to Home */}
        <div className="text-center">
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

export default EnhancedLoginPage;