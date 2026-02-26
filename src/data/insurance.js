// ─ Insurance Portfolio ────────────────────────────────────────────────────
export const INS_PORTFOLIO = [
  {
    id: 'POL-0001',
    name:     { en: 'Al Faisaliah Complex',     ar: 'مجمع الفيصلية' },
    type:     { en: 'Commercial Tower',          ar: 'برج تجاري' },
    value:    850_000_000,
    premium:  1_700_000,
    riskScore: 74,
    lossRatio: 0.58,
    trend:    'up',
    floors:   44, area: 120_000,
    spark: [62, 65, 67, 68, 70, 72, 74, 76],
  },
  {
    id: 'POL-0002',
    name:     { en: 'Burj Rafal Hotel Tower',   ar: 'برج رافال الفندقي' },
    type:     { en: 'Hotel',                    ar: 'فندق' },
    value:    620_000_000,
    premium:  1_240_000,
    riskScore: 68,
    lossRatio: 0.45,
    trend:    'stable',
    floors:   71, area: 85_000,
    spark: [66, 67, 65, 68, 67, 68, 68, 68],
  },
  {
    id: 'POL-0003',
    name:     { en: 'Granada Mall',             ar: 'غرناطة مول' },
    type:     { en: 'Retail Mall',              ar: 'مركز تجاري' },
    value:    420_000_000,
    premium:  840_000,
    riskScore: 45,
    lossRatio: 0.22,
    trend:    'down',
    floors:   3,  area: 180_000,
    spark: [54, 52, 50, 49, 48, 46, 45, 44],
  },
  {
    id: 'POL-0004',
    name:     { en: 'Al Olaya Business Park',   ar: 'مجمع العليا التجاري' },
    type:     { en: 'Office Park',              ar: 'مجمع مكاتب' },
    value:    280_000_000,
    premium:  560_000,
    riskScore: 42,
    lossRatio: 0.18,
    trend:    'down',
    floors:   12, area: 55_000,
    spark: [49, 47, 46, 45, 44, 43, 42, 41],
  },
  {
    id: 'POL-0005',
    name:     { en: 'Kingdom Centre Tower',     ar: 'برج المملكة' },
    type:     { en: 'Mixed Use',                ar: 'متعدد الاستخدامات' },
    value:    1_200_000_000,
    premium:  2_400_000,
    riskScore: 82,
    lossRatio: 0.71,
    trend:    'up',
    floors:   99, area: 230_000,
    spark: [72, 74, 75, 77, 78, 80, 81, 82],
  },
  {
    id: 'POL-0006',
    name:     { en: 'Riyadh Park Mall',         ar: 'رياض بارك' },
    type:     { en: 'Retail Mall',              ar: 'مركز تجاري' },
    value:    550_000_000,
    premium:  1_100_000,
    riskScore: 58,
    lossRatio: 0.41,
    trend:    'stable',
    floors:   4,  area: 220_000,
    spark: [57, 58, 57, 59, 58, 57, 58, 58],
  },
];

