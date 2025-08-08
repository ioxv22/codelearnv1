// الدروس الموسعة للأكاديمية الرقمية المتكاملة
// حقوق الطبع والنشر © 2025 - جميع الحقوق محفوظة
// الدعم الفني: +97154401266 | تيليجرام: https://t.me/iivoz

export const lessons = [
  // ==========================================
  // 🌐 HTML & CSS - المستوى الأول (8 دروس)
  // ==========================================
  
  {
    id: 1,
    title: "مقدمة في HTML - هيكل الصفحة",
    level: 1,
    category: "HTML & CSS",
    description: "تعلم أساسيات HTML وكيفية إنشاء هيكل صفحة ويب",
    mentor: {
      name: "ويبي",
      avatar: "🌐",
      message: "مرحباً! أنا ويبي، خبير تطوير الويب. سنتعلم معاً كيفية بناء صفحات الويب!"
    },
    theory: {
      title: "ما هو HTML؟",
      content: `
HTML (HyperText Markup Language) هو لغة الترميز المستخدمة لإنشاء صفحات الويب.

**المفاهيم الأساسية:**
- العناصر (Elements): مثل <h1>, <p>, <div>
- الخصائص (Attributes): مثل id, class, src
- الهيكل الأساسي: DOCTYPE, html, head, body

**مثال على هيكل HTML:**
\`\`\`html
<!DOCTYPE html>
<html lang="ar">
<head>
    <meta charset="UTF-8">
    <title>صفحتي الأولى</title>
</head>
<body>
    <h1>مرحباً بالعالم!</h1>
    <p>هذه أول صفحة HTML لي</p>
</body>
</html>
\`\`\`
      `
    },
    initialCode: `<!DOCTYPE html>
<html lang="ar">
<head>
    <meta charset="UTF-8">
    <title>صفحتي الأولى</title>
</head>
<body>
    <!-- اكتب كودك هنا -->
    <!-- أضف عنوان رئيسي يقول "مرحباً بالعالم!" -->
    
    <!-- أضف فقرة تقول "هذه أول صفحة HTML لي" -->
    
</body>
</html>`,
    solution: `<!DOCTYPE html>
<html lang="ar">
<head>
    <meta charset="UTF-8">
    <title>صفحتي الأولى</title>
</head>
<body>
    <h1>مرحباً بالعالم!</h1>
    <p>هذه أول صفحة HTML لي</p>
</body>
</html>`,
    expectedOutput: "صفحة HTML تحتوي على عنوان رئيسي وفقرة",
    hints: [
      "استخدم <h1> للعنوان الرئيسي",
      "استخدم <p> للفقرة",
      "لا تنس إغلاق العلامات"
    ],
    xpReward: 15,
    difficulty: "مبتدئ"
  },

  {
    id: 2,
    title: "العناصر الأساسية في HTML",
    level: 1,
    category: "HTML & CSS",
    description: "تعلم العناصر الأساسية مثل العناوين والفقرات والقوائم",
    mentor: {
      name: "ويبي",
      avatar: "🌐",
      message: "الآن سنتعلم العناصر الأساسية التي تشكل محتوى صفحة الويب!"
    },
    theory: {
      title: "العناصر الأساسية في HTML",
      content: `
**العناوين (Headings):**
- <h1> إلى <h6> للعناوين بأحجام مختلفة
- <h1> الأكبر، <h6> الأصغر

**النصوص:**
- <p> للفقرات
- <strong> للنص المهم (عريض)
- <em> للتأكيد (مائل)

**القوائم:**
- <ul> قائمة غير مرقمة
- <ol> قائمة مرقمة
- <li> عنصر في القائمة

**مثال:**
\`\`\`html
<h1>العنوان الرئيسي</h1>
<h2>عنوان فرعي</h2>
<p>هذه <strong>فقرة مهمة</strong> تحتوي على <em>نص مائل</em></p>
<ul>
    <li>العنصر الأول</li>
    <li>العنصر الثاني</li>
</ul>
\`\`\`
      `
    },
    initialCode: `<!DOCTYPE html>
<html lang="ar">
<head>
    <meta charset="UTF-8">
    <title>العناصر الأساسية</title>
</head>
<body>
    <!-- أضف عنوان رئيسي: "دليل تعلم البرمجة" -->
    
    <!-- أضف عنوان فرعي: "المهارات المطلوبة" -->
    
    <!-- أضف فقرة تحتوي على نص عادي ونص مهم -->
    
    <!-- أضف قائمة غير مرقمة تحتوي على 3 مهارات برمجية -->
    
</body>
</html>`,
    solution: `<!DOCTYPE html>
<html lang="ar">
<head>
    <meta charset="UTF-8">
    <title>العناصر الأساسية</title>
</head>
<body>
    <h1>دليل تعلم البرمجة</h1>
    <h2>المهارات المطلوبة</h2>
    <p>تعلم البرمجة يتطلب <strong>الصبر والممارسة</strong> المستمرة</p>
    <ul>
        <li>HTML & CSS</li>
        <li>JavaScript</li>
        <li>Python</li>
    </ul>
</body>
</html>`,
    expectedOutput: "صفحة تحتوي على عناوين وفقرة وقائمة",
    hints: [
      "استخدم <h1> و <h2> للعناوين",
      "استخدم <strong> للنص المهم",
      "استخدم <ul> و <li> للقائمة"
    ],
    xpReward: 20,
    difficulty: "مبتدئ"
  },

  {
    id: 3,
    title: "الروابط والصور في HTML",
    level: 1,
    category: "HTML & CSS",
    description: "تعلم كيفية إضافة الروابط والصور لصفحات الويب",
    mentor: {
      name: "ويبي",
      avatar: "🌐",
      message: "الآن سنجعل صفحاتنا أكثر تفاعلاً بإضافة الروابط والصور!"
    },
    theory: {
      title: "الروابط والصور",
      content: `
**الروابط (Links):**
- <a href="URL">نص الرابط</a>
- href يحدد وجهة الرابط
- target="_blank" لفتح في تبويب جديد

**الصور (Images):**
- <img src="مسار_الصورة" alt="وصف_الصورة">
- src يحدد مسار الصورة
- alt وصف للصورة (مهم للوصولية)

**مثال:**
\`\`\`html
<a href="https://www.google.com" target="_blank">زيارة جوجل</a>
<img src="logo.png" alt="شعار الموقع" width="200">
\`\`\`
      `
    },
    initialCode: `<!DOCTYPE html>
<html lang="ar">
<head>
    <meta charset="UTF-8">
    <title>الروابط والصور</title>
</head>
<body>
    <h1>موقعي الشخصي</h1>
    
    <!-- أضف صورة شخصية (استخدم أي رابط صورة من الإنترنت) -->
    
    <!-- أضف فقرة تعريفية -->
    <p>مرحباً، أنا مطور ويب مبتدئ</p>
    
    <!-- أضف رابط لموقع GitHub -->
    
    <!-- أضف رابط لموقع LinkedIn -->
    
</body>
</html>`,
    solution: `<!DOCTYPE html>
<html lang="ar">
<head>
    <meta charset="UTF-8">
    <title>الروابط والصور</title>
</head>
<body>
    <h1>موقعي الشخصي</h1>
    
    <img src="https://via.placeholder.com/150" alt="صورة شخصية" width="150">
    
    <p>مرحباً، أنا مطور ويب مبتدئ</p>
    
    <a href="https://github.com" target="_blank">GitHub</a>
    <br>
    <a href="https://linkedin.com" target="_blank">LinkedIn</a>
    
</body>
</html>`,
    expectedOutput: "صفحة تحتوي على صورة وروابط",
    hints: [
      "استخدم <img> للصورة مع src و alt",
      "استخدم <a> للروابط مع href",
      "أضف target=\"_blank\" لفتح في تبويب جديد"
    ],
    xpReward: 25,
    difficulty: "مبتدئ"
  },

  {
    id: 4,
    title: "مقدمة في CSS - التنسيق الأساسي",
    level: 1,
    category: "HTML & CSS",
    description: "تعلم أساسيات CSS لتنسيق وتجميل صفحات الويب",
    mentor: {
      name: "ستايلي",
      avatar: "🎨",
      message: "مرحباً! أنا ستايلي، خبير التصميم. سنجعل صفحاتك جميلة ومميزة!"
    },
    theory: {
      title: "ما هو CSS؟",
      content: `
CSS (Cascading Style Sheets) يستخدم لتنسيق وتجميل صفحات HTML.

**طرق إضافة CSS:**
1. Inline: style="color: red;"
2. Internal: <style> في <head>
3. External: ملف .css منفصل

**الخصائص الأساسية:**
- color: لون النص
- background-color: لون الخلفية
- font-size: حجم الخط
- text-align: محاذاة النص

**مثال:**
\`\`\`css
h1 {
    color: blue;
    text-align: center;
    font-size: 24px;
}

p {
    color: gray;
    background-color: lightblue;
}
\`\`\`
      `
    },
    initialCode: `<!DOCTYPE html>
<html lang="ar">
<head>
    <meta charset="UTF-8">
    <title>CSS الأساسي</title>
    <style>
        /* اكتب CSS هنا */
        /* اجعل العنوان الرئيسي أزرق ووسط الصفحة */
        
        /* اجعل الفقرة رمادية مع خلفية صفراء فاتحة */
        
    </style>
</head>
<body>
    <h1>مرحباً بـ CSS</h1>
    <p>هذا النص سيكون منسقاً بـ CSS</p>
</body>
</html>`,
    solution: `<!DOCTYPE html>
<html lang="ar">
<head>
    <meta charset="UTF-8">
    <title>CSS الأساسي</title>
    <style>
        h1 {
            color: blue;
            text-align: center;
        }
        
        p {
            color: gray;
            background-color: lightyellow;
            padding: 10px;
        }
    </style>
</head>
<body>
    <h1>مرحباً بـ CSS</h1>
    <p>هذا النص سيكون منسقاً بـ CSS</p>
</body>
</html>`,
    expectedOutput: "صفحة منسقة بـ CSS مع ألوان وتنسيق",
    hints: [
      "استخدم color للون النص",
      "استخدم text-align: center للوسط",
      "استخدم background-color للون الخلفية"
    ],
    xpReward: 30,
    difficulty: "مبتدئ"
  },

  // ==========================================
  // ⚡ JavaScript - المستوى الثاني (10 دروس)
  // ==========================================

  {
    id: 5,
    title: "مرحباً بالجافا سكريبت",
    level: 2,
    category: "JavaScript",
    description: "تعلم كيفية كتابة أول كود JavaScript وطباعة النصوص",
    mentor: {
      name: "جافي",
      avatar: "⚡",
      message: "مرحباً! أنا جافي، خبير JavaScript. سنتعلم معاً لغة الويب الأقوى!"
    },
    theory: {
      title: "ما هو JavaScript؟",
      content: `
JavaScript هي لغة برمجة تجعل صفحات الويب تفاعلية وديناميكية.

**console.log():**
- تستخدم لطباعة النصوص والقيم
- مفيدة في تتبع الأخطاء (Debugging)
- تظهر النتائج في وحدة التحكم

**أنواع البيانات الأساسية:**
- String: النصوص "مرحباً"
- Number: الأرقام 42
- Boolean: true أو false

**مثال:**
\`\`\`javascript
console.log("مرحباً بالعالم!");
console.log(42);
console.log(true);
\`\`\`
      `
    },
    initialCode: `// اكتب كودك هنا
// استخدم console.log لطباعة "مرحباً بـ JavaScript!"

// اطبع رقمك المفضل

// اطبع true أو false

`,
    solution: `console.log("مرحباً بـ JavaScript!");
console.log(7);
console.log(true);`,
    expectedOutput: "مرحباً بـ JavaScript!\n7\ntrue",
    hints: [
      "استخدم console.log()",
      "ضع النص بين علامتي اقتباس",
      "الأرقام بدون اقتباس"
    ],
    xpReward: 15,
    difficulty: "مبتدئ"
  },

  {
    id: 6,
    title: "المتغيرات في JavaScript",
    level: 2,
    category: "JavaScript",
    description: "تعلم كيفية إنشاء واستخدام المتغيرات لحفظ البيانات",
    mentor: {
      name: "جافي",
      avatar: "⚡",
      message: "المتغيرات هي صناديق لحفظ البيانات. دعنا نتعلم كيفية استخدامها!"
    },
    theory: {
      title: "المتغيرات في JavaScript",
      content: `
المتغيرات تستخدم لحفظ البيانات واستخدامها لاحقاً.

**طرق إنشاء المتغيرات:**
- let: للمتغيرات القابلة للتغيير
- const: للثوابت (غير قابلة للتغيير)
- var: الطريقة القديمة (تجنبها)

**قواعد تسمية المتغيرات:**
- تبدأ بحرف أو _ أو $
- لا تحتوي على مسافات
- حساسة لحالة الأحرف

**مثال:**
\`\`\`javascript
let name = "أحمد";
const age = 25;
let isStudent = true;

console.log(name);
console.log(age);
\`\`\`
      `
    },
    initialCode: `// أنشئ متغير للاسم باستخدام let

// أنشئ ثابت للعمر باستخدام const

// أنشئ متغير منطقي للحالة الدراسية

// اطبع جميع المتغيرات

`,
    solution: `let name = "سارة";
const age = 22;
let isStudent = true;

console.log(name);
console.log(age);
console.log(isStudent);`,
    expectedOutput: "سارة\n22\ntrue",
    hints: [
      "استخدم let للمتغيرات القابلة للتغيير",
      "استخدم const للثوابت",
      "استخدم console.log() لطباعة المتغيرات"
    ],
    xpReward: 20,
    difficulty: "مبتدئ"
  },

  {
    id: 7,
    title: "العمليات الحسابية",
    level: 2,
    category: "JavaScript",
    description: "تعلم العمليات الحسابية الأساسية في JavaScript",
    mentor: {
      name: "جافي",
      avatar: "⚡",
      message: "الآن سنتعلم كيفية إجراء العمليات الحسابية والتلاعب بالأرقام!"
    },
    theory: {
      title: "العمليات الحسابية",
      content: `
JavaScript يدعم جميع العمليات الحسابية الأساسية:

**العمليات الأساسية:**
- + الجمع
- - الطرح  
- * الضرب
- / القسمة
- % باقي القسمة
- ** الأس

**ترتيب العمليات:**
- الأقواس أولاً ()
- الأس **
- الضرب والقسمة * /
- الجمع والطرح + -

**مثال:**
\`\`\`javascript
let a = 10;
let b = 3;
console.log(a + b);  // 13
console.log(a % b);  // 1
console.log(2 ** 3); // 8
\`\`\`
      `
    },
    initialCode: `// أنشئ متغيرين للأرقام
let num1 = 15;
let num2 = 4;

// احسب الجمع واطبعه

// احسب الطرح واطبعه

// احسب الضرب واطبعه

// احسب القسمة واطبعه

// احسب باقي القسمة واطبعه

`,
    solution: `let num1 = 15;
let num2 = 4;

console.log(num1 + num2);  // 19
console.log(num1 - num2);  // 11
console.log(num1 * num2);  // 60
console.log(num1 / num2);  // 3.75
console.log(num1 % num2);  // 3`,
    expectedOutput: "19\n11\n60\n3.75\n3",
    hints: [
      "استخدم + للجمع",
      "استخدم % لباقي القسمة",
      "اطبع كل نتيجة بـ console.log()"
    ],
    xpReward: 25,
    difficulty: "مبتدئ"
  },

  // ==========================================
  // 🐍 Python - المستوى الثالث (8 دروس)
  // ==========================================

  {
    id: 8,
    title: "مرحباً بـ Python",
    level: 3,
    category: "Python",
    description: "تعلم أساسيات Python وكيفية طباعة النصوص",
    mentor: {
      name: "بايثي",
      avatar: "🐍",
      message: "مرحباً! أنا بايثي، خبير Python. Python هي أسهل لغة برمجة للتعلم!"
    },
    theory: {
      title: "ما هو Python؟",
      content: `
Python هي لغة برمجة سهلة وقوية، مناسبة للمبتدئين والخبراء.

**مميزات Python:**
- سهلة التعلم والقراءة
- مجتمع كبير ومكتبات كثيرة
- تستخدم في الذكاء الاصطناعي وتحليل البيانات

**print() function:**
- تستخدم لطباعة النصوص والقيم
- مشابهة لـ console.log() في JavaScript

**مثال:**
\`\`\`python
print("مرحباً بالعالم!")
print(42)
print(True)
\`\`\`
      `
    },
    initialCode: `# اكتب كودك هنا
# استخدم print لطباعة "مرحباً بـ Python!"

# اطبع رقمك المفضل

# اطبع True أو False

`,
    solution: `print("مرحباً بـ Python!")
print(7)
print(True)`,
    expectedOutput: "مرحباً بـ Python!\n7\nTrue",
    hints: [
      "استخدم print()",
      "ضع النص بين علامتي اقتباس",
      "الأرقام بدون اقتباس"
    ],
    xpReward: 15,
    difficulty: "مبتدئ"
  },

  {
    id: 9,
    title: "المتغيرات في Python",
    level: 3,
    category: "Python",
    description: "تعلم كيفية إنشاء واستخدام المتغيرات في Python",
    mentor: {
      name: "بايثي",
      avatar: "🐍",
      message: "في Python، إنشاء المتغيرات أسهل من أي لغة أخرى!"
    },
    theory: {
      title: "المتغيرات في Python",
      content: `
في Python، إنشاء المتغيرات بسيط جداً - لا نحتاج لكلمات مفتاحية مثل let أو const.

**إنشاء المتغيرات:**
- اسم_المتغير = القيمة
- Python يحدد نوع البيانات تلقائياً

**أنواع البيانات:**
- str: النصوص "مرحباً"
- int: الأرقام الصحيحة 42
- float: الأرقام العشرية 3.14
- bool: True أو False

**مثال:**
\`\`\`python
name = "فاطمة"
age = 25
height = 165.5
is_student = True

print(name)
print(age)
\`\`\`
      `
    },
    initialCode: `# أنشئ متغير للاسم

# أنشئ متغير للعمر

# أنشئ متغير للطول (رقم عشري)

# أنشئ متغير منطقي للحالة الدراسية

# اطبع جميع المتغيرات

`,
    solution: `name = "خالد"
age = 28
height = 175.0
is_student = False

print(name)
print(age)
print(height)
print(is_student)`,
    expectedOutput: "خالد\n28\n175.0\nFalse",
    hints: [
      "لا تحتاج let أو const في Python",
      "استخدم print() لطباعة المتغيرات",
      "Python يحدد نوع البيانات تلقائياً"
    ],
    xpReward: 20,
    difficulty: "مبتدئ"
  },

  // ==========================================
  // 🛡️ الأمن السيبراني - المستوى الرابع (8 دروس)
  // ==========================================

  {
    id: 10,
    title: "مقدمة في الأمن السيبراني",
    level: 4,
    category: "Cybersecurity",
    description: "تعلم المفاهيم الأساسية للأمن السيبراني وأهميته",
    mentor: {
      name: "سيكيوري",
      avatar: "🛡️",
      message: "مرحباً! أنا سيكيوري، خبير الأمن السيبراني. سنتعلم كيفية حماية العالم الرقمي!"
    },
    theory: {
      title: "ما هو الأمن السيبراني؟",
      content: `
الأمن السيبراني هو حماية الأنظمة والشبكات والبيانات من الهجمات الرقمية.

**مبادئ الأمن الثلاثة (CIA Triad):**
1. **السرية (Confidentiality)**: حماية البيانات من الوصول غير المصرح
2. **التكامل (Integrity)**: ضمان عدم تعديل البيانات بطريقة غير مصرحة
3. **التوفر (Availability)**: ضمان وصول المستخدمين المصرحين للبيانات

**أنواع التهديدات:**
- البرمجيات الخبيثة (Malware)
- التصيد الاحتيالي (Phishing)
- هجمات الحرمان من الخدمة (DDoS)
- اختراق كلمات المرور

**أهمية الأمن السيبراني:**
- حماية البيانات الشخصية والمالية
- ضمان استمرارية الأعمال
- الحفاظ على الثقة والسمعة
      `
    },
    initialCode: `# تمرين: تقييم أمني بسيط
# أجب على الأسئلة التالية بـ True أو False

# هل كلمة المرور "123456" آمنة؟
weak_password = 

# هل يجب تحديث البرامج بانتظام؟
should_update = 

# هل من الآمن النقر على روابط من رسائل مجهولة؟
click_unknown_links = 

# اطبع إجاباتك
print("كلمة مرور ضعيفة آمنة:", weak_password)
print("يجب تحديث البرامج:", should_update)
print("النقر على روابط مجهولة آمن:", click_unknown_links)`,
    solution: `# تمرين: تقييم أمني بسيط
weak_password = False
should_update = True
click_unknown_links = False

print("كلمة مرور ضعيفة آمنة:", weak_password)
print("يجب تحديث البرامج:", should_update)
print("النقر على روابط مجهولة آمن:", click_unknown_links)`,
    expectedOutput: "كلمة مرور ضعيفة آمنة: False\nيجب تحديث البرامج: True\nالنقر على روابط مجهولة آمن: False",
    hints: [
      "كلمات المرور البسيطة غير آمنة",
      "التحديثات المنتظمة مهمة للأمان",
      "تجنب النقر على روابط مجهولة"
    ],
    xpReward: 25,
    difficulty: "مبتدئ"
  },

  {
    id: 11,
    title: "كلمات المرور الآمنة",
    level: 4,
    category: "Cybersecurity",
    description: "تعلم كيفية إنشاء وإدارة كلمات مرور قوية وآمنة",
    mentor: {
      name: "سيكيوري",
      avatar: "🛡️",
      message: "كلمة المرور هي خط الدفاع الأول! دعنا نتعلم كيفية إنشاء كلمات مرور قوية."
    },
    theory: {
      title: "كلمات المرور الآمنة",
      content: `
كلمة المرور القوية هي أساس الأمان الرقمي.

**خصائص كلمة المرور القوية:**
- طول 12 حرف على الأقل
- تحتوي على أحرف كبيرة وصغيرة
- تحتوي على أرقام ورموز خاصة
- لا تحتوي على معلومات شخصية
- فريدة لكل حساب

**كلمات مرور ضعيفة (تجنبها):**
- 123456, password, qwerty
- تاريخ الميلاد أو الاسم
- كلمات قاموسية بسيطة

**نصائح للأمان:**
- استخدم مدير كلمات المرور
- فعل المصادقة الثنائية (2FA)
- غير كلمات المرور بانتظام
- لا تشارك كلمات المرور مع أحد

**مثال على كلمة مرور قوية:**
MyS3cur3P@ssw0rd2024!
      `
    },
    initialCode: `# تمرين: فحص قوة كلمات المرور
# قيم كلمات المرور التالية (قوية = True, ضعيفة = False)

passwords = [
    "123456",
    "MyS3cur3P@ssw0rd2024!",
    "password",
    "Str0ng!P@ssw0rd#2024"
]

# قيم كل كلمة مرور
password1_strong = 
password2_strong = 
password3_strong = 
password4_strong = 

# اطبع التقييمات
print("كلمة المرور '123456' قوية:", password1_strong)
print("كلمة المرور 'MyS3cur3P@ssw0rd2024!' قوية:", password2_strong)
print("كلمة المرور 'password' قوية:", password3_strong)
print("كلمة المرور 'Str0ng!P@ssw0rd#2024' قوية:", password4_strong)`,
    solution: `passwords = [
    "123456",
    "MyS3cur3P@ssw0rd2024!",
    "password",
    "Str0ng!P@ssw0rd#2024"
]

password1_strong = False
password2_strong = True
password3_strong = False
password4_strong = True

print("كلمة المرور '123456' قوية:", password1_strong)
print("كلمة المرور 'MyS3cur3P@ssw0rd2024!' قوية:", password2_strong)
print("كلمة المرور 'password' قوية:", password3_strong)
print("كلمة المرور 'Str0ng!P@ssw0rd#2024' قوية:", password4_strong)`,
    expectedOutput: "كلمة المرور '123456' قوية: False\nكلمة المرور 'MyS3cur3P@ssw0rd2024!' قوية: True\nكلمة المرور 'password' قوية: False\nكلمة المرور 'Str0ng!P@ssw0rd#2024' قوية: True",
    hints: [
      "كلمات المرور البسيطة مثل 123456 ضعيفة",
      "كلمات المرور الطويلة مع رموز خاصة قوية",
      "تجنب الكلمات القاموسية البسيطة"
    ],
    xpReward: 30,
    difficulty: "مبتدئ"
  },

  // ==========================================
  // 💻 تكنولوجيا المعلومات - المستوى الخامس (8 دروس)
  // ==========================================

  {
    id: 12,
    title: "مكونات الحاسوب الأساسية",
    level: 5,
    category: "IT Fundamentals",
    description: "تعلم المكونات الأساسية للحاسوب ووظائفها",
    mentor: {
      name: "تيكي",
      avatar: "💻",
      message: "مرحباً! أنا تيكي، خبير تكنولوجيا المعلومات. سنتعلم كيف تعمل الحواسيب!"
    },
    theory: {
      title: "مكونات الحاسوب الأساسية",
      content: `
الحاسوب يتكون من مكونات أساسية تعمل معاً لتنفيذ المهام.

**المكونات الأساسية:**

**1. المعالج (CPU - Central Processing Unit):**
- عقل الحاسوب
- ينفذ التعليمات والعمليات الحسابية
- يقاس بالجيجاهرتز (GHz)

**2. الذاكرة (RAM - Random Access Memory):**
- تخزين مؤقت للبيانات والبرامج
- سريعة لكن تفقد البيانات عند إغلاق الجهاز
- تقاس بالجيجابايت (GB)

**3. التخزين (Storage):**
- القرص الصلب (HDD) أو SSD
- تخزين دائم للبيانات والبرامج
- يحتفظ بالبيانات حتى بعد إغلاق الجهاز

**4. اللوحة الأم (Motherboard):**
- تربط جميع المكونات معاً
- تحتوي على منافذ ومقابس المكونات

**5. مزود الطاقة (PSU - Power Supply Unit):**
- يحول الكهرباء لتناسب مكونات الحاسوب
- يقاس بالواط (W)
      `
    },
    initialCode: `# تمرين: معلومات مكونات الحاسوب
# أكمل المعلومات التالية

# معلومات المعالج
cpu_name = "Intel Core i7"
cpu_speed_ghz = 

# معلومات الذاكرة
ram_size_gb = 
ram_type = "DDR4"

# معلومات التخزين
storage_type = "SSD"  # أو "HDD"
storage_size_gb = 

# معلومات مزود الطاقة
psu_wattage = 

# اطبع مواصفات النظام
print("=== مواصفات النظام ===")
print(f"المعالج: {cpu_name} @ {cpu_speed_ghz} GHz")
print(f"الذاكرة: {ram_size_gb} GB {ram_type}")
print(f"التخزين: {storage_size_gb} GB {storage_type}")
print(f"مزود الطاقة: {psu_wattage} واط")`,
    solution: `cpu_name = "Intel Core i7"
cpu_speed_ghz = 3.2

ram_size_gb = 16
ram_type = "DDR4"

storage_type = "SSD"
storage_size_gb = 512

psu_wattage = 650

print("=== مواصفات النظام ===")
print(f"المعالج: {cpu_name} @ {cpu_speed_ghz} GHz")
print(f"الذاكرة: {ram_size_gb} GB {ram_type}")
print(f"التخزين: {storage_size_gb} GB {storage_type}")
print(f"مزود الطاقة: {psu_wattage} واط")`,
    expectedOutput: "=== مواصفات النظام ===\nالمعالج: Intel Core i7 @ 3.2 GHz\nالذاكرة: 16 GB DDR4\nالتخزين: 512 GB SSD\nمزود الطاقة: 650 واط",
    hints: [
      "سرعة المعالج عادة بين 2-4 GHz",
      "الذاكرة الحديثة عادة 8-32 GB",
      "أقراص SSD أسرع من HDD"
    ],
    xpReward: 25,
    difficulty: "مبتدئ"
  },

  {
    id: 13,
    title: "أنظمة التشغيل الأساسية",
    level: 5,
    category: "IT Fundamentals",
    description: "تعلم أنواع أنظمة التشغيل المختلفة ووظائفها",
    mentor: {
      name: "تيكي",
      avatar: "💻",
      message: "نظام التشغيل هو الجسر بين المستخدم والحاسوب. دعنا نتعلم عنه!"
    },
    theory: {
      title: "أنظمة التشغيل",
      content: `
نظام التشغيل (Operating System) هو البرنامج الأساسي الذي يدير موارد الحاسوب.

**وظائف نظام التشغيل:**
- إدارة الذاكرة والمعالج
- إدارة الملفات والمجلدات
- توفير واجهة للمستخدم
- إدارة الأجهزة والبرامج
- توفير الأمان والحماية

**أنظمة التشغيل الشائعة:**

**1. Windows:**
- الأكثر انتشاراً للحواسيب الشخصية
- سهل الاستخدام للمبتدئين
- يدعم معظم البرامج والألعاب

**2. macOS:**
- نظام Apple للحواسيب
- مشهور بالتصميم والأداء
- مفضل للمصممين والمطورين

**3. Linux:**
- مفتوح المصدر ومجاني
- قوي وآمن
- مفضل للخوادم والمطورين

**4. Android/iOS:**
- أنظمة الهواتف الذكية
- مصممة للشاشات اللمسية
      `
    },
    initialCode: `# تمرين: مقارنة أنظمة التشغيل
# أكمل المعلومات التالية

operating_systems = {
    "Windows": {
        "company": "Microsoft",
        "free": False,
        "market_share": 75,  # نسبة مئوية
        "best_for": "الاستخدام العام والألعاب"
    },
    "macOS": {
        "company": "",
        "free": ,
        "market_share": 15,
        "best_for": ""
    },
    "Linux": {
        "company": "",
        "free": ,
        "market_share": 3,
        "best_for": ""
    }
}

# اطبع معلومات الأنظمة
for os_name, info in operating_systems.items():
    print(f"=== {os_name} ===")
    print(f"الشركة: {info['company']}")
    print(f"مجاني: {info['free']}")
    print(f"حصة السوق: {info['market_share']}%")
    print(f"الأفضل لـ: {info['best_for']}")
    print()`,
    solution: `operating_systems = {
    "Windows": {
        "company": "Microsoft",
        "free": False,
        "market_share": 75,
        "best_for": "الاستخدام العام والألعاب"
    },
    "macOS": {
        "company": "Apple",
        "free": False,
        "market_share": 15,
        "best_for": "التصميم والإبداع"
    },
    "Linux": {
        "company": "مجتمع مفتوح المصدر",
        "free": True,
        "market_share": 3,
        "best_for": "الخوادم والبرمجة"
    }
}

for os_name, info in operating_systems.items():
    print(f"=== {os_name} ===")
    print(f"الشركة: {info['company']}")
    print(f"مجاني: {info['free']}")
    print(f"حصة السوق: {info['market_share']}%")
    print(f"الأفضل لـ: {info['best_for']}")
    print()`,
    expectedOutput: "=== Windows ===\nالشركة: Microsoft\nمجاني: False\nحصة السوق: 75%\nالأفضل لـ: الاستخدام العام والألعاب\n\n=== macOS ===\nالشركة: Apple\nمجاني: False\nحصة السوق: 15%\nالأفضل لـ: التصميم والإبداع\n\n=== Linux ===\nالشركة: مجتمع مفتوح المصدر\nمجاني: True\nحصة السوق: 3%\nالأفضل لـ: الخوادم والبرمجة",
    hints: [
      "macOS من شركة Apple",
      "Linux مجاني ومفتوح المصدر",
      "كل نظام له استخدامات مفضلة"
    ],
    xpReward: 30,
    difficulty: "مبتدئ"
  }
];

