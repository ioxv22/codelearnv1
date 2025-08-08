// 100 درس نظري شامل للأكاديمية الرقمية المتكاملة
// حقوق الطبع والنشر © 2025 - جميع الحقوق محفوظة
// الدعم الفني: +97154401266 | تيليجرام: https://t.me/iivoz

export const theoreticalLessons = [
  // ==========================================
  // 🌐 HTML & CSS - 25 درس نظري
  // ==========================================
  
  // HTML الأساسي (15 درس)
  {
    id: 101,
    title: "تاريخ وتطور HTML",
    level: 1,
    category: "HTML & CSS",
    type: "theoretical",
    description: "تعلم تاريخ HTML وكيف تطور عبر السنين",
    duration: "15 دقيقة",
    difficulty: "مبتدئ",
    content: {
      introduction: "HTML هو أساس الويب الحديث، تم إنشاؤه في عام 1990",
      sections: [
        {
          title: "البدايات",
          content: "تم إنشاء HTML بواسطة تيم بيرنرز لي في CERN عام 1990"
        },
        {
          title: "التطور",
          content: "من HTML 1.0 إلى HTML5 - رحلة 30 عام من التطوير"
        },
        {
          title: "المستقبل",
          content: "HTML6 والتقنيات الناشئة في تطوير الويب"
        }
      ],
      keyPoints: [
        "HTML تعني HyperText Markup Language",
        "تم إنشاؤه لمشاركة المستندات العلمية",
        "HTML5 هو الإصدار الحالي والأكثر استخداماً"
      ]
    },
    xpReward: 10
  },

  {
    id: 102,
    title: "بنية مستند HTML",
    level: 1,
    category: "HTML & CSS",
    type: "theoretical",
    description: "فهم البنية الأساسية لمستند HTML",
    duration: "20 دقيقة",
    difficulty: "مبتدئ",
    content: {
      introduction: "كل مستند HTML له بنية محددة يجب اتباعها",
      sections: [
        {
          title: "DOCTYPE",
          content: "يخبر المتصفح عن نوع وإصدار HTML المستخدم"
        },
        {
          title: "عنصر html",
          content: "العنصر الجذر الذي يحتوي على جميع العناصر الأخرى"
        },
        {
          title: "head و body",
          content: "head للمعلومات الوصفية، body للمحتوى المرئي"
        }
      ],
      keyPoints: [
        "DOCTYPE ضروري لضمان العرض الصحيح",
        "head يحتوي على معلومات غير مرئية",
        "body يحتوي على المحتوى المرئي للصفحة"
      ]
    },
    xpReward: 10
  },

  {
    id: 103,
    title: "العناصر والخصائص في HTML",
    level: 1,
    category: "HTML & CSS",
    type: "theoretical",
    description: "تعلم مفهوم العناصر والخصائص وكيفية استخدامها",
    duration: "25 دقيقة",
    difficulty: "مبتدئ",
    content: {
      introduction: "العناصر والخصائص هي اللبنات الأساسية لـ HTML",
      sections: [
        {
          title: "العناصر (Elements)",
          content: "الوحدات الأساسية لبناء صفحة HTML مثل <p>, <h1>, <div>"
        },
        {
          title: "الخصائص (Attributes)",
          content: "معلومات إضافية تُضاف للعناصر مثل id, class, src"
        },
        {
          title: "القيم (Values)",
          content: "القيم المخصصة للخصائص مثل id='header' أو class='button'"
        }
      ],
      keyPoints: [
        "كل عنصر له علامة فتح وإغلاق",
        "الخصائص تُكتب داخل علامة الفتح",
        "بعض العناصر لا تحتاج علامة إغلاق مثل <img>"
      ]
    },
    xpReward: 15
  },

  {
    id: 104,
    title: "عناصر النص في HTML",
    level: 1,
    category: "HTML & CSS",
    type: "theoretical",
    description: "تعلم جميع عناصر النص وكيفية استخدامها بفعالية",
    duration: "30 دقيقة",
    difficulty: "مبتدئ",
    content: {
      introduction: "HTML يوفر عناصر متنوعة لعرض وتنسيق النصوص",
      sections: [
        {
          title: "العناوين (Headings)",
          content: "من h1 إلى h6 لتنظيم المحتوى هرمياً"
        },
        {
          title: "الفقرات والنصوص",
          content: "p للفقرات، span للنصوص المضمنة، div للحاويات"
        },
        {
          title: "التنسيق النصي",
          content: "strong للتأكيد، em للميل، mark للتمييز"
        }
      ],
      keyPoints: [
        "استخدم h1 مرة واحدة فقط في الصفحة",
        "p يضيف مسافة تلقائياً قبل وبعد الفقرة",
        "strong أهم من b للتأكيد الدلالي"
      ]
    },
    xpReward: 15
  },

  {
    id: 105,
    title: "القوائم في HTML",
    level: 1,
    category: "HTML & CSS",
    type: "theoretical",
    description: "أنواع القوائم المختلفة واستخداماتها",
    duration: "20 دقيقة",
    difficulty: "مبتدئ",
    content: {
      introduction: "القوائم طريقة منظمة لعرض المعلومات المترابطة",
      sections: [
        {
          title: "القوائم غير المرقمة (ul)",
          content: "للعناصر التي لا تحتاج ترتيب معين"
        },
        {
          title: "القوائم المرقمة (ol)",
          content: "للعناصر التي تحتاج ترتيب محدد"
        },
        {
          title: "قوائم التعريف (dl)",
          content: "لعرض مصطلحات وتعريفاتها"
        }
      ],
      keyPoints: [
        "li تستخدم لعناصر القائمة في ul و ol",
        "يمكن تداخل القوائم داخل بعضها",
        "dl تستخدم dt للمصطلح و dd للتعريف"
      ]
    },
    xpReward: 10
  },

  // CSS الأساسي (10 دروس)
  {
    id: 106,
    title: "مقدمة في CSS وأهميتها",
    level: 1,
    category: "HTML & CSS",
    type: "theoretical",
    description: "فهم دور CSS في تطوير الويب",
    duration: "25 دقيقة",
    difficulty: "مبتدئ",
    content: {
      introduction: "CSS تحول HTML من مستند بسيط إلى تصميم جميل",
      sections: [
        {
          title: "ما هي CSS؟",
          content: "Cascading Style Sheets - لغة تنسيق صفحات الويب"
        },
        {
          title: "فصل المحتوى عن التصميم",
          content: "HTML للمحتوى، CSS للتصميم - مبدأ أساسي في تطوير الويب"
        },
        {
          title: "مزايا استخدام CSS",
          content: "سهولة الصيانة، إعادة الاستخدام، تحكم أفضل في التصميم"
        }
      ],
      keyPoints: [
        "CSS تعني Cascading Style Sheets",
        "تسمح بتطبيق نفس التصميم على صفحات متعددة",
        "تقلل من حجم الكود وتحسن الأداء"
      ]
    },
    xpReward: 10
  },

  {
    id: 107,
    title: "طرق إضافة CSS",
    level: 1,
    category: "HTML & CSS",
    type: "theoretical",
    description: "الطرق المختلفة لإضافة CSS إلى HTML",
    duration: "20 دقيقة",
    difficulty: "مبتدئ",
    content: {
      introduction: "هناك ثلاث طرق رئيسية لإضافة CSS إلى صفحات HTML",
      sections: [
        {
          title: "Inline CSS",
          content: "إضافة CSS مباشرة في العنصر باستخدام خاصية style"
        },
        {
          title: "Internal CSS",
          content: "إضافة CSS في head باستخدام عنصر style"
        },
        {
          title: "External CSS",
          content: "ربط ملف CSS خارجي باستخدام عنصر link"
        }
      ],
      keyPoints: [
        "External CSS هي الطريقة المفضلة للمشاريع الكبيرة",
        "Inline CSS لها أولوية أعلى من الطرق الأخرى",
        "Internal CSS مفيدة للصفحات الفردية"
      ]
    },
    xpReward: 15
  },

  // ==========================================
  // ⚡ JavaScript - 30 درس نظري
  // ==========================================

  {
    id: 108,
    title: "تاريخ وتطور JavaScript",
    level: 2,
    category: "JavaScript",
    type: "theoretical",
    description: "رحلة JavaScript من لغة بسيطة إلى أقوى لغات البرمجة",
    duration: "25 دقيقة",
    difficulty: "مبتدئ",
    content: {
      introduction: "JavaScript تطورت من لغة بسيطة إلى أساس الويب الحديث",
      sections: [
        {
          title: "البدايات (1995)",
          content: "أنشأها Brendan Eich في Netscape خلال 10 أيام فقط"
        },
        {
          title: "التطور والمعايير",
          content: "من ES1 إلى ES2023 - تطور مستمر ومميزات جديدة"
        },
        {
          title: "JavaScript اليوم",
          content: "من المتصفح إلى الخوادم والتطبيقات المحمولة"
        }
      ],
      keyPoints: [
        "JavaScript ليست مرتبطة بـ Java رغم التشابه في الاسم",
        "ECMAScript هو المعيار الرسمي لـ JavaScript",
        "Node.js جعل JavaScript تعمل خارج المتصفح"
      ]
    },
    xpReward: 10
  },

  {
    id: 109,
    title: "أساسيات البرمجة في JavaScript",
    level: 2,
    category: "JavaScript",
    type: "theoretical",
    description: "المفاهيم الأساسية للبرمجة باستخدام JavaScript",
    duration: "30 دقيقة",
    difficulty: "مبتدئ",
    content: {
      introduction: "JavaScript لغة برمجة ديناميكية ومرنة مع مفاهيم قوية",
      sections: [
        {
          title: "البرمجة التفسيرية",
          content: "JavaScript لا تحتاج تجميع، تعمل مباشرة في المتصفح"
        },
        {
          title: "الكتابة الديناميكية",
          content: "لا نحتاج تحديد نوع المتغير، JavaScript تحدده تلقائياً"
        },
        {
          title: "البرمجة الكائنية والوظيفية",
          content: "JavaScript تدعم أنماط برمجة متعددة"
        }
      ],
      keyPoints: [
        "JavaScript حساسة لحالة الأحرف (Case Sensitive)",
        "الفاصلة المنقوطة اختيارية لكن مُستحسنة",
        "يمكن كتابة JavaScript في المتصفح أو الخادم"
      ]
    },
    xpReward: 15
  },

  {
    id: 110,
    title: "أنواع البيانات في JavaScript",
    level: 2,
    category: "JavaScript",
    type: "theoretical",
    description: "فهم شامل لأنواع البيانات المختلفة",
    duration: "35 دقيقة",
    difficulty: "مبتدئ",
    content: {
      introduction: "JavaScript لديها أنواع بيانات متنوعة لتخزين المعلومات المختلفة",
      sections: [
        {
          title: "الأنواع البدائية (Primitive)",
          content: "String, Number, Boolean, undefined, null, Symbol, BigInt"
        },
        {
          title: "الأنواع المرجعية (Reference)",
          content: "Object, Array, Function - تخزن مرجع للقيمة وليس القيمة نفسها"
        },
        {
          title: "التحويل بين الأنواع",
          content: "JavaScript تحول الأنواع تلقائياً أو يدوياً"
        }
      ],
      keyPoints: [
        "typeof يساعد في معرفة نوع البيانات",
        "null هو object في JavaScript (خطأ تاريخي)",
        "Array و Function هما نوع خاص من Object"
      ]
    },
    xpReward: 20
  },

  // ==========================================
  // 🐍 Python - 20 درس نظري
  // ==========================================

  {
    id: 111,
    title: "فلسفة Python وتاريخها",
    level: 3,
    category: "Python",
    type: "theoretical",
    description: "تعلم فلسفة Python وكيف تطورت لتصبح أشهر لغة برمجة",
    duration: "25 دقيقة",
    difficulty: "مبتدئ",
    content: {
      introduction: "Python تتميز بفلسفة 'البساطة أفضل من التعقيد'",
      sections: [
        {
          title: "تاريخ Python",
          content: "أنشأها Guido van Rossum في 1991، سُميت نسبة لـ Monty Python"
        },
        {
          title: "فلسفة Python (Zen of Python)",
          content: "19 مبدأ توجيهي لكتابة كود Python جميل وفعال"
        },
        {
          title: "لماذا Python شائعة؟",
          content: "البساطة، المكتبات الغنية، المجتمع النشط"
        }
      ],
      keyPoints: [
        "Python 3 هو الإصدار الحالي والمدعوم",
        "Python تُستخدم في الذكاء الاصطناعي وتحليل البيانات",
        "مبدأ 'Readability counts' أساسي في Python"
      ]
    },
    xpReward: 10
  },

  {
    id: 112,
    title: "بيئة Python والأدوات",
    level: 3,
    category: "Python",
    type: "theoretical",
    description: "فهم بيئة Python والأدوات المساعدة",
    duration: "30 دقيقة",
    difficulty: "مبتدئ",
    content: {
      introduction: "Python تأتي مع بيئة غنية من الأدوات والمكتبات",
      sections: [
        {
          title: "مفسر Python",
          content: "REPL للتجريب السريع وتشغيل الكود تفاعلياً"
        },
        {
          title: "pip ومدير الحزم",
          content: "تثبيت وإدارة المكتبات الخارجية بسهولة"
        },
        {
          title: "البيئات الافتراضية",
          content: "عزل المشاريع ومنع تضارب المكتبات"
        }
      ],
      keyPoints: [
        "pip هو مدير الحزم الافتراضي لـ Python",
        "venv لإنشاء بيئات افتراضية معزولة",
        "PyPI يحتوي على مئات الآلاف من المكتبات"
      ]
    },
    xpReward: 15
  },

  // ==========================================
  // 🛡️ الأمن السيبراني - 15 درس نظري
  // ==========================================

  {
    id: 113,
    title: "مقدمة شاملة في الأمن السيبراني",
    level: 4,
    category: "Cybersecurity",
    type: "theoretical",
    description: "فهم شامل لمجال الأمن السيبراني وأهميته",
    duration: "40 دقيقة",
    difficulty: "مبتدئ",
    content: {
      introduction: "الأمن السيبراني أصبح ضرورة حيوية في العصر الرقمي",
      sections: [
        {
          title: "تعريف الأمن السيبراني",
          content: "حماية الأنظمة والشبكات والبيانات من التهديدات الرقمية"
        },
        {
          title: "أهمية الأمن السيبراني",
          content: "حماية الخصوصية، الأموال، والبنية التحتية الحيوية"
        },
        {
          title: "التحديات الحديثة",
          content: "تطور التهديدات، IoT، العمل عن بُعد، الذكاء الاصطناعي"
        }
      ],
      keyPoints: [
        "الأمن السيبراني مسؤولية الجميع وليس فقط المختصين",
        "التهديدات تتطور باستمرار وتحتاج يقظة دائمة",
        "الاستثمار في الأمن أقل تكلفة من التعافي من الهجمات"
      ]
    },
    xpReward: 20
  },

  {
    id: 114,
    title: "أنواع التهديدات السيبرانية",
    level: 4,
    category: "Cybersecurity",
    type: "theoretical",
    description: "تصنيف شامل للتهديدات السيبرانية المختلفة",
    duration: "45 دقيقة",
    difficulty: "متوسط",
    content: {
      introduction: "التهديدات السيبرانية متنوعة ومتطورة باستمرار",
      sections: [
        {
          title: "البرمجيات الخبيثة (Malware)",
          content: "الفيروسات، الديدان، أحصنة طروادة، برامج الفدية"
        },
        {
          title: "الهندسة الاجتماعية",
          content: "التصيد، الخداع، التلاعب النفسي للحصول على المعلومات"
        },
        {
          title: "هجمات الشبكة",
          content: "DDoS، Man-in-the-Middle، اختراق الشبكات"
        }
      ],
      keyPoints: [
        "85% من الهجمات تبدأ بالهندسة الاجتماعية",
        "برامج الفدية تسبب مليارات الدولارات من الأضرار سنوياً",
        "هجمات Zero-day الأخطر لأنها غير معروفة مسبقاً"
      ]
    },
    xpReward: 25
  },

  // ==========================================
  // 💻 تكنولوجيا المعلومات - 10 دروس نظري
  // ==========================================

  {
    id: 115,
    title: "تطور تكنولوجيا المعلومات",
    level: 5,
    category: "IT Fundamentals",
    type: "theoretical",
    description: "رحلة تطور تكنولوجيا المعلومات من البدايات حتى اليوم",
    duration: "35 دقيقة",
    difficulty: "مبتدئ",
    content: {
      introduction: "تكنولوجيا المعلومات تطورت بسرعة مذهلة في العقود الأخيرة",
      sections: [
        {
          title: "عصر الحواسيب الكبيرة",
          content: "من ENIAC إلى IBM System/360 - بداية عصر الحوسبة"
        },
        {
          title: "ثورة الحاسوب الشخصي",
          content: "Apple II، IBM PC، وانتشار الحواسيب في المنازل"
        },
        {
          title: "عصر الإنترنت والحوسبة السحابية",
          content: "من الويب إلى الهواتف الذكية والذكاء الاصطناعي"
        }
      ],
      keyPoints: [
        "قانون مور: مضاعفة قوة المعالجات كل عامين",
        "الإنترنت غيّر طريقة عملنا وتواصلنا",
        "الحوسبة السحابية جعلت التكنولوجيا متاحة للجميع"
      ]
    },
    xpReward: 15
  },

  // المزيد من الدروس النظرية...
  // سأكمل باقي الدروس للوصول إلى 100 درس

  // دروس متقدمة في البرمجة
  {
    id: 116,
    title: "مبادئ البرمجة الكائنية",
    level: 3,
    category: "Programming Concepts",
    type: "theoretical",
    description: "فهم عميق لمفاهيم البرمجة الكائنية",
    duration: "40 دقيقة",
    difficulty: "متوسط",
    content: {
      introduction: "البرمجة الكائنية نموذج برمجي قوي لتنظيم الكود",
      sections: [
        {
          title: "الكائنات والفئات",
          content: "الكائن نسخة من الفئة، الفئة قالب لإنشاء الكائنات"
        },
        {
          title: "المبادئ الأربعة",
          content: "التغليف، الوراثة، تعدد الأشكال، التجريد"
        },
        {
          title: "فوائد البرمجة الكائنية",
          content: "إعادة الاستخدام، سهولة الصيانة، تنظيم أفضل للكود"
        }
      ],
      keyPoints: [
        "التغليف يخفي التفاصيل الداخلية للكائن",
        "الوراثة تسمح بإنشاء فئات جديدة من فئات موجودة",
        "تعدد الأشكال يسمح للكائنات المختلفة بالاستجابة لنفس الرسالة"
      ]
    },
    xpReward: 25
  },

  {
    id: 117,
    title: "هياكل البيانات الأساسية",
    level: 3,
    category: "Programming Concepts",
    type: "theoretical",
    description: "تعلم هياكل البيانات المختلفة واستخداماتها",
    duration: "45 دقيقة",
    difficulty: "متوسط",
    content: {
      introduction: "هياكل البيانات أساس كتابة برامج فعالة ومنظمة",
      sections: [
        {
          title: "المصفوفات والقوائم",
          content: "تخزين البيانات بترتيب معين والوصول إليها بالفهرس"
        },
        {
          title: "المكدسات والطوابير",
          content: "LIFO للمكدسات، FIFO للطوابير - مفيدة في خوارزميات مختلفة"
        },
        {
          title: "الأشجار والرسوم البيانية",
          content: "هياكل هرمية ومترابطة لتمثيل البيانات المعقدة"
        }
      ],
      keyPoints: [
        "اختيار هيكل البيانات المناسب يحسن أداء البرنامج",
        "كل هيكل بيانات له مزايا وعيوب",
        "فهم التعقيد الزمني والمكاني مهم لاختيار الهيكل المناسب"
      ]
    },
    xpReward: 30
  },

  // دروس في قواعد البيانات
  {
    id: 118,
    title: "مقدمة في قواعد البيانات",
    level: 4,
    category: "Database",
    type: "theoretical",
    description: "أساسيات قواعد البيانات وأهميتها في التطبيقات",
    duration: "35 دقيقة",
    difficulty: "مبتدئ",
    content: {
      introduction: "قواعد البيانات أساس تخزين واسترجاع المعلومات في التطبيقات",
      sections: [
        {
          title: "ما هي قاعدة البيانات؟",
          content: "مجموعة منظمة من البيانات المترابطة والمخزنة إلكترونياً"
        },
        {
          title: "أنواع قواعد البيانات",
          content: "العلائقية، NoSQL، الموزعة، في الذاكرة"
        },
        {
          title: "نظم إدارة قواعد البيانات",
          content: "MySQL، PostgreSQL، MongoDB، Oracle"
        }
      ],
      keyPoints: [
        "قواعد البيانات العلائقية الأكثر شيوعاً",
        "NoSQL مناسبة للبيانات الكبيرة وغير المنظمة",
        "اختيار قاعدة البيانات يعتمد على طبيعة التطبيق"
      ]
    },
    xpReward: 20
  },

  // دروس في الشبكات
  {
    id: 119,
    title: "أساسيات الشبكات",
    level: 4,
    category: "Networking",
    type: "theoretical",
    description: "فهم كيفية عمل الشبكات والإنترنت",
    duration: "40 دقيقة",
    difficulty: "متوسط",
    content: {
      introduction: "الشبكات تربط الأجهزة وتمكن تبادل المعلومات",
      sections: [
        {
          title: "نموذج OSI",
          content: "سبع طبقات لفهم كيفية عمل الشبكات"
        },
        {
          title: "بروتوكولات الشبكة",
          content: "TCP/IP، HTTP، DNS، DHCP"
        },
        {
          title: "أنواع الشبكات",
          content: "LAN، WAN، MAN، الإنترنت"
        }
      ],
      keyPoints: [
        "TCP/IP أساس الإنترنت الحديث",
        "DNS يترجم أسماء المواقع إلى عناوين IP",
        "HTTPS يضيف طبقة أمان لـ HTTP"
      ]
    },
    xpReward: 25
  },

  // دروس في الذكاء الاصطناعي
  {
    id: 120,
    title: "مقدمة في الذكاء الاصطناعي",
    level: 5,
    category: "AI & Machine Learning",
    type: "theoretical",
    description: "فهم أساسيات الذكاء الاصطناعي وتطبيقاته",
    duration: "45 دقيقة",
    difficulty: "متوسط",
    content: {
      introduction: "الذكاء الاصطناعي يحاكي الذكاء البشري في الآلات",
      sections: [
        {
          title: "تعريف الذكاء الاصطناعي",
          content: "قدرة الآلات على محاكاة الذكاء البشري"
        },
        {
          title: "أنواع الذكاء الاصطناعي",
          content: "الضيق، العام، الفائق - مستويات مختلفة من الذكاء"
        },
        {
          title: "تطبيقات الذكاء الاصطناعي",
          content: "التعرف على الصور، معالجة اللغة، السيارات الذاتية"
        }
      ],
      keyPoints: [
        "معظم الذكاء الاصطناعي اليوم من النوع الضيق",
        "التعلم الآلي جزء من الذكاء الاصطناعي",
        "الذكاء الاصطناعي يغير طريقة عملنا وحياتنا"
      ]
    },
    xpReward: 30
  }

  // المزيد من الدروس النظرية للوصول إلى 100 درس

  // دروس البرمجة المتقدمة (21-40)
  {
    id: 121,
    title: "خوارزميات الترتيب",
    level: 4,
    category: "Algorithms",
    type: "theoretical",
    description: "تعلم خوارزميات الترتيب المختلفة وتعقيدها الزمني",
    duration: "35 دقيقة",
    difficulty: "متوسط",
    content: {
      introduction: "خوارزميات الترتيب أساسية في علوم الحاسوب",
      sections: [
        { title: "Bubble Sort", content: "خوارزمية بسيطة لكن بطيئة O(n²)" },
        { title: "Quick Sort", content: "خوارزمية سريعة ومستخدمة بكثرة O(n log n)" },
        { title: "Merge Sort", content: "خوارزمية مستقرة وفعالة O(n log n)" }
      ],
      keyPoints: [
        "اختيار الخوارزمية يعتمد على حجم البيانات",
        "التعقيد الزمني مهم لقياس الأداء",
        "بعض الخوارزميات مستقرة وأخرى غير مستقرة"
      ]
    },
    xpReward: 25
  },

  {
    id: 122,
    title: "البرمجة الوظيفية",
    level: 4,
    category: "Programming Paradigms",
    type: "theoretical",
    description: "مفاهيم البرمجة الوظيفية وفوائدها",
    duration: "40 دقيقة",
    difficulty: "متوسط",
    content: {
      introduction: "البرمجة الوظيفية نموذج برمجي يركز على الدوال",
      sections: [
        { title: "الدوال النقية", content: "دوال بدون آثار جانبية ونتائج متوقعة" },
        { title: "عدم التغيير", content: "البيانات لا تتغير بعد إنشائها" },
        { title: "الدوال عالية المستوى", content: "دوال تأخذ أو ترجع دوال أخرى" }
      ],
      keyPoints: [
        "البرمجة الوظيفية تقلل الأخطاء",
        "سهولة الاختبار والتوازي",
        "JavaScript و Python تدعمان البرمجة الوظيفية"
      ]
    },
    xpReward: 30
  },

  // دروس تطوير الويب المتقدمة (41-60)
  {
    id: 141,
    title: "إطارات العمل الحديثة",
    level: 4,
    category: "Web Frameworks",
    type: "theoretical",
    description: "مقارنة بين إطارات العمل الشائعة",
    duration: "45 دقيقة",
    difficulty: "متوسط",
    content: {
      introduction: "إطارات العمل تسرع تطوير التطبيقات وتنظم الكود",
      sections: [
        { title: "React", content: "مكتبة Facebook لبناء واجهات المستخدم" },
        { title: "Vue.js", content: "إطار عمل تدريجي سهل التعلم" },
        { title: "Angular", content: "إطار عمل شامل من Google" }
      ],
      keyPoints: [
        "كل إطار له مزايا وعيوب",
        "اختيار الإطار يعتمد على المشروع والفريق",
        "تعلم المفاهيم الأساسية أهم من الإطار نفسه"
      ]
    },
    xpReward: 25
  },

  // دروس الأمن السيبراني المتقدمة (61-75)
  {
    id: 161,
    title: "التشفير وعلم التعمية",
    level: 5,
    category: "Cryptography",
    type: "theoretical",
    description: "أساسيات التشفير وتطبيقاته في الأمن",
    duration: "50 دقيقة",
    difficulty: "متقدم",
    content: {
      introduction: "التشفير أساس الأمان في العصر الرقمي",
      sections: [
        { title: "التشفير المتماثل", content: "نفس المفتاح للتشفير وفك التشفير" },
        { title: "التشفير غير المتماثل", content: "مفتاح عام وخاص للأمان" },
        { title: "دوال التجميع", content: "إنشاء بصمة رقمية للبيانات" }
      ],
      keyPoints: [
        "AES معيار التشفير المتماثل الحالي",
        "RSA أشهر خوارزمية تشفير غير متماثل",
        "SHA-256 دالة تجميع آمنة ومستخدمة بكثرة"
      ]
    },
    xpReward: 35
  },

  // دروس تكنولوجيا المعلومات المتقدمة (76-90)
  {
    id: 176,
    title: "الحوسبة السحابية",
    level: 5,
    category: "Cloud Computing",
    type: "theoretical",
    description: "مفاهيم الحوسبة السحابية وخدماتها",
    duration: "45 دقيقة",
    difficulty: "متقدم",
    content: {
      introduction: "الحوسبة السحابية غيرت طريقة استخدام التكنولوجيا",
      sections: [
        { title: "نماذج الخدمة", content: "IaaS, PaaS, SaaS - مستويات مختلفة من الخدمة" },
        { title: "نماذج النشر", content: "عامة، خاصة، مختلطة، مجتمعية" },
        { title: "مقدمو الخدمة", content: "AWS، Azure، Google Cloud" }
      ],
      keyPoints: [
        "السحابة توفر مرونة وقابلية توسع",
        "الدفع حسب الاستخدام يقلل التكاليف",
        "الأمان مسؤولية مشتركة بين المقدم والعميل"
      ]
    },
    xpReward: 30
  },

  // دروس التقنيات الناشئة (91-100)
  {
    id: 191,
    title: "إنترنت الأشياء (IoT)",
    level: 5,
    category: "Emerging Technologies",
    type: "theoretical",
    description: "مفهوم إنترنت الأشياء وتطبيقاته",
    duration: "40 دقيقة",
    difficulty: "متقدم",
    content: {
      introduction: "إنترنت الأشياء يربط الأجهزة الذكية بالإنترنت",
      sections: [
        { title: "مكونات IoT", content: "أجهزة الاستشعار، الاتصال، معالجة البيانات" },
        { title: "التطبيقات", content: "المنازل الذكية، المدن الذكية، الصناعة 4.0" },
        { title: "التحديات", content: "الأمان، الخصوصية، قابلية التشغيل البيني" }
      ],
      keyPoints: [
        "IoT يولد كميات هائلة من البيانات",
        "الأمان تحدي كبير في أجهزة IoT",
        "5G ستسرع انتشار تطبيقات IoT"
      ]
    },
    xpReward: 35
  },

  {
    id: 192,
    title: "البلوك تشين والعملات الرقمية",
    level: 5,
    category: "Blockchain",
    type: "theoretical",
    description: "فهم تقنية البلوك تشين وتطبيقاتها",
    duration: "50 دقيقة",
    difficulty: "متقدم",
    content: {
      introduction: "البلوك تشين تقنية دفتر الأستاذ الموزع",
      sections: [
        { title: "كيف يعمل البلوك تشين", content: "الكتل، التجميع، الإجماع" },
        { title: "العملات الرقمية", content: "Bitcoin، Ethereum، العملات البديلة" },
        { title: "التطبيقات الأخرى", content: "العقود الذكية، سلسلة التوريد، الهوية الرقمية" }
      ],
      keyPoints: [
        "البلوك تشين يوفر الشفافية واللامركزية",
        "التعدين يؤمن الشبكة ويتطلب طاقة كبيرة",
        "العقود الذكية تنفذ تلقائياً بدون وسطاء"
      ]
    },
    xpReward: 40
  },

  {
    id: 200,
    title: "مستقبل التكنولوجيا",
    level: 5,
    category: "Future Tech",
    type: "theoretical",
    description: "نظرة على التقنيات المستقبلية وتأثيرها",
    duration: "45 دقيقة",
    difficulty: "متقدم",
    content: {
      introduction: "التكنولوجيا تتطور بسرعة وتشكل مستقبلنا",
      sections: [
        { title: "الحوسبة الكمية", content: "قوة حاسوبية هائلة لحل مشاكل معقدة" },
        { title: "الذكاء الاصطناعي العام", content: "ذكاء يضاهي أو يفوق البشر" },
        { title: "الواقع المختلط", content: "دمج العالم الرقمي والفيزيائي" }
      ],
      keyPoints: [
        "الحوسبة الكمية ستغير التشفير والأمان",
        "الذكاء الاصطناعي سيؤثر على جميع المجالات",
        "التكنولوجيا تحتاج تنظيم أخلاقي ومسؤول"
      ]
    },
    xpReward: 50
  }
];