// ─ Incidents ──────────────────────────────────────────────────────────────
export const INS_INCIDENTS = [
  { id: 'INC-0041', policy: 'POL-0001', bldg: { en: 'Al Faisaliah Complex',     ar: 'مجمع الفيصلية'        }, type: { en: 'Fire Alarm',         ar: 'إنذار حريق'            }, date: '2025-01-14', estLoss: 480_000, confirmed: 392_000, status: 'settled',      cause: { en: 'Electrical short circuit in basement',     ar: 'قصر كهربائي في القبو'                     } },
  { id: 'INC-0038', policy: 'POL-0001', bldg: { en: 'Al Faisaliah Complex',     ar: 'مجمع الفيصلية'        }, type: { en: 'Water Damage',       ar: 'أضرار مائية'           }, date: '2024-09-22', estLoss: 210_000, confirmed: 185_000, status: 'settled',      cause: { en: 'Burst pipe on floor 18',                   ar: 'انفجار أنبوب في الطابق 18'               } },
  { id: 'INC-0045', policy: 'POL-0002', bldg: { en: 'Burj Rafal Hotel Tower',   ar: 'برج رافال الفندقي'    }, type: { en: 'Smoke Detected',     ar: 'دخان مكتشف'            }, date: '2025-02-01', estLoss: 320_000, confirmed: null,    status: 'under-review', cause: { en: 'Kitchen ventilation failure',               ar: 'عطل في تهوية المطبخ'                     } },
  { id: 'INC-0033', policy: 'POL-0002', bldg: { en: 'Burj Rafal Hotel Tower',   ar: 'برج رافال الفندقي'    }, type: { en: 'Structural Crack',   ar: 'شرخ هيكلي'             }, date: '2024-07-08', estLoss: 670_000, confirmed: 710_000, status: 'settled',      cause: { en: 'Seismic micro-event, foundation movement', ar: 'حدث زلزالي طفيف، حركة أساسات'           } },
  { id: 'INC-0047', policy: 'POL-0005', bldg: { en: 'Kingdom Centre Tower',     ar: 'برج المملكة'          }, type: { en: 'Fire — Floor 72',    ar: 'حريق — الطابق 72'      }, date: '2025-02-12', estLoss: 2_100_000, confirmed: null,  status: 'assessing',    cause: { en: 'Welding work ignited insulation panels',   ar: 'أعمال لحام أشعلت ألواح العزل'           } },
  { id: 'INC-0039', policy: 'POL-0005', bldg: { en: 'Kingdom Centre Tower',     ar: 'برج المملكة'          }, type: { en: 'Gas Leak',           ar: 'تسرب غاز'              }, date: '2024-11-03', estLoss: 850_000, confirmed: 920_000, status: 'settled',      cause: { en: 'Corroded connector in mechanical room',    ar: 'وصلة متآكلة في غرفة الميكانيكا'         } },
  { id: 'INC-0029', policy: 'POL-0006', bldg: { en: 'Riyadh Park Mall',         ar: 'رياض بارك'            }, type: { en: 'Water Damage',       ar: 'أضرار مائية'           }, date: '2024-05-19', estLoss: 145_000, confirmed: 138_000, status: 'settled',      cause: { en: 'Roof drainage blockage',                   ar: 'انسداد تصريف السطح'                     } },
  { id: 'INC-0043', policy: 'POL-0006', bldg: { en: 'Riyadh Park Mall',         ar: 'رياض بارك'            }, type: { en: 'Fire Alarm',         ar: 'إنذار حريق'            }, date: '2025-01-28', estLoss: 95_000,  confirmed: null,    status: 'under-review', cause: { en: 'False alarm — food court smoke',           ar: 'إنذار كاذب — دخان ملاعب الطعام'         } },
];

