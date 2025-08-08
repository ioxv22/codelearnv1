// استيراد الدروس المحسنة مع الفيديوهات
// حقوق الطبع والنشر © 2025 - جميع الحقوق محفوظة
// الدعم الفني: +97154401266 | تيليجرام: https://t.me/iivoz

import { lessons as extendedLessons, tests as extendedTests, achievements as extendedAchievements } from './lessons_extended.js';
import { optimizedLessons, optimizedStats } from './lessons_optimized.js';

// دمج الدروس العملية والمحسنة
export const lessons = [
  ...extendedLessons,        // 13 درس عملي تفاعلي
  ...optimizedLessons        // 50 درس محسن مع فيديوهات (10 لكل مجال)
];

export const tests = extendedTests;
export const achievements = extendedAchievements;

// إحصائيات المحتوى المحسن
export const contentStats = {
  practicalLessons: extendedLessons.length,
  optimizedLessons: optimizedLessons.length,
  totalLessons: extendedLessons.length + optimizedLessons.length,
  totalTests: extendedTests.length,
  totalAchievements: extendedAchievements.length,
  totalDuration: optimizedStats.totalDuration,
  totalXP: optimizedStats.totalXP + extendedLessons.reduce((sum, lesson) => sum + (lesson.xpReward || 10), 0),
  categories: [
    'HTML & CSS',
    'JavaScript', 
    'Python',
    'Cybersecurity',
    'IT Fundamentals'
  ],
  features: [
    'دروس تفاعلية مع محرر كود',
    'فيديوهات تعليمية مدمجة',
    'أمثلة عملية قابلة للتشغيل',
    'نصائح عملية مفيدة',
    'اختبارات تفاعلية',
    'محتوى باللغة العربية',
    'مسارات تعليمية منظمة'
  ]
};