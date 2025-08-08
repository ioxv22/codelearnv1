import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Shield } from 'lucide-react';

const AdminShortcut = () => {
  const navigate = useNavigate();

  const handleAdminAccess = () => {
    // التوجه مباشرة لصفحة تسجيل دخول الإدمن
    navigate('/admin-login');
  };

  const handleKeyPress = (e) => {
    // اختصار سري: Ctrl + Shift + A
    if (e.ctrlKey && e.shiftKey && e.key === 'A') {
      e.preventDefault();
      handleAdminAccess();
    }
  };

  React.useEffect(() => {
    document.addEventListener('keydown', handleKeyPress);
    return () => document.removeEventListener('keydown', handleKeyPress);
  }, []);

  return (
    <div className="fixed bottom-4 right-4 z-50">
      <button
        onClick={handleAdminAccess}
        className="bg-gray-800 hover:bg-gray-700 text-white p-3 rounded-full shadow-lg transition-all duration-300 opacity-20 hover:opacity-100"
        title="لوحة الإدمن (Ctrl+Shift+A)"
      >
        <Shield size={20} />
      </button>
    </div>
  );
};

export default AdminShortcut;