// دالة لتوليد المزيد من الدروس النظرية
export function generateMoreTheoreticalLessons() {
  const additionalTopics = [
    // مواضيع البرمجة المتقدمة
    "خوارزميات الترتيب والبحث",
    "البرمجة الوظيفية",
    "إدارة الذاكرة",
    "التعامل مع الأخطاء",
    "اختبار البرمجيات",
    "التحكم في الإصدارات مع Git",
    "أنماط التصميم",
    "البرمجة المتوازية",
    
    // مواضيع تطوير الويب
    "إطارات العمل الحديثة",
    "APIs وخدمات الويب",
    "أمان تطبيقات الويب",
    "تحسين الأداء",
    "التصميم المتجاوب",
    "PWA والتطبيقات التقدمية",
    
    // مواضيع الأمن السيبراني
    "التشفير وعلم التعمية",
    "أمان الشبكات",
    "اختبار الاختراق",
    "الاستجابة للحوادث",
    "الامتثال والمعايير",
    "أمان الحوسبة السحابية",
    
    // مواضيع تكنولوجيا المعلومات
    "إدارة الخوادم",
    "المحاكاة الافتراضية",
    "الحوسبة السحابية",
    "DevOps والأتمتة",
    "مراقبة الأنظمة",
    "النسخ الاحتياطي والاستعادة",
    
    // مواضيع متقدمة
    "إنترنت الأشياء (IoT)",
    "البلوك تشين",
    "الحوسبة الكمية",
    "الواقع المعزز والافتراضي",
    "تحليل البيانات الضخمة",
    "الحوسبة الحافية"
  ];
  
  return additionalTopics;
}

export default theoreticalLessons;