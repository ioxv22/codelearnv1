# 🚀 دليل النشر - منصة كود لرن

## 📋 المتطلبات قبل النشر

### 1. إعداد Firebase
- إنشاء مشروع Firebase جديد
- تفعيل Authentication مع Google Provider
- إنشاء قاعدة بيانات Firestore
- تفعيل Analytics (اختياري)

### 2. إعداد متغيرات البيئة
إنشاء ملف `.env` في المجلد الجذر:
```env
REACT_APP_FIREBASE_API_KEY=your_api_key
REACT_APP_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
REACT_APP_FIREBASE_PROJECT_ID=your_project_id
REACT_APP_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
REACT_APP_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
REACT_APP_FIREBASE_APP_ID=your_app_id
REACT_APP_FIREBASE_MEASUREMENT_ID=your_measurement_id
```

## 🔧 خطوات النشر

### 1. النشر على Vercel
```bash
# تثبيت Vercel CLI
npm i -g vercel

# تسجيل الدخول
vercel login

# النشر
vercel --prod
```

### 2. النشر على Netlify
```bash
# بناء المشروع
npm run build

# رفع مجلد build إلى Netlify
# أو ربط المستودع مع Netlify
```

### 3. النشر على Firebase Hosting
```bash
# تثبيت Firebase CLI
npm install -g firebase-tools

# تسجيل الدخول
firebase login

# تهيئة المشروع
firebase init hosting

# بناء المشروع
npm run build

# النشر
firebase deploy
```

## ⚙️ إعدادات Firestore

### قواعد الأمان
```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Users can read and write their own data
    match /users/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
    
    // Progress data
    match /progress/{progressId} {
      allow read, write: if request.auth != null && 
        resource.data.userId == request.auth.uid;
    }
    
    // Test results
    match /testResults/{resultId} {
      allow read, write: if request.auth != null && 
        resource.data.userId == request.auth.uid;
    }
    
    // User achievements
    match /userAchievements/{achievementId} {
      allow read, write: if request.auth != null && 
        resource.data.userId == request.auth.uid;
    }
    
    // User activity (write only)
    match /userActivity/{activityId} {
      allow write: if request.auth != null && 
        request.resource.data.userId == request.auth.uid;
      allow read: if request.auth != null && 
        resource.data.userId == request.auth.uid;
    }
    
    // Public leaderboard (read only)
    match /users/{userId} {
      allow read: if request.auth != null;
    }
  }
}
```

### فهارس Firestore المطلوبة
```
Collection: progress
- userId (Ascending), updatedAt (Descending)

Collection: testResults  
- userId (Ascending), submittedAt (Descending)
- userId (Ascending), testId (Ascending), submittedAt (Descending)

Collection: userAchievements
- userId (Ascending), unlockedAt (Descending)

Collection: userActivity
- userId (Ascending), timestamp (Descending)

Collection: users
- totalXP (Descending)
```

## 🔐 إعدادات Authentication

### Google OAuth
1. الذهاب إلى Google Cloud Console
2. تفعيل Google+ API
3. إضافة النطاقات المصرح بها:
   - `http://localhost:3000` (للتطوير)
   - `https://yourdomain.com` (للإنتاج)

## 📊 إعداد Analytics

### Firebase Analytics
```javascript
// في firebase/config.js
import { logEvent } from "firebase/analytics";

// تتبع الأحداث
logEvent(analytics, 'lesson_completed', {
  lesson_id: lessonId,
  user_level: currentLevel
});
```

## 🚨 نصائح مهمة

### 1. الأمان
- لا تكشف مفاتيح API الحساسة
- استخدم متغيرات البيئة
- راجع قواعد Firestore بانتظام

### 2. الأداء
- فعل lazy loading للمكونات
- استخدم React.memo للمكونات الثقيلة
- ضغط الصور والأصول

### 3. SEO
- أضف meta tags مناسبة
- استخدم React Helmet
- أنشئ sitemap.xml

### 4. المراقبة
- فعل Firebase Performance Monitoring
- استخدم Error Boundary للأخطاء
- راقب استخدام Firestore

## 🔄 التحديثات

### إستراتيجية التحديث
1. اختبار محلي شامل
2. نشر على بيئة التجريب
3. اختبار المستخدمين
4. نشر الإنتاج
5. مراقبة الأخطاء

### النسخ الاحتياطية
- نسخ احتياطي دوري لـ Firestore
- حفظ إعدادات Firebase
- توثيق التغييرات

## 📞 الدعم الفني

في حالة وجود مشاكل:
1. راجع سجلات Firebase Console
2. تحقق من Browser Developer Tools
3. راجع قواعد Firestore
4. تأكد من صحة متغيرات البيئة

---

**✅ بعد اتباع هذه الخطوات، ستكون منصة كود لرن جاهزة للاستخدام!**