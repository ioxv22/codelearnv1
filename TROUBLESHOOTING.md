# 🔧 دليل حل المشاكل - منصة كود لرن

## ❌ المشاكل الشائعة وحلولها

### 1. مشكلة Tailwind CSS PostCSS

**المشكلة:**
```
Error: It looks like you're trying to use `tailwindcss` directly as a PostCSS plugin
```

**الحل:**
```bash
npm install @tailwindcss/postcss
```

وتأكد من وجود `postcss.config.js`:
```javascript
module.exports = {
  plugins: {
    '@tailwindcss/postcss': {},
    autoprefixer: {},
  },
}
```

### 2. مشكلة Firebase Authentication

**المشكلة:**
```
Firebase: Error (auth/configuration-not-found)
```

**الحل:**
1. تأكد من صحة إعدادات Firebase في `src/firebase/config.js`
2. تفعيل Google Authentication في Firebase Console
3. إضافة النطاق المحلي في Authorized domains

### 3. مشكلة Monaco Editor

**المشكلة:**
```
Cannot resolve '@monaco-editor/react'
```

**الحل:**
```bash
npm install @monaco-editor/react
```

### 4. مشكلة Zustand Persist

**المشكلة:**
```
Cannot read property 'persist' of undefined
```

**الحل:**
تأكد من استيراد `createJSONStorage`:
```javascript
import { persist, createJSONStorage } from 'zustand/middleware';
```

### 5. مشكلة React Router

**المشكلة:**
```
Cannot read property 'pathname' of undefined
```

**الحل:**
تأكد من تغليف التطبيق بـ `BrowserRouter`:
```javascript
import { BrowserRouter as Router } from 'react-router-dom';
```

### 6. مشكلة Firestore Rules

**المشكلة:**
```
FirebaseError: Missing or insufficient permissions
```

**الحل:**
تحديث قواعد Firestore:
```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /users/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
  }
}
```

### 7. مشكلة Build للإنتاج

**المشكلة:**
```
Module not found: Can't resolve './App.jsx'
```

**الحل:**
تأكد من امتدادات الملفات في `src/index.js`:
```javascript
import App from './App.jsx';
```

### 8. مشكلة الخطوط

**المشكلة:**
الخطوط لا تظهر بشكل صحيح

**الحل:**
إضافة الخطوط في `public/index.html`:
```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Orbitron:wght@400;700;900&display=swap" rel="stylesheet">
```

## 🚀 نصائح للأداء

### 1. تحسين Bundle Size
```bash
npm run build
npm install -g serve
serve -s build
```

### 2. تحليل Bundle
```bash
npm install --save-dev webpack-bundle-analyzer
```

### 3. Lazy Loading للمكونات
```javascript
const Dashboard = React.lazy(() => import('./components/Dashboard'));
```

### 4. تحسين الصور
- استخدم WebP format
- ضغط الصور قبل الاستخدام
- استخدم lazy loading للصور

## 🔍 أدوات التشخيص

### 1. React Developer Tools
- تثبيت امتداد المتصفح
- فحص component tree
- مراقبة state changes

### 2. Firebase Console
- مراقبة Authentication
- فحص Firestore data
- مراجعة Usage statistics

### 3. Browser DevTools
- Network tab للطلبات
- Console للأخطاء
- Performance tab للأداء

## 📱 اختبار التوافق

### المتصفحات المدعومة
- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

### الأجهزة المدعومة
- Desktop: 1024px+
- Tablet: 768px - 1023px
- Mobile: 320px - 767px

## 🆘 طلب المساعدة

إذا واجهت مشكلة غير مذكورة هنا:

1. **تحقق من Console**
   ```javascript
   // افتح Developer Tools
   F12 → Console
   ```

2. **راجع Network Tab**
   - تحقق من failed requests
   - راجع response codes

3. **فحص Firebase Console**
   - Authentication logs
   - Firestore usage
   - Error reporting

4. **إعادة تثبيت Dependencies**
   ```bash
   rm -rf node_modules package-lock.json
   npm install
   ```

5. **Clear Cache**
   ```bash
   npm start -- --reset-cache
   ```

## 🔄 إعادة التشغيل الآمن

```bash
# إيقاف العمليات
Get-Process | Where-Object {$_.ProcessName -like "*node*"} | Stop-Process -Force

# مسح Cache
npm start -- --reset-cache

# إعادة التشغيل
npm start
```

---

**💡 نصيحة:** احتفظ بنسخة احتياطية من المشروع قبل إجراء تغييرات كبيرة!