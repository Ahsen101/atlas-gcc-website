'use client';

import { createContext, useContext, useState, useEffect, ReactNode } from 'react';

type Lang = 'en' | 'ar';

interface I18nContextType {
  lang: Lang;
  setLang: (lang: Lang) => void;
  t: (key: string) => string;
  dir: 'ltr' | 'rtl';
}

const I18nContext = createContext<I18nContextType>({
  lang: 'en',
  setLang: () => {},
  t: (key: string) => key,
  dir: 'ltr',
});

export function useLanguage() {
  return useContext(I18nContext);
}

const translations: Record<string, Record<Lang, string>> = {
  // Navbar
  'nav.about': { en: 'About', ar: 'من نحن' },
  'nav.services': { en: 'Services', ar: 'خدماتنا' },
  'nav.projects': { en: 'Projects', ar: 'المشاريع' },
  'nav.values': { en: 'Values', ar: 'قيمنا' },
  'nav.certifications': { en: 'Certifications', ar: 'الشهادات' },
  'nav.contact': { en: 'Contact', ar: 'تواصل معنا' },
  'nav.getInTouch': { en: 'Get in Touch', ar: 'تواصل معنا' },

  // Hero
  'hero.badge': { en: 'Saudi Arabia', ar: 'المملكة العربية السعودية' },
  'hero.title1': { en: 'Exploring', ar: 'استكشاف' },
  'hero.title2': { en: "Earth's Foundations", ar: 'أساسات الأرض' },
  'hero.subtitle': {
    en: 'Integrated Geotechnical, Geophysical, Topographical & Environmental services — delivering precision below the surface so you can build with confidence above it.',
    ar: 'خدمات جيوتقنية وجيوفيزيائية وطبوغرافية وبيئية متكاملة — نقدم الدقة تحت السطح حتى تتمكن من البناء بثقة فوقه.',
  },
  'hero.ourServices': { en: 'Our Services', ar: 'خدماتنا' },
  'hero.contactUs': { en: 'Contact Us', ar: 'تواصل معنا' },

  // Stats
  'stats.maxDrillDepth': { en: 'Max Drill Depth', ar: 'أقصى عمق حفر' },
  'stats.projectsCompleted': { en: 'Projects Completed', ar: 'مشاريع مكتملة' },
  'stats.yearsExperience': { en: 'Years Experience', ar: 'سنوات خبرة' },

  // About
  'about.tag': { en: 'About Us', ar: 'من نحن' },
  'about.title1': { en: 'Precision below.', ar: 'دقة في الأعماق.' },
  'about.title2': { en: 'Confidence above.', ar: 'ثقة في البناء.' },
  'about.p1': {
    en: 'Atlas Global Experts Services is a Geotechnical, Geophysical, Topography Surveying and Environmental Consultancy Company headquartered in Al Khobar, Kingdom of Saudi Arabia.',
    ar: 'شركة اتلاس جلوبال إكسبيرتس سيرفيسز متخصصة في الاستشارات الجيوتقنية والجيوفيزيائية والمسح الطبوغرافي والاستشارات البيئية، ويقع مقرها الرئيسي في الخبر، المملكة العربية السعودية.',
  },
  'about.p2': {
    en: 'We maintain a broad range of field instrumentation and equipment, with in-house computing facilities including advanced hardware and software for data processing, contouring, plotting and presentation.',
    ar: 'نحتفظ بمجموعة واسعة من أجهزة ومعدات الحقل، مع مرافق حوسبة داخلية تشمل أجهزة وبرامج متقدمة لمعالجة البيانات والرسم والعرض.',
  },
  'about.headquarters': { en: 'Headquarters', ar: 'المقر الرئيسي' },
  'about.certified': { en: 'Certified', ar: 'معتمد' },
  'about.qualityCertified': { en: 'Quality Certified', ar: 'معتمد الجودة' },

  // Services
  'services.tag': { en: 'What We Do', ar: 'ماذا نقدم' },
  // AR: the whole heading is one word, so it sits in the highlighted part (title2), like EN "Services".
  'services.title1': { en: 'Our', ar: '' },
  'services.title2': { en: 'Services', ar: 'خدماتنا' },
  'services.subtitle': {
    en: 'Comprehensive earth exploration services covering every phase of investigation — from initial surveys to detailed environmental assessments.',
    ar: 'خدمات استكشاف أرضي شاملة تغطي كل مرحلة من مراحل التحقيق — من المسوحات الأولية إلى التقييمات البيئية التفصيلية.',
  },
  'services.learnMore': { en: 'Learn More', ar: 'اعرف المزيد' },

  // Service titles
  'service.geotechnical': { en: 'Geotechnical', ar: 'الجيوتقنية' },
  'service.geophysical': { en: 'Geophysical', ar: 'الجيوفيزيائية' },
  'service.surveys': { en: 'Surveys', ar: 'المسوحات' },
  'service.environmental': { en: 'Environmental', ar: 'البيئية' },
  'service.geologicalMapping': { en: 'Geological Mapping', ar: 'الخرائط الجيولوجية' },
  'service.healthSafety': { en: 'Health & Safety', ar: 'الصحة والسلامة' },

  // Service items - Geotechnical
  'service.geo.1': { en: 'Soil Investigation & Sampling', ar: 'تحقيق التربة وأخذ العينات' },
  'service.geo.2': { en: 'Cone Penetration Testing (CPT)', ar: 'اختبار الاختراق المخروطي' },
  'service.geo.3': { en: 'Pressuremeter & Plate Load Tests', ar: 'اختبارات مقياس الضغط والحمل' },
  'service.geo.4': { en: 'Pile Load Testing', ar: 'اختبار حمل الركائز' },
  'service.geo.5': { en: 'Water Pumping & Percolation Tests', ar: 'اختبارات ضخ المياه والترشيح' },
  'service.geo.6': { en: 'Drilling up to 200m depth', ar: 'حفر حتى عمق 200 متر' },

  // Service items - Geophysical
  'service.gph.1': { en: 'Seismic Refraction & Reflection', ar: 'الانكسار والانعكاس الزلزالي' },
  'service.gph.2': { en: 'Electrical Resistivity Tomography', ar: 'التصوير المقاومي الكهربائي' },
  'service.gph.3': { en: 'Ground Penetrating Radar', ar: 'رادار اختراق الأرض' },
  'service.gph.4': { en: 'Marine Geophysical Surveys', ar: 'المسوحات الجيوفيزيائية البحرية' },
  'service.gph.5': { en: 'Borehole Logging', ar: 'تسجيل الآبار' },
  'service.gph.6': { en: 'Vibration Monitoring', ar: 'مراقبة الاهتزازات' },

  // Service items - Surveys
  'service.srv.1': { en: 'Aerial Topographic Surveys', ar: 'المسوحات الطبوغرافية الجوية' },
  'service.srv.2': { en: 'Bathymetric Surveys (Single/Multi-beam)', ar: 'المسوحات الباثيمترية' },
  'service.srv.3': { en: 'Utility Location Surveys', ar: 'مسوحات تحديد المرافق' },
  'service.srv.4': { en: 'GPS & GIS Mapping', ar: 'خرائط نظم المعلومات الجغرافية' },
  'service.srv.5': { en: 'Marine Hydrographic Surveys', ar: 'المسوحات الهيدروغرافية البحرية' },
  'service.srv.6': { en: '3D Geological Modelling', ar: 'النمذجة الجيولوجية ثلاثية الأبعاد' },

  // Service items - Environmental
  'service.env.1': { en: 'Environmental Impact Assessment', ar: 'تقييم الأثر البيئي' },
  'service.env.2': { en: 'Air & Water Quality Monitoring', ar: 'مراقبة جودة الهواء والمياه' },
  'service.env.3': { en: 'Groundwater Remediation', ar: 'معالجة المياه الجوفية' },
  'service.env.4': { en: 'Waste Management', ar: 'إدارة النفايات' },
  'service.env.5': { en: 'Contamination Assessment', ar: 'تقييم التلوث' },
  'service.env.6': { en: 'Noise & Emission Modelling', ar: 'نمذجة الضوضاء والانبعاثات' },

  // Service items - Geological Mapping
  'service.gmap.1': { en: '3D Geological Modelling', ar: 'النمذجة الجيولوجية ثلاثية الأبعاد' },
  'service.gmap.2': { en: 'Mineral Exploration', ar: 'استكشاف المعادن' },
  'service.gmap.3': { en: 'Resources Estimation', ar: 'تقدير الموارد' },
  'service.gmap.4': { en: 'Drill Hole Analysis', ar: 'تحليل آبار الحفر' },
  'service.gmap.5': { en: 'Lab Analysis & Testing', ar: 'التحليل والاختبار المعملي' },
  'service.gmap.6': { en: 'Quarry & Dam Surveys', ar: 'مسوحات المحاجر والسدود' },

  // Service items - Health & Safety
  'service.hs.1': { en: 'Safe Work Environment', ar: 'بيئة عمل آمنة' },
  'service.hs.2': { en: 'Employee Training & Supervision', ar: 'تدريب وإشراف الموظفين' },
  'service.hs.3': { en: 'Equipment Maintenance', ar: 'صيانة المعدات' },
  'service.hs.4': { en: 'Substance Handling Protocols', ar: 'بروتوكولات التعامل مع المواد' },
  'service.hs.5': { en: 'Accident Prevention', ar: 'الوقاية من الحوادث' },
  'service.hs.6': { en: 'Regular Policy Review', ar: 'مراجعة السياسات الدورية' },

  // Projects
  'projects.tag': { en: 'Track Record', ar: 'سجل الإنجازات' },
  'projects.title1': { en: 'Featured', ar: 'مشاريع' },
  'projects.title2': { en: 'Projects', ar: 'مميزة' },
  'projects.subtitle': {
    en: 'Trusted by major organizations across Saudi Arabia for critical infrastructure and airport projects.',
    ar: 'موثوق به من قبل المؤسسات الكبرى في المملكة العربية السعودية لمشاريع البنية التحتية والمطارات الحيوية.',
  },
  'projects.trustedBy': { en: 'Trusted by Industry Leaders', ar: 'موثوق به من قادة الصناعة' },

  // Project names
  'project.acis-dammam': {
    en: 'Automatic Cargo Integrated Screening (ACIS), King Fahad International Airport — Dammam',
    ar: 'الفحص المتكامل للشحنات الآلي (ACIS)، مطار الملك فهد الدولي — الدمام',
  },
  'project.neom-bay-security': {
    en: 'National Integrated Project for NEOM Bay Airport Security & Protection',
    ar: 'المشروع الوطني المتكامل لأمن وحماية مطار خليج نيوم',
  },
  'project.acis-riyadh': {
    en: 'Automatic Cargo Integrated Screening (ACIS), King Khalid International Airport — Riyadh',
    ar: 'الفحص المتكامل للشحنات الآلي (ACIS)، مطار الملك خالد الدولي — الرياض',
  },
  'project.new-airport-al-jouf': { en: 'New Airport Al Jouf', ar: 'مطار الجوف الجديد' },
  'project.naqel-facility-dammam': {
    en: 'Extension of Naqel Facility, King Fahad International Airport — Dammam',
    ar: 'توسعة منشأة ناقل، مطار الملك فهد الدولي — الدمام',
  },
  'project.neom-bay-geotechnical': {
    en: 'NEOM Bay Airport — Geotechnical & Geophysical Investigation',
    ar: 'مطار خليج نيوم — التحقيق الجيوتقني والجيوفيزيائي',
  },
  'project.approved': { en: 'Approved', ar: 'معتمد' },

  // Values
  'values.tag': { en: 'Our Foundation', ar: 'أساسنا' },
  'values.title1': { en: 'Core', ar: 'القيم' },
  'values.title2': { en: 'Values', ar: 'الأساسية' },
  'value.safety': { en: 'Safety', ar: 'السلامة' },
  'value.safety.desc': {
    en: 'We create a working environment that promotes safe performance across every project.',
    ar: 'نخلق بيئة عمل تعزز الأداء الآمن في كل مشروع.',
  },
  'value.quality': { en: 'Quality', ar: 'الجودة' },
  'value.quality.desc': {
    en: 'We always strive for excellence in the services we provide and results we produce.',
    ar: 'نسعى دائماً للتميز في الخدمات التي نقدمها والنتائج التي ننتجها.',
  },
  'value.integrity': { en: 'Integrity', ar: 'النزاهة' },
  'value.integrity.desc': {
    en: 'We are committed to the highest ethical standards in all our operations.',
    ar: 'نلتزم بأعلى المعايير الأخلاقية في جميع عملياتنا.',
  },
  'value.creativity': { en: 'Creativity', ar: 'الإبداع' },
  'value.creativity.desc': {
    en: 'We believe in looking at challenges and opportunities from new angles.',
    ar: 'نؤمن بالنظر إلى التحديات والفرص من زوايا جديدة.',
  },
  'value.teamwork': { en: 'Teamwork', ar: 'العمل الجماعي' },
  'value.teamwork.desc': {
    en: 'We work together to succeed, combining expertise across disciplines.',
    ar: 'نعمل معاً لتحقيق النجاح، ونجمع الخبرات عبر التخصصات.',
  },
  'value.passion': { en: 'Passion', ar: 'الشغف' },
  'value.passion.desc': {
    en: 'We deliver superior results because we care deeply about what we do.',
    ar: 'نقدم نتائج متفوقة لأننا نهتم بعمق بما نقوم به.',
  },

  // Certifications
  'certs.tag': { en: 'Compliance', ar: 'الامتثال' },
  'certs.title1': { en: 'Certifications &', ar: 'الشهادات' },
  'certs.title2': { en: 'Registrations', ar: 'والتسجيلات' },
  'cert.iso.title': { en: 'ISO 9001:2015', ar: 'ISO 9001:2015' },
  'cert.iso.desc': { en: 'Quality Management System certified', ar: 'نظام إدارة الجودة معتمد' },
  'cert.cr.title': { en: 'Saudi CR', ar: 'السجل التجاري السعودي' },
  'cert.cr.desc': { en: 'Commercial Registration: 7055633494', ar: 'السجل التجاري: 7055633494' },

  // Contact
  'contact.tag': { en: 'Get in Touch', ar: 'تواصل معنا' },
  'contact.title1': { en: "Let's Build", ar: 'لنبني' },
  'contact.title2': { en: 'Together', ar: 'معاً' },
  'contact.subtitle': {
    en: 'We welcome the opportunity to participate in your investigation and surveying projects. Contact us to discuss engineering applications and solutions.',
    ar: 'نرحب بفرصة المشاركة في مشاريع التحقيق والمسح الخاصة بكم. تواصلوا معنا لمناقشة التطبيقات والحلول الهندسية.',
  },
  'contact.address': { en: 'Address', ar: 'العنوان' },
  'contact.addressValue': {
    en: 'P.O. Box 6860, Alkhobar Road, Southern Khobar 5311\nKingdom of Saudi Arabia',
    ar: 'ص.ب. 6860، طريق الخبر، الخبر الجنوبية 5311\nالمملكة العربية السعودية',
  },
  'contact.phone': { en: 'Phone', ar: 'الهاتف' },
  'contact.email': { en: 'Email', ar: 'البريد الإلكتروني' },
  'contact.hours': { en: 'Business Hours', ar: 'ساعات العمل' },
  'contact.hoursValue': { en: 'Sunday – Thursday, 7:30 AM – 4:30 PM', ar: 'الأحد – الخميس، 7:30 صباحاً – 4:30 مساءً' },
  'contact.name': { en: 'Name', ar: 'الاسم' },
  'contact.namePlaceholder': { en: 'Your name', ar: 'اسمك' },
  'contact.emailPlaceholder': { en: 'you@company.com', ar: 'you@company.com' },
  'contact.projectDetails': { en: 'Project Details', ar: 'تفاصيل المشروع' },
  'contact.projectPlaceholder': { en: 'Tell us about your project requirements...', ar: 'أخبرنا عن متطلبات مشروعك...' },
  'contact.sendInquiry': { en: 'Send Inquiry', ar: 'إرسال الاستفسار' },

  // Footer
  'footer.copyright': { en: 'ATLAS GLOBAL EXPERTS SERVICES Company. All rights reserved.', ar: 'شركة اتلاس جلوبال إكسبيرتس سيرفيسز. جميع الحقوق محفوظة.' },

  // Shared (ServicePage / ProjectPage)
  'shared.backToServices': { en: 'Back to Services', ar: 'العودة للخدمات' },
  'shared.backToProjects': { en: 'Back to Projects', ar: 'العودة للمشاريع' },
  'shared.allServices': { en: 'All Services', ar: 'جميع الخدمات' },
  'shared.contactUs': { en: 'Contact Us', ar: 'تواصل معنا' },
  'shared.status': { en: 'Status', ar: 'الحالة' },
  'shared.client': { en: 'Client', ar: 'العميل' },
  'shared.location': { en: 'Location', ar: 'الموقع' },

  // Capability detail pages
  'detail.viewDetails': { en: 'View details', ar: 'عرض التفاصيل' },
  'detail.learnMore': { en: 'Learn more', ar: 'اعرف المزيد' },
  'detail.services': { en: 'Services', ar: 'الخدمات' },
  'detail.breadcrumb': { en: 'Breadcrumb', ar: 'مسار التنقل' },
  'detail.inThisSection': { en: 'On this page', ar: 'في هذه الصفحة' },
  'detail.otherCapabilities': { en: 'Other capabilities in this service', ar: 'قدرات أخرى ضمن هذه الخدمة' },
  'detail.backToService': { en: 'Back to', ar: 'العودة إلى' },
  'detail.ctaTitle': { en: 'Discuss your project with ATLAS GES', ar: 'ناقش مشروعك مع أطلس' },
  'detail.ctaBody': {
    en: 'Tell us about your site and requirements, and our team will get back to you.',
    ar: 'أخبرنا عن موقعك ومتطلباتك، وسيتواصل معك فريقنا.',
  },
  'detail.arReviewNote': {
    en: '',
    ar: 'ملاحظة: النص العربي في هذه الصفحة قيد المراجعة من قبل مختص لغوي.',
  },
  'detail.photo': { en: 'Photo', ar: 'صورة' },
  'detail.credits': { en: 'Photo credits', ar: 'حقوق الصور' },

  // Theme toggle
  'theme.toLight': { en: 'Switch to light theme', ar: 'التبديل إلى الوضع الفاتح' },
  'theme.toDark': { en: 'Switch to dark theme', ar: 'التبديل إلى الوضع الداكن' },

  // Contact form states
  'contact.sending': { en: 'Sending...', ar: 'جارٍ الإرسال...' },
  'contact.success': {
    en: 'Thank you. Your inquiry has been received and our team will be in touch.',
    ar: 'شكراً لك. تم استلام استفسارك وسيتواصل معك فريقنا.',
  },
  'contact.errorValidation': {
    en: 'Please enter your name, a valid email address and your project details.',
    ar: 'يرجى إدخال اسمك وبريد إلكتروني صحيح وتفاصيل مشروعك.',
  },
  'contact.errorRate': {
    en: 'Too many submissions from your network. Please try again later or email info@atlasges.com.',
    ar: 'عدد كبير من الطلبات من شبكتك. يرجى المحاولة لاحقاً أو مراسلتنا على info@atlasges.com.',
  },
  'contact.errorServer': {
    en: 'Sorry, your inquiry could not be sent. Please email us at info@atlasges.com.',
    ar: 'عذراً، تعذر إرسال استفسارك. يرجى مراسلتنا على info@atlasges.com.',
  },
  'contact.honeypot': { en: 'Leave this field empty', ar: 'اترك هذا الحقل فارغاً' },

  // Company registration (verified from the CR, VAT and National Address certificates)
  'company.heading': { en: 'Company Registration', ar: 'بيانات تسجيل الشركة' },
  'company.legalName': { en: 'ATLAS GLOBAL EXPERTS SERVICES Company', ar: 'شركة اتلاس جلوبال إكسبيرتس سيرفيسز' },
  'company.legalNameLabel': { en: 'Legal name', ar: 'الاسم الرسمي للشركة' },
  'company.cr': { en: 'CR / Unified No.', ar: 'السجل التجاري / الرقم الموحد' },
  'company.crShort': { en: 'CR', ar: 'س.ت' },
  'company.vat': { en: 'VAT No.', ar: 'الرقم الضريبي' },
  'company.nationalAddress': { en: 'National Address', ar: 'العنوان الوطني' },
  'company.nationalAddressValue': {
    en: 'Building 3779, Tariq Ibn Ziyad St, Qurtubah Dist., Secondary No. 7422, Al Khobar 34235, Kingdom of Saudi Arabia',
    ar: '3779 طارق بن زياد، حي قرطبة، الرقم الفرعي 7422، الخبر 34235، المملكة العربية السعودية',
  },
  'company.shortAddress': { en: 'Short address', ar: 'العنوان المختصر' },

  // Service: Topographic Survey
  'service.topo': { en: 'Topographic Survey', ar: 'المسح الطبوغرافي' },
  'service.topo.1': { en: 'Total Station & GNSS RTK Surveys', ar: 'المسح بالمحطة الشاملة وGNSS RTK' },
  'service.topo.2': { en: 'Drone / UAV Photogrammetry & LiDAR', ar: 'المسح التصويري بالدرون وتقنية LiDAR' },
  'service.topo.3': { en: '3D Laser Scanning', ar: 'المسح الليزري ثلاثي الأبعاد' },
  'service.topo.4': { en: 'Road, Pipeline & Industrial Surveys', ar: 'مسوحات الطرق وخطوط الأنابيب والمنشآت الصناعية' },
  'service.topo.5': { en: 'Contours, DTM & Earthwork Volumes', ar: 'خطوط الكنتور والنماذج الرقمية وكميات الحفر والردم' },
  'service.topo.6': { en: 'Deformation & Monitoring Surveys', ar: 'مسوحات التشوهات والرصد' },

  'topo.title': { en: 'Topographic Survey', ar: 'المسح الطبوغرافي' },
  'topo.subtitle': {
    en: 'Conventional, GNSS, drone, LiDAR and 3D laser scanning surveys, delivered in the coordinate system and datum your project specifies',
    ar: 'مسوحات تقليدية وبنظام GNSS وبالطائرات بدون طيار وبتقنية LiDAR وبالمسح الليزري ثلاثي الأبعاد، تُسلَّم وفق نظام الإحداثيات والمرجع الذي تحدده مواصفات مشروعك',
  },
  'topo.onThisPage': { en: 'On this page', ar: 'في هذه الصفحة' },

  'topo.types.title': { en: 'Main types of topographic surveys', ar: 'الأنواع الرئيسية للمسوحات الطبوغرافية' },
  'topo.type.1.name': { en: 'Conventional Topographic Survey', ar: 'المسح الطبوغرافي التقليدي' },
  'topo.type.1.desc': {
    en: 'Uses Total Station, GNSS/GPS, and automatic levels to measure ground points, elevations, and physical features.',
    ar: 'يستخدم المحطة الشاملة (Total Station) وأجهزة GNSS/GPS والموازين الآلية لقياس النقاط الأرضية والمناسيب والمعالم الطبيعية.',
  },
  'topo.type.2.name': { en: 'GNSS / GPS Topographic Survey', ar: 'المسح الطبوغرافي بنظام GNSS / GPS' },
  'topo.type.2.desc': {
    en: 'Uses GNSS receivers, RTK, and PPK methods to collect accurate coordinates and elevations.',
    ar: 'يستخدم مستقبلات GNSS وطريقتَي RTK وPPK لجمع إحداثيات ومناسيب دقيقة.',
  },
  'topo.type.3.name': { en: 'Drone / UAV Photogrammetry Survey', ar: 'المسح التصويري بالطائرات بدون طيار (الدرون)' },
  'topo.type.3.desc': {
    en: 'Uses drone images to generate orthophotos, point clouds, Digital Surface Models (DSM), and Digital Terrain Models (DTM).',
    ar: 'يستخدم صور الطائرات بدون طيار لإنتاج صور جوية مصححة (أورثوفوتو) وسُحُب نقطية ونماذج رقمية للسطح (DSM) ونماذج رقمية للتضاريس (DTM).',
  },
  'topo.type.4.name': { en: 'LiDAR Topographic Survey', ar: 'المسح الطبوغرافي بتقنية LiDAR' },
  'topo.type.4.desc': {
    en: 'Uses laser scanning technology from drones, aircraft, or ground-based equipment to generate dense 3D point clouds and terrain models.',
    ar: 'يستخدم تقنية المسح الليزري من الطائرات بدون طيار أو الطائرات أو المعدات الأرضية لإنتاج سُحُب نقطية كثيفة ثلاثية الأبعاد ونماذج للتضاريس.',
  },
  'topo.type.5.name': { en: '3D Laser Scanning Survey', ar: 'المسح بالماسح الليزري ثلاثي الأبعاد' },
  'topo.type.5.desc': {
    en: 'Captures detailed three-dimensional information about buildings, industrial facilities, structures, and terrain.',
    ar: 'يلتقط معلومات تفصيلية ثلاثية الأبعاد عن المباني والمنشآت الصناعية والهياكل والتضاريس.',
  },
  'topo.type.6.name': { en: 'Road and Highway Topographic Survey', ar: 'المسح الطبوغرافي للطرق والطرق السريعة' },
  'topo.type.6.desc': {
    en: 'Covers road centerlines, carriageways, shoulders, curbs, culverts, drainage, elevations, and cross-sections.',
    ar: 'يشمل محاور الطرق وحارات السير والأكتاف والأرصفة الجانبية (البردورات) والعبّارات وشبكات التصريف والمناسيب والمقاطع العرضية.',
  },

  'topo.scope.title': { en: 'Detailed scope of topographic survey', ar: 'النطاق التفصيلي للمسح الطبوغرافي' },
  'topo.scope.no': { en: 'No.', ar: 'م' },
  'topo.scope.activity': { en: 'Survey activity', ar: 'نشاط المسح' },
  'topo.scope.details': { en: 'Details', ar: 'التفاصيل' },
  'topo.scope.1.a': { en: 'Control Survey', ar: 'مسح نقاط التحكم' },
  'topo.scope.1.d': { en: 'Establish horizontal and vertical control points', ar: 'إنشاء نقاط تحكم أفقية ورأسية' },
  'topo.scope.2.a': { en: 'Boundary Survey', ar: 'مسح الحدود' },
  'topo.scope.2.d': { en: 'Identify property boundaries and corner coordinates', ar: 'تحديد حدود العقار وإحداثيات أركانه' },
  'topo.scope.3.a': { en: 'Ground Level Survey', ar: 'مسح مناسيب الأرض' },
  'topo.scope.3.d': { en: 'Measure existing ground elevations', ar: 'قياس مناسيب الأرض الطبيعية القائمة' },
  'topo.scope.4.a': { en: 'Contour Survey', ar: 'المسح الكنتوري' },
  'topo.scope.4.d': { en: 'Prepare contour lines at specified intervals', ar: 'إعداد خطوط الكنتور بفواصل محددة' },
  'topo.scope.5.a': { en: 'Spot Level Survey', ar: 'مسح المناسيب النقطية' },
  'topo.scope.5.d': { en: 'Record elevations at selected locations', ar: 'تسجيل المناسيب في مواقع مختارة' },
  'topo.scope.6.a': { en: 'Road Survey', ar: 'مسح الطرق' },
  'topo.scope.6.d': { en: 'Survey roads, edges, centerlines, and pavement', ar: 'مسح الطرق وحوافها ومحاورها والرصف' },
  'topo.scope.7.a': { en: 'Building Survey', ar: 'مسح المباني' },
  'topo.scope.7.d': { en: 'Record building footprints and structural features', ar: 'تسجيل مساقط المباني ومعالمها الإنشائية' },
  'topo.scope.8.a': { en: 'Drainage Survey', ar: 'مسح التصريف' },
  'topo.scope.8.d': { en: 'Locate drains, manholes, channels, and inlets', ar: 'تحديد مواقع المصارف وغرف التفتيش والقنوات ومداخل التصريف' },
  'topo.scope.9.a': { en: 'Utility Survey', ar: 'مسح المرافق' },
  'topo.scope.9.d': { en: 'Identify visible and surveyed underground utility information', ar: 'تحديد معلومات المرافق الظاهرة والمرافق المدفونة التي جرى مسحها' },
  'topo.scope.10.a': { en: 'Pipeline Survey', ar: 'مسح خطوط الأنابيب' },
  'topo.scope.10.d': { en: 'Record pipeline routes, crossings, and elevations', ar: 'تسجيل مسارات خطوط الأنابيب وتقاطعاتها ومناسيبها' },
  'topo.scope.11.a': { en: 'Cross-Section Survey', ar: 'مسح المقاطع العرضية' },
  'topo.scope.11.d': { en: 'Measure ground profiles perpendicular to an alignment', ar: 'قياس قطاعات الأرض عمودياً على المسار' },
  'topo.scope.12.a': { en: 'Longitudinal Profile Survey', ar: 'مسح القطاع الطولي' },
  'topo.scope.12.d': { en: 'Measure elevations along a road or pipeline alignment', ar: 'قياس المناسيب على امتداد مسار طريق أو خط أنابيب' },
  'topo.scope.13.a': { en: 'Earthwork Survey', ar: 'مسح أعمال الحفر والردم' },
  'topo.scope.13.d': { en: 'Calculate cut-and-fill quantities', ar: 'حساب كميات الحفر والردم' },
  'topo.scope.14.a': { en: 'As-Built Survey', ar: 'مسح الأعمال المنفذة (As‑Built)' },
  'topo.scope.14.d': { en: 'Record actual constructed positions and elevations', ar: 'تسجيل المواقع والمناسيب الفعلية لما تم إنشاؤه' },
  'topo.scope.15.a': { en: 'Stockpile Survey', ar: 'مسح أكوام المواد' },
  'topo.scope.15.d': { en: 'Calculate stockpile volumes', ar: 'حساب أحجام أكوام المواد' },
  'topo.scope.16.a': { en: 'Slope Survey', ar: 'مسح المنحدرات' },
  'topo.scope.16.d': { en: 'Measure slopes, embankments, and gradients', ar: 'قياس المنحدرات والجسور الترابية والميول' },

  'topo.special.title': { en: 'Specialized topographic surveys', ar: 'المسوحات الطبوغرافية المتخصصة' },
  'topo.special.intro': { en: 'These surveys are selected depending on the project requirements.', ar: 'يتم اختيار هذه المسوحات وفقاً لمتطلبات المشروع.' },
  'topo.special.1.name': { en: 'Industrial Topographic Survey', ar: 'المسح الطبوغرافي الصناعي' },
  'topo.special.1.desc': {
    en: 'Refineries, petrochemical plants, substations, factories, tank farms, and industrial infrastructure.',
    ar: 'المصافي، ومصانع البتروكيماويات، ومحطات التحويل الكهربائية، والمصانع، ومزارع الخزانات، والبنية التحتية الصناعية.',
  },
  'topo.special.2.name': { en: 'Pipeline Route Survey', ar: 'مسح مسارات خطوط الأنابيب' },
  'topo.special.2.desc': {
    en: 'Pipeline centerline, right-of-way, crossing points, elevation profiles, and existing infrastructure.',
    ar: 'محور خط الأنابيب، وحرم المسار، ونقاط التقاطع، والقطاعات الطولية للمناسيب، والبنية التحتية القائمة.',
  },
  'topo.special.3.name': { en: 'Construction and Earthwork Survey', ar: 'مسح الإنشاءات وأعمال الحفر والردم' },
  'topo.special.3.desc': {
    en: 'Existing ground levels, formation levels, excavation, backfilling, grading, and volume calculations.',
    ar: 'مناسيب الأرض القائمة، ومناسيب التشكيل، والحفر، والردم، والتسوية، وحساب الكميات.',
  },
  'topo.special.4.name': { en: 'Hydrographic / Bathymetric Survey', ar: 'المسح الهيدروغرافي / الباثيمتري' },
  'topo.special.4.desc': {
    en: 'Riverbeds, lakes, reservoirs, channels, ports, and underwater elevations.',
    ar: 'قيعان الأنهار، والبحيرات، والخزانات المائية، والقنوات، والموانئ، والمناسيب تحت الماء.',
  },
  'topo.special.5.name': { en: 'Deformation and Monitoring Survey', ar: 'مسح التشوهات والرصد' },
  'topo.special.5.desc': {
    en: 'Settlement, ground movement, structural displacement, and periodic elevation monitoring.',
    ar: 'الهبوط، وحركة الأرض، والإزاحة الإنشائية، والرصد الدوري للمناسيب.',
  },

  'topo.equip.title': { en: 'Survey equipment and instruments', ar: 'معدات وأجهزة المسح' },
  'topo.equip.1.name': { en: 'Total Station', ar: 'المحطة الشاملة (Total Station)' },
  'topo.equip.1.desc': { en: 'Coordinates, angles, distances, and elevations.', ar: 'الإحداثيات والزوايا والمسافات والمناسيب.' },
  'topo.equip.2.name': { en: 'GNSS RTK GPS', ar: 'أجهزة GNSS RTK GPS' },
  'topo.equip.2.desc': { en: 'High-accuracy positioning and control.', ar: 'تحديد المواقع ونقاط التحكم بدقة عالية.' },
  'topo.equip.3.name': { en: 'Auto / Digital Level', ar: 'الميزان الآلي / الرقمي' },
  'topo.equip.3.desc': { en: 'Precise elevation measurements.', ar: 'قياسات دقيقة للمناسيب.' },
  'topo.equip.4.name': { en: 'UAV Drone', ar: 'الطائرة بدون طيار (الدرون)' },
  'topo.equip.4.desc': { en: 'Aerial mapping and photogrammetry.', ar: 'رسم الخرائط الجوية والمسح التصويري.' },
  'topo.equip.5.name': { en: '3D Laser Scanner', ar: 'الماسح الليزري ثلاثي الأبعاد' },
  'topo.equip.5.desc': { en: 'Detailed 3D data acquisition.', ar: 'جمع بيانات تفصيلية ثلاثية الأبعاد.' },
  'topo.equip.6.name': { en: 'Prism and Accessories', ar: 'العاكس (المنشور) وملحقاته' },
  'topo.equip.6.desc': { en: 'Survey control and measurement.', ar: 'التحكم والقياس في أعمال المسح.' },

  'topo.software.title': { en: 'Software used for topographic surveys', ar: 'البرامج المستخدمة في المسوحات الطبوغرافية' },
  'topo.software.col1': { en: 'Software', ar: 'البرنامج' },
  'topo.software.col2': { en: 'Main application', ar: 'الاستخدام الرئيسي' },
  'topo.software.1': { en: 'Surface modelling, contours, profiles, and sections', ar: 'نمذجة الأسطح وخطوط الكنتور والقطاعات الطولية والمقاطع العرضية' },
  'topo.software.2': { en: 'Survey data processing', ar: 'معالجة بيانات المسح' },
  'topo.software.3': { en: 'GNSS and survey data processing', ar: 'معالجة بيانات GNSS وبيانات المسح' },
  'topo.software.4': { en: 'Survey drawings and drafting', ar: 'إعداد مخططات المسح وأعمال الرسم' },
  'topo.software.5': { en: 'GIS mapping and spatial analysis', ar: 'خرائط نظم المعلومات الجغرافية (GIS) والتحليل المكاني' },
  'topo.software.6': { en: 'GIS mapping and data management', ar: 'خرائط نظم المعلومات الجغرافية (GIS) وإدارة البيانات' },
  'topo.software.7': { en: 'Drone photogrammetry', ar: 'المسح التصويري بالطائرات بدون طيار' },
  'topo.software.8': { en: 'Photogrammetry and 3D modelling', ar: 'المسح التصويري والنمذجة ثلاثية الأبعاد' },
  'topo.software.9': { en: 'Terrain and elevation data processing', ar: 'معالجة بيانات التضاريس والمناسيب' },

  'topo.deliv.title': { en: 'Typical topographic survey deliverables', ar: 'المخرجات المعتادة للمسح الطبوغرافي' },
  'topo.deliv.1': { en: 'Topographic survey drawing (PDF and DWG).', ar: 'مخطط المسح الطبوغرافي (بصيغتَي PDF وDWG).' },
  'topo.deliv.2': { en: 'Survey control point coordinates.', ar: 'إحداثيات نقاط التحكم المساحية.' },
  'topo.deliv.3': { en: 'Benchmark and reduced level (RL) details.', ar: 'تفاصيل نقاط المناسيب المرجعية (الروبيرات) والمناسيب المختزلة (RL).' },
  'topo.deliv.4': { en: 'Spot level and elevation data.', ar: 'بيانات المناسيب النقطية والارتفاعات.' },
  'topo.deliv.5': { en: 'Contour map.', ar: 'خريطة كنتورية.' },
  'topo.deliv.6': { en: 'Digital Terrain Model (DTM).', ar: 'النموذج الرقمي للتضاريس (DTM).' },
  'topo.deliv.7': { en: 'Digital Surface Model (DSM), where applicable.', ar: 'النموذج الرقمي للسطح (DSM)، حيثما ينطبق.' },
  'topo.deliv.8': { en: 'Longitudinal profiles and cross-sections.', ar: 'القطاعات الطولية والمقاطع العرضية.' },
  'topo.deliv.9': { en: 'Existing road, building, drainage, and utility details.', ar: 'تفاصيل الطرق والمباني وشبكات التصريف والمرافق القائمة.' },
  'topo.deliv.10': { en: 'Survey report and methodology.', ar: 'تقرير المسح ومنهجية العمل.' },
  'topo.deliv.11': { en: 'Point cloud and orthophoto, if applicable.', ar: 'السحابة النقطية والصورة الجوية المصححة (أورثوفوتو)، عند الاقتضاء.' },
  'topo.deliv.12': { en: 'Cut-and-fill volume calculations, if required.', ar: 'حسابات كميات الحفر والردم، عند الطلب.' },

  'topo.crs.title': { en: 'Typical coordinate systems and levels in Saudi Arabia', ar: 'أنظمة الإحداثيات والمناسيب المعتادة في المملكة العربية السعودية' },
  'topo.crs.intro': {
    en: 'For projects in Saudi Arabia, the survey specification should clearly identify the required horizontal and vertical reference systems.',
    ar: 'بالنسبة للمشاريع في المملكة العربية السعودية، ينبغي أن تحدد مواصفات المسح بوضوح أنظمة الإسناد الأفقية والرأسية المطلوبة.',
  },
  'topo.crs.1.k': { en: 'Horizontal datum', ar: 'المرجع الأفقي' },
  'topo.crs.1.v': { en: 'As specified by the client, project, or applicable national mapping requirements.', ar: 'حسب ما يحدده العميل أو المشروع أو متطلبات رسم الخرائط الوطنية المعمول بها.' },
  'topo.crs.2.k': { en: 'Projection', ar: 'نظام الإسقاط' },
  'topo.crs.2.v': { en: 'Appropriate UTM zone or project grid.', ar: 'نطاق UTM المناسب أو شبكة إحداثيات المشروع.' },
  'topo.crs.3.k': { en: 'Vertical datum', ar: 'المرجع الرأسي' },
  'topo.crs.3.v': { en: 'Approved project or national elevation datum.', ar: 'مرجع المناسيب المعتمد للمشروع أو المرجع الوطني للمناسيب.' },
  'topo.crs.4.k': { en: 'Coordinates', ar: 'الإحداثيات' },
  'topo.crs.4.v': { en: 'Easting (E), Northing (N), and Elevation (Z/RL).', ar: 'الإحداثي الشرقي (E) والإحداثي الشمالي (N) والمنسوب (Z/RL).' },
  'topo.crs.5.k': { en: 'Units', ar: 'الوحدات' },
  'topo.crs.5.v': { en: 'Normally metres (m).', ar: 'الأمتار (m) عادةً.' },
  'topo.crs.warning': {
    en: 'Never assume the coordinate system or vertical datum; confirm it from the project specifications before starting the survey.',
    ar: 'لا تفترض أبداً نظام الإحداثيات أو المرجع الرأسي؛ بل تحقق منه من مواصفات المشروع قبل بدء المسح.',
  },

  'topo.need.title': { en: 'Which topographic survey scope do you need?', ar: 'ما نطاق المسح الطبوغرافي الذي تحتاجه؟' },
  'topo.need.intro': { en: 'Select your project requirement:', ar: 'اختر متطلبات مشروعك:' },
  'topo.need.g1': { en: 'Project type', ar: 'نوع المشروع' },
  'topo.need.g1.1': { en: 'Industrial plant / Saudi Aramco / NEOM', ar: 'منشأة صناعية / أرامكو السعودية / نيوم' },
  'topo.need.g1.2': { en: 'Road and highway', ar: 'الطرق والطرق السريعة' },
  'topo.need.g1.3': { en: 'Pipeline and utility corridor', ar: 'خطوط الأنابيب وممرات المرافق' },
  'topo.need.g1.4': { en: 'Substation and power transmission', ar: 'محطات التحويل ونقل الطاقة' },
  'topo.need.g1.5': { en: 'Building and land development', ar: 'المباني وتطوير الأراضي' },
  'topo.need.g1.6': { en: 'General land survey', ar: 'مسح عام للأراضي' },
  'topo.need.g2': { en: 'Survey method', ar: 'طريقة المسح' },
  'topo.need.g2.1': { en: 'All survey methods', ar: 'جميع طرق المسح' },
  'topo.need.g2.2': { en: 'Total Station and GNSS RTK', ar: 'المحطة الشاملة وGNSS RTK' },
  'topo.need.g2.3': { en: 'Drone and LiDAR', ar: 'الطائرات بدون طيار وLiDAR' },
  'topo.need.g2.4': { en: '3D laser scanning', ar: 'المسح الليزري ثلاثي الأبعاد' },
  'topo.need.g3': { en: 'Required information', ar: 'المعلومات المطلوبة' },
  'topo.need.g3.1': { en: 'Complete technical methodology and scope', ar: 'المنهجية الفنية الكاملة ونطاق العمل' },
  'topo.need.g3.2': { en: 'Commercial quotation and BOQ', ar: 'العرض التجاري وجدول الكميات (BOQ)' },
  'topo.need.g3.3': { en: 'Equipment, manpower and specifications', ar: 'المعدات والقوى العاملة والمواصفات' },
  'topo.need.g3.4': { en: 'Survey drawings and deliverables', ar: 'مخططات المسح والمخرجات' },
  'topo.need.cta': { en: 'Send this request', ar: 'أرسل هذا الطلب' },
  'topo.need.hint': {
    en: 'Your selection is added to the inquiry form on the contact section. Nothing is sent until you submit the form.',
    ar: 'تُضاف اختياراتك إلى نموذج الاستفسار في قسم التواصل، ولا يُرسل شيء حتى تقوم بإرسال النموذج.',
  },
  'topo.need.prefix': { en: 'Topographic survey request', ar: 'طلب مسح طبوغرافي' },

  // Additional methods on service pages (generic methods from the 2026-12-17 reference-deck review, table (a) only)
  'addl.heading': { en: 'Additional methods', ar: 'طرق إضافية' },
  'addl.geotechnical.1.name': { en: 'Dynamic Elastic Moduli of Soil and Rock', ar: 'المعاملات المرنة الديناميكية للتربة والصخر' },
  'addl.geotechnical.1.desc': {
    en: 'P- and S-wave velocities measured in boreholes, combined with bulk density, give the dynamic properties of soil and rock: bulk modulus (K), shear modulus (G), Young\'s modulus (E), Poisson\'s ratio (ν) and the Vp/Vs ratio. These are basic parameters for dynamic geotechnical analysis and seismic site classification.',
    ar: 'تُستخدم سرعات الموجات الانضغاطية (P) وموجات القص (S) المقاسة في الآبار، مع الكثافة الكلية، لحساب الخصائص الديناميكية للتربة والصخر: معامل الحجم (K)، ومعامل القص (G)، ومعامل يونغ (E)، ونسبة بواسون (ν)، ونسبة Vp/Vs. وهي معاملات أساسية للتحليل الجيوتقني الديناميكي والتصنيف الزلزالي للموقع.',
  },
  'addl.geophysical.1.name': { en: 'Parallel Seismic Method', ar: 'الطريقة الزلزالية المتوازية (Parallel Seismic)' },
  'addl.geophysical.1.desc': {
    en: 'A borehole seismic method in which waves produced by striking the head of an existing pile are recorded in a borehole drilled beside it. The change in arrival times with depth identifies the bottom of the pile, so the depth of existing foundations can be confirmed.',
    ar: 'طريقة زلزالية داخل البئر تُسجَّل فيها، في بئر محفور بجوار ركيزة قائمة، الموجات الناتجة عن الطرق على رأس الركيزة. ويحدد تغيّر أزمنة الوصول مع العمق موضع الطرف السفلي للركيزة، مما يتيح التحقق من عمق الأساسات القائمة.',
  },
  'addl.geophysical.2.name': { en: 'Land Streamer Seismic Acquisition', ar: 'الرصد الزلزالي بالكابل الأرضي المسحوب (Land Streamer)' },
  'addl.geophysical.2.desc': {
    en: 'Geophones are mounted on a land streamer that is towed along the ground, so surface seismic data can be acquired quickly along long survey lines.',
    ar: 'تُثبَّت الجيوفونات على كابل أرضي مسحوب (Land Streamer) يُجَرّ على سطح الأرض، مما يتيح جمع البيانات الزلزالية السطحية بسرعة على امتداد خطوط مسح طويلة.',
  },
  'addl.geophysical.3.name': { en: 'Caliper and Verticality Logging', ar: 'تسجيل قطر البئر (Caliper) واستقامته' },
  'addl.geophysical.3.desc': {
    en: 'A three-arm caliper probe records borehole diameter with depth, and verticality logging records how far the borehole deviates from vertical. Both are used to check borehole condition and to correct other logs and cross-hole distances.',
    ar: 'يسجّل مسبار الفرجار ثلاثي الأذرع (Caliper) قطر البئر مع العمق، بينما يسجّل قياس الاستقامة مقدار انحراف البئر عن الوضع الرأسي. ويُستخدم كلاهما للتحقق من حالة البئر ولتصحيح التسجيلات الأخرى والمسافات بين الآبار.',
  },
  'addl.geophysical.4.name': { en: 'Natural Gamma Logging', ar: 'تسجيل أشعة غاما الطبيعية' },
  'addl.geophysical.4.desc': {
    en: 'Records the natural gamma radiation of the formations along the borehole wall, which helps distinguish clay-rich layers from clean layers and correlate strata between boreholes.',
    ar: 'يسجّل إشعاع غاما الطبيعي للتكوينات على امتداد جدار البئر، مما يساعد على التمييز بين الطبقات الغنية بالطين والطبقات النظيفة، والربط بين طبقات الآبار المختلفة.',
  },
  'addl.geophysical.5.name': { en: 'Formation Density Logging', ar: 'تسجيل كثافة التكوينات' },
  'addl.geophysical.5.desc': {
    en: 'A probe with a gamma source and two high-sensitivity scintillation detectors measures bulk density (g/cc) and borehole diameter in open, water- or air-filled holes. Bulk density is combined with P- and S-wave velocities to calculate dynamic elastic moduli.',
    ar: 'يقيس مسبار مزوّد بمصدر لأشعة غاما وكاشفَين وميضيين عاليي الحساسية الكثافةَ الكلية (غ/سم³) وقطرَ البئر في الآبار غير المبطّنة المملوءة بالماء أو الهواء. وتُدمج الكثافة الكلية مع سرعات موجات P وS لحساب المعاملات المرنة الديناميكية.',
  },
  'addl.geophysical.6.name': { en: 'Self-Potential (SP) and Resistivity Logging', ar: 'تسجيل الجهد الذاتي (SP) والمقاومية' },
  'addl.geophysical.6.desc': {
    en: 'Records natural electrical potentials and the electrical resistivity of the formations along the borehole, used to identify lithology and bed boundaries and to correlate layers between boreholes.',
    ar: 'يسجّل الجهود الكهربائية الطبيعية والمقاومية الكهربائية للتكوينات على امتداد البئر، ويُستخدم لتحديد نوع الصخر وحدود الطبقات والربط بين طبقات الآبار.',
  },
  'addl.geophysical.7.name': { en: 'Temperature/Conductivity and Impeller Flowmeter Logging', ar: 'تسجيل درجة الحرارة والموصلية ومقياس التدفق المروحي' },
  'addl.geophysical.7.desc': {
    en: 'Records the temperature and electrical conductivity of the borehole fluid, and the vertical flow measured by an impeller flowmeter, to identify water-bearing zones and where water enters or leaves the borehole.',
    ar: 'يسجّل درجة حرارة سائل البئر وموصليته الكهربائية، والتدفق الرأسي الذي يقيسه مقياس تدفق مروحي، لتحديد النطاقات الحاملة للمياه ومواضع دخول المياه إلى البئر أو خروجها منه.',
  },
  'addl.geophysical.8.name': { en: 'Acoustic Televiewer Logging', ar: 'التسجيل بالتلفاز الصوتي للآبار (Acoustic Televiewer)' },
  'addl.geophysical.8.desc': {
    en: 'Produces an oriented acoustic image of the borehole wall. Applications include fracture identification and orientation for rock mass parameters, and stratigraphic studies.',
    ar: 'ينتج صورة صوتية موجَّهة لجدار البئر (Acoustic Televiewer). وتشمل تطبيقاته تحديد الشقوق واتجاهاتها لاستخلاص معاملات الكتلة الصخرية، والدراسات الطبقية.',
  },
  'addl.geophysical.9.name': { en: 'Extended GPR Applications', ar: 'تطبيقات إضافية لرادار اختراق الأرض (GPR)' },
  'addl.geophysical.9.desc': {
    en: 'Beyond utility and void detection, GPR is used for concrete and structural inspection, archaeology and forensic investigations.',
    ar: 'إلى جانب تحديد المرافق والفراغات، يُستخدم رادار اختراق الأرض (GPR) في فحص الخرسانة والمنشآت، والتحريات الأثرية، والتحقيقات الجنائية.',
  },
  'addl.geological-mapping.1.name': { en: 'Ground Magnetic Survey (Total Magnetic Field)', ar: 'المسح المغناطيسي الأرضي (المجال المغناطيسي الكلي)' },
  'addl.geological-mapping.1.desc': {
    en: 'Maps the intensity of the total magnetic field to outline geological structures and magnetic bodies, supporting mineral exploration and geological mapping.',
    ar: 'يرسم شدة المجال المغناطيسي الكلي لتحديد التراكيب الجيولوجية والأجسام المغناطيسية، دعماً لاستكشاف المعادن والخرائط الجيولوجية.',
  },
  'addl.geological-mapping.2.name': { en: 'Electromagnetic (EM) Conductivity Survey', ar: 'مسح الموصلية الكهرومغناطيسية (EM)' },
  'addl.geological-mapping.2.desc': {
    en: 'Maps ground conductivity by electromagnetic induction to outline conductive zones, supporting mineral exploration alongside magnetic data.',
    ar: 'يرسم موصلية الأرض بطريقة الحث الكهرومغناطيسي لتحديد النطاقات الموصلة، دعماً لاستكشاف المعادن إلى جانب البيانات المغناطيسية.',
  },
  'addl.environmental.1.name': { en: 'ERT for Landfill Studies', ar: 'التصوير المقطعي للمقاومية (ERT) لدراسات المرادم' },
  'addl.environmental.1.desc': {
    en: 'Resistivity tomography maps landfill waste masses in laterally continuous, non-invasive sections.',
    ar: 'يرسم التصوير المقطعي للمقاومية الكهربائية (ERT) كتل النفايات في المرادم في مقاطع متصلة جانبياً ودون تدخل.',
  },
  'addl.environmental.2.name': { en: 'GPR for Environmental Damage Location', ar: 'رادار اختراق الأرض (GPR) لتحديد مواقع الأضرار البيئية' },
  'addl.environmental.2.desc': {
    en: 'GPR is used to locate subsurface environmental damage without excavation.',
    ar: 'يُستخدم رادار اختراق الأرض (GPR) لتحديد مواقع الأضرار البيئية تحت السطح دون حفر.',
  },
};

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>('en');

  useEffect(() => {
    const saved = localStorage.getItem('atlas-lang') as Lang;
    if (saved === 'ar' || saved === 'en') {
      setLangState(saved);
    }
  }, []);

  const setLang = (newLang: Lang) => {
    setLangState(newLang);
    localStorage.setItem('atlas-lang', newLang);
    document.documentElement.lang = newLang;
    document.documentElement.dir = newLang === 'ar' ? 'rtl' : 'ltr';
  };

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  }, [lang]);

  const t = (key: string): string => {
    // An intentional empty string stays empty; only a missing key falls back to the key itself.
    const v = translations[key]?.[lang];
    return v === undefined ? key : v;
  };

  return (
    <I18nContext.Provider value={{ lang, setLang, t, dir: lang === 'ar' ? 'rtl' : 'ltr' }}>
      {children}
    </I18nContext.Provider>
  );
}
