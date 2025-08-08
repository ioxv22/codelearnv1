import React from 'react';
import { Link } from 'react-router-dom';
import { Play, Code, Trophy, Users, Zap, Star } from 'lucide-react';
import useUserStore from '../store/userStore';

const HomePage = () => {
  const { isAuthenticated, user } = useUserStore();

  const features = [
    {
      icon: <Code className="w-8 h-8" />,
      title: "تعلم بالممارسة",
      description: "اكتب الكود مباشرة في المتصفح واحصل على تغذية راجعة فورية"
    },
    {
      icon: <Trophy className="w-8 h-8" />,
      title: "نظام المكافآت",
      description: "اكسب نقاط XP وارتقِ في المستويات مع كل درس تكمله"
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: "مرشدون أذكياء",
      description: "شخصيات مرشدة تساعدك وترشدك في رحلة التعلم"
    },
    {
      icon: <Zap className="w-8 h-8" />,
      title: "تعلم سريع",
      description: "دروس مركزة ومصممة لتعلم أسرع وأكثر فعالية"
    }
  ];

  const stats = [
    { number: "300+", label: "درس تفاعلي" },
    { number: "50+", label: "اختبار تقييمي" },
    { number: "10+", label: "مستوى تعليمي" },
    { number: "30+", label: "طالب نشط" }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden py-20 px-4">
        <div className="absolute inset-0 bg-gradient-to-br from-purple-900/20 to-blue-900/20"></div>
        <div className="relative max-w-6xl mx-auto text-center">
          <div className="mb-8">
            <h1 className="text-5xl md:text-7xl font-game font-bold mb-6">
              <span className="text-gradient">تعلم البرمجة</span>
              <br />
              <span className="text-white">كأنك تلعب!</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-3xl mx-auto">
              منصة تفاعلية لتعلم البرمجة بأسلوب الألعاب. ابدأ رحلتك من الصفر وصل إلى الاحتراف
              مع نظام مكافآت مثير ومرشدين أذكياء يساعدونك في كل خطوة.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
            {isAuthenticated ? (
              <Link to="/dashboard" className="btn-primary game-button text-lg px-8 py-4">
                <Play className="w-6 h-6 mr-2" />
                متابعة التعلم
              </Link>
            ) : (
              <>
                <Link to="/login" className="btn-primary game-button text-lg px-8 py-4">
                  <Play className="w-6 h-6 mr-2" />
                  ابدأ رحلتك الآن
                </Link>
                <Link to="/demo" className="bg-gradient-to-r from-yellow-500 to-orange-500 hover:from-yellow-600 hover:to-orange-600 text-white font-semibold py-4 px-8 rounded-lg shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200 game-button text-lg">
                  <Code className="w-6 h-6 mr-2" />
                  جرب النسخة التجريبية
                </Link>
              </>
            )}
            <Link to="/lessons" className="btn-secondary game-button text-lg px-8 py-4">
              <Code className="w-6 h-6 mr-2" />
              استكشف الدروس
            </Link>
          </div>

          {/* Floating Elements */}
          <div className="relative">
            <div className="absolute -top-10 -left-10 w-20 h-20 bg-yellow-400 rounded-full opacity-20 animate-float"></div>
            <div className="absolute -top-5 -right-5 w-16 h-16 bg-purple-400 rounded-full opacity-20 animate-float" style={{animationDelay: '1s'}}></div>
            <div className="absolute top-10 left-1/4 w-12 h-12 bg-blue-400 rounded-full opacity-20 animate-float" style={{animationDelay: '2s'}}></div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-game font-bold text-white mb-4">
              لماذا تختار منصتنا؟
            </h2>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              نحن نجعل تعلم البرمجة ممتعاً وتفاعلياً مع أحدث التقنيات التعليمية
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="card p-6 text-center hover:scale-105 transition-transform duration-300">
                <div className="text-primary-400 mb-4 flex justify-center">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold text-white mb-3">
                  {feature.title}
                </h3>
                <p className="text-gray-300">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 px-4 bg-gradient-to-r from-purple-900/30 to-blue-900/30">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-game font-bold text-white mb-4">
              أرقام تتحدث عن نفسها
            </h2>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-5xl font-game font-bold text-gradient mb-2">
                  {stat.number}
                </div>
                <div className="text-xl text-gray-300">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it Works Section */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-game font-bold text-white mb-4">
              كيف يعمل؟
            </h2>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              ثلاث خطوات بسيطة لبدء رحلة التعلم
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-primary-500 to-primary-600 rounded-full flex items-center justify-center text-2xl font-bold text-white mx-auto mb-6">
                1
              </div>
              <h3 className="text-2xl font-semibold text-white mb-4">سجل دخولك</h3>
              <p className="text-gray-300">
                سجل دخولك بحساب Google وابدأ رحلتك التعليمية
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-secondary-500 to-secondary-600 rounded-full flex items-center justify-center text-2xl font-bold text-white mx-auto mb-6">
                2
              </div>
              <h3 className="text-2xl font-semibold text-white mb-4">تعلم واكتب الكود</h3>
              <p className="text-gray-300">
                اتبع الدروس التفاعلية واكتب الكود مباشرة في المتصفح
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-success-500 to-success-600 rounded-full flex items-center justify-center text-2xl font-bold text-white mx-auto mb-6">
                3
              </div>
              <h3 className="text-2xl font-semibold text-white mb-4">اكسب المكافآت</h3>
              <p className="text-gray-300">
                احصل على نقاط XP وارتقِ في المستويات مع كل إنجاز
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-gradient-to-r from-primary-900/50 to-secondary-900/50">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-game font-bold text-white mb-6">
            مستعد لبدء رحلة التعلم؟
          </h2>
          <p className="text-xl text-gray-300 mb-8">
            انضم إلى آلاف الطلاب الذين يتعلمون البرمجة بطريقة ممتعة وتفاعلية
          </p>
          {!isAuthenticated && (
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link to="/login" className="btn-primary game-button text-xl px-10 py-5">
                <Star className="w-6 h-6 mr-2" />
                ابدأ مجاناً الآن
              </Link>
              <Link to="/demo" className="bg-gradient-to-r from-yellow-500 to-orange-500 hover:from-yellow-600 hover:to-orange-600 text-white font-semibold py-5 px-10 rounded-lg shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200 game-button text-xl">
                <Code className="w-6 h-6 mr-2" />
                النسخة التجريبية
              </Link>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default HomePage;