// الاختبارات الموسعة
export const tests = [
  {
    id: 1,
    title: "اختبار HTML & CSS الأساسي",
    level: 1,
    afterLesson: 4,
    questions: [
      {
        id: 1,
        question: "ما هي العلامة الصحيحة لإنشاء عنوان رئيسي في HTML؟",
        options: [
          "<title>",
          "<h1>",
          "<header>",
          "<head>"
        ],
        correctAnswer: 1,
        explanation: "<h1> تستخدم لإنشاء العنوان الرئيسي في صفحة HTML"
      },
      {
        id: 2,
        question: "أي خاصية CSS تستخدم لتغيير لون النص؟",
        options: [
          "background-color",
          "text-color",
          "color",
          "font-color"
        ],
        correctAnswer: 2,
        explanation: "خاصية color في CSS تستخدم لتغيير لون النص"
      },
      {
        id: 3,
        question: "ما هي العلامة الصحيحة لإضافة صورة في HTML؟",
        options: [
          "<image>",
          "<img>",
          "<picture>",
          "<photo>"
        ],
        correctAnswer: 1,
        explanation: "<img> هي العلامة الصحيحة لإضافة الصور في HTML"
      }
    ],
    xpReward: 50,
    passingScore: 70
  },

  {
    id: 2,
    title: "اختبار JavaScript الأساسي",
    level: 2,
    afterLesson: 7,
    questions: [
      {
        id: 1,
        question: "ما هي الطريقة الصحيحة لطباعة نص في JavaScript؟",
        options: [
          "print('مرحباً')",
          "console.log('مرحباً')",
          "echo('مرحباً')",
          "write('مرحباً')"
        ],
        correctAnswer: 1,
        explanation: "console.log() هي الطريقة الصحيحة لطباعة النصوص في JavaScript"
      },
      {
        id: 2,
        question: "أي من التالي يُستخدم لإنشاء متغير قابل للتغيير؟",
        options: [
          "var",
          "let",
          "const",
          "variable"
        ],
        correctAnswer: 1,
        explanation: "let يُستخدم لإنشاء متغيرات قابلة للتغيير في JavaScript الحديث"
      },
      {
        id: 3,
        question: "ما ناتج العملية 10 % 3؟",
        options: [
          "3",
          "1",
          "0",
          "3.33"
        ],
        correctAnswer: 1,
        explanation: "عملية % تعطي باقي القسمة، وباقي قسمة 10 على 3 هو 1"
      }
    ],
    xpReward: 60,
    passingScore: 70
  },

  {
    id: 3,
    title: "اختبار Python الأساسي",
    level: 3,
    afterLesson: 9,
    questions: [
      {
        id: 1,
        question: "ما هي الطريقة الصحيحة لطباعة نص في Python؟",
        options: [
          "console.log('مرحباً')",
          "print('مرحباً')",
          "echo('مرحباً')",
          "write('مرحباً')"
        ],
        correctAnswer: 1,
        explanation: "print() هي الطريقة الصحيحة لطباعة النصوص في Python"
      },
      {
        id: 2,
        question: "هل تحتاج Python لكلمات مفتاحية مثل let أو const لإنشاء المتغيرات؟",
        options: [
          "نعم، دائماً",
          "لا، غير مطلوبة",
          "أحياناً فقط",
          "فقط للثوابت"
        ],
        correctAnswer: 1,
        explanation: "Python لا تحتاج كلمات مفتاحية لإنشاء المتغيرات، فقط اسم_المتغير = القيمة"
      }
    ],
    xpReward: 50,
    passingScore: 70
  },

  {
    id: 4,
    title: "اختبار الأمن السيبراني الأساسي",
    level: 4,
    afterLesson: 11,
    questions: [
      {
        id: 1,
        question: "ما هي مبادئ الأمن الثلاثة (CIA Triad)؟",
        options: [
          "السرية، التكامل، التوفر",
          "الأمان، الحماية، الخصوصية",
          "التشفير، المصادقة، التخويل",
          "الوقاية، الكشف، الاستجابة"
        ],
        correctAnswer: 0,
        explanation: "CIA Triad يشمل السرية (Confidentiality)، التكامل (Integrity)، والتوفر (Availability)"
      },
      {
        id: 2,
        question: "أي من كلمات المرور التالية أقوى؟",
        options: [
          "123456",
          "password",
          "MyS3cur3P@ssw0rd2024!",
          "qwerty"
        ],
        correctAnswer: 2,
        explanation: "كلمة المرور القوية تحتوي على أحرف كبيرة وصغيرة وأرقام ورموز خاصة وطويلة"
      }
    ],
    xpReward: 60,
    passingScore: 70
  },

  {
    id: 5,
    title: "اختبار تكنولوجيا المعلومات الأساسي",
    level: 5,
    afterLesson: 13,
    questions: [
      {
        id: 1,
        question: "ما هو المكون المسؤول عن تنفيذ العمليات الحسابية في الحاسوب؟",
        options: [
          "الذاكرة (RAM)",
          "المعالج (CPU)",
          "القرص الصلب",
          "اللوحة الأم"
        ],
        correctAnswer: 1,
        explanation: "المعالج (CPU) هو عقل الحاسوب المسؤول عن تنفيذ التعليمات والعمليات الحسابية"
      },
      {
        id: 2,
        question: "أي من أنظمة التشغيل التالية مجاني ومفتوح المصدر؟",
        options: [
          "Windows",
          "macOS",
          "Linux",
          "جميع ما سبق"
        ],
        correctAnswer: 2,
        explanation: "Linux هو نظام تشغيل مجاني ومفتوح المصدر، بينما Windows و macOS تجاريان"
      }
    ],
    xpReward: 50,
    passingScore: 70
  }
];

