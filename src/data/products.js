export const PRODUCTS = [
  {
    id: 1,
    name:     { en: 'Saqr Platform Subscription',  ar: 'الاشتراك بمنظومة صقر' },
    vendor:   'Madani Tech',
    category: { en: 'Subscription & Devices',      ar: 'اشتراك وأجهزة' },
    desc: {
      en: 'Subscribe to the Saqr platform as a centralized safety system, with the ability to provision a safety device or building management system on demand.',
      ar: 'الاشتراك في منظومة صقر كمنظومة مركزية للسلامة، مع إمكانية توفير نظام إدارة أجهزة السلامة أو المباني عند الحاجة.',
    },
    features: {
      en: ['Centralized safety management platform', 'Building and device management system', 'Civil Defense API integration', 'On-demand device provisioning', 'Real-time compliance and license tracking'],
      ar: ['منظومة مركزية لإدارة السلامة', 'نظام إدارة المباني والأجهزة', 'تكامل مع واجهة برمجة الدفاع المدني', 'توفير الأجهزة عند الطلب', 'تتبع الامتثال والتراخيص في الوقت الفعلي'],
    },
    badge: 'OFFICIAL', color: '#1a6b3a', installed: true,
  },
  {
    id: 2,
    name:     { en: 'Smart Field Sensors',          ar: 'المستشعرات الميدانية الذكية' },
    vendor:   'Madani Tech',
    category: { en: 'Devices',                      ar: 'أجهزة' },
    desc: {
      en: 'Early detection of fires and gas leaks through dedicated sensors measuring temperature, smoke, and air particulates.',
      ar: 'الكشف المبكر عن الحرائق وتسرب الغازات عبر مستشعرات مخصصة، لقياس درجة الحرارة والدخان وجزيئات الهواء.',
    },
    features: {
      en: ['Dedicated temperature and heat sensors', 'Smoke and air particulate detection', 'Gas leak early warning', 'Wireless IoT connectivity', 'Real-time alerts to Civil Defense platform'],
      ar: ['مستشعرات مخصصة لدرجة الحرارة', 'كشف الدخان وجزيئات الهواء', 'إنذار مبكر لتسرب الغاز', 'اتصال لاسلكي بإنترنت الأشياء', 'تنبيهات فورية لمنصة الدفاع المدني'],
    },
    badge: 'CERTIFIED', color: '#2563eb', installed: true,
  },
  {
    id: 3,
    name:     { en: 'Proactive Surveillance',        ar: 'الرصد الوقائي' },
    vendor:   'Madani Tech',
    category: { en: 'Devices',                       ar: 'أجهزة' },
    desc: {
      en: 'Proactive monitoring devices using drones, robots, thermal cameras, and satellite imagery to enhance early hazard detection.',
      ar: 'أجهزة رصد وقائي تستخدم الدرونز والروبوتات والكاميرات الحرارية وصور الأقمار الصناعية لتعزيز الاكتشاف المبكر للمخاطر.',
    },
    features: {
      en: ['Drone-based aerial surveillance', 'Robotic ground inspection units', 'Thermal imaging cameras', 'Satellite imagery integration', 'Automated preventive action alerts'],
      ar: ['مراقبة جوية بالدرونز', 'وحدات تفتيش أرضي روبوتية', 'كاميرات تصوير حراري', 'تكامل صور الأقمار الصناعية', 'تنبيهات آلية للجهات'],
    },
    badge: 'NEW', color: '#7c3aed', installed: false,
  },
  {
    id: 4,
    name:     { en: 'Foresight & Prediction',        ar: 'الاستشراف والتنبؤ' },
    vendor:   'Madani Tech',
    category: { en: 'Data',                          ar: 'بيانات' },
    desc: {
      en: 'A national AI-powered risk data lake with real-time dashboards, documenting incident data as knowledge assets to support foresight and prediction.',
      ar: 'بحيرة بيانات وطنية للمخاطر مدعومة بالذكاء الاصطناعي ولوحات معلومات لحظية، مع توثيق بيانات الحوادث كأصول معرفية.',
    },
    features: {
      en: ['National AI-powered risk data lake', 'Real-time risk information dashboards', 'Incident data documented as knowledge assets', 'Predictive analytics and foresight engine', 'Early warning reports and risk indicators'],
      ar: ['بحيرة بيانات مخاطر وطنية بالذكاء الاصطناعي', 'لوحات معلومات مخاطر لحظية', 'توثيق بيانات الحوادث كأصول معرفية', 'محرك تحليلات تنبؤية واستشراف', 'تقارير الإنذار المبكر'],
    },
    badge: 'AI', color: '#d97706', installed: false,
  },
  {
    id: 5,
    name:     { en: 'Automatic Fire Suppression',    ar: 'الإطفاء التلقائي' },
    vendor:   'Madani Tech',
    category: { en: 'Devices',                       ar: 'أجهزة' },
    desc: {
      en: 'Automatic fire suppression using various technologies tailored to fire type — water sprinkler and automatic foam systems.',
      ar: 'إطفاء تلقائي للحرائق باستخدام تقنيات مختلفة وفق نوع الحريق، مثل أنظمة الرش المائي والرغوة التلقائية.',
    },
    features: {
      en: ['Multi-technology suppression tailored to fire type', 'Automatic water sprinkler systems', 'Automatic foam suppression systems', 'First-moment fire avoidance guarantee', 'Integration with central safety platform'],
      ar: ['إطفاء متعدد التقنيات وفق نوع الحريق', 'أنظمة الرش المائي التلقائية', 'أنظمة الرغوة التلقائية', 'ضمان تفادي الحريق من اللحظة الأولى', 'تكامل مع منصة السلامة المركزية'],
    },
    badge: 'CERTIFIED', color: '#dc2626', installed: true,
  },
  {
    id: 6,
    name:     { en: 'Behavioral Risk Detection',     ar: 'كشف المخاطر السلوكية' },
    vendor:   'Madani Tech',
    category: { en: 'Devices',                       ar: 'أجهزة' },
    desc: {
      en: 'Visual analysis to monitor unsafe practices and behaviors in operational environments, aiming to detect risk indicators.',
      ar: 'تحليل بصري لرصد الممارسات والسلوكيات غير الآمنة في البيئات التشغيلية، بهدف اكتشاف مؤشرات الخطر.',
    },
    features: {
      en: ['Visual AI analysis of operational environments', 'Detection of unsafe practices and behaviors', 'Risk indicator identification and flagging', 'Reduction of incident likelihood', 'Operational safety insights and reporting'],
      ar: ['تحليل بصري بالذكاء الاصطناعي للبيئات التشغيلية', 'كشف الممارسات والسلوكيات غير الآمنة', 'تحديد مؤشرات الخطر والإبلاغ عنها', 'الحد من احتمالية وقوع الحوادث', 'رؤى وتقارير السلامة التشغيلية'],
    },
    badge: 'AI', color: '#0891b2', installed: false,
  },
];
