import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import useUserStore from '../store/userStore';

const AdminProtectedRoute = ({ children }) => {
  const location = useLocation();

  // التحقق من حالة الإدمن
  const isAdmin = localStorage.getItem('isAdmin') === 'true';
  const adminLoginTime = localStorage.getItem('adminLoginTime');
  
  // انتهاء صلاحية جلسة الإدمن بعد 24 ساعة
  const isAdminSessionValid = adminLoginTime && 
    (Date.now() - parseInt(adminLoginTime)) < 24 * 60 * 60 * 1000;

  console.log('Admin check:', {
    isAdmin,
    adminLoginTime,
    isAdminSessionValid,
    currentTime: Date.now(),
    timeDiff: adminLoginTime ? Date.now() - parseInt(adminLoginTime) : 0
  });

  // السماح بدخول الإدمن إذا كان لديه جلسة صالحة
  if (isAdmin && isAdminSessionValid) {
    console.log('Admin access granted');
    return children;
  }

  // إعادة توجيه لصفحة تسجيل دخول الإدمن
  return <Navigate to="/admin-login" state={{ from: location }} replace />;
};

export default AdminProtectedRoute;