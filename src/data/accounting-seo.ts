import type { Locale } from "@/lib/i18n";

export type AccountingGroup = { heading: string; body?: string; points?: string[] };
type AccountingSection = { id: string; media: string; heading: string; intro: string; cta: string; whatsapp: boolean; note: string | null; groups: AccountingGroup[] };
type AccountingCopy = {
  meta: { title: string; description: string };
  breadcrumb: string[];
  hero: { tagline: string; heading: string; description: string; cta: string };
  sections: AccountingSection[];
  industry: { heading: string; intro: string; note: string; cta: string; cards: { heading: string; points: string[] }[] };
  faqHeading: string;
  faqs: { question: string; answer: string }[];
  final: { heading: string; description: string };
  nav: { faq: string; industry: string; previous: string; next: string; more: string; onPage: string; accounting: string };
  schema: { catalog: string; serviceName: string; serviceType: string; serviceDescription: string; vatName: string; vatDescription: string; country: string; city: string; businessAudience: string };
};

// English: SEO-supplied copy. Arabic: localized draft for editorial review.
export const accountingSeo: Record<Locale, AccountingCopy> = {
  "en": {
    "meta": {
      "title": "Outsourced Accounting Bookkeeping Services | Corporate Tax Consultants Dubai",
      "description": "Alfateh accounting and bookkeeping firm offers outsourced finance, bookkeeping, cost accounting, corporate tax and VAT compliance support for businesses in Dubai and across the UAE."
    },
    "breadcrumb": [
      "Home",
      "Services",
      "Accounting Services"
    ],
    "hero": {
      "tagline": "Clear Accounts. Better Business Decisions.",
      "heading": "Professional Accounting Services in Dubai",
      "description": "Al Fateh provides accounting and bookkeeping services in Dubai to help businesses manage their finances, track costs and improve financial performance. Our services cover outsourced accounting, corporate tax, VAT compliance, cost control and business advisory. We offer flexible support based on your business needs and goals.",
      "cta": "Get a Consultation"
    },
    "sections": [
      {
        "id": "outsourced-finance-and-accounting",
        "media": "Outsourced Finance & Accounting",
        "heading": "Outsourced Accounting & Bookkeeping Services in Dubai",
        "intro": "Our outsourced accounting services in Dubai provide flexible finance support without the full cost of an in-house team. Choose assistance with selected accounting tasks or an ongoing finance function based on your business needs.",
        "cta": "Discuss Your Accounting Requirements",
        "whatsapp": true,
        "note": null,
        "groups": [
          {
            "heading": "Managed Accounting Services",
            "points": [
              "Daily bookkeeping and transaction recording",
              "Accounts payable and receivable support",
              "Bank and balance sheet reconciliations",
              "Month-end and year-end closing support"
            ]
          },
          {
            "heading": "Financial Reporting & Finance Operations",
            "points": [
              "Financial statement and expert report preparation",
              "Monthly financial and management reports",
              "Cash flow and working capital tracking",
              "Finance system and process improvements",
              "Ongoing finance support tailored to your business"
            ]
          }
        ]
      },
      {
        "id": "corporate-tax-and-tax-advisory",
        "media": "Corporate Tax & Tax Advisory",
        "heading": "Corporate Tax & VAT Advisory Services in Dubai",
        "intro": "Our corporate tax advisory services help businesses understand their tax duties under UAE rules. We review financial records, identify potential risks and support informed tax decisions.",
        "cta": "Discuss Your Tax Requirements",
        "whatsapp": true,
        "note": "All tax work is subject to applicable UAE rules, the agreed service scope and any required professional authorisation.",
        "groups": [
          {
            "heading": "Corporate Tax Compliance & Reporting",
            "points": [
              "Corporate tax compliance support",
              "Tax-related financial reporting",
              "Financial record and document reviews",
              "Filing coordination within the agreed scope"
            ]
          },
          {
            "heading": "Tax Planning & Risk Management",
            "points": [
              "Corporate tax impact assessments",
              "Tax health checks and risk identification",
              "Business transaction and structure reviews",
              "Lawful tax efficiency and after-tax profit analysis"
            ]
          }
        ]
      },
      {
        "id": "cost-accounting-and-cost-control",
        "media": "Cost Accounting & Cost Control",
        "heading": "Cost Accounting Services in Dubai",
        "intro": "Our cost accounting services in Dubai help businesses understand their costs, track spending and assess profit margins. We provide financial insights to support better pricing and budget decisions.",
        "cta": "Discuss Your Cost Control Requirements",
        "whatsapp": false,
        "note": null,
        "groups": [
          {
            "heading": "Understand Your Costs",
            "body": "Assess the cost of each product, service, treatment, vehicle or project."
          },
          {
            "heading": "Control Business Spending",
            "body": "Compare actual spending with planned budgets. Identify cost differences and areas of avoidable spending."
          },
          {
            "heading": "Improve Profit Margins",
            "body": "Review pricing, gross margins, break-even points and business performance."
          },
          {
            "heading": "Core Cost Accounting Services",
            "points": [
              "Cost structure assessment and cost allocation",
              "Budgeting and financial forecasting",
              "Cost and budget variance analysis",
              "Cost control procedures and management reports",
              "Pricing, profit margin and break-even analysis"
            ]
          }
        ]
      },
      {
        "id": "business-strategy-and-market-advisory",
        "media": "Business Strategy & Market Advisory",
        "heading": "Business Strategy & Financial Advisory Services",
        "intro": "We help business owners understand their market position, assess growth opportunities and make informed plans. Our approach uses relevant data and insights to support business decisions.",
        "cta": "Discuss Your Business Advisory Requirements",
        "whatsapp": false,
        "note": "Research methods, data sources and deliverables are agreed before the work begins.",
        "groups": [
          {
            "heading": "Business Assessment & Market Insight",
            "points": [
              "SWOT analysis and business assessment",
              "Market and industry research",
              "Competitor analysis and market positioning",
              "Customer, product and service performance reviews"
            ]
          },
          {
            "heading": "Business Planning & Growth Advisory",
            "points": [
              "Strategic planning and growth priorities",
              "Financial performance and profit analysis",
              "Business opportunity assessments",
              "Practical recommendations aligned with business goals"
            ]
          }
        ]
      }
    ],
    "industry": {
      "heading": "Industry-Specific Cost Accounting Solutions",
      "intro": "Al Fateh provides tailored cost accounting solutions based on each industry's business model, operations and financial data to help businesses understand costs, track spending, assess profit margins and make informed financial decisions.",
      "note": "Our cost accounting approach may also support logistics, facilities management, professional services and other service-based businesses.",
      "cta": "Discuss Your Industry Requirements",
      "cards": [
        {
          "heading": "Construction & Contracting",
          "points": [
            "Project costing and budget control",
            "Material, labour and subcontractor costs",
            "Budget-versus-actual cost tracking",
            "Project profit margin analysis"
          ]
        },
        {
          "heading": "Hospitals & Healthcare Facilities",
          "points": [
            "Department-level cost analysis",
            "Operating expense tracking",
            "Medical supply cost control",
            "Profit analysis by healthcare service"
          ]
        },
        {
          "heading": "Medical Clinics & Dental Centres",
          "points": [
            "Cost per consultation and treatment",
            "Medical supplies and laboratory costs",
            "Staff and operating expense analysis",
            "Profit margins by treatment or service"
          ]
        },
        {
          "heading": "Car Showrooms & Automotive",
          "points": [
            "Vehicle purchase and landed cost analysis",
            "Profit margins per vehicle",
            "Stock and inventory cost tracking",
            "Sales commission and expense control"
          ]
        },
        {
          "heading": "Restaurants & Hospitality",
          "points": [
            "Food and beverage cost analysis",
            "Recipe costing and waste tracking",
            "Labour and overhead cost control",
            "Profit margin analysis by outlet"
          ]
        },
        {
          "heading": "Trading, Retail & Distribution",
          "points": [
            "Product costing and gross margins",
            "Inventory and stock movement analysis",
            "Supplier and purchasing cost reviews",
            "Branch and product profitability"
          ]
        },
        {
          "heading": "Manufacturing & Industrial Businesses",
          "points": [
            "Raw material and production costing",
            "Labour and overhead allocation",
            "Waste and budget variance analysis",
            "Unit costs and product profit margins"
          ]
        }
      ]
    },
    "faqHeading": "Frequently Asked Questions",
    "faqs": [
      {
        "question": "What accounting services does Al Fateh provide in Dubai?",
        "answer": "Al Fateh provides accounting and bookkeeping services, outsourced finance support, corporate tax advisory, VAT compliance, cost accounting and business advisory services."
      },
      {
        "question": "Who can benefit from outsourced accounting services in Dubai?",
        "answer": "Businesses that need professional finance support without the full cost of an in-house team can benefit from outsourced accounting services. We offer flexible support based on the agreed scope of work."
      },
      {
        "question": "What is included in accounting and bookkeeping services?",
        "answer": "Our services cover daily bookkeeping, transaction recording, accounts payable and receivable, bank and balance sheet reconciliations, and month-end and year-end closing support."
      },
      {
        "question": "What financial reporting services does Al Fateh provide?",
        "answer": "At Al Fateh, we provide financial statement preparation, monthly management reports, cash flow monitoring, and expert financial reports. We also help businesses understand their working capital and financial position. Our team provides clear financial insights to help businesses make better and more informed decisions."
      },
      {
        "question": "Does Al Fateh prepare financial expert reports?",
        "answer": "Yes. Al Fateh assists with financial expert report preparation based on business records, financial data and the agreed scope of work."
      },
      {
        "question": "How can corporate tax consultants in Dubai help my business?",
        "answer": "Our corporate tax advisors help businesses understand their tax responsibilities, review financial records, identify risks and manage tax reporting requirements within the agreed scope."
      },
      {
        "question": "What does corporate tax planning and risk management include?",
        "answer": "It includes corporate tax impact assessments, tax health checks, identifying potential risks, reviewing business transactions and assessing lawful tax efficiency options."
      },
      {
        "question": "How can VAT consultants in Dubai help businesses?",
        "answer": "Our VAT consultants help businesses understand VAT requirements, review financial records and manage VAT reporting and compliance. We provide guidance based on your business needs."
      },
      {
        "question": "Does Al Fateh assist with VAT registration and return filing?",
        "answer": "Yes. We provide guidance on VAT registration, return preparation and filing procedures within the agreed service scope and applicable UAE regulations."
      },
      {
        "question": "Are there any limitations on tax advisory services?",
        "answer": "All corporate tax and VAT services are subject to applicable UAE rules, the agreed scope of work and any required professional authorisation."
      },
      {
        "question": "How can cost accounting services in Dubai help businesses?",
        "answer": "Cost accounting helps businesses understand their costs, track spending and assess profit margins. It supports better decisions about budgets, pricing and financial performance."
      },
      {
        "question": "Which industries can benefit from Al Fateh's cost accounting services?",
        "answer": "We support construction, healthcare, medical clinics, automotive, hospitality, retail, trading and manufacturing businesses. Other suitable sectors may include logistics, facilities management and professional services."
      },
      {
        "question": "How are cost accounting solutions tailored to different businesses?",
        "answer": "We adapt our cost analysis to each business's operating model and available financial data. Our approach can be applied to product costs, service costs, inventory and project expenses."
      },
      {
        "question": "What does business strategy and market advisory include?",
        "answer": "Our services cover market research, competitor analysis, SWOT assessment, financial performance reviews, growth planning and business opportunity assessments."
      },
      {
        "question": "How does Al Fateh conduct business research and analysis?",
        "answer": "Depending on the agreed scope, we use published data, client records or primary research. The findings help businesses understand their market position, assess opportunities and plan for growth."
      },
      {
        "question": "Does Al Fateh offer confidential accounting and advisory support?",
        "answer": "Yes. A non-disclosure agreement (NDA) is available on request to support confidential business engagements."
      },
      {
        "question": "How can I book an accounting consultation with Al Fateh?",
        "answer": "You can request a consultation through our contact page or reach our advisory team by phone or WhatsApp to discuss your business requirements."
      }
    ],
    "final": {
      "heading": "Looking for Professional Accounting Services in Dubai?",
      "description": "Get practical financial support for your accounting, corporate tax, cost control and business advisory needs. Speak with the Al Fateh team to discuss the right service for your business."
    },
    "nav": {
      "faq": "Questions",
      "industry": "Industry solutions",
      "previous": "Previous",
      "next": "Next",
      "more": "More services",
      "onPage": "On this page",
      "accounting": "Accounting"
    },
    "schema": {
      "catalog": "Accounting and Advisory Services",
      "serviceName": "Accounting Services in Dubai",
      "serviceType": "Accounting and bookkeeping services",
      "serviceDescription": "Accounting and bookkeeping, outsourced finance, corporate tax advisory, VAT advisory and compliance, cost accounting and business advisory for businesses in Dubai and the UAE.",
      "vatName": "VAT Advisory & Compliance",
      "vatDescription": "VAT registration guidance, return preparation and filing support, financial record reviews, VAT compliance and reporting support within the agreed service scope and applicable UAE regulations.",
      "country": "United Arab Emirates",
      "city": "Dubai",
      "businessAudience": "Businesses"
    }
  },
  "ar": {
    "meta": {
      "title": "خدمات المحاسبة ومسك الدفاتر الخارجية | مستشارو ضريبة الشركات في دبي",
      "description": "تقدم الفاتح خدمات التمويل الخارجي ومسك الدفاتر ومحاسبة التكاليف وضريبة الشركات ودعم الامتثال لضريبة القيمة المضافة للشركات في دبي وجميع أنحاء الإمارات."
    },
    "breadcrumb": [
      "الرئيسية",
      "الخدمات",
      "الخدمات المحاسبية"
    ],
    "hero": {
      "tagline": "حسابات واضحة. قرارات أعمال أفضل.",
      "heading": "خدمات محاسبية احترافية في دبي",
      "description": "تقدم الفاتح خدمات المحاسبة ومسك الدفاتر في دبي لمساعدة الشركات على إدارة شؤونها المالية وتتبع التكاليف وتحسين أدائها المالي. تشمل خدماتنا المحاسبة الخارجية وضريبة الشركات والامتثال لضريبة القيمة المضافة وضبط التكاليف واستشارات الأعمال. نوفر دعماً مرناً حسب احتياجات أعمالكم وأهدافها.",
      "cta": "احجز استشارة"
    },
    "sections": [
      {
        "id": "outsourced-finance-and-accounting",
        "media": "Outsourced Finance & Accounting",
        "heading": "خدمات المحاسبة الخارجية ومسك الدفاتر في دبي",
        "intro": "توفر خدماتنا للمحاسبة الخارجية في دبي دعماً مالياً مرناً دون تحمل التكلفة الكاملة لفريق مالي داخلي. يمكنكم اختيار الدعم في مهام محاسبية محددة أو دعم مالي مستمر حسب احتياجات أعمالكم.",
        "cta": "ناقش متطلباتكم المحاسبية",
        "whatsapp": true,
        "note": null,
        "groups": [
          {
            "heading": "خدمات المحاسبة المُدارة",
            "points": [
              "مسك الدفاتر يومياً وتسجيل المعاملات",
              "دعم الحسابات الدائنة والمدينة",
              "التسويات البنكية وتسويات حسابات الميزانية العمومية",
              "دعم الإقفال الشهري والسنوي"
            ]
          },
          {
            "heading": "التقارير المالية والعمليات المالية",
            "points": [
              "إعداد القوائم المالية وتقارير الخبرة المالية",
              "التقارير المالية والإدارية الشهرية",
              "متابعة التدفقات النقدية ورأس المال العامل",
              "تحسين الأنظمة والإجراءات المالية",
              "دعم مالي مستمر يلائم احتياجات أعمالكم"
            ]
          }
        ]
      },
      {
        "id": "corporate-tax-and-tax-advisory",
        "media": "Corporate Tax & Tax Advisory",
        "heading": "خدمات استشارات ضريبة الشركات وضريبة القيمة المضافة في دبي",
        "intro": "تساعد خدماتنا لاستشارات ضريبة الشركات المؤسسات على فهم التزاماتها الضريبية وفقاً للقواعد المعمول بها في دولة الإمارات. نراجع السجلات المالية ونحدد المخاطر المحتملة وندعم اتخاذ قرارات ضريبية مدروسة.",
        "cta": "ناقش متطلباتكم الضريبية",
        "whatsapp": true,
        "note": "تخضع جميع الأعمال الضريبية للقواعد المعمول بها في دولة الإمارات ونطاق الخدمة المتفق عليه وأي ترخيص مهني مطلوب.",
        "groups": [
          {
            "heading": "الامتثال لضريبة الشركات وإعداد التقارير",
            "points": [
              "دعم الامتثال لضريبة الشركات",
              "إعداد التقارير المالية المتعلقة بالضرائب",
              "مراجعة السجلات والمستندات المالية",
              "تنسيق تقديم الإقرارات ضمن نطاق العمل المتفق عليه"
            ]
          },
          {
            "heading": "التخطيط الضريبي وإدارة المخاطر",
            "points": [
              "تقييم أثر ضريبة الشركات",
              "مراجعة الوضع الضريبي وتحديد المخاطر",
              "مراجعة المعاملات والهياكل التجارية",
              "تحليل الكفاءة الضريبية المشروعة والأرباح بعد الضريبة"
            ]
          }
        ]
      },
      {
        "id": "cost-accounting-and-cost-control",
        "media": "Cost Accounting & Cost Control",
        "heading": "خدمات محاسبة التكاليف في دبي",
        "intro": "تساعد خدماتنا لمحاسبة التكاليف في دبي الشركات على فهم تكاليفها وتتبع الإنفاق وتقييم هوامش الربح. نقدم رؤى مالية تدعم اتخاذ قرارات أفضل بشأن التسعير والميزانيات.",
        "cta": "ناقش متطلبات ضبط التكاليف",
        "whatsapp": false,
        "note": null,
        "groups": [
          {
            "heading": "فهم تكاليفكم",
            "body": "تقييم تكلفة كل منتج أو خدمة أو علاج أو مركبة أو مشروع."
          },
          {
            "heading": "ضبط إنفاق الأعمال",
            "body": "مقارنة الإنفاق الفعلي بالميزانيات المخططة وتحديد فروق التكاليف وأوجه الإنفاق التي يمكن تجنبها."
          },
          {
            "heading": "تحسين هوامش الربح",
            "body": "مراجعة التسعير وهوامش الربح الإجمالية ونقاط التعادل وأداء الأعمال."
          },
          {
            "heading": "خدمات محاسبة التكاليف الأساسية",
            "points": [
              "تقييم هيكل التكاليف وتوزيعها",
              "إعداد الميزانيات والتوقعات المالية",
              "تحليل انحرافات التكاليف والميزانيات",
              "إجراءات ضبط التكاليف والتقارير الإدارية",
              "تحليل التسعير وهوامش الربح ونقطة التعادل"
            ]
          }
        ]
      },
      {
        "id": "business-strategy-and-market-advisory",
        "media": "Business Strategy & Market Advisory",
        "heading": "خدمات استراتيجية الأعمال والاستشارات المالية",
        "intro": "نساعد أصحاب الأعمال على فهم موقعهم في السوق وتقييم فرص النمو ووضع خطط مدروسة. نعتمد على البيانات والرؤى ذات الصلة لدعم قرارات الأعمال.",
        "cta": "ناقش متطلبات استشارات الأعمال",
        "whatsapp": false,
        "note": "يتم الاتفاق على منهجية البحث ومصادر البيانات والمخرجات قبل بدء العمل.",
        "groups": [
          {
            "heading": "تقييم الأعمال ورؤى السوق",
            "points": [
              "تحليل نقاط القوة والضعف والفرص والتهديدات (SWOT) وتقييم الأعمال",
              "أبحاث السوق والقطاع",
              "تحليل المنافسين وتحديد موقع الأعمال في السوق",
              "مراجعة أداء العملاء والمنتجات والخدمات"
            ]
          },
          {
            "heading": "تخطيط الأعمال واستشارات النمو",
            "points": [
              "التخطيط الاستراتيجي وأولويات النمو",
              "تحليل الأداء المالي والأرباح",
              "تقييم فرص الأعمال",
              "توصيات عملية تتوافق مع أهداف الأعمال"
            ]
          }
        ]
      }
    ],
    "industry": {
      "heading": "حلول محاسبة التكاليف المتخصصة حسب القطاع",
      "intro": "تقدم الفاتح حلولاً مخصصة لمحاسبة التكاليف بناءً على نموذج الأعمال والعمليات والبيانات المالية لكل قطاع، لمساعدة الشركات على فهم التكاليف وتتبع الإنفاق وتقييم هوامش الربح واتخاذ قرارات مالية مدروسة.",
      "note": "يمكن تطبيق منهجنا في محاسبة التكاليف أيضاً على الخدمات اللوجستية وإدارة المرافق والخدمات المهنية وغيرها من الأعمال القائمة على تقديم الخدمات.",
      "cta": "ناقش متطلبات قطاعكم",
      "cards": [
        {
          "heading": "البناء والمقاولات",
          "points": [
            "حساب تكاليف المشاريع وضبط الميزانيات",
            "تكاليف المواد والعمالة والمقاولين من الباطن",
            "متابعة التكاليف الفعلية مقابل الميزانية",
            "تحليل هوامش ربح المشاريع"
          ]
        },
        {
          "heading": "المستشفيات والمنشآت الصحية",
          "points": [
            "تحليل التكاليف على مستوى الأقسام",
            "متابعة المصروفات التشغيلية",
            "ضبط تكاليف المستلزمات الطبية",
            "تحليل الأرباح حسب الخدمة الصحية"
          ]
        },
        {
          "heading": "العيادات الطبية ومراكز الأسنان",
          "points": [
            "تكلفة الاستشارة والعلاج",
            "تكاليف المستلزمات الطبية والمختبرات",
            "تحليل تكاليف الموظفين والمصروفات التشغيلية",
            "هوامش الربح حسب العلاج أو الخدمة"
          ]
        },
        {
          "heading": "معارض السيارات وقطاع السيارات",
          "points": [
            "تحليل تكاليف شراء المركبات والتكلفة الإجمالية حتى وصولها",
            "هوامش الربح لكل مركبة",
            "متابعة تكاليف المخزون",
            "ضبط عمولات المبيعات والمصروفات"
          ]
        },
        {
          "heading": "المطاعم والضيافة",
          "points": [
            "تحليل تكاليف الأغذية والمشروبات",
            "حساب تكلفة الوصفات ومتابعة الهدر",
            "ضبط تكاليف العمالة والمصاريف غير المباشرة",
            "تحليل هوامش الربح حسب الفرع"
          ]
        },
        {
          "heading": "التجارة والتجزئة والتوزيع",
          "points": [
            "حساب تكاليف المنتجات وهوامش الربح الإجمالية",
            "تحليل المخزون وحركته",
            "مراجعة تكاليف الموردين والمشتريات",
            "ربحية الفروع والمنتجات"
          ]
        },
        {
          "heading": "التصنيع والأعمال الصناعية",
          "points": [
            "حساب تكاليف المواد الخام والإنتاج",
            "توزيع تكاليف العمالة والمصاريف غير المباشرة",
            "تحليل الهدر وانحرافات الميزانية",
            "تكلفة الوحدة وهوامش ربح المنتجات"
          ]
        }
      ]
    },
    "faqHeading": "الأسئلة الشائعة",
    "faqs": [
      {
        "question": "ما خدمات المحاسبة التي تقدمها الفاتح في دبي؟",
        "answer": "تقدم الفاتح خدمات المحاسبة ومسك الدفاتر والدعم المالي الخارجي واستشارات ضريبة الشركات والامتثال لضريبة القيمة المضافة ومحاسبة التكاليف واستشارات الأعمال."
      },
      {
        "question": "من يمكنه الاستفادة من خدمات المحاسبة الخارجية في دبي؟",
        "answer": "يمكن للشركات التي تحتاج إلى دعم مالي احترافي دون تحمل التكلفة الكاملة لفريق داخلي الاستفادة من خدمات المحاسبة الخارجية. نقدم دعماً مرناً بناءً على نطاق العمل المتفق عليه."
      },
      {
        "question": "ماذا تشمل خدمات المحاسبة ومسك الدفاتر؟",
        "answer": "تشمل خدماتنا مسك الدفاتر يومياً وتسجيل المعاملات والحسابات الدائنة والمدينة والتسويات البنكية وتسويات حسابات الميزانية العمومية ودعم الإقفال الشهري والسنوي."
      },
      {
        "question": "ما خدمات التقارير المالية التي تقدمها الفاتح؟",
        "answer": "في الفاتح، نقدم خدمات إعداد القوائم المالية والتقارير الإدارية الشهرية ومتابعة التدفقات النقدية وتقارير الخبرة المالية. كما نساعد الشركات على فهم رأس مالها العامل ووضعها المالي. ويقدم فريقنا رؤى مالية واضحة لمساعدة الشركات على اتخاذ قرارات أفضل وأكثر استنارة."
      },
      {
        "question": "هل يعدّ الفاتح تقارير الخبرة المالية؟",
        "answer": "نعم. يساعد الفاتح في إعداد تقارير الخبرة المالية استناداً إلى سجلات الأعمال والبيانات المالية ونطاق العمل المتفق عليه."
      },
      {
        "question": "كيف يمكن لمستشاري ضريبة الشركات في دبي مساعدة أعمالي؟",
        "answer": "يساعد مستشارونا الشركات على فهم مسؤولياتها الضريبية ومراجعة السجلات المالية وتحديد المخاطر وإدارة متطلبات التقارير الضريبية ضمن النطاق المتفق عليه."
      },
      {
        "question": "ماذا يشمل التخطيط لضريبة الشركات وإدارة المخاطر؟",
        "answer": "يشمل تقييم أثر ضريبة الشركات ومراجعة الوضع الضريبي وتحديد المخاطر المحتملة ومراجعة المعاملات التجارية وتقييم خيارات الكفاءة الضريبية المشروعة."
      },
      {
        "question": "كيف يمكن لمستشاري ضريبة القيمة المضافة في دبي مساعدة الشركات؟",
        "answer": "يساعد مستشارونا الشركات على فهم متطلبات ضريبة القيمة المضافة ومراجعة السجلات المالية وإدارة التقارير والامتثال الضريبي. ونقدم الإرشاد وفقاً لاحتياجات الأعمال."
      },
      {
        "question": "هل تساعد الفاتح في التسجيل لضريبة القيمة المضافة وتقديم الإقرارات؟",
        "answer": "نعم. نقدم الإرشاد بشأن التسجيل وإعداد الإقرارات وإجراءات تقديمها ضمن نطاق الخدمة المتفق عليه والأنظمة المعمول بها في دولة الإمارات."
      },
      {
        "question": "هل توجد قيود على خدمات الاستشارات الضريبية؟",
        "answer": "تخضع جميع خدمات ضريبة الشركات وضريبة القيمة المضافة للقواعد المعمول بها في دولة الإمارات ونطاق العمل المتفق عليه وأي ترخيص مهني مطلوب."
      },
      {
        "question": "كيف تساعد خدمات محاسبة التكاليف في دبي الشركات؟",
        "answer": "تساعد محاسبة التكاليف الشركات على فهم تكاليفها وتتبع الإنفاق وتقييم هوامش الربح، وتدعم اتخاذ قرارات أفضل بشأن الميزانيات والتسعير والأداء المالي."
      },
      {
        "question": "ما القطاعات التي يمكنها الاستفادة من خدمات الفاتح لمحاسبة التكاليف؟",
        "answer": "ندعم شركات البناء والرعاية الصحية والعيادات الطبية والسيارات والضيافة والتجزئة والتجارة والتصنيع. وقد تشمل القطاعات المناسبة الأخرى الخدمات اللوجستية وإدارة المرافق والخدمات المهنية."
      },
      {
        "question": "كيف يتم تخصيص حلول محاسبة التكاليف لمختلف الشركات؟",
        "answer": "نكيّف تحليل التكاليف مع نموذج تشغيل كل شركة والبيانات المالية المتاحة. ويمكن تطبيق منهجنا على تكاليف المنتجات والخدمات والمخزون ومصروفات المشاريع."
      },
      {
        "question": "ماذا تشمل خدمات استراتيجية الأعمال واستشارات السوق؟",
        "answer": "تشمل خدماتنا أبحاث السوق وتحليل المنافسين وتحليل SWOT ومراجعة الأداء المالي وتخطيط النمو وتقييم فرص الأعمال."
      },
      {
        "question": "كيف تجري الفاتح أبحاث وتحليلات الأعمال؟",
        "answer": "حسب نطاق العمل المتفق عليه، نستخدم البيانات المنشورة أو سجلات العملاء أو الأبحاث الأولية. وتساعد النتائج الشركات على فهم موقعها في السوق وتقييم الفرص والتخطيط للنمو."
      },
      {
        "question": "هل تقدم الفاتح خدمات المحاسبة والاستشارات بسرية؟",
        "answer": "نعم. يتوفر اتفاق عدم الإفصاح (NDA) عند الطلب لدعم التعاملات التجارية السرية."
      },
      {
        "question": "كيف يمكنني حجز استشارة محاسبية مع الفاتح؟",
        "answer": "يمكنكم طلب استشارة عبر صفحة التواصل معنا أو الاتصال بفريق الاستشارات هاتفياً أو عبر واتساب لمناقشة متطلبات أعمالكم."
      }
    ],
    "final": {
      "heading": "هل تبحثون عن خدمات محاسبية احترافية في دبي؟",
      "description": "احصلوا على دعم مالي عملي لتلبية احتياجاتكم في المحاسبة وضريبة الشركات وضبط التكاليف واستشارات الأعمال. تواصلوا مع فريق الفاتح لمناقشة الخدمة المناسبة لأعمالكم."
    },
    "nav": {
      "faq": "الأسئلة الشائعة",
      "industry": "حلول القطاعات",
      "previous": "السابق",
      "next": "التالي",
      "more": "المزيد من الخدمات",
      "onPage": "محتويات الصفحة",
      "accounting": "المحاسبة"
    },
    "schema": {
      "catalog": "خدمات المحاسبة والاستشارات",
      "serviceName": "الخدمات المحاسبية في دبي",
      "serviceType": "خدمات المحاسبة ومسك الدفاتر",
      "serviceDescription": "خدمات المحاسبة ومسك الدفاتر والتمويل الخارجي واستشارات ضريبة الشركات وضريبة القيمة المضافة والامتثال ومحاسبة التكاليف واستشارات الأعمال للشركات في دبي والإمارات.",
      "vatName": "استشارات ضريبة القيمة المضافة والامتثال",
      "vatDescription": "الإرشاد في التسجيل وإعداد الإقرارات ودعم تقديمها ومراجعة السجلات المالية ودعم الامتثال والتقارير ضمن نطاق الخدمة المتفق عليه والأنظمة المعمول بها في الإمارات.",
      "country": "الإمارات العربية المتحدة",
      "city": "دبي",
      "businessAudience": "الشركات"
    }
  }
};
