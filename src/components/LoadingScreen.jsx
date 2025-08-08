import React from 'react';
import { Code, Zap } from 'lucide-react';

const LoadingScreen = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      <div className="text-center">
        {/* Animated Logo */}
        <div className="relative mb-8">
          <div className="w-24 h-24 bg-gradient-to-r from-primary-500 to-secondary-500 rounded-full flex items-center justify-center mx-auto animate-pulse">
            <Code className="w-12 h-12 text-white" />
          </div>
          
          {/* Floating particles */}
          <div className="absolute -top-2 -right-2 w-4 h-4 bg-yellow-400 rounded-full animate-bounce"></div>
          <div className="absolute -bottom-2 -left-2 w-3 h-3 bg-blue-400 rounded-full animate-bounce" style={{animationDelay: '0.5s'}}></div>
          <div className="absolute top-1/2 -right-4 w-2 h-2 bg-green-400 rounded-full animate-bounce" style={{animationDelay: '1s'}}></div>
        </div>

        {/* Loading Text */}
        <h1 className="text-3xl font-game font-bold text-white mb-4">
          كود لرن
        </h1>
        <p className="text-gray-300 mb-8">
          تعلم البرمجة بأسلوب الألعاب
        </p>

        {/* Loading Spinner */}
        <div className="flex items-center justify-center space-x-2 space-x-reverse">
          <div className="w-3 h-3 bg-primary-500 rounded-full animate-bounce"></div>
          <div className="w-3 h-3 bg-secondary-500 rounded-full animate-bounce" style={{animationDelay: '0.1s'}}></div>
          <div className="w-3 h-3 bg-primary-500 rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></div>
        </div>

        <p className="text-gray-400 mt-4 text-sm">
          جاري التحميل...
        </p>

        {/* Progress Bar */}
        <div className="w-64 mx-auto mt-6">
          <div className="w-full bg-gray-700 rounded-full h-2">
            <div className="bg-gradient-to-r from-primary-500 to-secondary-500 h-2 rounded-full animate-pulse"></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoadingScreen;