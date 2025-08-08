import React, { useState, useEffect } from 'react';
import { 
  Users, 
  BookOpen, 
  Trophy, 
  BarChart3, 
  Settings, 
  Plus,
  Edit,
  Trash2,
  Eye,
  Download,
  Upload,
  Shield,
  Activity,
  TrendingUp,
  Calendar,
  Clock,
  Star
} from 'lucide-react';
import useUserStore from '../store/userStore';
import AdminUserModal from './AdminUserModal';

const AdminDashboard = () => {
  const { user, resetAllData } = useUserStore();
  const [activeTab, setActiveTab] = useState('overview');
  const [selectedUser, setSelectedUser] = useState(null);
  const [isUserModalOpen, setIsUserModalOpen] = useState(false);
  const [stats, setStats] = useState({
    totalUsers: 1247,
    activeUsers: 892,
    totalLessons: 113, // محدث للدروس الجديدة
    practicalLessons: 13,
    theoreticalLessons: 100,
    completedLessons: 3421,
    totalTests: 5, // محدث للاختبارات الجديدة
    completedTests: 1156,
    totalAchievements: 10, // محدث للإنجازات الجديدة
    earnedAchievements: 4567,
    categories: 16 // عدد الفئات الجديدة
  });

  const [users, setUsers] = useState([
    {
      id: 1,
      name: 'أحمد محمد',
      email: 'ahmed@example.com',
      level: 3,
      xp: 1250,
      completedLessons: 4,
      joinDate: '2024-01-15',
      lastActive: '2024-01-20',
      status: 'active'
    },
    {
      id: 2,
      name: 'فاطمة علي',
      email: 'fatima@example.com',
      level: 5,
      xp: 2100,
      completedLessons: 5,
      joinDate: '2024-01-10',
      lastActive: '2024-01-20',
      status: 'active'
    },
    {
      id: 3,
      name: 'محمد سالم',
      email: 'mohammed@example.com',
      level: 2,
      xp: 750,
      completedLessons: 2,
      joinDate: '2024-01-18',
      lastActive: '2024-01-19',
      status: 'inactive'
    }
  ]);

  const [lessons, setLessons] = useState([
    {
      id: 1,
      title: 'مرحباً بالجافا سكريبت',
      completions: 892,
      avgScore: 85,
      difficulty: 'مبتدئ',
      status: 'published'
    },
    {
      id: 2,
      title: 'المتغيرات',
      completions: 756,
      avgScore: 78,
      difficulty: 'مبتدئ',
      status: 'published'
    },
    {
      id: 3,
      title: 'أنواع البيانات',
      completions: 634,
      avgScore: 82,
      difficulty: 'متوسط',
      status: 'published'
    }
  ]);

  // التحقق من صلاحيات الإدمن
  const isAdmin = localStorage.getItem('isAdmin') === 'true';
  const adminLoginTime = localStorage.getItem('adminLoginTime');
  const isAdminSessionValid = adminLoginTime && 
    (Date.now() - parseInt(adminLoginTime)) < 24 * 60 * 60 * 1000;

  console.log('AdminDashboard check:', {
    isAdmin,
    adminLoginTime,
    isAdminSessionValid,
    currentTime: Date.now(),
    timeDiff: adminLoginTime ? Date.now() - parseInt(adminLoginTime) : 0
  });

  // وظائف إدارة المستخدمين
  const handleViewUser = (userData) => {
    setSelectedUser(userData);
    setIsUserModalOpen(true);
  };

  const handleUpdateUser = (userId, updatedData) => {
    setUsers(prevUsers => 
      prevUsers.map(u => 
        u.id === userId ? { ...u, ...updatedData } : u
      )
    );
    console.log('تم تحديث المستخدم:', userId, updatedData);
  };

  const handleDeleteUser = (userId) => {
    if (window.confirm('هل أنت متأكد من حذف هذا المستخدم؟')) {
      setUsers(prevUsers => prevUsers.filter(u => u.id !== userId));
      console.log('تم حذف المستخدم:', userId);
    }
  };

  // إعادة تعيين جميع البيانات
  const handleResetAllData = () => {
    if (window.confirm('⚠️ تحذير: هذا سيمسح جميع البيانات والتقدم!\n\nهل أنت متأكد من المتابعة؟')) {
      if (window.confirm('🚨 تأكيد أخير: سيتم مسح كل شيء ولا يمكن التراجع!\n\nالمتابعة؟')) {
        resetAllData();
        alert('✅ تم مسح جميع البيانات بنجاح!\nسيتم إعادة تحميل الصفحة...');
        window.location.reload();
      }
    }
  };

  if (!isAdmin || !isAdminSessionValid) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center">
        <div className="text-center max-w-md mx-auto p-8">
          <Shield className="w-20 h-20 text-red-500 mx-auto mb-6" />
          <h2 className="text-3xl font-bold text-white mb-4">🚫 غير مصرح لك</h2>
          <p className="text-gray-300 mb-6 leading-relaxed">
            {!isAdmin 
              ? "يجب تسجيل دخول الإدمن أولاً للوصول إلى لوحة التحكم"
              : "انتهت صلاحية جلسة الإدمن، يرجى تسجيل الدخول مرة أخرى"
            }
          </p>
          
          <div className="space-y-4">
            <button
              onClick={() => window.location.href = '/admin-login'}
              className="w-full bg-gradient-to-r from-red-600 to-purple-600 hover:from-red-700 hover:to-purple-700 text-white font-semibold py-3 px-6 rounded-lg transition-all duration-200 transform hover:scale-105"
            >
              🔐 تسجيل دخول الإدمن
            </button>
            
            <button
              onClick={() => window.location.href = '/'}
              className="w-full bg-gray-700 hover:bg-gray-600 text-white font-semibold py-3 px-6 rounded-lg transition-all duration-200"
            >
              🏠 العودة للصفحة الرئيسية
            </button>
          </div>
          
          <div className="mt-8 p-4 bg-blue-900/30 border border-blue-500/50 rounded-lg">
            <p className="text-blue-300 text-sm">
              💡 <strong>كلمة مرور الإدمن:</strong> <code className="bg-gray-800 px-2 py-1 rounded text-yellow-400">admin123</code>
            </p>
          </div>
        </div>
      </div>
    );
  }

  const tabs = [
    { id: 'overview', name: 'نظرة عامة', icon: <BarChart3 className="w-5 h-5" /> },
    { id: 'users', name: 'المستخدمين', icon: <Users className="w-5 h-5" /> },
    { id: 'lessons', name: 'الدروس', icon: <BookOpen className="w-5 h-5" /> },
    { id: 'achievements', name: 'الإنجازات', icon: <Trophy className="w-5 h-5" /> },
    { id: 'analytics', name: 'التحليلات', icon: <TrendingUp className="w-5 h-5" /> },
    { id: 'settings', name: 'الإعدادات', icon: <Settings className="w-5 h-5" /> }
  ];

  const StatCard = ({ title, value, change, icon, color = 'primary' }) => (
    <div className="card p-6">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-gray-400 text-sm mb-1">{title}</p>
          <p className="text-2xl font-bold text-white">{value}</p>
          {change && (
            <p className={`text-sm ${change > 0 ? 'text-green-400' : 'text-red-400'}`}>
              {change > 0 ? '+' : ''}{change}% من الشهر الماضي
            </p>
          )}
        </div>
        <div className={`w-12 h-12 bg-${color}-500/20 rounded-lg flex items-center justify-center`}>
          <div className={`text-${color}-400`}>
            {icon}
          </div>
        </div>
      </div>
    </div>
  );

  const OverviewTab = () => (
    <div className="space-y-6">
      {/* إحصائيات سريعة */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="إجمالي المستخدمين"
          value={stats.totalUsers.toLocaleString()}
          change={12}
          icon={<Users className="w-6 h-6" />}
          color="blue"
        />
        <StatCard
          title="المستخدمين النشطين"
          value={stats.activeUsers.toLocaleString()}
          change={8}
          icon={<Activity className="w-6 h-6" />}
          color="green"
        />
        <StatCard
          title="الدروس المكتملة"
          value={stats.completedLessons.toLocaleString()}
          change={15}
          icon={<BookOpen className="w-6 h-6" />}
          color="purple"
        />
        <StatCard
          title="الاختبارات المكتملة"
          value={stats.completedTests.toLocaleString()}
          change={-3}
          icon={<Trophy className="w-6 h-6" />}
          color="yellow"
        />
      </div>

      {/* إحصائيات المحتوى المحدث */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="card p-6 bg-gradient-to-r from-blue-600 to-blue-700">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-blue-100 text-sm">الدروس العملية</p>
              <p className="text-white text-2xl font-bold">{stats.practicalLessons}</p>
            </div>
            <div className="bg-blue-500 bg-opacity-30 p-3 rounded-lg">
              <BookOpen className="w-6 h-6 text-white" />
            </div>
          </div>
        </div>
        
        <div className="card p-6 bg-gradient-to-r from-green-600 to-green-700">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-green-100 text-sm">الدروس النظرية</p>
              <p className="text-white text-2xl font-bold">{stats.theoreticalLessons}+</p>
            </div>
            <div className="bg-green-500 bg-opacity-30 p-3 rounded-lg">
              <BookOpen className="w-6 h-6 text-white" />
            </div>
          </div>
        </div>
        
        <div className="card p-6 bg-gradient-to-r from-purple-600 to-purple-700">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-purple-100 text-sm">الفئات</p>
              <p className="text-white text-2xl font-bold">{stats.categories}</p>
            </div>
            <div className="bg-purple-500 bg-opacity-30 p-3 rounded-lg">
              <BarChart3 className="w-6 h-6 text-white" />
            </div>
          </div>
        </div>
        
        <div className="card p-6 bg-gradient-to-r from-orange-600 to-orange-700">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-orange-100 text-sm">المجموع الكلي</p>
              <p className="text-white text-2xl font-bold">{stats.totalLessons}+</p>
            </div>
            <div className="bg-orange-500 bg-opacity-30 p-3 rounded-lg">
              <TrendingUp className="w-6 h-6 text-white" />
            </div>
          </div>
        </div>
      </div>

      {/* الأنشطة الأخيرة */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="card p-6">
          <h3 className="text-lg font-semibold text-white mb-4 flex items-center">
            <Clock className="w-5 h-5 mr-2" />
            الأنشطة الأخيرة
          </h3>
          <div className="space-y-3">
            {[
              { user: 'أحمد محمد', action: 'أكمل درس المتغيرات', time: 'منذ 5 دقائق' },
              { user: 'فاطمة علي', action: 'حصل على شارة المبتدئ', time: 'منذ 15 دقيقة' },
              { user: 'محمد سالم', action: 'بدأ درس أنواع البيانات', time: 'منذ 30 دقيقة' },
              { user: 'سارة أحمد', action: 'سجل في المنصة', time: 'منذ ساعة' }
            ].map((activity, index) => (
              <div key={index} className="flex items-center justify-between py-2 border-b border-gray-700 last:border-b-0">
                <div>
                  <p className="text-white text-sm">{activity.user}</p>
                  <p className="text-gray-400 text-xs">{activity.action}</p>
                </div>
                <span className="text-gray-500 text-xs">{activity.time}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="card p-6">
          <h3 className="text-lg font-semibold text-white mb-4 flex items-center">
            <Star className="w-5 h-5 mr-2" />
            أفضل الدروس
          </h3>
          <div className="space-y-3">
            {lessons.slice(0, 4).map((lesson, index) => (
              <div key={lesson.id} className="flex items-center justify-between py-2">
                <div>
                  <p className="text-white text-sm">{lesson.title}</p>
                  <p className="text-gray-400 text-xs">{lesson.completions} إكمال</p>
                </div>
                <div className="text-right">
                  <p className="text-green-400 text-sm">{lesson.avgScore}%</p>
                  <p className="text-gray-500 text-xs">متوسط النتيجة</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  const UsersTab = () => (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-white">إدارة المستخدمين</h2>
        <div className="flex gap-3">
          <button className="btn-secondary flex items-center">
            <Download className="w-4 h-4 mr-2" />
            تصدير
          </button>
          <button className="btn-primary flex items-center">
            <Plus className="w-4 h-4 mr-2" />
            إضافة مستخدم
          </button>
        </div>
      </div>

      <div className="card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-800">
              <tr>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-300 uppercase tracking-wider">
                  المستخدم
                </th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-300 uppercase tracking-wider">
                  المستوى
                </th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-300 uppercase tracking-wider">
                  النقاط
                </th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-300 uppercase tracking-wider">
                  الدروس المكتملة
                </th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-300 uppercase tracking-wider">
                  تاريخ الانضمام
                </th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-300 uppercase tracking-wider">
                  الحالة
                </th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-300 uppercase tracking-wider">
                  الإجراءات
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-700">
              {users.map((user) => (
                <tr key={user.id} className="hover:bg-gray-800/50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div>
                      <div className="text-sm font-medium text-white">{user.name}</div>
                      <div className="text-sm text-gray-400">{user.email}</div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="level-badge">{user.level}</span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-white">
                    {user.xp.toLocaleString()}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-white">
                    {user.completedLessons}/5
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-400">
                    {new Date(user.joinDate).toLocaleDateString('ar-SA')}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-2 py-1 text-xs rounded-full ${
                      user.status === 'active' 
                        ? 'bg-green-500/20 text-green-400' 
                        : 'bg-gray-500/20 text-gray-400'
                    }`}>
                      {user.status === 'active' ? 'نشط' : 'غير نشط'}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <div className="flex space-x-2 space-x-reverse">
                      <button 
                        onClick={() => handleViewUser(user)}
                        className="text-blue-400 hover:text-blue-300 transition-colors"
                        title="عرض التفاصيل"
                      >
                        <Eye className="w-4 h-4" />
                      </button>
                      <button 
                        onClick={() => handleViewUser(user)}
                        className="text-yellow-400 hover:text-yellow-300 transition-colors"
                        title="تعديل"
                      >
                        <Edit className="w-4 h-4" />
                      </button>
                      <button 
                        onClick={() => handleDeleteUser(user.id)}
                        className="text-red-400 hover:text-red-300 transition-colors"
                        title="حذف"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );

  const LessonsTab = () => (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-white">إدارة الدروس</h2>
        <div className="flex gap-3">
          <button className="btn-secondary flex items-center">
            <Upload className="w-4 h-4 mr-2" />
            استيراد
          </button>
          <button className="btn-primary flex items-center">
            <Plus className="w-4 h-4 mr-2" />
            إضافة درس
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {lessons.map((lesson) => (
          <div key={lesson.id} className="card p-6">
            <div className="flex justify-between items-start mb-4">
              <h3 className="text-lg font-semibold text-white">{lesson.title}</h3>
              <span className={`px-2 py-1 text-xs rounded-full ${
                lesson.status === 'published' 
                  ? 'bg-green-500/20 text-green-400' 
                  : 'bg-yellow-500/20 text-yellow-400'
              }`}>
                {lesson.status === 'published' ? 'منشور' : 'مسودة'}
              </span>
            </div>
            
            <div className="space-y-2 mb-4">
              <div className="flex justify-between text-sm">
                <span className="text-gray-400">الإكمالات:</span>
                <span className="text-white">{lesson.completions}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-400">متوسط النتيجة:</span>
                <span className="text-green-400">{lesson.avgScore}%</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-400">الصعوبة:</span>
                <span className="text-white">{lesson.difficulty}</span>
              </div>
            </div>

            <div className="flex justify-between">
              <button className="text-blue-400 hover:text-blue-300 flex items-center text-sm">
                <Eye className="w-4 h-4 mr-1" />
                عرض
              </button>
              <button className="text-yellow-400 hover:text-yellow-300 flex items-center text-sm">
                <Edit className="w-4 h-4 mr-1" />
                تعديل
              </button>
              <button className="text-red-400 hover:text-red-300 flex items-center text-sm">
                <Trash2 className="w-4 h-4 mr-1" />
                حذف
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  // تبويب الإعدادات
  const SettingsTab = () => (
    <div className="space-y-6">
      {/* معلومات النظام */}
      <div className="bg-gray-800/50 rounded-lg p-6">
        <h3 className="text-xl font-semibold text-white mb-4 flex items-center">
          <Settings className="w-6 h-6 mr-2 text-blue-400" />
          معلومات النظام
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <div className="flex justify-between">
              <span className="text-gray-400">إصدار النظام:</span>
              <span className="text-white">v1.0.0</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-400">آخر تحديث:</span>
              <span className="text-white">2025-01-01</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-400">المطور:</span>
              <span className="text-white">الأكاديمية الرقمية</span>
            </div>
          </div>
          <div className="space-y-2">
            <div className="flex justify-between">
              <span className="text-gray-400">الدعم الفني:</span>
              <span className="text-white">+97154401266</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-400">تيليجرام:</span>
              <a href="https://t.me/iivoz" target="_blank" rel="noopener noreferrer" 
                 className="text-blue-400 hover:text-blue-300">
                @iivoz
              </a>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-400">الحقوق:</span>
              <span className="text-white">© 2025</span>
            </div>
          </div>
        </div>
      </div>

      {/* أدوات الإدمن */}
      <div className="bg-gray-800/50 rounded-lg p-6">
        <h3 className="text-xl font-semibold text-white mb-4 flex items-center">
          <Shield className="w-6 h-6 mr-2 text-red-400" />
          أدوات الإدمن
        </h3>
        <div className="space-y-4">
          {/* إعادة تعيين البيانات */}
          <div className="border border-red-500/20 rounded-lg p-4 bg-red-500/5">
            <div className="flex items-start justify-between">
              <div>
                <h4 className="text-lg font-medium text-red-400 mb-2">
                  إعادة تعيين جميع البيانات
                </h4>
                <p className="text-gray-400 text-sm mb-3">
                  ⚠️ تحذير: هذا سيمسح جميع بيانات المستخدمين والتقدم والإنجازات بشكل نهائي.
                  استخدم هذه الأداة فقط للاختبار أو البداية من جديد.
                </p>
                <ul className="text-gray-400 text-sm space-y-1 mb-4">
                  <li>• مسح جميع حسابات المستخدمين</li>
                  <li>• إعادة تعيين التقدم والنقاط</li>
                  <li>• مسح الإنجازات والشارات</li>
                  <li>• إعادة تعيين الإحصائيات</li>
                </ul>
              </div>
            </div>
            <button
              onClick={handleResetAllData}
              className="bg-red-600 hover:bg-red-700 text-white px-6 py-2 rounded-lg font-medium transition-colors flex items-center"
            >
              <Trash2 className="w-4 h-4 mr-2" />
              مسح جميع البيانات
            </button>
          </div>

          {/* تصدير البيانات */}
          <div className="border border-blue-500/20 rounded-lg p-4 bg-blue-500/5">
            <div className="flex items-start justify-between">
              <div>
                <h4 className="text-lg font-medium text-blue-400 mb-2">
                  تصدير البيانات
                </h4>
                <p className="text-gray-400 text-sm mb-3">
                  تحميل نسخة احتياطية من جميع بيانات النظام بصيغة JSON.
                </p>
              </div>
            </div>
            <button
              onClick={() => {
                const data = localStorage.getItem('gamified-code-learning-user');
                const blob = new Blob([data || '{}'], { type: 'application/json' });
                const url = URL.createObjectURL(blob);
                const a = document.createElement('a');
                a.href = url;
                a.download = `backup-${new Date().toISOString().split('T')[0]}.json`;
                a.click();
                URL.revokeObjectURL(url);
              }}
              className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-medium transition-colors flex items-center"
            >
              <Download className="w-4 h-4 mr-2" />
              تحميل النسخة الاحتياطية
            </button>
          </div>

          {/* معلومات التخزين */}
          <div className="border border-green-500/20 rounded-lg p-4 bg-green-500/5">
            <h4 className="text-lg font-medium text-green-400 mb-2">
              معلومات التخزين
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-gray-400">حجم البيانات:</span>
                  <span className="text-white">
                    {Math.round((localStorage.getItem('gamified-code-learning-user')?.length || 0) / 1024)} KB
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">نوع التخزين:</span>
                  <span className="text-white">Local Storage</span>
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-gray-400">آخر تحديث:</span>
                  <span className="text-white">
                    {new Date().toLocaleDateString('ar-SA')}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">الحالة:</span>
                  <span className="text-green-400">متصل</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* معلومات الدعم */}
      <div className="bg-gray-800/50 rounded-lg p-6">
        <h3 className="text-xl font-semibold text-white mb-4 flex items-center">
          <Activity className="w-6 h-6 mr-2 text-purple-400" />
          الدعم والمساعدة
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h4 className="text-lg font-medium text-white mb-3">قنوات التواصل</h4>
            <div className="space-y-2 text-sm">
              <div className="flex items-center">
                <span className="text-gray-400 w-20">الهاتف:</span>
                <a href="tel:+97154401266" className="text-blue-400 hover:text-blue-300">
                  +97154401266
                </a>
              </div>
              <div className="flex items-center">
                <span className="text-gray-400 w-20">تيليجرام:</span>
                <a href="https://t.me/iivoz" target="_blank" rel="noopener noreferrer" 
                   className="text-blue-400 hover:text-blue-300">
                  https://t.me/iivoz
                </a>
              </div>
            </div>
          </div>
          <div>
            <h4 className="text-lg font-medium text-white mb-3">ساعات الدعم</h4>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-400">الدعم الفني:</span>
                <span className="text-green-400">24/7</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">وقت الاستجابة:</span>
                <span className="text-white">4 ساعات</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderTabContent = () => {
    switch (activeTab) {
      case 'overview':
        return <OverviewTab />;
      case 'users':
        return <UsersTab />;
      case 'lessons':
        return <LessonsTab />;
      case 'achievements':
        return (
          <div className="text-center py-12">
            <Trophy className="w-16 h-16 text-yellow-400 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-white mb-2">إدارة الإنجازات</h3>
            <p className="text-gray-400">قريباً...</p>
          </div>
        );
      case 'analytics':
        return (
          <div className="text-center py-12">
            <TrendingUp className="w-16 h-16 text-blue-400 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-white mb-2">التحليلات المتقدمة</h3>
            <p className="text-gray-400">قريباً...</p>
          </div>
        );
      case 'settings':
        return <SettingsTab />;
      default:
        return <OverviewTab />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-game font-bold text-white mb-2">
                لوحة الإدمن
              </h1>
              <p className="text-gray-400">
                إدارة شاملة لمنصة تعلم البرمجة
              </p>
            </div>
            <div className="flex items-center space-x-4 space-x-reverse">
              <div className="text-right">
                <p className="text-white font-medium">{user?.displayName}</p>
                <p className="text-gray-400 text-sm">مدير النظام</p>
              </div>
              <div className="w-10 h-10 bg-gradient-to-r from-primary-500 to-secondary-500 rounded-full flex items-center justify-center">
                <Shield className="w-5 h-5 text-white" />
              </div>
            </div>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="mb-8">
          <div className="flex space-x-1 space-x-reverse bg-gray-800/50 p-1 rounded-lg">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center px-4 py-2 rounded-md text-sm font-medium transition-all duration-200 ${
                  activeTab === tab.id
                    ? 'bg-primary-500 text-white shadow-lg'
                    : 'text-gray-400 hover:text-white hover:bg-gray-700'
                }`}
              >
                {tab.icon}
                <span className="mr-2">{tab.name}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Tab Content */}
        <div>
          {renderTabContent()}
        </div>

        {/* User Modal */}
        <AdminUserModal
          user={selectedUser}
          isOpen={isUserModalOpen}
          onClose={() => {
            setIsUserModalOpen(false);
            setSelectedUser(null);
          }}
          onUpdate={handleUpdateUser}
        />
      </div>
    </div>
  );
};

export default AdminDashboard;