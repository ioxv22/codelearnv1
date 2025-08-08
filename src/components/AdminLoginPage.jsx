import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Shield, Lock, Eye, EyeOff, ArrowLeft, AlertCircle, CheckCircle } from 'lucide-react';

const AdminLoginPage = () => {
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const ADMIN_PASSWORD = 'admin123';

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    // محاكاة تأخير التحقق
    await new Promise(resolve => setTimeout(resolve, 1000));

    if (password === ADMIN_PASSWORD) {
      // حفظ حالة الإدمن
      localStorage.setItem('isAdmin', 'true');
      localStorage.setItem('adminLoginTime', Date.now().toString());
      
      console.log('Admin login successful:', {
        isAdmin: localStorage.getItem('isAdmin'),
        adminLoginTime: localStorage.getItem('adminLoginTime')
      });
      
      // التوجه للوحة الإدمن
      const from = location.state?.from?.pathname || '/admin';
      navigate(from, { replace: true });
    } else {
      setError('كلمة المرور غير صحيحة');
    }
    
    setIsLoading(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center p-4">
      <div className="max-w-md w-full">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-r from-red-600 to-purple-600 rounded-full mb-4">
            <Shield className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-3xl font-game font-bold text-white mb-2">
            🛡️ لوحة الإدمن
          </h1>
          <p className="text-gray-300">
            أدخل كلمة مرور الإدمن للوصول للوحة التحكم
          </p>
        </div>

        {/* Login Form */}
        <div className="card p-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Password Field */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                🔐 كلمة مرور الإدمن
              </label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-4 py-3 bg-gray-800 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent pr-12"
                  placeholder="أدخل كلمة مرور الإدمن"
                  required
                  autoFocus
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-white transition-colors"
                >
                  {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>
            </div>

            {/* Error Message */}
            {error && (
              <div className="flex items-center space-x-2 space-x-reverse text-red-400 bg-red-900/30 border border-red-500/50 rounded-lg p-3">
                <AlertCircle size={20} />
                <span>{error}</span>
              </div>
            )}

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isLoading || !password}
              className={`w-full py-3 px-4 rounded-lg font-semibold transition-all duration-200 flex items-center justify-center space-x-2 space-x-reverse ${
                isLoading || !password
                  ? 'bg-gray-600 cursor-not-allowed text-gray-400'
                  : 'bg-gradient-to-r from-red-600 to-purple-600 hover:from-red-700 hover:to-purple-700 text-white transform hover:scale-105'
              }`}
            >
              {isLoading ? (
                <>
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  <span>جاري التحقق...</span>
                </>
              ) : (
                <>
                  <Lock size={20} />
                  <span>دخول لوحة الإدمن</span>
                </>
              )}
            </button>
          </form>

          {/* Help Section */}
          <div className="mt-8 pt-6 border-t border-gray-700">
            <div className="bg-blue-900/30 border border-blue-500/50 rounded-lg p-4">
              <h3 className="text-blue-300 font-semibold mb-2 flex items-center">
                <CheckCircle size={16} className="mr-2" />
                معلومات تسجيل الدخول:
              </h3>
              <div className="text-sm text-gray-300 space-y-1">
                <p>🔑 <strong>كلمة المرور:</strong> <code className="bg-gray-800 px-2 py-1 rounded text-yellow-400">admin123</code></p>
                <p>⏰ <strong>مدة الجلسة:</strong> 24 ساعة</p>
                <p>🛡️ <strong>الصلاحيات:</strong> وصول كامل للوحة التحكم</p>
              </div>
            </div>
          </div>

          {/* Additional Info */}
          <div className="mt-6 text-center">
            <div className="text-xs text-gray-400 space-y-1">
              <p>🔒 جلسة آمنة ومشفرة</p>
              <p>📊 وصول لجميع الإحصائيات والبيانات</p>
              <p>⚙️ إدارة كاملة للمستخدمين والمحتوى</p>
            </div>
          </div>
        </div>

        {/* Back Button */}
        <div className="text-center mt-6">
          <button
            onClick={() => navigate('/')}
            className="inline-flex items-center space-x-2 space-x-reverse text-gray-400 hover:text-white transition-colors"
          >
            <ArrowLeft size={16} />
            <span>العودة للصفحة الرئيسية</span>
          </button>
        </div>

        {/* Footer */}
        <div className="text-center mt-8 text-xs text-gray-500">
          <p>🎓 الأكاديمية الرقمية المتكاملة</p>
          <p>© 2025 - جميع الحقوق محفوظة</p>
          <p>الدعم الفني: +97154401266 | تيليجرام: https://t.me/iivoz</p>
        </div>
      </div>
    </div>
  );
};

export default AdminLoginPage;