// الإنجازات الموسعة
export const achievements = [
  {
    id: "first_lesson",
    title: "الخطوة الأولى",
    description: "أكمل أول درس لك",
    icon: "🎯",
    xpReward: 5
  },
  {
    id: "html_master",
    title: "خبير HTML",
    description: "أكمل جميع دروس HTML & CSS",
    icon: "🌐",
    xpReward: 25
  },
  {
    id: "js_beginner",
    title: "مبرمج JavaScript",
    description: "أكمل أول 5 دروس JavaScript",
    icon: "⚡",
    xpReward: 30
  },
  {
    id: "python_starter",
    title: "مطور Python",
    description: "ابدأ رحلتك مع Python",
    icon: "🐍",
    xpReward: 20
  },
  {
    id: "security_aware",
    title: "واعي أمنياً",
    description: "أكمل دروس الأمن السيبراني الأساسية",
    icon: "🛡️",
    xpReward: 35
  },
  {
    id: "it_fundamentals",
    title: "أساسيات تقنية المعلومات",
    description: "تعلم أساسيات الحاسوب وأنظمة التشغيل",
    icon: "💻",
    xpReward: 25
  },
  {
    id: "first_test",
    title: "المختبر الأول",
    description: "اجتز أول اختبار لك",
    icon: "🧪",
    xpReward: 15
  },
  {
    id: "level_up",
    title: "ارتقاء",
    description: "وصل إلى المستوى الثاني",
    icon: "⬆️",
    xpReward: 20
  },
  {
    id: "multi_track",
    title: "متعدد المسارات",
    description: "جرب دروس من 3 مسارات مختلفة",
    icon: "🎭",
    xpReward: 40
  },
  {
    id: "consistent_learner",
    title: "متعلم منتظم",
    description: "أكمل درس واحد يومياً لمدة أسبوع",
    icon: "📅",
    xpReward: 50
  }
];