import React from 'react';
import { useParams } from 'react-router-dom';
import { lessons } from '../data/lessons';
import LessonPage from './LessonPage';
import TheoreticalLessonPage from './TheoreticalLessonPage';

const SmartLessonPage = () => {
  const { lessonId } = useParams();
  const lesson = lessons.find(l => l.id === parseInt(lessonId));

  if (!lesson) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-white mb-4">الدرس غير موجود</h1>
          <a href="/lessons" className="btn-primary">
            العودة للدروس
          </a>
        </div>
      </div>
    );
  }

  // إذا كان الدرس نظري، استخدم TheoreticalLessonPage
  if (lesson.type === 'theoretical') {
    return <TheoreticalLessonPage />;
  }

  // إذا كان الدرس عملي، استخدم LessonPage العادي
  return <LessonPage />;
};

export default SmartLessonPage;