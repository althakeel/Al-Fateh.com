import type { Locale } from "@/lib/i18n";
import type { SeoCard, SeoHero } from "./remaining-service-seo";
type FinalCta = { heading: string; description: string; primary: string; secondary: string };
type Base = { breadcrumb: string[]; hero: SeoHero };
type Copy = { expertise: Base & { industryHeading: string; otherHeading: string; otherBody: string; stepsHeading: string; steps: SeoCard[]; accountingLink: string; final: FinalCta }; whyUs: Base & { benefitsHeading: string; benefits: SeoCard[]; servicesHeading: string; servicesIntro: string; services: string[]; final: FinalCta }; contact: Base & { stepsHeading: string; steps: SeoCard[] }; ui: {faq: string; previous: string; next: string; more: string; onPage: string} };

export const remainingPages: Record<Locale, Copy> = {
  "en": {
    "expertise": {
      "breadcrumb": [
        "Home",
        "Expertise"
      ],
      "hero": {
        "tagline": "Our Expertise",
        "heading": "Industry Cost & Profitability Solutions in Dubai",
        "description": "Every industry has different costs and ways of earning revenue. Al Fateh helps businesses understand where money is spent, review budgets and assess profit margins using relevant financial data."
      },
      "industryHeading": "Industry-Specific Accounting & Advisory Expertise",
      "otherHeading": "Other Business Sectors",
      "otherBody": "Our cost analysis approach may also support logistics, facilities management, professional services and other service-based businesses.",
      "stepsHeading": "How We Tailor Our Advisory Support to Your Industry",
      "steps": [
        {
          "heading": "Understand Your Business",
          "body": "We review how your business operates and the costs that affect your performance."
        },
        {
          "heading": "Review Financial Information",
          "body": "We assess available records and identify the areas that need attention."
        },
        {
          "heading": "Focus on Relevant Costs",
          "body": "We tailor the scope of cost analysis to your business goals and available data."
        }
      ],
      "accountingLink": "Learn more about our accounting and cost control services.",
      "final": {
        "heading": "Looking for Industry-Specific Advisory Support?",
        "description": "Speak with our team to discuss the financial and operational needs of your business.",
        "primary": "Discuss Your Industry Requirements",
        "secondary": "Explore Services"
      }
    },
    "whyUs": {
      "breadcrumb": [
        "Home",
        "Why Us"
      ],
      "hero": {
        "tagline": "Why Al Fateh",
        "heading": "Why Choose Al Fateh Advisory in Dubai?",
        "description": "We help businesses in Dubai and across the UAE understand their finances, manage costs and make informed business decisions. Our approach focuses on practical advice, clear communication and support tailored to your business needs."
      },
      "benefitsHeading": "What Our Clients Can Expect",
      "benefits": [
        {
          "heading": "Clear Financial Records",
          "body": "We help keep your financial records organised and support accurate reporting."
        },
        {
          "heading": "Tax Readiness",
          "body": "We help prepare your records for tax reporting and compliance within the agreed service scope."
        },
        {
          "heading": "Better Cost Visibility",
          "body": "We review spending to help you understand where your business spends money and what drives your costs."
        },
        {
          "heading": "Practical Management Reporting",
          "body": "We prepare financial reports that help you review cash flow, expenses and business performance."
        },
        {
          "heading": "Strategic Business Insights",
          "body": "We use market and business analysis to help you assess opportunities and plan your next steps."
        },
        {
          "heading": "Flexible Advisory Support",
          "body": "Choose project-based or ongoing support based on your business requirements and agreed scope."
        }
      ],
      "servicesHeading": "Comprehensive Advisory Support for Your Business",
      "servicesIntro": "Whether you need assistance with financial records, a new business project or changes to your daily operations, Al Fateh offers advisory services aligned with your business goals.",
      "services": [
        "Accounting and Financial Advisory",
        "Feasibility Studies Consultancy",
        "Maritime Consultancy",
        "Innovation & Artificial Intelligence Consultancy"
      ],
      "final": {
        "heading": "Find the Right Advisory Support for Your Business",
        "description": "Speak with the Al Fateh team about your requirements. We will help you understand the available services and discuss the next steps.",
        "primary": "Request Consultation",
        "secondary": "Explore Services"
      }
    },
    "contact": {
      "breadcrumb": [
        "Home",
        "Contact Us"
      ],
      "hero": {
        "tagline": "Contact Us",
        "heading": "Let’s Get In Touch!",
        "description": "Looking for accounting, tax, feasibility study, maritime or AI consultancy support? Share your business requirements with our team, and we will help you discuss the appropriate next steps."
      },
      "stepsHeading": "What Happens After You Contact Us?",
      "steps": [
        {
          "heading": "Review Your Request",
          "body": "Our team reviews your contact details and business requirements."
        },
        {
          "heading": "Initial Consultation",
          "body": "We schedule a discussion meeting or call to understand your needs."
        },
        {
          "heading": "Define the Advisory Scope",
          "body": "We discuss the services and support required for your business."
        },
        {
          "heading": "Propose an Engagement",
          "body": "We explain the proposed approach and next steps."
        }
      ]
    },
    "ui": {
      "faq": "Frequently Asked Questions",
      "previous": "Previous",
      "next": "Next",
      "more": "More services",
      "onPage": "On this page"
    }
  },
  "ar": {
    "expertise": {
      "breadcrumb": [
        "الرئيسية",
        "خبراتنا"
      ],
      "hero": {
        "tagline": "خبراتنا",
        "heading": "حلول التكاليف والربحية للقطاعات في دبي",
        "description": "لكل قطاع تكاليفه وأساليب تحقيق الإيرادات الخاصة به. يساعد الفاتح الشركات على فهم أوجه الإنفاق ومراجعة الميزانيات وتقييم هوامش الربح باستخدام البيانات المالية ذات الصلة."
      },
      "industryHeading": "خبرات محاسبية واستشارية متخصصة حسب القطاع",
      "otherHeading": "قطاعات الأعمال الأخرى",
      "otherBody": "قد يدعم نهجنا لتحليل التكاليف أيضاً أعمال الخدمات اللوجستية وإدارة المرافق والخدمات المهنية وغيرها من شركات الخدمات.",
      "stepsHeading": "كيف نكيف دعمنا الاستشاري مع قطاع أعمالك؟",
      "steps": [
        {
          "heading": "فهم أعمالك",
          "body": "نراجع كيفية تشغيل أعمالك والتكاليف التي تؤثر في أدائها."
        },
        {
          "heading": "مراجعة المعلومات المالية",
          "body": "نقيّم السجلات المتاحة ونحدد المجالات التي تحتاج إلى اهتمام."
        },
        {
          "heading": "التركيز على التكاليف ذات الصلة",
          "body": "نكيف نطاق تحليل التكاليف وفق أهداف أعمالك والبيانات المتاحة."
        }
      ],
      "accountingLink": "تعرّف على المزيد حول خدمات المحاسبة وضبط التكاليف لدينا.",
      "final": {
        "heading": "هل تبحث عن دعم استشاري متخصص في قطاعك؟",
        "description": "تحدث مع فريقنا لمناقشة الاحتياجات المالية والتشغيلية لأعمالك.",
        "primary": "ناقش متطلبات قطاعك",
        "secondary": "استكشف الخدمات"
      }
    },
    "whyUs": {
      "breadcrumb": [
        "الرئيسية",
        "لماذا نحن"
      ],
      "hero": {
        "tagline": "لماذا الفاتح",
        "heading": "لماذا تختار الفاتح للاستشارات في دبي؟",
        "description": "نساعد الشركات في دبي وأنحاء الإمارات على فهم أوضاعها المالية وإدارة التكاليف واتخاذ قرارات أعمال مدروسة. ونركز على المشورة العملية والتواصل الواضح والدعم المصمم وفق احتياجات أعمالك."
      },
      "benefitsHeading": "ما الذي يمكن لعملائنا توقعه؟",
      "benefits": [
        {
          "heading": "سجلات مالية واضحة",
          "body": "نساعد على تنظيم سجلاتك المالية ودعم إعداد تقارير دقيقة."
        },
        {
          "heading": "الجاهزية الضريبية",
          "body": "نساعد على إعداد سجلاتك للتقارير والامتثال الضريبي ضمن نطاق الخدمة المتفق عليه."
        },
        {
          "heading": "وضوح التكاليف",
          "body": "نراجع الإنفاق لمساعدتك على فهم أوجه إنفاق أعمالك والعوامل المؤثرة في التكاليف."
        },
        {
          "heading": "تقارير إدارية عملية",
          "body": "نعد تقارير مالية تساعدك على مراجعة التدفقات النقدية والنفقات وأداء الأعمال."
        },
        {
          "heading": "رؤى استراتيجية للأعمال",
          "body": "نستخدم تحليل السوق والأعمال لمساعدتك على تقييم الفرص والتخطيط للخطوات التالية."
        },
        {
          "heading": "دعم استشاري مرن",
          "body": "اختر الدعم المرتبط بمشروع أو الدعم المستمر بناءً على احتياجات أعمالك والنطاق المتفق عليه."
        }
      ],
      "servicesHeading": "دعم استشاري شامل لأعمالك",
      "servicesIntro": "سواء كنت تحتاج إلى المساعدة في السجلات المالية أو مشروع جديد أو تغييرات في العمليات اليومية، يقدم الفاتح خدمات استشارية تتوافق مع أهداف أعمالك.",
      "services": [
        "المحاسبة والاستشارات المالية",
        "استشارات دراسات الجدوى",
        "الاستشارات البحرية",
        "استشارات الابتكار والذكاء الاصطناعي"
      ],
      "final": {
        "heading": "اعثر على الدعم الاستشاري المناسب لأعمالك",
        "description": "تحدث مع فريق الفاتح بشأن متطلباتك. سنساعدك على فهم الخدمات المتاحة ومناقشة الخطوات التالية.",
        "primary": "اطلب استشارة",
        "secondary": "استكشف الخدمات"
      }
    },
    "contact": {
      "breadcrumb": [
        "الرئيسية",
        "تواصل معنا"
      ],
      "hero": {
        "tagline": "تواصل معنا",
        "heading": "لنتواصل معاً!",
        "description": "هل تبحث عن دعم في المحاسبة أو الضرائب أو دراسات الجدوى أو الاستشارات البحرية أو استشارات الذكاء الاصطناعي؟ شارك فريقنا متطلبات أعمالك لنساعدك على مناقشة الخطوات التالية المناسبة."
      },
      "stepsHeading": "ماذا يحدث بعد تواصلك معنا؟",
      "steps": [
        {
          "heading": "مراجعة طلبك",
          "body": "يراجع فريقنا بيانات التواصل ومتطلبات أعمالك."
        },
        {
          "heading": "الاستشارة الأولية",
          "body": "نرتب اجتماعاً أو مكالمة لفهم احتياجاتك."
        },
        {
          "heading": "تحديد نطاق الاستشارات",
          "body": "نناقش الخدمات والدعم المطلوب لأعمالك."
        },
        {
          "heading": "اقتراح آلية التعاون",
          "body": "نوضح النهج المقترح والخطوات التالية."
        }
      ]
    },
    "ui": {
      "faq": "الأسئلة الشائعة",
      "previous": "السابق",
      "next": "التالي",
      "more": "خدمات أخرى",
      "onPage": "في هذه الصفحة"
    }
  }
};
