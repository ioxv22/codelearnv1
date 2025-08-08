import React, { useState } from 'react';
import { X, User, Mail, Phone, Calendar, Activity, Trophy, BookOpen, Target } from 'lucide-react';

const AdminUserModal = ({ user, isOpen, onClose, onUpdate }) => {
  const [editMode, setEditMode] = useState(false);
  const [formData, setFormData] = useState({
    displayName: user?.displayName || '',
    email: user?.email || '',
    phoneNumber: user?.phoneNumber || '',
    currentLevel: user?.currentLevel || 1,
    totalXP: user?.totalXP || 0,
    status: user?.status || 'active'
  });

  if (!isOpen || !user) return null;

  const handleSave = () => {
    onUpdate(user.id, formData);
    setEditMode(false);
  };

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-slate-800 rounded-xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-slate-700">
          <div className="flex items-center space-x-3 space-x-reverse">
            <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center">
              <User className="w-6 h-6 text-white" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-white">تفاصيل المستخدم</h2>
              <p className="text-gray-400 text-sm">إدارة بيانات المستخدم</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-white transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          {/* Basic Info */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                الاسم
              </label>
              {editMode ? (
                <input
                  type="text"
                  value={formData.displayName}
                  onChange={(e) => handleInputChange('displayName', e.target.value)}
                  className="w-full px-3 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              ) : (
                <div className="flex items-center space-x-2 space-x-reverse">
                  <User className="w-4 h-4 text-gray-400" />
                  <span className="text-white">{user.displayName}</span>
                </div>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                البريد الإلكتروني
              </label>
              {editMode ? (
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => handleInputChange('email', e.target.value)}
                  className="w-full px-3 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              ) : (
                <div className="flex items-center space-x-2 space-x-reverse">
                  <Mail className="w-4 h-4 text-gray-400" />
                  <span className="text-white">{user.email}</span>
                </div>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                رقم الهاتف
              </label>
              {editMode ? (
                <input
                  type="tel"
                  value={formData.phoneNumber}
                  onChange={(e) => handleInputChange('phoneNumber', e.target.value)}
                  className="w-full px-3 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              ) : (
                <div className="flex items-center space-x-2 space-x-reverse">
                  <Phone className="w-4 h-4 text-gray-400" />
                  <span className="text-white">{user.phoneNumber || 'غير محدد'}</span>
                </div>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                الحالة
              </label>
              {editMode ? (
                <select
                  value={formData.status}
                  onChange={(e) => handleInputChange('status', e.target.value)}
                  className="w-full px-3 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="active">نشط</option>
                  <option value="inactive">غير نشط</option>
                  <option value="suspended">موقوف</option>
                </select>
              ) : (
                <span className={`px-2 py-1 text-xs rounded-full ${
                  user.status === 'active' 
                    ? 'bg-green-500/20 text-green-400' 
                    : user.status === 'suspended'
                    ? 'bg-red-500/20 text-red-400'
                    : 'bg-gray-500/20 text-gray-400'
                }`}>
                  {user.status === 'active' ? 'نشط' : user.status === 'suspended' ? 'موقوف' : 'غير نشط'}
                </span>
              )}
            </div>
          </div>

          {/* Game Stats */}
          <div className="border-t border-slate-700 pt-6">
            <h3 className="text-lg font-semibold text-white mb-4 flex items-center">
              <Trophy className="w-5 h-5 mr-2" />
              إحصائيات الألعاب
            </h3>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="text-center">
                <div className="w-12 h-12 bg-purple-500/20 rounded-lg flex items-center justify-center mx-auto mb-2">
                  <Target className="w-6 h-6 text-purple-400" />
                </div>
                <p className="text-2xl font-bold text-white">
                  {editMode ? (
                    <input
                      type="number"
                      value={formData.currentLevel}
                      onChange={(e) => handleInputChange('currentLevel', parseInt(e.target.value))}
                      className="w-16 px-2 py-1 bg-slate-700 border border-slate-600 rounded text-center text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                      min="1"
                      max="10"
                    />
                  ) : (
                    user.currentLevel
                  )}
                </p>
                <p className="text-gray-400 text-sm">المستوى</p>
              </div>

              <div className="text-center">
                <div className="w-12 h-12 bg-yellow-500/20 rounded-lg flex items-center justify-center mx-auto mb-2">
                  <Activity className="w-6 h-6 text-yellow-400" />
                </div>
                <p className="text-2xl font-bold text-white">
                  {editMode ? (
                    <input
                      type="number"
                      value={formData.totalXP}
                      onChange={(e) => handleInputChange('totalXP', parseInt(e.target.value))}
                      className="w-20 px-2 py-1 bg-slate-700 border border-slate-600 rounded text-center text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                      min="0"
                    />
                  ) : (
                    user.totalXP?.toLocaleString() || 0
                  )}
                </p>
                <p className="text-gray-400 text-sm">نقاط XP</p>
              </div>

              <div className="text-center">
                <div className="w-12 h-12 bg-blue-500/20 rounded-lg flex items-center justify-center mx-auto mb-2">
                  <BookOpen className="w-6 h-6 text-blue-400" />
                </div>
                <p className="text-2xl font-bold text-white">{user.completedLessons || 0}</p>
                <p className="text-gray-400 text-sm">دروس مكتملة</p>
              </div>

              <div className="text-center">
                <div className="w-12 h-12 bg-green-500/20 rounded-lg flex items-center justify-center mx-auto mb-2">
                  <Trophy className="w-6 h-6 text-green-400" />
                </div>
                <p className="text-2xl font-bold text-white">{user.achievements?.length || 0}</p>
                <p className="text-gray-400 text-sm">إنجازات</p>
              </div>
            </div>
          </div>

          {/* Dates */}
          <div className="border-t border-slate-700 pt-6">
            <h3 className="text-lg font-semibold text-white mb-4 flex items-center">
              <Calendar className="w-5 h-5 mr-2" />
              التواريخ المهمة
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <p className="text-gray-400 text-sm mb-1">تاريخ الانضمام</p>
                <p className="text-white">{new Date(user.joinDate).toLocaleDateString('ar-SA')}</p>
              </div>
              <div>
                <p className="text-gray-400 text-sm mb-1">آخر نشاط</p>
                <p className="text-white">{new Date(user.lastActive).toLocaleDateString('ar-SA')}</p>
              </div>
            </div>
          </div>

          {/* Recent Activity */}
          <div className="border-t border-slate-700 pt-6">
            <h3 className="text-lg font-semibold text-white mb-4">النشاط الأخير</h3>
            <div className="space-y-2">
              <div className="flex items-center justify-between py-2 px-3 bg-slate-700/50 rounded-lg">
                <span className="text-white text-sm">أكمل درس المتغيرات</span>
                <span className="text-gray-400 text-xs">منذ يومين</span>
              </div>
              <div className="flex items-center justify-between py-2 px-3 bg-slate-700/50 rounded-lg">
                <span className="text-white text-sm">حصل على شارة المبتدئ</span>
                <span className="text-gray-400 text-xs">منذ 3 أيام</span>
              </div>
              <div className="flex items-center justify-between py-2 px-3 bg-slate-700/50 rounded-lg">
                <span className="text-white text-sm">سجل في المنصة</span>
                <span className="text-gray-400 text-xs">منذ أسبوع</span>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between p-6 border-t border-slate-700">
          <div className="flex space-x-3 space-x-reverse">
            {editMode ? (
              <>
                <button
                  onClick={handleSave}
                  className="px-4 py-2 bg-green-500 hover:bg-green-600 text-white rounded-lg transition-colors"
                >
                  حفظ التغييرات
                </button>
                <button
                  onClick={() => setEditMode(false)}
                  className="px-4 py-2 bg-gray-500 hover:bg-gray-600 text-white rounded-lg transition-colors"
                >
                  إلغاء
                </button>
              </>
            ) : (
              <button
                onClick={() => setEditMode(true)}
                className="px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg transition-colors"
              >
                تعديل البيانات
              </button>
            )}
          </div>
          
          <button
            onClick={onClose}
            className="px-4 py-2 bg-slate-600 hover:bg-slate-700 text-white rounded-lg transition-colors"
          >
            إغلاق
          </button>
        </div>
      </div>
    </div>
  );
};

export default AdminUserModal;