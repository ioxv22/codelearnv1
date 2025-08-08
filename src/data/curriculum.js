// منهج الأكاديمية الرقمية المتكاملة
// حقوق الطبع والنشر © 2025 - جميع الحقوق محفوظة
// الدعم الفني: +97154401266
// تيليجرام: https://t.me/iivoz

export const curriculum = {
  // معلومات الأكاديمية
  academy: {
    name: "الأكاديمية الرقمية المتكاملة",
    description: "منصة شاملة لتعليم البرمجة والأمن السيبراني وتكنولوجيا المعلومات",
    version: "1.0.0",
    copyright: "© 2025 - جميع الحقوق محفوظة",
    support: {
      phone: "+97154401266",
      telegram: "https://t.me/iivoz"
    }
  },

  // المسارات التعليمية الرئيسية
  tracks: {
    // 🖥️ مسار البرمجة
    programming: {
      id: "programming",
      title: "مسار البرمجة الشامل",
      description: "تعلم جميع لغات البرمجة الشائعة من الصفر حتى الاحتراف",
      icon: "💻",
      color: "blue",
      duration: "12-18 شهر",
      difficulty: "مبتدئ إلى متقدم",
      
      levels: {
        beginner: {
          title: "المستوى المبتدئ",
          duration: "4-6 أشهر",
          courses: [
            {
              id: "html-css",
              title: "HTML & CSS - أساسيات تطوير الويب",
              description: "تعلم بناء صفحات الويب الجميلة والمتجاوبة",
              duration: "4 أسابيع",
              lessons: 20,
              projects: 5,
              icon: "🌐"
            },
            {
              id: "javascript-basics",
              title: "JavaScript - أساسيات البرمجة",
              description: "أول خطوة في عالم البرمجة التفاعلية",
              duration: "6 أسابيع",
              lessons: 25,
              projects: 8,
              icon: "⚡"
            },
            {
              id: "python-basics",
              title: "Python - البرمجة للمبتدئين",
              description: "أسهل لغة برمجة للبدء بها",
              duration: "5 أسابيع",
              lessons: 22,
              projects: 6,
              icon: "🐍"
            }
          ]
        },
        
        intermediate: {
          title: "المستوى المتوسط",
          duration: "6-8 أشهر",
          courses: [
            {
              id: "react-frontend",
              title: "React.js - تطوير الواجهات المتقدمة",
              description: "بناء تطبيقات ويب تفاعلية حديثة",
              duration: "8 أسابيع",
              lessons: 30,
              projects: 10,
              icon: "⚛️"
            },
            {
              id: "nodejs-backend",
              title: "Node.js - تطوير الخوادم",
              description: "بناء APIs وخوادم قوية",
              duration: "7 أسابيع",
              lessons: 28,
              projects: 8,
              icon: "🟢"
            },
            {
              id: "python-advanced",
              title: "Python المتقدم - Django & Flask",
              description: "تطوير تطبيقات ويب متكاملة",
              duration: "8 أسابيع",
              lessons: 32,
              projects: 12,
              icon: "🚀"
            },
            {
              id: "java-oop",
              title: "Java - البرمجة الكائنية",
              description: "أساسيات البرمجة الكائنية والتطبيقات المتقدمة",
              duration: "9 أسابيع",
              lessons: 35,
              projects: 10,
              icon: "☕"
            }
          ]
        },
        
        advanced: {
          title: "المستوى المتقدم",
          duration: "8-12 شهر",
          courses: [
            {
              id: "cpp-systems",
              title: "C++ - برمجة الأنظمة",
              description: "البرمجة عالية الأداء وتطوير الأنظمة",
              duration: "10 أسابيع",
              lessons: 40,
              projects: 15,
              icon: "⚙️"
            },
            {
              id: "go-microservices",
              title: "Go - الخدمات المصغرة",
              description: "بناء خدمات سريعة وقابلة للتوسع",
              duration: "8 أسابيع",
              lessons: 30,
              projects: 12,
              icon: "🔷"
            },
            {
              id: "rust-performance",
              title: "Rust - البرمجة الآمنة",
              description: "أداء عالي مع أمان الذاكرة",
              duration: "9 أسابيع",
              lessons: 35,
              projects: 10,
              icon: "🦀"
            },
            {
              id: "php-laravel",
              title: "PHP & Laravel - تطوير الويب المتقدم",
              description: "بناء تطبيقات ويب متكاملة ومعقدة",
              duration: "8 أسابيع",
              lessons: 32,
              projects: 14,
              icon: "🐘"
            }
          ]
        }
      }
    },

    // 🛡️ مسار الأمن السيبراني
    cybersecurity: {
      id: "cybersecurity",
      title: "مسار الأمن السيبراني",
      description: "من الصفر حتى الاحتراف في مجال الأمن السيبراني",
      icon: "🛡️",
      color: "red",
      duration: "15-20 شهر",
      difficulty: "مبتدئ إلى خبير",
      
      levels: {
        beginner: {
          title: "أساسيات الأمن السيبراني",
          duration: "5-7 أشهر",
          courses: [
            {
              id: "security-fundamentals",
              title: "أساسيات الأمن السيبراني",
              description: "المفاهيم الأساسية والمبادئ الأمنية",
              duration: "6 أسابيع",
              lessons: 24,
              projects: 8,
              icon: "🔒",
              topics: [
                "مبادئ الأمن الثلاثة (CIA Triad)",
                "أنواع التهديدات السيبرانية",
                "إدارة المخاطر الأمنية",
                "السياسات والإجراءات الأمنية",
                "الوعي الأمني للمستخدمين"
              ]
            },
            {
              id: "network-security-basics",
              title: "أساسيات أمن الشبكات",
              description: "حماية الشبكات والبروتوكولات",
              duration: "7 أسابيع",
              lessons: 28,
              projects: 10,
              icon: "🌐",
              topics: [
                "بروتوكولات الشبكة الآمنة",
                "جدران الحماية (Firewalls)",
                "أنظمة كشف التسلل (IDS/IPS)",
                "الشبكات الافتراضية الخاصة (VPN)",
                "تأمين الشبكات اللاسلكية"
              ]
            },
            {
              id: "cryptography-basics",
              title: "أساسيات التشفير",
              description: "علم التشفير وحماية البيانات",
              duration: "5 أسابيع",
              lessons: 20,
              projects: 6,
              icon: "🔐",
              topics: [
                "التشفير المتماثل وغير المتماثل",
                "خوارزميات التشفير الشائعة",
                "التوقيع الرقمي",
                "إدارة المفاتيح",
                "تطبيقات التشفير العملية"
              ]
            }
          ]
        },
        
        intermediate: {
          title: "الأمن المتوسط والهجمات",
          duration: "6-8 أشهر",
          courses: [
            {
              id: "web-security",
              title: "أمن تطبيقات الويب",
              description: "حماية تطبيقات الويب من الهجمات الشائعة",
              duration: "8 أسابيع",
              lessons: 32,
              projects: 15,
              icon: "🌍",
              topics: [
                "OWASP Top 10",
                "هجمات XSS وطرق الحماية",
                "هجمات SQL Injection",
                "هجمات CSRF",
                "أمان APIs والخدمات"
              ]
            },
            {
              id: "malware-analysis",
              title: "تحليل البرمجيات الخبيثة",
              description: "فهم وتحليل الفيروسات والبرمجيات الضارة",
              duration: "9 أسابيع",
              lessons: 36,
              projects: 12,
              icon: "🦠",
              topics: [
                "أنواع البرمجيات الخبيثة",
                "تقنيات التحليل الثابت والديناميكي",
                "بيئات التحليل الآمنة",
                "أدوات تحليل البرمجيات الخبيثة",
                "كتابة تقارير التحليل"
              ]
            },
            {
              id: "incident-response",
              title: "الاستجابة للحوادث الأمنية",
              description: "إدارة والاستجابة للهجمات السيبرانية",
              duration: "7 أسابيع",
              lessons: 28,
              projects: 10,
              icon: "🚨",
              topics: [
                "خطط الاستجابة للحوادث",
                "تحليل الأدلة الرقمية",
                "احتواء الهجمات",
                "التعافي من الهجمات",
                "التوثيق والتقارير"
              ]
            }
          ]
        },
        
        advanced: {
          title: "الأمن المتقدم واختبار الاختراق",
          duration: "8-12 شهر",
          courses: [
            {
              id: "penetration-testing",
              title: "اختبار الاختراق المتقدم",
              description: "تقنيات الهاكر الأخلاقي المتقدمة",
              duration: "12 أسبوع",
              lessons: 48,
              projects: 20,
              icon: "🎯",
              topics: [
                "منهجيات اختبار الاختراق",
                "استطلاع المعلومات المتقدم",
                "استغلال الثغرات المعقدة",
                "تصعيد الصلاحيات",
                "الحفاظ على الوصول"
              ]
            },
            {
              id: "kali-linux-mastery",
              title: "إتقان كالي لينكس",
              description: "استخدام أدوات كالي لينكس الاحترافية",
              duration: "10 أسابيع",
              lessons: 40,
              projects: 18,
              icon: "🐉",
              topics: [
                "إعداد وتخصيص كالي لينكس",
                "أدوات المسح والاستطلاع",
                "أدوات استغلال الثغرات",
                "أدوات تحليل الشبكات",
                "أدوات الطب الشرعي الرقمي"
              ]
            },
            {
              id: "red-team-operations",
              title: "عمليات الفريق الأحمر",
              description: "محاكاة الهجمات المتقدمة والمستمرة",
              duration: "14 أسبوع",
              lessons: 56,
              projects: 25,
              icon: "🔴",
              topics: [
                "تخطيط العمليات المعقدة",
                "تقنيات التخفي والمراوغة",
                "الهجمات المستمرة (APT)",
                "الهندسة الاجتماعية المتقدمة",
                "تقييم الأمان الشامل"
              ]
            }
          ]
        }
      }
    },

    // 🖥️ مسار تكنولوجيا المعلومات
    it: {
      id: "it",
      title: "مسار تكنولوجيا المعلومات",
      description: "إدارة الأنظمة والشبكات والخدمات السحابية",
      icon: "🖥️",
      color: "green",
      duration: "12-16 شهر",
      difficulty: "مبتدئ إلى متقدم",
      
      levels: {
        beginner: {
          title: "أساسيات تكنولوجيا المعلومات",
          duration: "4-6 أشهر",
          courses: [
            {
              id: "computer-fundamentals",
              title: "أساسيات الحاسوب والشبكات",
              description: "المفاهيم الأساسية لتكنولوجيا المعلومات",
              duration: "6 أسابيع",
              lessons: 24,
              projects: 8,
              icon: "💻",
              topics: [
                "مكونات الحاسوب الأساسية",
                "أنظمة التشغيل الأساسية",
                "مفاهيم الشبكات الأساسية",
                "بروتوكولات الإنترنت",
                "أساسيات الأمان"
              ]
            },
            {
              id: "windows-administration",
              title: "إدارة أنظمة Windows",
              description: "إدارة وصيانة أنظمة Windows",
              duration: "8 أسابيع",
              lessons: 32,
              projects: 12,
              icon: "🪟",
              topics: [
                "تثبيت وإعداد Windows Server",
                "إدارة المستخدمين والمجموعات",
                "Active Directory",
                "إدارة الملفات والمجلدات",
                "النسخ الاحتياطي والاستعادة"
              ]
            },
            {
              id: "linux-basics",
              title: "أساسيات Linux",
              description: "التعامل مع أنظمة Linux الأساسية",
              duration: "7 أسابيع",
              lessons: 28,
              projects: 10,
              icon: "🐧",
              topics: [
                "سطر الأوامر في Linux",
                "إدارة الملفات والأذونات",
                "إدارة العمليات والخدمات",
                "إدارة الحزم والبرامج",
                "أساسيات Shell Scripting"
              ]
            }
          ]
        },
        
        intermediate: {
          title: "الإدارة المتوسطة والشبكات",
          duration: "6-8 أشهر",
          courses: [
            {
              id: "network-administration",
              title: "إدارة الشبكات المتقدمة",
              description: "تصميم وإدارة الشبكات المؤسسية",
              duration: "10 أسابيع",
              lessons: 40,
              projects: 15,
              icon: "🌐",
              topics: [
                "تصميم الشبكات المؤسسية",
                "إعداد وإدارة الموجهات والمحولات",
                "VLANs والشبكات الفرعية",
                "بروتوكولات التوجيه",
                "مراقبة أداء الشبكة"
              ]
            },
            {
              id: "database-administration",
              title: "إدارة قواعد البيانات",
              description: "إدارة وصيانة قواعد البيانات المؤسسية",
              duration: "9 أسابيع",
              lessons: 36,
              projects: 12,
              icon: "🗄️",
              topics: [
                "تثبيت وإعداد قواعد البيانات",
                "النسخ الاحتياطي والاستعادة",
                "تحسين الأداء والفهرسة",
                "أمان قواعد البيانات",
                "المراقبة والصيانة"
              ]
            },
            {
              id: "virtualization",
              title: "المحاكاة الافتراضية",
              description: "تقنيات VMware وHyper-V",
              duration: "8 أسابيع",
              lessons: 32,
              projects: 10,
              icon: "📦",
              topics: [
                "مفاهيم المحاكاة الافتراضية",
                "VMware vSphere",
                "Microsoft Hyper-V",
                "إدارة الموارد الافتراضية",
                "النسخ الاحتياطي للأجهزة الافتراضية"
              ]
            }
          ]
        },
        
        advanced: {
          title: "الخدمات السحابية و DevOps",
          duration: "8-12 شهر",
          courses: [
            {
              id: "aws-cloud",
              title: "Amazon Web Services (AWS)",
              description: "إتقان خدمات AWS السحابية",
              duration: "12 أسبوع",
              lessons: 48,
              projects: 20,
              icon: "☁️",
              topics: [
                "EC2 وإدارة الخوادم السحابية",
                "S3 وتخزين البيانات",
                "RDS وقواعد البيانات السحابية",
                "VPC والشبكات السحابية",
                "IAM وإدارة الهوية والوصول"
              ]
            },
            {
              id: "azure-cloud",
              title: "Microsoft Azure",
              description: "منصة Microsoft السحابية",
              duration: "10 أسابيع",
              lessons: 40,
              projects: 15,
              icon: "🔷",
              topics: [
                "Azure Virtual Machines",
                "Azure Storage Solutions",
                "Azure Active Directory",
                "Azure Networking",
                "Azure DevOps Services"
              ]
            },
            {
              id: "devops-cicd",
              title: "DevOps و CI/CD",
              description: "أتمتة التطوير والنشر",
              duration: "11 أسبوع",
              lessons: 44,
              projects: 18,
              icon: "🔄",
              topics: [
                "Git وإدارة الكود المصدري",
                "Docker والحاويات",
                "Kubernetes وإدارة الحاويات",
                "Jenkins وأتمتة البناء",
                "Monitoring والمراقبة"
              ]
            }
          ]
        }
      }
    }
  },

  // المشاريع التطبيقية الشاملة
  capstoneProjects: {
    programming: [
      {
        title: "متجر إلكتروني متكامل",
        description: "بناء متجر إلكتروني بـ React و Node.js",
        duration: "4 أسابيع",
        technologies: ["React", "Node.js", "MongoDB", "Stripe API"]
      },
      {
        title: "تطبيق إدارة المشاريع",
        description: "نظام إدارة مشاريع مع Django",
        duration: "3 أسابيع",
        technologies: ["Django", "PostgreSQL", "Redis", "Celery"]
      }
    ],
    cybersecurity: [
      {
        title: "مختبر الأمن السيبراني",
        description: "بناء مختبر افتراضي لاختبار الاختراق",
        duration: "6 أسابيع",
        technologies: ["Kali Linux", "Metasploit", "Wireshark", "Burp Suite"]
      },
      {
        title: "نظام كشف التسلل",
        description: "تطوير نظام IDS مخصص",
        duration: "5 أسابيع",
        technologies: ["Python", "Snort", "ELK Stack", "Machine Learning"]
      }
    ],
    it: [
      {
        title: "بنية تحتية سحابية متكاملة",
        description: "تصميم وتنفيذ بنية تحتية على AWS",
        duration: "8 أسابيع",
        technologies: ["AWS", "Terraform", "Docker", "Kubernetes"]
      },
      {
        title: "نظام مراقبة الشبكة",
        description: "بناء نظام مراقبة شامل للشبكة",
        duration: "6 أسابيع",
        technologies: ["Nagios", "Grafana", "InfluxDB", "Python"]
      }
    ]
  },

  // نظام التقييم والشهادات
  certification: {
    levels: ["مبتدئ", "متوسط", "متقدم", "خبير"],
    requirements: {
      beginner: { lessonsCompleted: 20, projectsCompleted: 5, testScore: 70 },
      intermediate: { lessonsCompleted: 50, projectsCompleted: 12, testScore: 75 },
      advanced: { lessonsCompleted: 80, projectsCompleted: 20, testScore: 80 },
      expert: { lessonsCompleted: 120, projectsCompleted: 35, testScore: 85 }
    }
  },

  // معلومات الدعم والحقوق
  footer: {
    copyright: "© 2025 الأكاديمية الرقمية المتكاملة - جميع الحقوق محفوظة",
    support: {
      phone: "+97154401266",
      telegram: "https://t.me/iivoz",
      description: "للدعم الفني والاستفسارات"
    }
  }
};

export default curriculum;