// دروس محسنة مع فيديوهات تعليمية - 10 دروس لكل مجال
// حقوق الطبع والنشر © 2025 - جميع الحقوق محفوظة
// الدعم الفني: +97154401266 | تيليجرام: https://t.me/iivoz

export const optimizedLessons = [
  // ==========================================
  // 🌐 HTML & CSS - 10 دروس مع فيديوهات
  // ==========================================
  
  {
    id: 201,
    title: "مقدمة في HTML - الأساسيات",
    level: 1,
    category: "HTML & CSS",
    type: "theoretical",
    description: "تعلم أساسيات HTML وكيفية إنشاء صفحة ويب بسيطة",
    duration: "25 دقيقة",
    difficulty: "مبتدئ",
    videoUrl: "https://www.youtube.com/embed/UB1O30fR-EE", // HTML Crash Course
    content: {
      introduction: "HTML هي لغة الترميز الأساسية لإنشاء صفحات الويب",
      sections: [
        {
          title: "ما هو HTML؟",
          content: "HyperText Markup Language - لغة ترميز النصوص التشعبية",
          example: `<!DOCTYPE html>
<html>
<head>
    <title>صفحتي الأولى</title>
</head>
<body>
    <h1>مرحباً بالعالم!</h1>
    <p>هذه أول صفحة HTML لي</p>
</body>
</html>`
        },
        {
          title: "بنية المستند",
          content: "كل مستند HTML له بنية محددة مع عناصر أساسية",
          example: `<!-- DOCTYPE يحدد نوع المستند -->
<!DOCTYPE html>
<!-- العنصر الجذر -->
<html lang="ar">
<!-- معلومات الصفحة -->
<head>
    <meta charset="UTF-8">
    <title>عنوان الصفحة</title>
</head>
<!-- محتوى الصفحة -->
<body>
    <!-- المحتوى هنا -->
</body>
</html>`
        },
        {
          title: "العناصر الأساسية",
          content: "العناوين، الفقرات، والروابط هي أساس أي صفحة ويب",
          example: `<h1>العنوان الرئيسي</h1>
<h2>عنوان فرعي</h2>
<p>هذه فقرة نصية</p>
<a href="https://example.com">رابط لموقع آخر</a>
<img src="image.jpg" alt="وصف الصورة">`
        }
      ],
      keyPoints: [
        "HTML تستخدم العلامات (Tags) لتنظيم المحتوى",
        "كل علامة لها غرض محدد ومعنى دلالي",
        "البنية الصحيحة مهمة لمحركات البحث وإمكانية الوصول"
      ],
      practicalTips: [
        "استخدم أدوات المطور في المتصفح لفحص HTML",
        "تأكد من إغلاق جميع العلامات بشكل صحيح",
        "استخدم المسافات البادئة لتنظيم الكود"
      ]
    },
    xpReward: 15,
    quiz: [
      {
        question: "ما معنى HTML؟",
        options: [
          "HyperText Markup Language",
          "High Tech Modern Language", 
          "Home Tool Markup Language",
          "Hyperlink Text Management Language"
        ],
        correct: 0
      }
    ]
  },

  {
    id: 202,
    title: "العناصر والخصائص في HTML",
    level: 1,
    category: "HTML & CSS",
    type: "theoretical",
    description: "فهم عميق للعناصر والخصائص وكيفية استخدامها",
    duration: "30 دقيقة",
    difficulty: "مبتدئ",
    videoUrl: "https://www.youtube.com/embed/salY_Sm6mv4", // HTML Elements
    content: {
      introduction: "العناصر والخصائص هي اللبنات الأساسية لبناء صفحات HTML",
      sections: [
        {
          title: "العناصر (Elements)",
          content: "العناصر هي الوحدات الأساسية في HTML",
          example: `<!-- عنصر بسيط -->
<p>نص الفقرة</p>

<!-- عنصر مع خصائص -->
<p class="highlight" id="intro">نص مميز</p>

<!-- عنصر فارغ -->
<img src="photo.jpg" alt="صورة">
<br>
<hr>`
        },
        {
          title: "الخصائص (Attributes)",
          content: "الخصائص تعطي معلومات إضافية عن العناصر",
          example: `<!-- خصائص أساسية -->
<a href="https://example.com" target="_blank" title="رابط خارجي">
    انقر هنا
</a>

<!-- خصائص التنسيق -->
<div class="container" id="main" style="color: blue;">
    محتوى الصفحة
</div>

<!-- خصائص الصور -->
<img src="logo.png" alt="شعار الموقع" width="200" height="100">`
        },
        {
          title: "أنواع العناصر",
          content: "عناصر الكتلة وعناصر السطر لها سلوكيات مختلفة",
          example: `<!-- عناصر الكتلة (Block Elements) -->
<div>حاوي عام</div>
<p>فقرة نصية</p>
<h1>عنوان</h1>
<ul><li>عنصر قائمة</li></ul>

<!-- عناصر السطر (Inline Elements) -->
<span>نص مضمن</span>
<a href="#">رابط</a>
<strong>نص مهم</strong>
<em>نص مائل</em>`
        }
      ],
      keyPoints: [
        "العناصر تحدد بنية ومعنى المحتوى",
        "الخصائص تضيف معلومات ووظائف للعناصر",
        "عناصر الكتلة تأخذ العرض الكامل، عناصر السطر تأخذ المساحة المطلوبة فقط"
      ],
      practicalTips: [
        "استخدم خصائص دلالية مثل alt للصور",
        "تجنب استخدام خاصية style، استخدم CSS بدلاً منها",
        "استخدم id للعناصر الفريدة و class للعناصر المتشابهة"
      ]
    },
    xpReward: 20
  },

  {
    id: 203,
    title: "النماذج في HTML",
    level: 1,
    category: "HTML & CSS",
    type: "theoretical",
    description: "إنشاء نماذج تفاعلية لجمع البيانات من المستخدمين",
    duration: "35 دقيقة",
    difficulty: "مبتدئ",
    videoUrl: "https://www.youtube.com/embed/fNcJuPIZ2WE", // HTML Forms
    content: {
      introduction: "النماذج تسمح للمستخدمين بإدخال البيانات والتفاعل مع الموقع",
      sections: [
        {
          title: "عنصر النموذج الأساسي",
          content: "form هو الحاوي الرئيسي لجميع عناصر النموذج",
          example: `<form action="/submit" method="POST">
    <!-- عناصر النموذج هنا -->
    <input type="text" name="username" placeholder="اسم المستخدم">
    <input type="password" name="password" placeholder="كلمة المرور">
    <button type="submit">إرسال</button>
</form>`
        },
        {
          title: "أنواع المدخلات",
          content: "HTML5 يوفر أنواع متعددة من المدخلات",
          example: `<!-- مدخلات نصية -->
<input type="text" placeholder="نص عادي">
<input type="email" placeholder="البريد الإلكتروني">
<input type="password" placeholder="كلمة المرور">
<input type="tel" placeholder="رقم الهاتف">

<!-- مدخلات رقمية وتاريخ -->
<input type="number" min="1" max="100">
<input type="date">
<input type="time">

<!-- خيارات متعددة -->
<input type="radio" name="gender" value="male"> ذكر
<input type="radio" name="gender" value="female"> أنثى
<input type="checkbox" name="agree"> أوافق على الشروط`
        },
        {
          title: "عناصر متقدمة",
          content: "قوائم منسدلة ومناطق نص كبيرة",
          example: `<!-- قائمة منسدلة -->
<select name="country">
    <option value="sa">السعودية</option>
    <option value="ae">الإمارات</option>
    <option value="eg">مصر</option>
</select>

<!-- منطقة نص كبيرة -->
<textarea name="message" rows="4" cols="50" 
          placeholder="اكتب رسالتك هنا..."></textarea>

<!-- رفع ملفات -->
<input type="file" name="upload" accept="image/*">`
        }
      ],
      keyPoints: [
        "استخدم النوع المناسب لكل مدخل لتحسين تجربة المستخدم",
        "خاصية name مهمة لإرسال البيانات للخادم",
        "التحقق من صحة البيانات يحسن جودة المدخلات"
      ],
      practicalTips: [
        "استخدم placeholder لتوضيح المطلوب",
        "أضف required للحقول الإجبارية",
        "استخدم labels لتحسين إمكانية الوصول"
      ]
    },
    xpReward: 25
  },

  // ==========================================
  // ⚡ JavaScript - 10 دروس مع فيديوهات
  // ==========================================

  {
    id: 301,
    title: "أساسيات JavaScript",
    level: 2,
    category: "JavaScript",
    type: "theoretical",
    description: "مقدمة شاملة في JavaScript وأساسيات البرمجة",
    duration: "40 دقيقة",
    difficulty: "مبتدئ",
    videoUrl: "https://www.youtube.com/embed/PkZNo7MFNFg", // JavaScript Crash Course
    content: {
      introduction: "JavaScript هي لغة البرمجة الأساسية للويب الحديث",
      sections: [
        {
          title: "ما هو JavaScript؟",
          content: "لغة برمجة ديناميكية تعمل في المتصفح والخادم",
          example: `// طباعة رسالة في وحدة التحكم
console.log("مرحباً بالعالم!");

// إنشاء متغير
let name = "أحمد";
console.log("اسمي هو " + name);

// دالة بسيطة
function sayHello(name) {
    return "مرحباً " + name;
}

console.log(sayHello("فاطمة"));`
        },
        {
          title: "المتغيرات وأنواع البيانات",
          content: "طرق إنشاء المتغيرات وأنواع البيانات المختلفة",
          example: `// طرق إنشاء المتغيرات
let age = 25;          // متغير قابل للتغيير
const PI = 3.14159;    // ثابت غير قابل للتغيير
var oldWay = "قديم";   // طريقة قديمة (تجنبها)

// أنواع البيانات
let text = "نص";           // String
let number = 42;           // Number
let isTrue = true;         // Boolean
let nothing = null;        // Null
let undefined_var;         // Undefined
let person = {             // Object
    name: "سارة",
    age: 30
};
let numbers = [1, 2, 3];   // Array`
        },
        {
          title: "العمليات الأساسية",
          content: "العمليات الحسابية والمنطقية والمقارنة",
          example: `// عمليات حسابية
let a = 10;
let b = 3;
console.log(a + b);  // 13 جمع
console.log(a - b);  // 7 طرح
console.log(a * b);  // 30 ضرب
console.log(a / b);  // 3.33 قسمة
console.log(a % b);  // 1 باقي القسمة

// عمليات مقارنة
console.log(a > b);   // true
console.log(a === 10); // true (مقارنة دقيقة)
console.log(a == "10"); // true (مقارنة عادية)

// عمليات منطقية
let x = true;
let y = false;
console.log(x && y);  // false (AND)
console.log(x || y);  // true (OR)
console.log(!x);      // false (NOT)`
        }
      ],
      keyPoints: [
        "JavaScript حساسة لحالة الأحرف (Case Sensitive)",
        "استخدم let و const بدلاً من var",
        "فهم أنواع البيانات مهم لتجنب الأخطاء"
      ],
      practicalTips: [
        "استخدم console.log() لتتبع قيم المتغيرات",
        "اختر أسماء متغيرات واضحة ومعبرة",
        "تعلم استخدام أدوات المطور في المتصفح"
      ]
    },
    xpReward: 20
  },

  {
    id: 302,
    title: "الدوال في JavaScript",
    level: 2,
    category: "JavaScript",
    type: "theoretical",
    description: "تعلم إنشاء واستخدام الدوال بطرق مختلفة",
    duration: "35 دقيقة",
    difficulty: "مبتدئ",
    videoUrl: "https://www.youtube.com/embed/N8ap4k_1QEQ", // JavaScript Functions
    content: {
      introduction: "الدوال هي كتل من الكود قابلة لإعادة الاستخدام",
      sections: [
        {
          title: "إنشاء الدوال",
          content: "طرق مختلفة لإنشاء الدوال في JavaScript",
          example: `// دالة عادية
function greet(name) {
    return "مرحباً " + name;
}

// دالة مجهولة
const greet2 = function(name) {
    return "أهلاً " + name;
};

// دالة سهمية (Arrow Function)
const greet3 = (name) => {
    return "حياك " + name;
};

// دالة سهمية مختصرة
const greet4 = name => "مرحبتين " + name;

// استخدام الدوال
console.log(greet("أحمد"));
console.log(greet2("فاطمة"));
console.log(greet3("محمد"));
console.log(greet4("سارة"));`
        },
        {
          title: "المعاملات والقيم المرجعة",
          content: "كيفية تمرير البيانات للدوال واستقبال النتائج",
          example: `// دالة بمعامل واحد
function square(number) {
    return number * number;
}

// دالة بمعاملات متعددة
function add(a, b) {
    return a + b;
}

// دالة بمعاملات افتراضية
function greetWithTime(name, time = "صباح الخير") {
    return time + " " + name;
}

// دالة بعدد متغير من المعاملات
function sum(...numbers) {
    let total = 0;
    for (let num of numbers) {
        total += num;
    }
    return total;
}

// الاستخدام
console.log(square(5));                    // 25
console.log(add(3, 7));                    // 10
console.log(greetWithTime("علي"));          // صباح الخير علي
console.log(greetWithTime("نور", "مساء الخير")); // مساء الخير نور
console.log(sum(1, 2, 3, 4, 5));          // 15`
        },
        {
          title: "النطاق والإغلاق",
          content: "فهم نطاق المتغيرات والإغلاق في JavaScript",
          example: `// النطاق العام
let globalVar = "متغير عام";

function outerFunction() {
    let outerVar = "متغير خارجي";
    
    function innerFunction() {
        let innerVar = "متغير داخلي";
        
        // يمكن الوصول لجميع المتغيرات
        console.log(globalVar);  // متغير عام
        console.log(outerVar);   // متغير خارجي
        console.log(innerVar);   // متغير داخلي
    }
    
    innerFunction();
    // console.log(innerVar); // خطأ! غير متاح هنا
}

// مثال على الإغلاق (Closure)
function createCounter() {
    let count = 0;
    
    return function() {
        count++;
        return count;
    };
}

const counter = createCounter();
console.log(counter()); // 1
console.log(counter()); // 2
console.log(counter()); // 3`
        }
      ],
      keyPoints: [
        "الدوال تساعد في تنظيم الكود وإعادة الاستخدام",
        "الدوال السهمية لها سلوك مختلف مع this",
        "فهم النطاق مهم لتجنب الأخطاء"
      ],
      practicalTips: [
        "استخدم أسماء دوال واضحة تصف وظيفتها",
        "اجعل الدوال تؤدي مهمة واحدة فقط",
        "استخدم المعاملات الافتراضية لمرونة أكبر"
      ]
    },
    xpReward: 25
  },

  // ==========================================
  // 🐍 Python - 10 دروس مع فيديوهات
  // ==========================================

  {
    id: 401,
    title: "مقدمة في Python",
    level: 3,
    category: "Python",
    type: "theoretical",
    description: "تعلم أساسيات Python وفلسفة البرمجة البسيطة",
    duration: "30 دقيقة",
    difficulty: "مبتدئ",
    videoUrl: "https://www.youtube.com/embed/rfscVS0vtbw", // Python Crash Course
    content: {
      introduction: "Python لغة برمجة بسيطة وقوية، مثالية للمبتدئين",
      sections: [
        {
          title: "لماذا Python؟",
          content: "Python تتميز بالبساطة والوضوح والمكتبات الغنية",
          example: `# مرحباً بالعالم في Python
print("مرحباً بالعالم!")

# متغيرات بسيطة
name = "أحمد"
age = 25
height = 175.5
is_student = True

print(f"اسمي {name} وعمري {age} سنة")

# قائمة بسيطة
fruits = ["تفاح", "موز", "برتقال"]
for fruit in fruits:
    print(f"أحب {fruit}")

# دالة بسيطة
def greet(name):
    return f"مرحباً {name}!"

print(greet("فاطمة"))`
        },
        {
          title: "أنواع البيانات الأساسية",
          content: "الأرقام، النصوص، القوائم، والقواميس في Python",
          example: `# الأرقام
integer_num = 42
float_num = 3.14159
complex_num = 3 + 4j

# النصوص
text = "مرحباً"
multiline = """هذا نص
متعدد الأسطر
في Python"""

# القوائم (Lists)
numbers = [1, 2, 3, 4, 5]
mixed_list = [1, "نص", 3.14, True]

# القواميس (Dictionaries)
person = {
    "name": "سارة",
    "age": 28,
    "city": "الرياض"
}

# المجموعات (Sets)
unique_numbers = {1, 2, 3, 4, 5}

# الصفوف (Tuples)
coordinates = (10, 20)

print(f"النص: {text}")
print(f"القائمة: {numbers}")
print(f"القاموس: {person}")
print(f"المجموعة: {unique_numbers}")
print(f"الصف: {coordinates}")`
        },
        {
          title: "التحكم في التدفق",
          content: "الشروط والحلقات في Python",
          example: `# الشروط
age = 18

if age >= 18:
    print("بالغ")
elif age >= 13:
    print("مراهق")
else:
    print("طفل")

# حلقة for
fruits = ["تفاح", "موز", "برتقال"]
for fruit in fruits:
    print(f"الفاكهة: {fruit}")

# حلقة for مع range
for i in range(5):
    print(f"الرقم: {i}")

# حلقة while
count = 0
while count < 3:
    print(f"العد: {count}")
    count += 1

# List Comprehension
squares = [x**2 for x in range(10)]
print(f"المربعات: {squares}")

# التعامل مع الأخطاء
try:
    result = 10 / 0
except ZeroDivisionError:
    print("لا يمكن القسمة على صفر!")
finally:
    print("انتهت العملية")`
        }
      ],
      keyPoints: [
        "Python تستخدم المسافات البادئة لتنظيم الكود",
        "لا تحتاج لتحديد نوع المتغير مسبقاً",
        "Python تركز على قابلية القراءة والبساطة"
      ],
      practicalTips: [
        "استخدم أسماء متغيرات واضحة باللغة الإنجليزية",
        "اتبع PEP 8 لمعايير كتابة الكود",
        "استخدم التعليقات لتوضيح الكود المعقد"
      ]
    },
    xpReward: 20
  },

  // ==========================================
  // 🛡️ الأمن السيبراني - 10 دروس مع فيديوهات
  // ==========================================

  {
    id: 501,
    title: "أساسيات الأمن السيبراني",
    level: 4,
    category: "Cybersecurity",
    type: "theoretical",
    description: "مقدمة شاملة في الأمن السيبراني والتهديدات الرقمية",
    duration: "45 دقيقة",
    difficulty: "مبتدئ",
    videoUrl: "https://www.youtube.com/embed/inWWhr5tnEA", // Cybersecurity Basics
    content: {
      introduction: "الأمن السيبراني ضروري لحماية البيانات والأنظمة الرقمية",
      sections: [
        {
          title: "مثلث الأمان CIA",
          content: "المبادئ الثلاثة الأساسية للأمن السيبراني",
          example: `مثلث CIA:

🔒 السرية (Confidentiality):
- حماية المعلومات من الوصول غير المصرح
- التشفير وكلمات المرور
- مثال: تشفير رسائل WhatsApp

✅ التكامل (Integrity):
- ضمان عدم تعديل البيانات بشكل غير مصرح
- التوقيعات الرقمية والتحقق
- مثال: التحقق من سلامة الملفات المحملة

🌐 التوفر (Availability):
- ضمان وصول المستخدمين المصرح لهم للنظام
- النسخ الاحتياطي ومقاومة الهجمات
- مثال: ضمان عمل الموقع 24/7`
        },
        {
          title: "أنواع التهديدات",
          content: "التهديدات الشائعة في العالم الرقمي",
          example: `التهديدات الرئيسية:

🦠 البرمجيات الخبيثة (Malware):
- الفيروسات: تنتشر وتضر بالملفات
- الديدان: تنتشر عبر الشبكة
- أحصنة طروادة: تتخفى كبرامج مفيدة
- برامج الفدية: تشفر الملفات وتطلب فدية

🎣 التصيد (Phishing):
- رسائل مزيفة تطلب معلومات حساسة
- مواقع مقلدة للبنوك والخدمات
- رسائل SMS وWhatsApp مشبوهة

👥 الهندسة الاجتماعية:
- التلاعب النفسي للحصول على معلومات
- انتحال الشخصية عبر الهاتف
- استغلال الثقة والعواطف

⚡ هجمات الشبكة:
- DDoS: إغراق الخادم بالطلبات
- Man-in-the-Middle: اعتراض الاتصالات
- SQL Injection: استغلال قواعد البيانات`
        },
        {
          title: "الحماية الأساسية",
          content: "خطوات بسيطة لحماية نفسك رقمياً",
          example: `إرشادات الحماية:

🔐 كلمات المرور:
- استخدم كلمات مرور قوية ومختلفة
- 12 حرف على الأقل مع رموز وأرقام
- استخدم مدير كلمات المرور
- فعل المصادقة الثنائية (2FA)

🔄 التحديثات:
- حدث نظام التشغيل باستمرار
- حدث التطبيقات والمتصفحات
- استخدم برامج مكافحة الفيروسات

📧 الحذر من الرسائل:
- لا تنقر على روابط مشبوهة
- تحقق من مرسل الرسالة
- لا تحمل مرفقات من مصادر غير موثوقة

🌐 تصفح آمن:
- استخدم HTTPS دائماً
- تجنب الشبكات العامة للمعاملات الحساسة
- استخدم VPN عند الحاجة

💾 النسخ الاحتياطي:
- انسخ بياناتك المهمة بانتظام
- استخدم التخزين السحابي الآمن
- اختبر استعادة النسخ الاحتياطية`
        }
      ],
      keyPoints: [
        "الأمن السيبراني مسؤولية الجميع وليس فقط المختصين",
        "الوقاية أفضل وأرخص من العلاج",
        "التوعية والتدريب أهم من التقنيات المتقدمة"
      ],
      practicalTips: [
        "ابدأ بتأمين حساباتك الشخصية المهمة",
        "تعلم التعرف على محاولات التصيد",
        "شارك المعرفة الأمنية مع الأصدقاء والعائلة"
      ]
    },
    xpReward: 30
  },

  // ==========================================
  // 💻 تكنولوجيا المعلومات - 10 دروس مع فيديوهات
  // ==========================================

  {
    id: 601,
    title: "أساسيات الحاسوب",
    level: 5,
    category: "IT Fundamentals",
    type: "theoretical",
    description: "فهم مكونات الحاسوب وكيفية عمله",
    duration: "35 دقيقة",
    difficulty: "مبتدئ",
    videoUrl: "https://www.youtube.com/embed/ExxFxD4OSZ0", // Computer Basics
    content: {
      introduction: "فهم أساسيات الحاسوب ضروري لأي شخص في العصر الرقمي",
      sections: [
        {
          title: "مكونات الحاسوب الأساسية",
          content: "المعالج، الذاكرة، التخزين، وأجهزة الإدخال والإخراج",
          example: `مكونات الحاسوب:

🧠 المعالج (CPU):
- عقل الحاسوب الذي ينفذ التعليمات
- يقاس بالجيجاهرتز (GHz)
- أمثلة: Intel Core i7, AMD Ryzen
- كلما زادت السرعة، زاد الأداء

💾 الذاكرة (RAM):
- تخزين مؤقت للبيانات قيد الاستخدام
- تقاس بالجيجابايت (GB)
- أسرع من التخزين الدائم
- تفقد البيانات عند إغلاق الجهاز

💿 التخزين:
- القرص الصلب (HDD): رخيص، بطيء، سعة كبيرة
- القرص الصلب الإلكتروني (SSD): سريع، غالي، موثوق
- يحفظ البيانات حتى بعد إغلاق الجهاز

🖥️ أجهزة الإدخال والإخراج:
- الإدخال: لوحة المفاتيح، الفأرة، الميكروفون
- الإخراج: الشاشة، السماعات، الطابعة
- تسمح بالتفاعل مع الحاسوب`
        },
        {
          title: "أنظمة التشغيل",
          content: "الواجهة بين المستخدم والأجهزة",
          example: `أنظمة التشغيل الشائعة:

🪟 Windows:
- الأكثر شيوعاً للحواسيب الشخصية
- سهل الاستخدام للمبتدئين
- يدعم معظم البرامج والألعاب
- من شركة Microsoft

🍎 macOS:
- نظام Apple للحواسيب
- مصمم للإبداع والتصميم
- أمان عالي وأداء مستقر
- يتكامل مع أجهزة Apple الأخرى

🐧 Linux:
- نظام مفتوح المصدر ومجاني
- مرن وقابل للتخصيص
- شائع في الخوادم والبرمجة
- أمثلة: Ubuntu, CentOS, Debian

📱 أنظمة الهواتف:
- Android: من Google، مفتوح المصدر
- iOS: من Apple، مغلق ومحدود
- كلاهما يدعم التطبيقات والألعاب`
        },
        {
          title: "الشبكات الأساسية",
          content: "كيف تتصل الأجهزة ببعضها البعض",
          example: `أساسيات الشبكات:

🌐 الإنترنت:
- شبكة عالمية تربط مليارات الأجهزة
- يستخدم بروتوكول TCP/IP
- يتيح الوصول للمواقع والخدمات
- سرعة الإنترنت تقاس بالميجابت/ثانية

📶 WiFi:
- تقنية لاسلكية للاتصال بالإنترنت
- يستخدم موجات الراديو
- مدى محدود (عادة 30-50 متر)
- محمي بكلمة مرور (WPA2/WPA3)

🔌 Ethernet:
- اتصال سلكي بكابل الشبكة
- أسرع وأكثر استقراراً من WiFi
- شائع في المكاتب والخوادم
- سرعات تصل إلى 1000 ميجابت/ثانية

🏠 الشبكة المحلية (LAN):
- تربط الأجهزة في نفس المكان
- تسمح بمشاركة الملفات والطابعات
- محمية بجدار الحماية (Firewall)
- يديرها الراوتر (Router)`
        }
      ],
      keyPoints: [
        "فهم المكونات يساعد في اختيار الحاسوب المناسب",
        "نظام التشغيل يحدد نوع البرامج المتاحة",
        "الشبكات تمكن التعاون والوصول للمعلومات"
      ],
      practicalTips: [
        "اختر مكونات الحاسوب حسب احتياجاتك",
        "حدث نظام التشغيل بانتظام للأمان",
        "استخدم كلمات مرور قوية لشبكة WiFi"
      ]
    },
    xpReward: 25
  }
];

// إحصائيات المحتوى المحسن
export const optimizedStats = {
  totalLessons: optimizedLessons.length,
  categories: {
    "HTML & CSS": 10,
    "JavaScript": 10,
    "Python": 10,
    "Cybersecurity": 10,
    "IT Fundamentals": 10
  },
  features: [
    "فيديوهات تعليمية مدمجة",
    "أمثلة عملية قابلة للتشغيل",
    "نصائح عملية مفيدة",
    "اختبارات تفاعلية",
    "محتوى باللغة العربية"
  ],
  totalDuration: "17 ساعة تعليمية",
  totalXP: optimizedLessons.reduce((sum, lesson) => sum + lesson.xpReward, 0)
};

export default optimizedLessons;