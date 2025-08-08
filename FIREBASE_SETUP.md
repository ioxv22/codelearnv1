# 🔥 إعداد Firebase للمشروع

## ❌ مشكلة تسجيل الدخول

إذا كنت تواجه خطأ "حدث خطأ أثناء تسجيل الدخول"، فهذا يعني أن إعدادات Firebase غير مكتملة.

## 🛠️ خطوات الحل

### 1. إنشاء مشروع Firebase جديد

1. **اذهب إلى**: [Firebase Console](https://console.firebase.google.com/)
2. **انقر على**: "إنشاء مشروع" أو "Create a project"
3. **اسم المشروع**: `gamified-code-learning` (أو أي اسم تريده)
4. **فعل Google Analytics**: اختياري
5. **انقر**: "إنشاء المشروع"

### 2. إعداد Authentication

1. **في Firebase Console**، اذهب إلى **Authentication**
2. **انقر على**: "Get started"
3. **اذهب إلى تبويب**: "Sign-in method"
4. **فعل Google Provider**:
   - انقر على "Google"
   - فعل "Enable"
   - أدخل اسم المشروع
   - أدخل بريدك الإلكتروني كـ Support email
   - انقر "Save"

### 3. إعداد Firestore Database

1. **في Firebase Console**، اذهب إلى **Firestore Database**
2. **انقر على**: "Create database"
3. **اختر**: "Start in test mode" (للتطوير)
4. **اختر المنطقة**: أقرب منطقة لك
5. **انقر**: "Done"

### 4. إعداد Web App

1. **في Firebase Console**، اذهب إلى **Project Settings** (⚙️)
2. **انقر على**: "Add app" → Web (</>) 
3. **اسم التطبيق**: `gamified-code-learning`
4. **فعل Firebase Hosting**: اختياري
5. **انقر**: "Register app"
6. **انسخ Firebase Config**

### 5. تحديث إعدادات المشروع

**استبدل محتوى ملف** `src/firebase/config.js` **بالتالي:**

```javascript
// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// Your web app's Firebase configuration
// استبدل هذه القيم بالقيم من Firebase Console
const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_PROJECT_ID.firebaseapp.com",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_PROJECT_ID.appspot.com",
  messagingSenderId: "YOUR_SENDER_ID",
  appId: "YOUR_APP_ID"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app);

// Configure Google Auth Provider
export const googleProvider = new GoogleAuthProvider();
googleProvider.addScope('profile');
googleProvider.addScope('email');
googleProvider.setCustomParameters({
  prompt: 'select_account'
});

// Initialize Cloud Firestore and get a reference to the service
export const db = getFirestore(app);

export default app;
```

### 6. إضافة النطاق المحلي للـ Authorized domains

1. **في Firebase Console** → **Authentication** → **Settings**
2. **اذهب إلى**: "Authorized domains"
3. **أضف**: `localhost` (إذا لم يكن موجوداً)

### 7. إعداد قواعد Firestore

1. **في Firebase Console** → **Firestore Database** → **Rules**
2. **استبدل القواعد بالتالي:**

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Allow users to read and write their own data
    match /users/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
  }
}
```

3. **انقر**: "Publish"

## 🧪 اختبار الإعدادات

بعد تطبيق الخطوات أعلاه:

1. **أعد تشغيل المشروع**:
   ```bash
   npm start
   ```

2. **اذهب إلى صفحة تسجيل الدخول**
3. **انقر على "تسجيل الدخول بـ Google"**
4. **يجب أن تظهر نافذة Google للمصادقة**

## 🔍 تشخيص المشاكل

### إذا ظهر خطأ "Firebase: Error (auth/configuration-not-found)"

- تأكد من صحة `firebaseConfig` في `config.js`
- تأكد من تفعيل Google Authentication في Firebase Console

### إذا ظهر خطأ "Firebase: Error (auth/unauthorized-domain)"

- أضف `localhost` إلى Authorized domains في Firebase Console

### إذا ظهر خطأ "Firebase: Error (firestore/permission-denied)"

- تأكد من قواعد Firestore تسمح للمستخدمين المصادقين بالقراءة والكتابة

## 📝 ملاحظات مهمة

1. **لا تشارك Firebase Config** في مستودعات عامة
2. **استخدم متغيرات البيئة** للإنتاج:
   ```javascript
   const firebaseConfig = {
     apiKey: process.env.REACT_APP_FIREBASE_API_KEY,
     authDomain: process.env.REACT_APP_FIREBASE_AUTH_DOMAIN,
     // ... باقي الإعدادات
   };
   ```

3. **للإنتاج**: غير قواعد Firestore لتكون أكثر أماناً

## 🆘 إذا استمرت المشكلة

1. **تحقق من Console** في Developer Tools للأخطاء
2. **راجع Firebase Console** → **Authentication** → **Users** للتأكد من عمل التسجيل
3. **تأكد من اتصال الإنترنت**
4. **جرب متصفح آخر** أو وضع التصفح الخفي

---

**💡 نصيحة**: احتفظ بنسخة من Firebase Config في مكان آمن!