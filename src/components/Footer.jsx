import React from 'react';
import { Phone, MessageCircle, Mail, Heart } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-slate-900/95 border-t border-slate-700/50 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* معلومات الأكاديمية */}
          <div className="space-y-4">
            <h3 className="text-xl font-bold text-white mb-4">
              🎓 الأكاديمية الرقمية المتكاملة
            </h3>
            <p className="text-gray-300 text-sm leading-relaxed">
              منصة شاملة لتعليم البرمجة والأمن السيبراني وتكنولوجيا المعلومات
              بأسلوب تفاعلي وممتع يجمع بين النظرية والتطبيق العملي.
            </p>
            <div className="flex items-center text-gray-400 text-sm">
              <Heart className="w-4 h-4 mr-2 text-red-400" />
              <span>صُنع بحب لتطوير المواهب التقنية</span>
            </div>
          </div>

          {/* روابط سريعة */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-white mb-4">روابط سريعة</h4>
            <div className="space-y-2">
              <a href="/" className="block text-gray-300 hover:text-white transition-colors text-sm">
                🏠 الرئيسية
              </a>
              <a href="/lessons" className="block text-gray-300 hover:text-white transition-colors text-sm">
                📚 الدروس
              </a>
              <a href="/dashboard" className="block text-gray-300 hover:text-white transition-colors text-sm">
                📊 لوحة التحكم
              </a>
              <a href="/achievements" className="block text-gray-300 hover:text-white transition-colors text-sm">
                🏆 الإنجازات
              </a>
            </div>
          </div>

          {/* معلومات التواصل */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-white mb-4">تواصل معنا</h4>
            <div className="space-y-3">
              <a 
                href="tel:+97154401266" 
                className="flex items-center text-gray-300 hover:text-white transition-colors text-sm group"
              >
                <Phone className="w-4 h-4 mr-3 text-green-400 group-hover:text-green-300" />
                <span>+97154401266</span>
              </a>
              <a 
                href="https://t.me/iivoz" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center text-gray-300 hover:text-white transition-colors text-sm group"
              >
                <MessageCircle className="w-4 h-4 mr-3 text-blue-400 group-hover:text-blue-300" />
                <span>تيليجرام: @iivoz</span>
              </a>
              <div className="flex items-center text-gray-300 text-sm">
                <Mail className="w-4 h-4 mr-3 text-purple-400" />
                <span>الدعم الفني: 24/7</span>
              </div>
            </div>
          </div>
        </div>

        {/* خط الفاصل */}
        <div className="border-t border-slate-700/50 mt-8 pt-6">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            
            {/* حقوق الطبع والنشر */}
            <div className="text-center md:text-left">
              <p className="text-gray-400 text-sm">
                © 2025 الأكاديمية الرقمية المتكاملة - جميع الحقوق محفوظة
              </p>
              <p className="text-gray-500 text-xs mt-1">
                تم التطوير بأحدث التقنيات لتقديم أفضل تجربة تعليمية
              </p>
            </div>

            {/* معلومات إضافية */}
            <div className="flex flex-col md:flex-row items-center space-y-2 md:space-y-0 md:space-x-6 text-xs text-gray-500">
              <span>الإصدار: v1.0.0</span>
              <span>آخر تحديث: 2025-08-08
              </span>
              <span>🇦🇪 صُنع في الإمارات</span>
            </div>
          </div>
        </div>

        {/* رسالة تحفيزية */}
        <div className="mt-6 text-center">
          <p className="text-gray-400 text-sm italic">
            "التعليم هو أقوى سلاح يمكن استخدامه لتغيير العالم" - نيلسون مانديلا
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;