// ─ Risk factors per policy ─────────────────────────────────────────────────
export const INS_RISK_FACTORS = {
  'POL-0001': [
    { factor: { en: 'Fire Suppression System',    ar: 'نظام إطفاء الحريق'      }, weight: 30, score: 55, benchmark: 80, impact: 'high'   },
    { factor: { en: 'Electrical Safety',          ar: 'السلامة الكهربائية'     }, weight: 25, score: 52, benchmark: 75, impact: 'high'   },
    { factor: { en: 'Sensor Coverage',            ar: 'تغطية المستشعرات'       }, weight: 20, score: 88, benchmark: 85, impact: 'low'    },
    { factor: { en: 'Inspection Compliance',      ar: 'الامتثال للتفتيش'       }, weight: 15, score: 68, benchmark: 90, impact: 'medium' },
    { factor: { en: 'Evacuation Infrastructure',  ar: 'بنية الإخلاء'           }, weight: 10, score: 74, benchmark: 80, impact: 'low'    },
  ],
  'POL-0002': [
    { factor: { en: 'Fire Suppression System',    ar: 'نظام إطفاء الحريق'      }, weight: 30, score: 72, benchmark: 80, impact: 'medium' },
    { factor: { en: 'Electrical Safety',          ar: 'السلامة الكهربائية'     }, weight: 25, score: 65, benchmark: 75, impact: 'medium' },
    { factor: { en: 'Sensor Coverage',            ar: 'تغطية المستشعرات'       }, weight: 20, score: 82, benchmark: 85, impact: 'low'    },
    { factor: { en: 'Inspection Compliance',      ar: 'الامتثال للتفتيش'       }, weight: 15, score: 60, benchmark: 90, impact: 'high'   },
    { factor: { en: 'Evacuation Infrastructure',  ar: 'بنية الإخلاء'           }, weight: 10, score: 80, benchmark: 80, impact: 'low'    },
  ],
  'POL-0003': [
    { factor: { en: 'Fire Suppression System',    ar: 'نظام إطفاء الحريق'      }, weight: 30, score: 85, benchmark: 80, impact: 'low'    },
    { factor: { en: 'Electrical Safety',          ar: 'السلامة الكهربائية'     }, weight: 25, score: 80, benchmark: 75, impact: 'low'    },
    { factor: { en: 'Sensor Coverage',            ar: 'تغطية المستشعرات'       }, weight: 20, score: 90, benchmark: 85, impact: 'low'    },
    { factor: { en: 'Inspection Compliance',      ar: 'الامتثال للتفتيش'       }, weight: 15, score: 88, benchmark: 90, impact: 'low'    },
    { factor: { en: 'Evacuation Infrastructure',  ar: 'بنية الإخلاء'           }, weight: 10, score: 82, benchmark: 80, impact: 'low'    },
  ],
  'POL-0004': [
    { factor: { en: 'Fire Suppression System',    ar: 'نظام إطفاء الحريق'      }, weight: 30, score: 88, benchmark: 80, impact: 'low'    },
    { factor: { en: 'Electrical Safety',          ar: 'السلامة الكهربائية'     }, weight: 25, score: 84, benchmark: 75, impact: 'low'    },
    { factor: { en: 'Sensor Coverage',            ar: 'تغطية المستشعرات'       }, weight: 20, score: 92, benchmark: 85, impact: 'low'    },
    { factor: { en: 'Inspection Compliance',      ar: 'الامتثال للتفتيش'       }, weight: 15, score: 91, benchmark: 90, impact: 'low'    },
    { factor: { en: 'Evacuation Infrastructure',  ar: 'بنية الإخلاء'           }, weight: 10, score: 86, benchmark: 80, impact: 'low'    },
  ],
  'POL-0005': [
    { factor: { en: 'Fire Suppression System',    ar: 'نظام إطفاء الحريق'      }, weight: 30, score: 44, benchmark: 80, impact: 'high'   },
    { factor: { en: 'Electrical Safety',          ar: 'السلامة الكهربائية'     }, weight: 25, score: 40, benchmark: 75, impact: 'high'   },
    { factor: { en: 'Sensor Coverage',            ar: 'تغطية المستشعرات'       }, weight: 20, score: 71, benchmark: 85, impact: 'medium' },
    { factor: { en: 'Inspection Compliance',      ar: 'الامتثال للتفتيش'       }, weight: 15, score: 48, benchmark: 90, impact: 'high'   },
    { factor: { en: 'Evacuation Infrastructure',  ar: 'بنية الإخلاء'           }, weight: 10, score: 58, benchmark: 80, impact: 'medium' },
  ],
  'POL-0006': [
    { factor: { en: 'Fire Suppression System',    ar: 'نظام إطفاء الحريق'      }, weight: 30, score: 76, benchmark: 80, impact: 'low'    },
    { factor: { en: 'Electrical Safety',          ar: 'السلامة الكهربائية'     }, weight: 25, score: 70, benchmark: 75, impact: 'medium' },
    { factor: { en: 'Sensor Coverage',            ar: 'تغطية المستشعرات'       }, weight: 20, score: 84, benchmark: 85, impact: 'low'    },
    { factor: { en: 'Inspection Compliance',      ar: 'الامتثال للتفتيش'       }, weight: 15, score: 74, benchmark: 90, impact: 'medium' },
    { factor: { en: 'Evacuation Infrastructure',  ar: 'بنية الإخلاء'           }, weight: 10, score: 78, benchmark: 80, impact: 'low'    },
  ],
};

// ─ Sparkline helpers (monthly totals, 8 months) ────────────────────────────
export const PORTFOLIO_PREMIUM_SPARK = [620, 640, 655, 665, 672, 680, 720, 784]; // 10k SAR
export const PORTFOLIO_VALUE_SPARK   = [3.6, 3.7, 3.8, 3.82, 3.85, 3.88, 3.9, 3.92]; // billions
export const PORTFOLIO_RISK_SPARK    = [57, 58, 59, 60, 61, 61, 61, 62];
