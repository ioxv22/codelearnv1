// نظام الاختبارات والمشاريع للأكاديمية الرقمية المتكاملة
// حقوق الطبع والنشر © 2025 - جميع الحقوق محفوظة
// الدعم الفني: +97154401266 | تيليجرام: https://t.me/iivoz

export const assessments = {
  // 🧪 اختبارات نهاية المستوى
  levelTests: {
    // اختبارات البرمجة
    programming: {
      beginner: {
        id: "prog-beginner-test",
        title: "اختبار البرمجة - المستوى المبتدئ",
        description: "اختبار شامل لأساسيات HTML, CSS, JavaScript",
        duration: 90, // دقيقة
        passingScore: 70,
        totalQuestions: 30,
        sections: [
          {
            name: "HTML الأساسي",
            questions: 10,
            topics: ["العلامات الأساسية", "الهيكل", "النماذج", "الجداول"]
          },
          {
            name: "CSS التنسيق",
            questions: 10,
            topics: ["المحددات", "الألوان", "التخطيط", "Flexbox"]
          },
          {
            name: "JavaScript الأساسي",
            questions: 10,
            topics: ["المتغيرات", "الدوال", "الأحداث", "DOM"]
          }
        ],
        questions: [
          {
            id: 1,
            type: "multiple-choice",
            category: "HTML",
            difficulty: "easy",
            question: "أي من العلامات التالية تستخدم لإنشاء رابط؟",
            code: null,
            options: [
              "<link>",
              "<a>",
              "<url>",
              "<href>"
            ],
            correct: 1,
            explanation: "علامة <a> مع خاصية href تستخدم لإنشاء الروابط",
            points: 2
          },
          {
            id: 2,
            type: "code-completion",
            category: "CSS",
            difficulty: "medium",
            question: "أكمل الكود التالي لجعل النص في المنتصف:",
            code: `
.center-text {
    text-align: _____;
    margin: 0 _____;
}
            `,
            options: [
              "center, auto",
              "middle, center", 
              "center, center",
              "auto, center"
            ],
            correct: 0,
            explanation: "text-align: center للنص، margin: 0 auto للعنصر",
            points: 3
          },
          {
            id: 3,
            type: "debugging",
            category: "JavaScript",
            difficulty: "medium",
            question: "ما هو الخطأ في الكود التالي؟",
            code: `
function calculateSum(a, b) {
    let sum = a + b
    return sum;
}

let result = calculateSum(5, "10");
console.log(result);
            `,
            options: [
              "نقص فاصلة منقوطة",
              "خطأ في اسم الدالة",
              "جمع رقم مع نص",
              "خطأ في console.log"
            ],
            correct: 2,
            explanation: "جمع رقم (5) مع نص ('10') ينتج '510' بدلاً من 15",
            points: 4
          }
        ]
      },

      intermediate: {
        id: "prog-intermediate-test",
        title: "اختبار البرمجة - المستوى المتوسط",
        description: "اختبار متقدم في React, Node.js, Python, Java",
        duration: 120,
        passingScore: 75,
        totalQuestions: 40,
        sections: [
          {
            name: "React.js",
            questions: 12,
            topics: ["Components", "State", "Props", "Hooks", "Routing"]
          },
          {
            name: "Node.js & APIs",
            questions: 10,
            topics: ["Express", "REST APIs", "Database", "Authentication"]
          },
          {
            name: "Python المتقدم",
            questions: 10,
            topics: ["OOP", "Django", "Flask", "Database ORM"]
          },
          {
            name: "Java & OOP",
            questions: 8,
            topics: ["Classes", "Inheritance", "Polymorphism", "Collections"]
          }
        ]
      },

      advanced: {
        id: "prog-advanced-test", 
        title: "اختبار البرمجة - المستوى المتقدم",
        description: "اختبار خبير في C++, Go, Rust, Architecture",
        duration: 150,
        passingScore: 80,
        totalQuestions: 50
      }
    },

    // اختبارات الأمن السيبراني
    cybersecurity: {
      beginner: {
        id: "cyber-beginner-test",
        title: "اختبار الأمن السيبراني - المستوى المبتدئ",
        description: "اختبار أساسيات الأمن والتهديدات والحماية",
        duration: 100,
        passingScore: 70,
        totalQuestions: 35,
        sections: [
          {
            name: "أساسيات الأمن",
            questions: 12,
            topics: ["CIA Triad", "Risk Management", "Security Policies"]
          },
          {
            name: "التهديدات الشائعة",
            questions: 12,
            topics: ["Malware", "Phishing", "Social Engineering"]
          },
          {
            name: "أمن الشبكات",
            questions: 11,
            topics: ["Firewalls", "VPN", "Network Protocols"]
          }
        ],
        questions: [
          {
            id: 1,
            type: "multiple-choice",
            category: "أساسيات الأمن",
            difficulty: "easy",
            question: "ما هي المبادئ الثلاثة الأساسية للأمن السيبراني؟",
            options: [
              "السرية، التكامل، التوفر",
              "الحماية، الكشف، الاستجابة",
              "المنع، التحليل، التعافي",
              "التشفير، المصادقة، التخويل"
            ],
            correct: 0,
            explanation: "CIA Triad: Confidentiality (السرية), Integrity (التكامل), Availability (التوفر)",
            points: 2
          },
          {
            id: 2,
            type: "scenario",
            category: "التهديدات",
            difficulty: "medium",
            question: "موظف تلقى رسالة بريد إلكتروني تطلب منه النقر على رابط لتحديث كلمة مرور حسابه في الشركة. ما نوع هذا التهديد؟",
            scenario: `
من: it-support@company-security.com
إلى: employee@company.com
الموضوع: تحديث كلمة المرور مطلوب فوراً

عزيزي الموظف،
تم اكتشاف محاولة دخول مشبوهة لحسابك. يرجى النقر على الرابط أدناه لتحديث كلمة مرورك خلال 24 ساعة:
http://company-security-update.suspicious-domain.com

فريق الأمان
            `,
            options: [
              "فيروس حاسوبي",
              "تصيد احتيالي (Phishing)",
              "هجمة رجل في المنتصف",
              "برنامج فدية"
            ],
            correct: 1,
            explanation: "هذا مثال كلاسيكي على التصيد الاحتيالي - رسالة مزيفة تحاول خداع المستخدم للحصول على معلوماته",
            points: 3
          }
        ]
      },

      intermediate: {
        id: "cyber-intermediate-test",
        title: "اختبار الأمن السيبراني - المستوى المتوسط", 
        description: "اختبار متقدم في أمن التطبيقات وتحليل البرمجيات الخبيثة",
        duration: 130,
        passingScore: 75,
        totalQuestions: 45
      },

      advanced: {
        id: "cyber-advanced-test",
        title: "اختبار الأمن السيبراني - المستوى المتقدم",
        description: "اختبار خبير في اختبار الاختراق والفريق الأحمر",
        duration: 180,
        passingScore: 80,
        totalQuestions: 60
      }
    },

    // اختبارات تكنولوجيا المعلومات
    it: {
      beginner: {
        id: "it-beginner-test",
        title: "اختبار تكنولوجيا المعلومات - المستوى المبتدئ",
        description: "اختبار أساسيات الحاسوب والشبكات وأنظمة التشغيل",
        duration: 90,
        passingScore: 70,
        totalQuestions: 30,
        sections: [
          {
            name: "أساسيات الحاسوب",
            questions: 10,
            topics: ["Hardware", "Software", "Performance", "Troubleshooting"]
          },
          {
            name: "أنظمة التشغيل",
            questions: 10,
            topics: ["Windows", "Linux", "File Systems", "User Management"]
          },
          {
            name: "الشبكات الأساسية",
            questions: 10,
            topics: ["TCP/IP", "DNS", "DHCP", "Network Devices"]
          }
        ]
      }
    }
  },

  // 🚀 المشاريع التطبيقية
  projects: {
    // مشاريع البرمجة
    programming: {
      beginner: [
        {
          id: "portfolio-website",
          title: "موقع شخصي تفاعلي",
          description: "بناء موقع شخصي متكامل باستخدام HTML, CSS, JavaScript",
          duration: "2-3 أسابيع",
          difficulty: "مبتدئ",
          technologies: ["HTML5", "CSS3", "JavaScript", "Responsive Design"],
          objectives: [
            "تطبيق مفاهيم HTML الدلالي",
            "استخدام CSS المتقدم والتخطيط المرن",
            "إضافة تفاعل باستخدام JavaScript",
            "جعل الموقع متجاوب لجميع الأجهزة"
          ],
          requirements: {
            functional: [
              "صفحة رئيسية جذابة مع معلومات شخصية",
              "صفحة المهارات مع شريط تقدم تفاعلي",
              "صفحة المشاريع مع معرض صور",
              "صفحة اتصال مع نموذج تفاعلي",
              "قائمة تنقل ثابتة ومتجاوبة"
            ],
            technical: [
              "استخدام CSS Grid و Flexbox",
              "تأثيرات CSS (animations, transitions)",
              "JavaScript للتفاعل والتحقق من النماذج",
              "تحسين الأداء وسرعة التحميل",
              "متوافق مع جميع المتصفحات الحديثة"
            ],
            design: [
              "تصميم حديث وجذاب",
              "نظام ألوان متناسق",
              "خطوط واضحة ومقروءة",
              "صور عالية الجودة ومحسنة",
              "تجربة مستخدم سلسة"
            ]
          },
          deliverables: [
            "الكود المصدري منظم ومعلق",
            "ملف README مع تعليمات التشغيل",
            "لقطات شاشة للموقع",
            "رابط الموقع المنشور (GitHub Pages)",
            "تقرير مشروع يوضح التحديات والحلول"
          ],
          evaluation: {
            criteria: [
              { name: "جودة الكود", weight: 25, description: "تنظيم، تعليقات، أفضل الممارسات" },
              { name: "التصميم والواجهة", weight: 25, description: "جمالية، سهولة الاستخدام" },
              { name: "الوظائف التفاعلية", weight: 20, description: "JavaScript، التفاعل" },
              { name: "الاستجابة", weight: 15, description: "التوافق مع الأجهزة المختلفة" },
              { name: "الإبداع والأصالة", weight: 15, description: "الأفكار المبتكرة والتميز" }
            ],
            passingScore: 75
          },
          resources: [
            "قوالب تصميم مجانية للإلهام",
            "مكتبة أيقونات Font Awesome",
            "صور مجانية من Unsplash",
            "أدوات تحسين الصور",
            "دليل نشر المواقع على GitHub Pages"
          ]
        },

        {
          id: "task-manager-app",
          title: "تطبيق إدارة المهام",
          description: "تطبيق ويب لإدارة المهام اليومية مع قاعدة بيانات محلية",
          duration: "3-4 أسابيع",
          difficulty: "مبتدئ-متوسط",
          technologies: ["HTML5", "CSS3", "JavaScript ES6", "Local Storage", "JSON"],
          objectives: [
            "بناء تطبيق ويب تفاعلي كامل",
            "استخدام Local Storage لحفظ البيانات",
            "تطبيق مفاهيم البرمجة الكائنية في JavaScript",
            "إنشاء واجهة مستخدم حديثة وسهلة الاستخدام"
          ],
          features: [
            "إضافة وحذف وتعديل المهام",
            "تصنيف المهام (عمل، شخصي، دراسة)",
            "تحديد أولوية المهام (عالية، متوسطة، منخفضة)",
            "تاريخ استحقاق للمهام",
            "البحث والتصفية",
            "إحصائيات المهام المكتملة",
            "وضع ليلي/نهاري",
            "تصدير المهام كملف JSON"
          ]
        }
      ],

      intermediate: [
        {
          id: "ecommerce-platform",
          title: "منصة تجارة إلكترونية متكاملة",
          description: "بناء متجر إلكتروني كامل مع React و Node.js",
          duration: "6-8 أسابيع",
          difficulty: "متوسط",
          technologies: [
            "React.js", "Node.js", "Express.js", "MongoDB", 
            "JWT Authentication", "Stripe API", "Redux"
          ],
          features: [
            "واجهة متجر تفاعلية",
            "نظام مستخدمين وتسجيل دخول",
            "سلة تسوق ديناميكية",
            "نظام دفع آمن",
            "لوحة إدارة للمنتجات",
            "تتبع الطلبات",
            "نظام تقييم المنتجات",
            "بحث متقدم وتصفية"
          ]
        }
      ],

      advanced: [
        {
          id: "microservices-architecture",
          title: "نظام خدمات مصغرة متقدم",
          description: "بناء نظام معقد باستخدام Microservices مع Docker و Kubernetes",
          duration: "10-12 أسبوع",
          difficulty: "متقدم",
          technologies: [
            "Go/Rust", "Docker", "Kubernetes", "gRPC", 
            "Redis", "PostgreSQL", "Prometheus", "Grafana"
          ]
        }
      ]
    },

    // مشاريع الأمن السيبراني
    cybersecurity: {
      beginner: [
        {
          id: "security-audit-tool",
          title: "أداة تدقيق أمني أساسية",
          description: "تطوير أداة لفحص الثغرات الأمنية الأساسية في المواقع",
          duration: "4-5 أسابيع",
          difficulty: "مبتدئ",
          technologies: ["Python", "Requests", "BeautifulSoup", "Nmap", "SQLite"],
          objectives: [
            "فهم أساسيات فحص الثغرات",
            "تطبيق مفاهيم الأمان العملية",
            "بناء أداة أمنية بسيطة",
            "توثيق النتائج والتوصيات"
          ],
          features: [
            "فحص HTTP Headers الأمنية",
            "كشف تقنيات الموقع المستخدمة",
            "فحص SSL/TLS",
            "كشف النماذج غير المحمية",
            "فحص أساسي للـ XSS",
            "تقرير HTML مفصل",
            "قاعدة بيانات للنتائج",
            "واجهة سطر أوامر بسيطة"
          ],
          learning_outcomes: [
            "فهم HTTP Headers الأمنية",
            "أساسيات SSL/TLS",
            "مقدمة في Web Scraping",
            "كتابة تقارير أمنية",
            "استخدام مكتبات Python الأمنية"
          ]
        }
      ],

      intermediate: [
        {
          id: "network-intrusion-detection",
          title: "نظام كشف التسلل الشبكي",
          description: "بناء نظام IDS لمراقبة الشبكة وكشف الأنشطة المشبوهة",
          duration: "8-10 أسابيع",
          difficulty: "متوسط",
          technologies: ["Python", "Scapy", "Wireshark", "ELK Stack", "Machine Learning"],
          features: [
            "مراقبة حركة الشبكة في الوقت الفعلي",
            "كشف أنماط الهجمات الشائعة",
            "تحليل البروتوكولات المختلفة",
            "نظام إنذار وتنبيهات",
            "واجهة ويب لعرض النتائج",
            "تقارير مفصلة للحوادث"
          ]
        }
      ],

      advanced: [
        {
          id: "red-team-framework",
          title: "إطار عمل الفريق الأحمر",
          description: "تطوير إطار عمل متكامل لعمليات الفريق الأحمر",
          duration: "12-16 أسبوع",
          difficulty: "متقدم",
          technologies: ["C++", "Python", "PowerShell", "Metasploit", "Cobalt Strike"]
        }
      ]
    },

    // مشاريع تكنولوجيا المعلومات
    it: {
      beginner: [
        {
          id: "network-monitoring-system",
          title: "نظام مراقبة الشبكة الأساسي",
          description: "بناء نظام لمراقبة أداء الشبكة والخوادم",
          duration: "5-6 أسابيع",
          difficulty: "مبتدئ",
          technologies: ["Python", "SNMP", "Ping", "SQLite", "Flask", "Chart.js"],
          features: [
            "مراقبة حالة الخوادم (ping, uptime)",
            "قياس استخدام النطاق الترددي",
            "مراقبة استخدام CPU والذاكرة",
            "إنذارات عند حدوث مشاكل",
            "لوحة تحكم ويب",
            "تقارير دورية",
            "قاعدة بيانات للسجلات التاريخية"
          ]
        }
      ],

      intermediate: [
        {
          id: "cloud-infrastructure-automation",
          title: "أتمتة البنية التحتية السحابية",
          description: "بناء نظام أتمتة لإدارة الموارد السحابية على AWS",
          duration: "8-10 أسابيع",
          difficulty: "متوسط",
          technologies: ["Terraform", "Ansible", "AWS", "Docker", "Jenkins", "Python"],
          features: [
            "إنشاء وإدارة EC2 instances تلقائياً",
            "إعداد Load Balancers و Auto Scaling",
            "إدارة قواعد البيانات RDS",
            "نظام CI/CD متكامل",
            "مراقبة التكاليف",
            "نسخ احتياطية تلقائية"
          ]
        }
      ]
    }
  },

  // 🏆 نظام التقييم والشهادات
  certification: {
    tracks: {
      programming: {
        certificates: [
          {
            id: "web-developer-cert",
            title: "شهادة مطور الويب المعتمد",
            level: "مبتدئ-متوسط",
            requirements: {
              courses: ["html-css", "javascript-basics", "react-frontend", "nodejs-backend"],
              projects: ["portfolio-website", "task-manager-app", "ecommerce-platform"],
              tests: ["prog-beginner-test", "prog-intermediate-test"],
              minScore: 75
            },
            skills: [
              "تطوير واجهات المستخدم الحديثة",
              "بناء APIs وخوادم الويب",
              "إدارة قواعد البيانات",
              "نشر التطبيقات على السحابة"
            ]
          }
        ]
      },

      cybersecurity: {
        certificates: [
          {
            id: "cybersecurity-analyst-cert",
            title: "شهادة محلل الأمن السيبراني",
            level: "مبتدئ-متوسط",
            requirements: {
              courses: ["security-fundamentals", "network-security-basics", "web-security"],
              projects: ["security-audit-tool", "network-intrusion-detection"],
              tests: ["cyber-beginner-test", "cyber-intermediate-test"],
              minScore: 80
            }
          }
        ]
      },

      it: {
        certificates: [
          {
            id: "it-administrator-cert",
            title: "شهادة مدير تكنولوجيا المعلومات",
            level: "مبتدئ-متوسط",
            requirements: {
              courses: ["computer-fundamentals", "windows-administration", "linux-basics", "network-administration"],
              projects: ["network-monitoring-system"],
              tests: ["it-beginner-test"],
              minScore: 75
            }
          }
        ]
      }
    }
  },

  // معلومات الدعم والحقوق
  footer: {
    copyright: "© 2025 الأكاديمية الرقمية المتكاملة - جميع الحقوق محفوظة",
    support: {
      phone: "+97154401266",
      telegram: "https://t.me/iivoz",
      description: "للدعم الفني والاستفسارات حول الاختبارات والمشاريع"
    },
    disclaimer: "جميع الاختبارات والمشاريع مصممة لأغراض تعليمية فقط"
  }
};

export default assessments;