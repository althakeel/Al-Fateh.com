import type { Locale } from "@/lib/i18n";
export type SeoCard = { heading: string; body: string };
export type SeoCta = { label: string; kind: "contact" | "whatsapp" };
export type SeoFaq = { question: string; answer: string; link?: { path: string; text: string } };
export type SeoHero = { tagline: string; heading: string; description: string };
export type SeoSection = { id: string; heading: string; intro?: string; media?: string; cards?: SeoCard[]; steps?: SeoCard[]; points?: string[]; comparison?: SeoCard[]; columns?: string[]; cta?: SeoCta };
export type ServiceSeo = { title: string; meta: { title: string; description: string }; keywords: string[]; breadcrumb: string[]; hero: SeoHero; primary: string; secondary: string; sections: SeoSection[]; faqs: SeoFaq[] };

export const remainingServiceSeo: Record<Locale, Record<string, ServiceSeo>> = {
  "en": {
    "feasibility-studies-consultancy": {
      "title": "Feasibility Studies Consultancy",
      "meta": {
        "title": "Business & Financial Feasibility Study Consultants Services in Dubai",
        "description": "Al Fateh offers financial feasibility study services in Dubai for businesses to make informed investment decisions, covering market research, project costs, risks and expected returns across the UAE."
      },
      "keywords": [
        "Feasibility study consultants in Dubai",
        "financial feasibility study services in dubai",
        "Feasibility study services Dubai",
        "Financial feasibility study Dubai",
        "Business feasibility study UAE",
        "Market research and feasibility study Dubai"
      ],
      "breadcrumb": [
        "Home",
        "Services",
        "Feasibility Studies Consultancy"
      ],
      "hero": {
        "tagline": "Al Fateh · Feasibility",
        "heading": "Professional Feasibility Study Services in Dubai",
        "description": "Our feasibility study consultants in Dubai help you test a business idea before you commit funds. We study the market, costs, risks and likely returns. You get a clear view of whether to move ahead, revise the plan or stop."
      },
      "primary": "Get a Consultation",
      "secondary": "Explore Full Service Scope",
      "sections": [
        {
          "id": "market-research",
          "heading": "Market Research & Feasibility Study Services in Dubai",
          "intro": "We combine market research and feasibility study services in Dubai to assess demand. We look at the customers you can reach and the businesses you will compete with. This helps you judge if the market can support your plan.",
          "media": "Market Potential Analysis"
        },
        {
          "id": "scope",
          "heading": "Business & Financial Feasibility Study Services in the UAE",
          "cards": [
            {
              "heading": "Financial Feasibility & Cost-Benefit Analysis",
              "body": "Our financial feasibility study services in Dubai compare planned costs with expected returns. We set out the key assumptions, so you can see what affects the result. We help you judge whether the numbers support your plan."
            },
            {
              "heading": "Risk Assessment",
              "body": "We identify the key risks that could affect your project. We explain ways to reduce each risk and flag issues that may make the plan unsuitable."
            },
            {
              "heading": "Strategic Advice",
              "body": "We turn study findings into clear next steps. We show which actions to take first and how you may need to adapt if costs or market demand change."
            },
            {
              "heading": "Result-Oriented Solutions",
              "body": "You receive a study with the evidence, key assumptions and clear advice. The report helps you explain the findings to your team and make a clear decision."
            }
          ]
        }
      ],
      "faqs": [
        {
          "question": "What is a business feasibility study?",
          "answer": "A business feasibility study tests whether a proposed project can work in practice. It looks at demand, costs, risks and expected returns before you make a commitment."
        },
        {
          "question": "When should I hire feasibility study consultants in Dubai?",
          "answer": "A useful time is before you commit funds to a new project or major business change. This gives you time to test your idea and revise the plan if needed."
        },
        {
          "question": "What is included in a financial feasibility study in Dubai?",
          "answer": "We compare the expected costs and returns of the project. We explain the assumptions behind the calculations and assess whether the figures support the plan."
        },
        {
          "question": "How do market research and feasibility studies work together?",
          "answer": "Market research helps you understand demand, customers and competitors. A feasibility study uses those findings along with cost and risk analysis to test the business idea."
        },
        {
          "question": "How does Al Fateh assess project risks?",
          "answer": "We identify key risks and explain how they could affect the project. We also outline ways to reduce them or explain why a risk may be a reason not to proceed."
        },
        {
          "question": "Can I request a business feasibility study in the UAE for a planned expansion?",
          "answer": "Yes. We can assess a new project or planned expansion based on the market, costs, risks and expected returns."
        },
        {
          "question": "What does a feasibility study help me decide?",
          "answer": "It helps you decide if the project is worth pursuing, needs changes or should not go ahead. Our advice is based on the findings and stated assumptions."
        },
        {
          "question": "What do I receive after the feasibility study?",
          "answer": "You receive a report with the market findings, cost and return analysis, risks, assumptions and a recommendation for the next step."
        },
        {
          "question": "What information do I need to start a feasibility study?",
          "answer": "Share the project idea, target market and any available cost or business data. Our team will discuss the details and agree on the scope with you."
        },
        {
          "question": "How much does a feasibility study cost in Dubai?",
          "answer": "The fee depends on the project scope and type of analysis required. Contact our team to discuss your project and request a quote."
        },
        {
          "question": "How long does a feasibility study take?",
          "answer": "The time needed depends on the size of the project, the study scope and the available data. We can discuss a timeline once we understand your requirements."
        },
        {
          "question": "How can I book a feasibility study consultation?",
          "answer": "You can request a consultation through our contact page or reach our team by phone or WhatsApp."
        }
      ]
    },
    "maritime-consultancy": {
      "title": "Maritime Consultancy",
      "meta": {
        "title": "Maritime Consultancy Services And Shipping Business Advisory Dubai",
        "description": "Get advice on shipping businesses on commercial strategy, risk management, operational efficiency and maritime market positioning with Al Fateh Financial Advisory in Dubai, UAE."
      },
      "keywords": [
        "Maritime consultancy Dubai",
        "Maritime consultants in UAE",
        "Marine consultancy services Dubai",
        "Shipping business consultancy Dubai",
        "Maritime business advisory UAE"
      ],
      "breadcrumb": [
        "Home",
        "Services",
        "Maritime Consultancy"
      ],
      "hero": {
        "tagline": "Al Fateh · Maritime",
        "heading": "Professional Maritime Consultancy in Dubai",
        "description": "Our maritime consultancy in Dubai helps vessel owners and operators build clear business plans. We review your trade, assets and target clients. We then help you manage risks, improve daily operations and plan for growth."
      },
      "primary": "Get a Consultation",
      "secondary": "Explore Full Service Scope",
      "sections": [
        {
          "id": "maritime-strategy",
          "heading": "Maritime Business Advisory Services in the UAE",
          "intro": "Our maritime business advisory services in the UAE help you decide where to compete and which clients to serve. We review your trade, vessels and other assets. We set clear goals to track how your plan performs.",
          "media": "Maritime Business Strategy"
        },
        {
          "id": "scope",
          "heading": "Marine & Maritime Consultancy Services in Dubai",
          "cards": [
            {
              "heading": "Risk Management & Process Improvement",
              "body": "We identify risks that may delay work or affect your business. We review how tasks are carried out and suggest ways to improve them. Our aim is to reduce avoidable delays and make it clear how to respond when problems arise."
            },
            {
              "heading": "Maritime Operations & Management",
              "body": "We help you turn business plans into clear tasks and targets for daily operations. We review results, identify gaps and recommend changes where needed."
            },
            {
              "heading": "Business Development & Marketing",
              "body": "We help your shipping business explain its services in terms clients understand. Our advice focuses on how you present your offer and match your message to what you can deliver."
            },
            {
              "heading": "Results-Oriented Solutions",
              "body": "We provide clear recommendations that your team can put into practice. Each recommendation explains what to change, who should take responsibility and how to measure progress."
            }
          ],
          "cta": {
            "label": "Discuss Your Maritime Business Requirements",
            "kind": "whatsapp"
          }
        },
        {
          "id": "who-we-help",
          "heading": "Who Can Benefit From Our Maritime Consultancy Services?",
          "intro": "Our marine consultancy services in Dubai support the following types of businesses.",
          "cards": [
            {
              "heading": "Vessel Owners",
              "body": "Review how your vessels and other assets support your business goals."
            },
            {
              "heading": "Maritime Operators",
              "body": "Improve daily work processes, manage risks and track business performance."
            },
            {
              "heading": "Shipping Businesses",
              "body": "Assess growth opportunities, define your target clients and build clear plans."
            }
          ]
        },
        {
          "id": "when-to-seek-advice",
          "heading": "When Does Your Maritime Business Need Consultancy?",
          "intro": "Our maritime business advisory can help in the following situations.",
          "points": [
            "You are considering a new market or service and need to assess if it fits your business.",
            "Work is delayed, and you need to find the causes.",
            "Your daily operations do not match your business plan.",
            "Your clients are unclear about the services you offer."
          ],
          "cta": {
            "label": "Speak With Our Advisory Team",
            "kind": "contact"
          }
        },
        {
          "id": "process",
          "heading": "How Our Maritime Consultancy Process Works",
          "steps": [
            {
              "heading": "Understand Your Business",
              "body": "We review your business, assets, clients and current challenges."
            },
            {
              "heading": "Assess Risks & Opportunities",
              "body": "We identify key risks, gaps in daily work and growth opportunities."
            },
            {
              "heading": "Develop an Action Plan",
              "body": "We recommend practical steps and help you set clear targets."
            },
            {
              "heading": "Review Business Performance",
              "body": "Where agreed, we review progress and suggest changes to the plan."
            }
          ],
          "cta": {
            "label": "Discuss Your Business Goals",
            "kind": "contact"
          }
        }
      ],
      "faqs": [
        {
          "question": "What maritime consultancy services does Al Fateh provide in Dubai?",
          "answer": "Our maritime consultancy covers business strategy, risk management, process improvement, operations and market positioning. We help owners and operators develop clear plans that their teams can put into practice."
        },
        {
          "question": "Who can benefit from shipping business consultancy in Dubai?",
          "answer": "Our services are suitable for vessel owners, operators and shipping businesses that need support with growth plans, daily operations or managing risks."
        },
        {
          "question": "Can maritime consultants in the UAE help with both strategy and daily operations?",
          "answer": "Yes. We help you create a business plan and turn it into clear targets for daily work. We also review progress and suggest changes when needed."
        },
        {
          "question": "How does Al Fateh help reduce operating risks in maritime businesses?",
          "answer": "We identify risks that may disrupt daily work or affect the business. We review your processes and suggest ways to reduce delays and improve how your team responds to problems."
        },
        {
          "question": "Can Al Fateh help maritime businesses improve their market positioning?",
          "answer": "Yes. We help you define your services, explain their value and present them to the right clients. Our advice is based on the services your business can deliver."
        },
        {
          "question": "What do I receive from a maritime business advisory engagement?",
          "answer": "You receive clear recommendations that explain what needs to change, who should be responsible and how your team can measure progress."
        },
        {
          "question": "Can Al Fateh assist with a new maritime business or expansion plan?",
          "answer": "We can help review your business plans, assets, target clients and operating needs. If you need to test a new project's costs and market demand, explore our feasibility study services.",
          "link": {
            "path": "/services/feasibility-studies-consultancy",
            "text": "feasibility study services"
          }
        },
        {
          "question": "What information is needed to start a maritime consultancy engagement?",
          "answer": "Share details about your business, vessels or assets, main clients, current operations and the issues you want to address. We can discuss the scope of support from there."
        },
        {
          "question": "How much do maritime consultancy services cost in Dubai?",
          "answer": "The cost depends on your business needs, the type of support required and the agreed scope of work. Contact our team to request a quote."
        },
        {
          "question": "How long does a maritime consultancy engagement take?",
          "answer": "The time needed depends on the size of the engagement and the work involved. We can discuss an expected timeline after we understand your needs."
        },
        {
          "question": "How can I book a maritime consultancy consultation?",
          "answer": "You can book a consultation through our contact page or reach our team by phone or WhatsApp."
        }
      ]
    },
    "innovation-and-artificial-intelligence-consultancy": {
      "title": "Innovation & Artificial Intelligence Consultancy",
      "meta": {
        "title": "Artificial Intelligence Consultancy Dubai | Innovation, Strategy & Implementation",
        "description": "We help UAE businesses adopt artificial intelligence through strategy consulting, AI assessments, programme implementation, training and analytics at Al Fateh - trusted Financial Advisors in Dubai, UAE."
      },
      "keywords": [
        "Innovation & Artificial Intelligence Consultancy",
        "AI consulting services Dubai",
        "AI consultancy Dubai",
        "Artificial intelligence consulting UAE",
        "AI strategy consulting Dubai",
        "AI implementation services Dubai"
      ],
      "breadcrumb": [
        "Home",
        "Services",
        "Innovation & Artificial Intelligence Consultancy"
      ],
      "hero": {
        "tagline": "Al Fateh · Innovation",
        "heading": "Innovation & Artificial Intelligence Consultancy in Dubai",
        "description": "Al Fateh provides AI consulting services in Dubai to help businesses identify where artificial intelligence can add value. We start with your business needs, not a tool. Our team helps you plan, introduce and review AI programs that fit your daily work."
      },
      "primary": "Request an AI Consultation",
      "secondary": "Explore Our AI Services",
      "sections": [
        {
          "id": "ai-strategy",
          "heading": "AI Strategy Consulting Services in Dubai",
          "intro": "Our AI strategy consulting services in Dubai help you choose where to start and what to leave out. We review your goals, available data and team needs. We help set clear targets so you can judge if AI is worth using.",
          "media": "AI Strategy Development"
        },
        {
          "id": "scope",
          "heading": "AI Consulting & Implementation Services in Dubai",
          "cards": [
            {
              "heading": "AI Program Implementation",
              "body": "Our AI implementation services in Dubai help you introduce AI programs that fit your current work. We plan for how staff will use the program, so it becomes part of daily operations."
            },
            {
              "heading": "AI Assessments",
              "body": "We review how an AI program works, where it falls short and whether it is worth the effort. Our findings help you decide what to keep, change or stop."
            },
            {
              "heading": "AI Training Programs",
              "body": "We tailor training to the tasks your staff carry out. This helps them understand how to use the program in their daily work."
            },
            {
              "heading": "AI Analytics",
              "body": "We review performance data against the goals set at the start. This helps you see if the program is useful and what needs to change."
            }
          ],
          "cta": {
            "label": "Discuss Your AI Requirements",
            "kind": "whatsapp"
          }
        },
        {
          "id": "use-cases",
          "heading": "How Can Artificial Intelligence Help Your Business?",
          "intro": "AI is not the right answer for every business task. Our artificial intelligence consulting services in the UAE help you assess where AI could support your team.",
          "cards": [
            {
              "heading": "Business Process Improvement",
              "body": "Review tasks that take up staff time and assess where AI may help."
            },
            {
              "heading": "Data-Driven Decision-Making",
              "body": "Explore how available data can support business decisions."
            },
            {
              "heading": "Operational Efficiency",
              "body": "Identify gaps in daily work and assess ways to improve processes."
            },
            {
              "heading": "Employee Training & Productivity",
              "body": "Review the skills your staff need to use AI in their roles."
            },
            {
              "heading": "AI Performance Analysis",
              "body": "Check whether an AI program is meeting its original business goals."
            }
          ],
          "cta": {
            "label": "Explore AI Opportunities for Your Business",
            "kind": "contact"
          }
        },
        {
          "id": "strategy-vs-implementation",
          "heading": "What Is the Difference Between AI Strategy and AI Implementation?",
          "comparison": [
            {
              "heading": "AI Strategy Consulting",
              "body": "Choose the right business problem to address and set clear goals."
            },
            {
              "heading": "AI Implementation",
              "body": "Introduce an AI program so it fits the way your team works."
            },
            {
              "heading": "AI Assessment & Analytics",
              "body": "Review whether the program is meeting the goals you set."
            }
          ],
          "columns": [
            "Service",
            "Purpose"
          ]
        },
        {
          "id": "process",
          "heading": "How Our AI Consultancy Process Works",
          "steps": [
            {
              "heading": "Define Your Business Needs",
              "body": "We discuss the problem you need to solve and agree what success should look like."
            },
            {
              "heading": "Assess Your AI Readiness",
              "body": "We look at your available data, tasks and current work processes."
            },
            {
              "heading": "Plan & Introduce AI",
              "body": "We identify where AI fits and plan how to introduce it within the agreed scope."
            },
            {
              "heading": "Train & Review",
              "body": "We guide your team on relevant tasks and review progress against the goals, where agreed."
            }
          ],
          "cta": {
            "label": "Discuss Your AI Strategy",
            "kind": "contact"
          }
        }
      ],
      "faqs": [
        {
          "question": "What is artificial intelligence consultancy?",
          "answer": "AI consultancy helps a business decide whether and how to use artificial intelligence. It can cover planning, introducing AI programs, staff training and checking results."
        },
        {
          "question": "What AI consulting services does Al Fateh provide in Dubai?",
          "answer": "Al Fateh provides AI strategy, program implementation, AI assessments, staff training and AI analytics. We focus on helping businesses use AI where it supports their goals."
        },
        {
          "question": "Do you start with an AI tool or a business problem?",
          "answer": "We start with the business problem. We assess whether AI can help solve it and recommend where to start."
        },
        {
          "question": "What does AI strategy consulting in Dubai include?",
          "answer": "It identifies where AI can be useful, what to focus on and how success will be measured. We base the plan on your goals, data and the way your team works."
        },
        {
          "question": "Can AI implementation services fit our existing business operations?",
          "answer": "Yes. We help introduce AI programs that fit the way your business operates. We also consider how staff will use the program in their daily tasks."
        },
        {
          "question": "Can Al Fateh assess an existing AI program?",
          "answer": "Yes. We review what works and what needs to change. We compare the results with the original business goal to help you decide whether to keep or adjust the program."
        },
        {
          "question": "Is training included in your AI consultancy services?",
          "answer": "Training can be included where your team needs it and it forms part of the agreed scope. We focus on the tasks your staff need to carry out."
        },
        {
          "question": "Do you provide artificial intelligence consulting services across the UAE?",
          "answer": "Our Dubai-based advisory team supports business enquiries across the UAE. Contact us to discuss your needs and the scope of work."
        },
        {
          "question": "What information is needed to start an AI consultancy engagement?",
          "answer": "Share your business goals, current work processes, available data and the problems you want to solve. We can then discuss where AI may be useful."
        },
        {
          "question": "How much do AI consulting services cost in Dubai?",
          "answer": "The cost depends on the work required, the program scope and your business needs. Contact our team to request a quote."
        },
        {
          "question": "How long does AI consultancy and implementation take?",
          "answer": "The time needed depends on the size and scope of the work. We can discuss a timeline once we understand your goals and current setup."
        },
        {
          "question": "How can I book an AI consultancy consultation with Al Fateh?",
          "answer": "You can request a consultation through our contact page or reach our team by phone or WhatsApp."
        }
      ]
    }
  },
  "ar": {
    "feasibility-studies-consultancy": {
      "title": "استشارات دراسات الجدوى",
      "meta": {
        "title": "استشارات دراسات الجدوى المالية والتجارية في دبي | الفاتح",
        "description": "يقدم الفاتح خدمات دراسات الجدوى المالية في دبي لدعم قرارات الاستثمار من خلال أبحاث السوق وتحليل تكاليف المشاريع والمخاطر والعوائد المتوقعة في الإمارات."
      },
      "keywords": [
        "استشاري دراسات الجدوى في دبي",
        "خدمات دراسات الجدوى المالية في دبي",
        "دراسات الجدوى التجارية في الإمارات",
        "أبحاث السوق ودراسات الجدوى في دبي"
      ],
      "breadcrumb": [
        "الرئيسية",
        "الخدمات",
        "استشارات دراسات الجدوى"
      ],
      "hero": {
        "tagline": "الفاتح · دراسات الجدوى",
        "heading": "خدمات دراسات الجدوى المهنية في دبي",
        "description": "يساعدك مستشارو دراسات الجدوى لدينا في دبي على اختبار فكرة العمل قبل تخصيص الأموال. ندرس السوق والتكاليف والمخاطر والعوائد المحتملة لتكوين رؤية واضحة بشأن المضي في المشروع أو تعديل الخطة أو التوقف."
      },
      "primary": "احجز استشارة",
      "secondary": "استكشف نطاق الخدمات بالكامل",
      "sections": [
        {
          "id": "market-research",
          "heading": "خدمات أبحاث السوق ودراسات الجدوى في دبي",
          "intro": "نجمع بين أبحاث السوق ودراسات الجدوى في دبي لتقييم الطلب. ندرس العملاء الذين يمكنك الوصول إليهم والمنافسين، بما يساعدك على تحديد قدرة السوق على دعم خطتك.",
          "media": "Market Potential Analysis"
        },
        {
          "id": "scope",
          "heading": "خدمات دراسات الجدوى التجارية والمالية في الإمارات",
          "cards": [
            {
              "heading": "الجدوى المالية وتحليل التكلفة والمنفعة",
              "body": "نقارن التكاليف المخططة بالعوائد المتوقعة من خلال خدمات الجدوى المالية في دبي. ونوضح الافتراضات الأساسية والعوامل المؤثرة في النتائج لمساعدتك على تحديد مدى دعم الأرقام لخطتك."
            },
            {
              "heading": "تقييم المخاطر",
              "body": "نحدد المخاطر الرئيسية المؤثرة في المشروع ونوضح سبل الحد منها ونشير إلى المشكلات التي قد تجعل الخطة غير مناسبة."
            },
            {
              "heading": "المشورة الاستراتيجية",
              "body": "نحوّل نتائج الدراسة إلى خطوات واضحة، ونبين الإجراءات ذات الأولوية وكيفية التكيف مع تغير التكاليف أو الطلب في السوق."
            },
            {
              "heading": "حلول تركز على النتائج",
              "body": "تحصل على دراسة تتضمن الأدلة والافتراضات الأساسية وتوصيات واضحة، بما يساعدك على شرح النتائج لفريقك واتخاذ قرار واضح."
            }
          ]
        }
      ],
      "faqs": [
        {
          "question": "ما هي دراسة جدوى الأعمال؟",
          "answer": "تختبر دراسة الجدوى إمكانية تنفيذ المشروع المقترح عملياً، وتدرس الطلب والتكاليف والمخاطر والعوائد المتوقعة قبل الالتزام بالمشروع."
        },
        {
          "question": "متى أحتاج إلى استشاري دراسة جدوى في دبي؟",
          "answer": "يُفضل ذلك قبل تخصيص الأموال لمشروع جديد أو تغيير جوهري في الأعمال، مما يتيح اختبار الفكرة وتعديل الخطة عند الحاجة."
        },
        {
          "question": "ماذا تشمل دراسة الجدوى المالية في دبي؟",
          "answer": "نقارن تكاليف المشروع وعوائده المتوقعة، ونوضح الافتراضات التي تستند إليها الحسابات ونقيّم مدى دعم الأرقام للخطة."
        },
        {
          "question": "كيف تتكامل أبحاث السوق ودراسات الجدوى؟",
          "answer": "تساعد أبحاث السوق على فهم الطلب والعملاء والمنافسين، وتستخدم دراسة الجدوى هذه النتائج إلى جانب تحليل التكاليف والمخاطر لاختبار الفكرة."
        },
        {
          "question": "كيف يقيّم الفاتح مخاطر المشروع؟",
          "answer": "نحدد المخاطر الرئيسية ونوضح تأثيرها المحتمل على المشروع، ونبين سبل الحد منها أو أسباب عدم المضي في المشروع إذا دعت المخاطر إلى ذلك."
        },
        {
          "question": "هل يمكن طلب دراسة جدوى في الإمارات لتوسع مخطط له؟",
          "answer": "نعم، يمكننا تقييم مشروع جديد أو توسع مخطط له بناءً على السوق والتكاليف والمخاطر والعوائد المتوقعة."
        },
        {
          "question": "ما القرار الذي تساعدني دراسة الجدوى على اتخاذه؟",
          "answer": "تساعدك على تحديد ما إذا كان المشروع يستحق المضي فيه أو يحتاج إلى تعديل أو ينبغي عدم تنفيذه. وتستند توصياتنا إلى النتائج والافتراضات الموضحة."
        },
        {
          "question": "ما الذي أحصل عليه بعد دراسة الجدوى؟",
          "answer": "تحصل على تقرير يتضمن نتائج دراسة السوق وتحليل التكاليف والعوائد والمخاطر والافتراضات وتوصية بالخطوة التالية."
        },
        {
          "question": "ما المعلومات اللازمة لبدء دراسة الجدوى؟",
          "answer": "شاركنا فكرة المشروع والسوق المستهدف وأي بيانات متاحة عن التكاليف أو الأعمال. يناقش فريقنا التفاصيل ويتفق معك على نطاق العمل."
        },
        {
          "question": "كم تبلغ تكلفة دراسة الجدوى في دبي؟",
          "answer": "تعتمد الأتعاب على نطاق المشروع ونوع التحليل المطلوب. تواصل مع فريقنا لمناقشة مشروعك وطلب عرض سعر."
        },
        {
          "question": "كم تستغرق دراسة الجدوى؟",
          "answer": "تعتمد المدة على حجم المشروع ونطاق الدراسة والبيانات المتاحة. ويمكننا مناقشة الجدول الزمني بعد فهم متطلباتك."
        },
        {
          "question": "كيف أحجز استشارة لدراسة الجدوى؟",
          "answer": "يمكنك طلب استشارة عبر صفحة التواصل أو التواصل مع فريقنا بالهاتف أو واتساب."
        }
      ]
    },
    "maritime-consultancy": {
      "title": "الاستشارات البحرية",
      "meta": {
        "title": "خدمات الاستشارات البحرية واستشارات أعمال الشحن في دبي | الفاتح",
        "description": "احصل على المشورة لأعمال الشحن في الاستراتيجية التجارية وإدارة المخاطر والكفاءة التشغيلية والتموضع في السوق البحري مع الفاتح للاستشارات المالية في دبي، الإمارات."
      },
      "keywords": [
        "الاستشارات البحرية في دبي",
        "مستشارون بحريون في الإمارات",
        "خدمات الاستشارات البحرية في دبي",
        "استشارات أعمال الشحن في دبي",
        "استشارات الأعمال البحرية في الإمارات"
      ],
      "breadcrumb": [
        "الرئيسية",
        "الخدمات",
        "الاستشارات البحرية"
      ],
      "hero": {
        "tagline": "الفاتح · الاستشارات البحرية",
        "heading": "الاستشارات البحرية المهنية في دبي",
        "description": "تساعد خدماتنا للاستشارات البحرية في دبي ملاك السفن والمشغلين على إعداد خطط عمل واضحة. نراجع نشاطك وأصولك وعملاءك المستهدفين، ثم نساعدك في إدارة المخاطر وتحسين العمليات اليومية والتخطيط للنمو."
      },
      "primary": "احجز استشارة",
      "secondary": "استكشف نطاق الخدمات بالكامل",
      "sections": [
        {
          "id": "maritime-strategy",
          "heading": "خدمات استشارات الأعمال البحرية في الإمارات",
          "intro": "تساعدك خدمات استشارات الأعمال البحرية في الإمارات على تحديد مجالات المنافسة والعملاء المستهدفين. نراجع نشاطك وسفنك وأصولك الأخرى ونضع أهدافاً واضحة لمتابعة أداء خطتك.",
          "media": "Maritime Business Strategy"
        },
        {
          "id": "scope",
          "heading": "خدمات الاستشارات البحرية في دبي",
          "cards": [
            {
              "heading": "إدارة المخاطر وتحسين العمليات",
              "body": "نحدد المخاطر التي قد تؤخر العمل أو تؤثر فيه، ونراجع طريقة تنفيذ المهام ونقترح تحسينها بهدف تقليل التأخير الممكن تجنبه وتوضيح كيفية الاستجابة للمشكلات."
            },
            {
              "heading": "العمليات البحرية والإدارة",
              "body": "نساعدك على تحويل خطط الأعمال إلى مهام وأهداف واضحة للعمليات اليومية، ونراجع النتائج ونحدد الفجوات ونوصي بالتغييرات اللازمة."
            },
            {
              "heading": "تطوير الأعمال والتسويق",
              "body": "نساعد أعمال الشحن على شرح خدماتها بطريقة يفهمها العملاء. وتركز مشورتنا على عرض خدماتك ومواءمة رسالتك مع ما تستطيع تقديمه."
            },
            {
              "heading": "حلول تركز على النتائج",
              "body": "نقدم توصيات واضحة يمكن لفريقك تنفيذها، توضح كل توصية ما ينبغي تغييره والمسؤول عنه وكيفية قياس التقدم."
            }
          ],
          "cta": {
            "label": "ناقش متطلبات أعمالك البحرية",
            "kind": "whatsapp"
          }
        },
        {
          "id": "who-we-help",
          "heading": "من يمكنه الاستفادة من خدمات الاستشارات البحرية؟",
          "intro": "تدعم خدماتنا للاستشارات البحرية في دبي أنواع الأعمال التالية.",
          "cards": [
            {
              "heading": "ملاك السفن",
              "body": "راجع مدى مساهمة سفنك وأصولك الأخرى في تحقيق أهداف أعمالك."
            },
            {
              "heading": "مشغلو الأنشطة البحرية",
              "body": "حسّن العمليات اليومية وأدر المخاطر وتابع أداء الأعمال."
            },
            {
              "heading": "شركات الشحن",
              "body": "قيّم فرص النمو وحدد العملاء المستهدفين وضع خططاً واضحة."
            }
          ]
        },
        {
          "id": "when-to-seek-advice",
          "heading": "متى تحتاج أعمالك البحرية إلى الاستشارات؟",
          "intro": "يمكن لاستشارات الأعمال البحرية مساعدتك في الحالات التالية.",
          "points": [
            "عندما تفكر في دخول سوق جديدة أو تقديم خدمة جديدة وتحتاج إلى تقييم ملاءمتها لأعمالك.",
            "عندما يتأخر العمل وتحتاج إلى تحديد الأسباب.",
            "عندما لا تتوافق العمليات اليومية مع خطة العمل.",
            "عندما تكون الخدمات التي تقدمها غير واضحة لعملائك."
          ],
          "cta": {
            "label": "تحدث مع فريقنا الاستشاري",
            "kind": "contact"
          }
        },
        {
          "id": "process",
          "heading": "كيف تعمل عملية الاستشارات البحرية لدينا؟",
          "steps": [
            {
              "heading": "فهم أعمالك",
              "body": "نراجع أعمالك وأصولك وعملاءك والتحديات الحالية."
            },
            {
              "heading": "تقييم المخاطر والفرص",
              "body": "نحدد المخاطر الرئيسية والفجوات في العمل اليومي وفرص النمو."
            },
            {
              "heading": "إعداد خطة عمل",
              "body": "نوصي بخطوات عملية ونساعدك في تحديد أهداف واضحة."
            },
            {
              "heading": "مراجعة أداء الأعمال",
              "body": "نراجع التقدم ونقترح تعديلات على الخطة ضمن نطاق العمل المتفق عليه."
            }
          ],
          "cta": {
            "label": "ناقش أهداف أعمالك",
            "kind": "contact"
          }
        }
      ],
      "faqs": [
        {
          "question": "ما خدمات الاستشارات البحرية التي يقدمها الفاتح في دبي؟",
          "answer": "تشمل خدماتنا استراتيجية الأعمال وإدارة المخاطر وتحسين العمليات والتشغيل والتموضع في السوق. نساعد المالكين والمشغلين على إعداد خطط واضحة قابلة للتطبيق."
        },
        {
          "question": "من يمكنه الاستفادة من استشارات أعمال الشحن في دبي؟",
          "answer": "تناسب خدماتنا ملاك السفن والمشغلين وشركات الشحن التي تحتاج إلى دعم خطط النمو أو العمليات اليومية أو إدارة المخاطر."
        },
        {
          "question": "هل يمكن للاستشاريين البحريين في الإمارات المساعدة في الاستراتيجية والعمليات اليومية؟",
          "answer": "نعم، نساعدك على وضع خطة عمل وتحويلها إلى أهداف واضحة للمهام اليومية، ونراجع التقدم ونقترح التعديلات عند الحاجة."
        },
        {
          "question": "كيف يساعد الفاتح على الحد من المخاطر التشغيلية للأعمال البحرية؟",
          "answer": "نحدد المخاطر التي قد تعطل العمل اليومي أو تؤثر في الأعمال، ونراجع العمليات ونقترح سبل تقليل التأخير وتحسين استجابة الفريق للمشكلات."
        },
        {
          "question": "هل يساعد الفاتح الأعمال البحرية على تحسين موقعها في السوق؟",
          "answer": "نعم، نساعدك على تحديد خدماتك وشرح قيمتها وعرضها على العملاء المناسبين، وتستند توصياتنا إلى الخدمات التي تستطيع تقديمها."
        },
        {
          "question": "ما الذي أحصل عليه من الاستشارات التجارية البحرية؟",
          "answer": "تحصل على توصيات واضحة تبيّن ما يجب تغييره ومن يتحمل المسؤولية وكيف يستطيع فريقك قياس التقدم."
        },
        {
          "question": "هل يساعد الفاتح في خطة مشروع بحري جديد أو التوسع؟",
          "answer": "يمكننا مراجعة خطط أعمالك وأصولك وعملائك المستهدفين واحتياجات التشغيل. وإذا كنت بحاجة إلى اختبار تكاليف مشروع جديد والطلب في السوق، استكشف خدمات دراسات الجدوى لدينا.",
          "link": {
            "path": "/services/feasibility-studies-consultancy",
            "text": "خدمات دراسات الجدوى"
          }
        },
        {
          "question": "ما المعلومات اللازمة لبدء خدمات الاستشارات البحرية؟",
          "answer": "شاركنا تفاصيل أعمالك والسفن أو الأصول والعملاء الرئيسيين والعمليات الحالية والمشكلات التي ترغب في معالجتها، ثم نناقش نطاق الدعم."
        },
        {
          "question": "كم تبلغ تكلفة الاستشارات البحرية في دبي؟",
          "answer": "تعتمد التكلفة على احتياجات العمل ونوع الدعم المطلوب ونطاق العمل المتفق عليه. تواصل مع فريقنا لطلب عرض سعر."
        },
        {
          "question": "كم تستغرق خدمات الاستشارات البحرية؟",
          "answer": "تعتمد المدة على حجم العمل والمهام المطلوبة. يمكننا مناقشة الجدول الزمني المتوقع بعد فهم احتياجاتك."
        },
        {
          "question": "كيف أحجز استشارة بحرية؟",
          "answer": "يمكنك حجز استشارة عبر صفحة التواصل أو التواصل مع فريقنا بالهاتف أو واتساب."
        }
      ]
    },
    "innovation-and-artificial-intelligence-consultancy": {
      "title": "استشارات الابتكار والذكاء الاصطناعي",
      "meta": {
        "title": "استشارات الذكاء الاصطناعي في دبي | الابتكار والاستراتيجية والتنفيذ",
        "description": "يساعد الفاتح الشركات في الإمارات على اعتماد الذكاء الاصطناعي من خلال استشارات الاستراتيجية والتقييم وتنفيذ البرامج والتدريب وتحليل الأداء في دبي."
      },
      "keywords": [
        "استشارات الابتكار والذكاء الاصطناعي",
        "استشارات الذكاء الاصطناعي في دبي",
        "استشارات الذكاء الاصطناعي في الإمارات",
        "استراتيجية الذكاء الاصطناعي في دبي",
        "خدمات تنفيذ الذكاء الاصطناعي في دبي"
      ],
      "breadcrumb": [
        "الرئيسية",
        "الخدمات",
        "استشارات الابتكار والذكاء الاصطناعي"
      ],
      "hero": {
        "tagline": "الفاتح · الابتكار",
        "heading": "استشارات الابتكار والذكاء الاصطناعي في دبي",
        "description": "يقدم الفاتح استشارات الذكاء الاصطناعي في دبي لمساعدة الشركات على تحديد المجالات التي يمكن للذكاء الاصطناعي إضافة قيمة فيها. نبدأ باحتياجات أعمالك لا بالأداة، ونساعدك على التخطيط للبرامج وإدخالها ومراجعتها بما يتناسب مع عملك اليومي."
      },
      "primary": "اطلب استشارة الذكاء الاصطناعي",
      "secondary": "استكشف خدمات الذكاء الاصطناعي",
      "sections": [
        {
          "id": "ai-strategy",
          "heading": "خدمات استشارات استراتيجية الذكاء الاصطناعي في دبي",
          "intro": "تساعدك خدماتنا على تحديد نقطة البداية والأمور التي لا تحتاج إلى إدراجها. نراجع أهدافك والبيانات المتاحة واحتياجات فريقك، ونساعدك على تحديد أهداف واضحة لتقييم مدى جدوى استخدام الذكاء الاصطناعي.",
          "media": "AI Strategy Development"
        },
        {
          "id": "scope",
          "heading": "خدمات استشارات وتنفيذ الذكاء الاصطناعي في دبي",
          "cards": [
            {
              "heading": "تنفيذ برامج الذكاء الاصطناعي",
              "body": "تساعدك خدمات التنفيذ في دبي على إدخال برامج تناسب أعمالك الحالية. ونخطط لكيفية استخدامها من قبل الموظفين بحيث تصبح جزءاً من العمليات اليومية."
            },
            {
              "heading": "تقييم الذكاء الاصطناعي",
              "body": "نراجع أداء البرنامج وأوجه القصور ومدى جدواه، وتساعدك النتائج في تحديد ما ينبغي الإبقاء عليه أو تعديله أو إيقافه."
            },
            {
              "heading": "برامج تدريب الذكاء الاصطناعي",
              "body": "نصمم التدريب وفق المهام التي ينفذها الموظفون لمساعدتهم على فهم كيفية استخدام البرنامج في عملهم اليومي."
            },
            {
              "heading": "تحليلات الذكاء الاصطناعي",
              "body": "نراجع بيانات الأداء مقارنة بالأهداف المحددة في البداية، لمساعدتك على معرفة مدى فائدة البرنامج وما يحتاج إلى تغيير."
            }
          ],
          "cta": {
            "label": "ناقش متطلبات الذكاء الاصطناعي",
            "kind": "whatsapp"
          }
        },
        {
          "id": "use-cases",
          "heading": "كيف يمكن للذكاء الاصطناعي مساعدة أعمالك؟",
          "intro": "الذكاء الاصطناعي ليس الحل المناسب لكل مهمة. تساعدك خدماتنا في الإمارات على تقييم المجالات التي يمكن للذكاء الاصطناعي دعم فريقك فيها.",
          "cards": [
            {
              "heading": "تحسين عمليات الأعمال",
              "body": "راجع المهام التي تستغرق وقت الموظفين وقيّم المجالات التي قد يفيد فيها الذكاء الاصطناعي."
            },
            {
              "heading": "اتخاذ قرارات مبنية على البيانات",
              "body": "استكشف كيفية استخدام البيانات المتاحة لدعم قرارات الأعمال."
            },
            {
              "heading": "الكفاءة التشغيلية",
              "body": "حدد الفجوات في العمل اليومي وقيّم سبل تحسين العمليات."
            },
            {
              "heading": "تدريب الموظفين والإنتاجية",
              "body": "راجع المهارات التي يحتاج إليها الموظفون لاستخدام الذكاء الاصطناعي في أدوارهم."
            },
            {
              "heading": "تحليل أداء الذكاء الاصطناعي",
              "body": "تحقق من مدى تحقيق البرنامج لأهداف الأعمال الأصلية."
            }
          ],
          "cta": {
            "label": "استكشف فرص الذكاء الاصطناعي لأعمالك",
            "kind": "contact"
          }
        },
        {
          "id": "strategy-vs-implementation",
          "heading": "ما الفرق بين استراتيجية الذكاء الاصطناعي وتنفيذه؟",
          "comparison": [
            {
              "heading": "استشارات استراتيجية الذكاء الاصطناعي",
              "body": "اختر مشكلة العمل المناسبة لمعالجتها وحدد أهدافاً واضحة."
            },
            {
              "heading": "تنفيذ الذكاء الاصطناعي",
              "body": "أدخل برنامجاً للذكاء الاصطناعي بما يناسب طريقة عمل فريقك."
            },
            {
              "heading": "التقييم والتحليلات",
              "body": "راجع مدى تحقيق البرنامج للأهداف التي حددتها."
            }
          ],
          "columns": [
            "الخدمة",
            "الهدف"
          ]
        },
        {
          "id": "process",
          "heading": "كيف تعمل عملية استشارات الذكاء الاصطناعي لدينا؟",
          "steps": [
            {
              "heading": "تحديد احتياجات أعمالك",
              "body": "نناقش المشكلة التي تحتاج إلى حلها ونتفق على معايير النجاح."
            },
            {
              "heading": "تقييم الجاهزية للذكاء الاصطناعي",
              "body": "نراجع البيانات المتاحة والمهام وعمليات العمل الحالية."
            },
            {
              "heading": "التخطيط وإدخال الذكاء الاصطناعي",
              "body": "نحدد المجالات المناسبة ونخطط لإدخال الذكاء الاصطناعي ضمن نطاق العمل المتفق عليه."
            },
            {
              "heading": "التدريب والمراجعة",
              "body": "نرشد فريقك بشأن المهام ذات الصلة ونراجع التقدم مقارنة بالأهداف، حسب الاتفاق."
            }
          ],
          "cta": {
            "label": "ناقش استراتيجية الذكاء الاصطناعي",
            "kind": "contact"
          }
        }
      ],
      "faqs": [
        {
          "question": "ما هي استشارات الذكاء الاصطناعي؟",
          "answer": "تساعد استشارات الذكاء الاصطناعي الشركات على تحديد ما إذا كان الذكاء الاصطناعي مناسباً وكيفية استخدامه. وقد تشمل التخطيط وإدخال البرامج وتدريب الموظفين ومراجعة النتائج."
        },
        {
          "question": "ما خدمات استشارات الذكاء الاصطناعي التي يقدمها الفاتح في دبي؟",
          "answer": "يقدم الفاتح استراتيجيات الذكاء الاصطناعي وتنفيذ البرامج وتقييمها وتدريب الموظفين وتحليل الأداء. ونركز على مساعدة الشركات على استخدام الذكاء الاصطناعي بما يدعم أهدافها."
        },
        {
          "question": "هل تبدأون بأداة ذكاء اصطناعي أم بمشكلة العمل؟",
          "answer": "نبدأ بمشكلة العمل ونقيّم مدى مساهمة الذكاء الاصطناعي في حلها ونوصي بنقطة البداية المناسبة."
        },
        {
          "question": "ماذا تشمل استشارات استراتيجية الذكاء الاصطناعي في دبي؟",
          "answer": "تحدد مجالات الاستخدام المناسبة والأولويات وكيفية قياس النجاح. ونضع الخطة بناءً على أهدافك وبياناتك وطريقة عمل فريقك."
        },
        {
          "question": "هل يمكن أن تتناسب خدمات تنفيذ الذكاء الاصطناعي مع عمليات أعمالنا الحالية؟",
          "answer": "نعم، نساعدك على إدخال برامج الذكاء الاصطناعي التي تناسب طريقة عمل شركتك، ونراعي كيفية استخدام الموظفين لها في مهامهم اليومية."
        },
        {
          "question": "هل يمكن للفـاتح تقييم برنامج ذكاء اصطناعي قائم؟",
          "answer": "نعم، نراجع ما يعمل جيداً وما يحتاج إلى تغيير، ونقارن النتائج بهدف العمل الأصلي لمساعدتك على تحديد ما إذا كان ينبغي الإبقاء على البرنامج أو تعديله."
        },
        {
          "question": "هل يشمل نطاق استشارات الذكاء الاصطناعي التدريب؟",
          "answer": "يمكن إدراج التدريب عندما يحتاج إليه فريقك ويكون جزءاً من النطاق المتفق عليه. ونركز على المهام التي يتعين على الموظفين تنفيذها."
        },
        {
          "question": "هل تقدمون استشارات الذكاء الاصطناعي في أنحاء الإمارات؟",
          "answer": "يتلقى فريقنا الاستشاري في دبي استفسارات الأعمال من مختلف أنحاء الإمارات. تواصل معنا لمناقشة احتياجاتك ونطاق العمل."
        },
        {
          "question": "ما المعلومات اللازمة لبدء خدمات استشارات الذكاء الاصطناعي؟",
          "answer": "شاركنا أهداف أعمالك والعمليات الحالية والبيانات المتاحة والمشكلات التي تريد حلها، ثم نناقش مجالات استخدام الذكاء الاصطناعي المناسبة."
        },
        {
          "question": "كم تبلغ تكلفة استشارات الذكاء الاصطناعي في دبي؟",
          "answer": "تعتمد التكلفة على العمل المطلوب ونطاق البرنامج واحتياجات أعمالك. تواصل مع فريقنا لطلب عرض سعر."
        },
        {
          "question": "كم تستغرق استشارات الذكاء الاصطناعي وتنفيذ برامجه؟",
          "answer": "تعتمد المدة على حجم العمل ونطاقه. ويمكننا مناقشة الجدول الزمني بعد فهم أهدافك ووضعك الحالي."
        },
        {
          "question": "كيف أحجز استشارة للذكاء الاصطناعي مع الفاتح؟",
          "answer": "يمكنك طلب استشارة عبر صفحة التواصل أو التواصل مع فريقنا بالهاتف أو واتساب."
        }
      ]
    }
  }
};
