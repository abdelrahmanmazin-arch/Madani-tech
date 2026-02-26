// ─ Operations — Incidents ─────────────────────────────────────────────────
export const OPS_INCIDENTS = [
  { id: 'INC-0047', bldg: { en: 'Kingdom Centre Tower',   ar: 'برج المملكة'          }, type: { en: 'Active Fire — Floor 72',     ar: 'حريق نشط — الطابق 72'    }, sev: 'critical', status: 'active',     unit: 'Unit-01', time: '14:18' },
  { id: 'INC-0045', bldg: { en: 'Burj Rafal Hotel Tower', ar: 'برج رافال الفندقي'    }, type: { en: 'Smoke Detected',             ar: 'دخان مكتشف'               }, sev: 'high',     status: 'responding', unit: 'Unit-03', time: '13:52' },
  { id: 'INC-0046', bldg: { en: 'Al Faisaliah Complex',   ar: 'مجمع الفيصلية'        }, type: { en: 'Gas Leak — Basement',        ar: 'تسرب غاز — القبو'         }, sev: 'high',     status: 'active',     unit: 'Unit-05', time: '14:05' },
  { id: 'INC-0043', bldg: { en: 'Riyadh Park Mall',       ar: 'رياض بارك'            }, type: { en: 'Fire Alarm Triggered',       ar: 'إنذار حريق مُفعَّل'       }, sev: 'medium',   status: 'responding', unit: 'Unit-02', time: '12:30' },
  { id: 'INC-0041', bldg: { en: 'Al Faisaliah Complex',   ar: 'مجمع الفيصلية'        }, type: { en: 'Elevator Malfunction',       ar: 'عطل في المصعد'            }, sev: 'low',      status: 'resolved',   unit: 'Unit-04', time: '10:47' },
  { id: 'INC-0040', bldg: { en: 'Granada Mall',           ar: 'غرناطة مول'           }, type: { en: 'Structural Inspection Alert',ar: 'تنبيه فحص إنشائي'         }, sev: 'medium',   status: 'resolved',   unit: 'Unit-06', time: '09:15' },
];

// ─ Operations — Units ─────────────────────────────────────────────────────
export const OPS_UNITS = [
  { id: 'Unit-01', status: 'on-scene',  crew: 6, location: { en: 'Kingdom Centre Tower',   ar: 'برج المملكة'        }, incident: 'INC-0047', eta: null   },
  { id: 'Unit-02', status: 'deployed',  crew: 4, location: { en: 'Riyadh Park Mall',       ar: 'رياض بارك'          }, incident: 'INC-0043', eta: '4 min' },
  { id: 'Unit-03', status: 'on-scene',  crew: 5, location: { en: 'Burj Rafal Hotel Tower', ar: 'برج رافال الفندقي'  }, incident: 'INC-0045', eta: null   },
  { id: 'Unit-04', status: 'returning', crew: 4, location: { en: 'Al Faisaliah Complex',   ar: 'مجمع الفيصلية'      }, incident: null,       eta: '8 min' },
  { id: 'Unit-05', status: 'deployed',  crew: 6, location: { en: 'Al Faisaliah Complex',   ar: 'مجمع الفيصلية'      }, incident: 'INC-0046', eta: '2 min' },
  { id: 'Unit-06', status: 'available', crew: 5, location: { en: 'Station Alpha, Al Olaya', ar: 'محطة ألفا، العليا' }, incident: null,       eta: null   },
  { id: 'Unit-07', status: 'available', crew: 4, location: { en: 'Station Beta, Northern', ar: 'محطة بيتا، الشمال' },  incident: null,       eta: null   },
];

// ─ Inspection Queue ────────────────────────────────────────────────────────
export const INSPECTION_QUEUE = [
  { id: 'INS-001', bldg: { en: 'Kingdom Centre Tower',   ar: 'برج المملكة'          }, inspector: 'Eng. Khalid Al-Rashid',    date: '2025-03-05', priority: 'high',   status: 'scheduled',   ai_risk: 82, violations: 0 },
  { id: 'INS-002', bldg: { en: 'Al Faisaliah Complex',   ar: 'مجمع الفيصلية'        }, inspector: 'Eng. Sara Al-Mutairi',     date: '2025-03-06', priority: 'high',   status: 'in-progress', ai_risk: 74, violations: 0 },
  { id: 'INS-003', bldg: { en: 'Burj Rafal Hotel Tower', ar: 'برج رافال الفندقي'    }, inspector: 'Eng. Faisal Al-Dosari',    date: '2025-03-10', priority: 'medium', status: 'scheduled',   ai_risk: 68, violations: 0 },
  { id: 'INS-004', bldg: { en: 'Riyadh Park Mall',       ar: 'رياض بارك'            }, inspector: 'Eng. Nora Al-Zahrani',     date: '2025-03-14', priority: 'medium', status: 'scheduled',   ai_risk: 58, violations: 0 },
  { id: 'INS-005', bldg: { en: 'Granada Mall',           ar: 'غرناطة مول'           }, inspector: 'Eng. Ahmed Al-Qahtani',    date: '2025-03-18', priority: 'low',    status: 'scheduled',   ai_risk: 45, violations: 0 },
  { id: 'INS-006', bldg: { en: 'Al Olaya Business Park', ar: 'مجمع العليا التجاري'  }, inspector: 'Eng. Khalid Al-Rashid',    date: '2025-03-22', priority: 'low',    status: 'scheduled',   ai_risk: 42, violations: 0 },
  { id: 'INS-101', bldg: { en: 'Kingdom Centre Tower',   ar: 'برج المملكة'          }, inspector: 'Eng. Sara Al-Mutairi',     date: '2025-01-18', priority: 'high',   status: 'completed',   ai_risk: 80, violations: 3 },
  { id: 'INS-097', bldg: { en: 'Al Faisaliah Complex',   ar: 'مجمع الفيصلية'        }, inspector: 'Eng. Faisal Al-Dosari',    date: '2025-01-22', priority: 'high',   status: 'completed',   ai_risk: 72, violations: 2 },
  { id: 'INS-089', bldg: { en: 'Burj Rafal Hotel Tower', ar: 'برج رافال الفندقي'    }, inspector: 'Eng. Ahmed Al-Qahtani',    date: '2025-01-08', priority: 'medium', status: 'completed',   ai_risk: 65, violations: 1 },
  { id: 'INS-082', bldg: { en: 'Granada Mall',           ar: 'غرناطة مول'           }, inspector: 'Eng. Nora Al-Zahrani',     date: '2024-12-20', priority: 'low',    status: 'completed',   ai_risk: 44, violations: 0 },
];

// ─ AI Auto-Violations ─────────────────────────────────────────────────────
export const AI_VIOLATIONS = [
  { id: 'AV-001', cameraId: 'CAM-F-04', bldg: { en: 'Al Faisaliah Complex',   ar: 'مجمع الفيصلية'     }, type: { en: 'Blocked Fire Exit',             ar: 'مخرج طوارئ مسدود'              }, confidence: 94, time: '10:22', status: 'issued'  },
  { id: 'AV-002', cameraId: 'CAM-K-11', bldg: { en: 'Kingdom Centre Tower',   ar: 'برج المملكة'        }, type: { en: 'Missing Fire Extinguisher',     ar: 'طفاية حريق مفقودة'             }, confidence: 87, time: '09:45', status: 'pending' },
  { id: 'AV-003', cameraId: 'CAM-R-07', bldg: { en: 'Burj Rafal Hotel Tower', ar: 'برج رافال الفندقي' }, type: { en: 'Unsafe Electrical Installation', ar: 'تركيب كهربائي غير آمن'         }, confidence: 91, time: '11:14', status: 'pending' },
  { id: 'AV-004', cameraId: 'CAM-G-02', bldg: { en: 'Granada Mall',           ar: 'غرناطة مول'         }, type: { en: 'Expired Safety Signage',        ar: 'لافتات سلامة منتهية الصلاحية' }, confidence: 78, time: '08:33', status: 'pending' },
  { id: 'AV-005', cameraId: 'CAM-K-03', bldg: { en: 'Kingdom Centre Tower',   ar: 'برج المملكة'        }, type: { en: 'Obstructed Sprinkler Head',     ar: 'رأس رشاش مسدود'                }, confidence: 96, time: '12:07', status: 'pending' },
];

// ─ Licenses ───────────────────────────────────────────────────────────────
export const LICENSES = [
  { id: 'LIC-0021', bldg: { en: 'Al Olaya Business Park', ar: 'مجمع العليا التجاري'  }, type: { en: 'Commercial Safety License', ar: 'رخصة سلامة تجارية'   }, issued: '2024-03-15', expiry: '2026-03-15', status: 'active',   daysLeft: 382, inspector: 'Eng. Khalid Al-Rashid'  },
  { id: 'LIC-0019', bldg: { en: 'Granada Mall',           ar: 'غرناطة مول'            }, type: { en: 'Retail Safety Certificate', ar: 'شهادة سلامة تجزئة'   }, issued: '2023-12-01', expiry: '2025-12-01', status: 'active',   daysLeft: 278, inspector: 'Eng. Nora Al-Zahrani'    },
  { id: 'LIC-0022', bldg: { en: 'Burj Rafal Hotel Tower', ar: 'برج رافال الفندقي'    }, type: { en: 'Hotel Fire Safety License', ar: 'رخصة سلامة فندق'      }, issued: '2023-09-12', expiry: '2025-09-12', status: 'expiring', daysLeft: 198, inspector: 'Eng. Faisal Al-Dosari'   },
  { id: 'LIC-0018', bldg: { en: 'Riyadh Park Mall',       ar: 'رياض بارك'             }, type: { en: 'Retail Safety Certificate', ar: 'شهادة سلامة تجزئة'   }, issued: '2023-06-20', expiry: '2025-06-20', status: 'expiring', daysLeft: 114, inspector: 'Eng. Ahmed Al-Qahtani'   },
  { id: 'LIC-0017', bldg: { en: 'Al Faisaliah Complex',   ar: 'مجمع الفيصلية'         }, type: { en: 'Commercial Safety License', ar: 'رخصة سلامة تجارية'   }, issued: '2023-06-30', expiry: '2025-06-30', status: 'expiring', daysLeft: 124, inspector: 'Eng. Sara Al-Mutairi'    },
  { id: 'LIC-0014', bldg: { en: 'Kingdom Centre Tower',   ar: 'برج المملكة'           }, type: { en: 'Mixed-Use Safety License',  ar: 'رخصة سلامة متعددة'   }, issued: '2022-01-10', expiry: '2024-01-10', status: 'expired',  daysLeft: -410, inspector: 'Eng. Khalid Al-Rashid' },
  { id: 'LIC-APP-07', bldg: { en: 'Riyadh Gate Tower',    ar: 'برج بوابة الرياض'      }, type: { en: 'Commercial Safety License', ar: 'رخصة سلامة تجارية'   }, issued: null,         expiry: null,         status: 'pending',  daysLeft: null, inspector: null },
  { id: 'LIC-APP-08', bldg: { en: 'Al Nakheel Plaza',     ar: 'بلازا النخيل'          }, type: { en: 'Retail Safety Certificate', ar: 'شهادة سلامة تجزئة'   }, issued: null,         expiry: null,         status: 'pending',  daysLeft: null, inspector: null },
];

// ─ Pending License Applications ───────────────────────────────────────────
export const LICENSE_APPS = [
  { id: 'APP-2025-07', bldg: { en: 'Riyadh Gate Tower',  ar: 'برج بوابة الرياض' }, type: { en: 'Commercial Safety License', ar: 'رخصة سلامة تجارية' }, submitted: '2025-02-01', stage: 'site-inspection',  progress: 55 },
  { id: 'APP-2025-08', bldg: { en: 'Al Nakheel Plaza',   ar: 'بلازا النخيل'     }, type: { en: 'Retail Safety Certificate', ar: 'شهادة سلامة تجزئة' }, submitted: '2025-02-10', stage: 'document-review',  progress: 20 },
];

// ─ Policy Rules ───────────────────────────────────────────────────────────
export const POLICY_RULES = [
  { id: 'POL-001', name: { en: 'Fire Exit Clearance',         ar: 'خلو مخارج الحريق'         }, domain: { en: 'Fire Safety',       ar: 'السلامة من الحريق'    }, ai_encoded: true,  trigger: 'Camera detects blocked fire exit',               severity: 'critical', status: 'active',   violations: 12 },
  { id: 'POL-002', name: { en: 'Smoke Detector Density',      ar: 'كثافة كاشفات الدخان'       }, domain: { en: 'Detection',         ar: 'الكشف'                }, ai_encoded: true,  trigger: 'Sensor coverage drops below 85%',                severity: 'high',     status: 'active',   violations: 7  },
  { id: 'POL-003', name: { en: 'Fire Extinguisher Placement', ar: 'وضع طفايات الحريق'          }, domain: { en: 'Equipment',         ar: 'المعدات'              }, ai_encoded: true,  trigger: 'Camera detects missing or displaced extinguisher',severity: 'high',     status: 'active',   violations: 19 },
  { id: 'POL-004', name: { en: 'Electrical Panel Access',     ar: 'الوصول للوحة الكهربائية'   }, domain: { en: 'Electrical Safety', ar: 'السلامة الكهربائية'  }, ai_encoded: false, trigger: 'In Development',                                 severity: 'medium',   status: 'encoding', violations: 0  },
  { id: 'POL-005', name: { en: 'Emergency Lighting Check',    ar: 'فحص الإضاءة الطارئة'       }, domain: { en: 'Evacuation',        ar: 'الإخلاء'              }, ai_encoded: true,  trigger: 'Scheduled monthly sensor ping',                  severity: 'medium',   status: 'active',   violations: 4  },
  { id: 'POL-006', name: { en: 'Sprinkler System Pressure',   ar: 'ضغط نظام الرشاش'           }, domain: { en: 'Fire Suppression',  ar: 'إطفاء الحريق'         }, ai_encoded: true,  trigger: 'Pressure sensor drops below threshold',          severity: 'critical', status: 'active',   violations: 3  },
  { id: 'POL-007', name: { en: 'Evacuation Drill Frequency',  ar: 'تكرار تدريبات الإخلاء'     }, domain: { en: 'Training',          ar: 'التدريب'              }, ai_encoded: false, trigger: 'Manual Entry / Schedule',                        severity: 'low',      status: 'draft',    violations: 0  },
  { id: 'POL-008', name: { en: 'Hazardous Material Storage',  ar: 'تخزين المواد الخطرة'        }, domain: { en: 'Hazmat',            ar: 'المواد الخطرة'        }, ai_encoded: true,  trigger: 'Sensor detects prohibited substance proximity',   severity: 'high',     status: 'active',   violations: 2  },
];

// ─ Training Programs ──────────────────────────────────────────────────────
export const TRAINING_PROGRAMS = [
  { id: 'TR-01', title: { en: 'VR Fire Response Simulation',       ar: 'محاكاة الاستجابة للحريق VR'       }, type: 'VR',  duration: '45m', enrolled: 38, completed: 31, score: 92, scheduled: '2025-03-05' },
  { id: 'TR-02', title: { en: 'AR Chemical Hazard Training',       ar: 'تدريب المخاطر الكيميائية AR'       }, type: 'AR',  duration: '60m', enrolled: 24, completed: 18, score: 87, scheduled: '2025-03-12' },
  { id: 'TR-03', title: { en: 'Mass Evacuation Drill',             ar: 'تدريب الإخلاء الجماعي'             }, type: 'SIM', duration: '90m', enrolled: 52, completed: 44, score: 78, scheduled: '2025-03-19' },
  { id: 'TR-04', title: { en: 'AI-Guided Risk Assessment',         ar: 'تقييم المخاطر بالذكاء الاصطناعي' }, type: 'AI',  duration: '30m', enrolled: 19, completed: 11, score: 95, scheduled: '2025-03-26' },
  { id: 'TR-05', title: { en: 'Incident Command System Training',  ar: 'تدريب نظام قيادة الحوادث'          }, type: 'SIM', duration: '120m',enrolled: 29, completed: 29, score: 84, scheduled: '2025-04-02' },
];

export const TRAINING_TEAMS = [
  { rank: 1, name: { en: 'Riyadh Alpha Team',       ar: 'فريق الرياض ألفا'         }, score: 96, drills: 12 },
  { rank: 2, name: { en: 'Northern Command',         ar: 'القيادة الشمالية'         }, score: 91, drills: 10 },
  { rank: 3, name: { en: 'Central Response Unit',   ar: 'وحدة الاستجابة المركزية' }, score: 88, drills: 11 },
  { rank: 4, name: { en: 'Eastern Sector Team',     ar: 'فريق القطاع الشرقي'       }, score: 82, drills: 9  },
  { rank: 5, name: { en: 'Rapid Response Force',    ar: 'قوة الاستجابة السريعة'    }, score: 79, drills: 8  },
];

export const DRILL_CALENDAR = [
  { id: 'DC-01', date: '2025-03-05', program: { en: 'VR Fire Response',        ar: 'محاكاة الحريق VR'  }, team: { en: 'Riyadh Alpha Team',     ar: 'فريق الرياض ألفا'         }, type: 'VR'  },
  { id: 'DC-02', date: '2025-03-12', program: { en: 'AR Chemical Hazard',      ar: 'مخاطر كيميائية AR' }, team: { en: 'Northern Command',       ar: 'القيادة الشمالية'         }, type: 'AR'  },
  { id: 'DC-03', date: '2025-03-19', program: { en: 'Mass Evacuation Drill',   ar: 'تدريب إخلاء جماعي' }, team: { en: 'Central Response Unit',  ar: 'وحدة الاستجابة المركزية' }, type: 'SIM' },
  { id: 'DC-04', date: '2025-03-26', program: { en: 'AI Risk Assessment',      ar: 'تقييم مخاطر AI'    }, team: { en: 'Rapid Response Force',   ar: 'قوة الاستجابة السريعة'    }, type: 'AI'  },
];

// ─ Surveillance ───────────────────────────────────────────────────────────
export const DRONES = [
  { id: 'DR-01', status: 'airborne', area: { en: 'Al Olaya District',       ar: 'حي العليا'             }, altitude: 120, battery: 78, thermal: true  },
  { id: 'DR-02', status: 'airborne', area: { en: 'King Fahd Road',          ar: 'طريق الملك فهد'        }, altitude: 95,  battery: 62, thermal: false },
  { id: 'DR-03', status: 'charging', area: { en: 'Base Station Alpha',      ar: 'المحطة الأساسية ألفا' }, altitude: 0,   battery: 34, thermal: true  },
  { id: 'DR-04', status: 'standby',  area: { en: 'Base Station Beta',       ar: 'المحطة الأساسية بيتا' }, altitude: 0,   battery: 95, thermal: false },
  { id: 'DR-05', status: 'airborne', area: { en: 'Northern Ring Road',      ar: 'الطريق الدائري الشمالي'}, altitude: 145, battery: 51, thermal: true  },
];

export const THERMAL_ALERTS = [
  { id: 'TA-001', sev: 'critical', time: '14:32', type: { en: 'Roof Heat Anomaly',            ar: 'شذوذ حراري في السطح'         }, bldg: { en: 'Al Faisaliah Complex',   ar: 'مجمع الفيصلية'      }, temp: '78°C' },
  { id: 'TA-002', sev: 'high',     time: '13:57', type: { en: 'Electrical Panel Overheat',    ar: 'ارتفاع حرارة لوحة كهربائية' }, bldg: { en: 'Kingdom Centre Tower',   ar: 'برج المملكة'        }, temp: '62°C' },
  { id: 'TA-003', sev: 'medium',   time: '12:15', type: { en: 'HVAC System Anomaly',          ar: 'شذوذ نظام التكييف'           }, bldg: { en: 'Burj Rafal Hotel Tower', ar: 'برج رافال الفندقي' }, temp: '51°C' },
  { id: 'TA-004', sev: 'low',      time: '11:08', type: { en: 'Generator Heat Signature',     ar: 'إشارة حرارة المولد'          }, bldg: { en: 'Granada Mall',           ar: 'غرناطة مول'         }, temp: '43°C' },
];

// ─ Awareness ──────────────────────────────────────────────────────────────
export const AWARENESS_CAMPAIGNS = [
  { id: 'CAM-01', title: { en: 'Fire Safety Week 2025',          ar: 'أسبوع السلامة من الحريق 2025' }, channel: { en: 'Social Media + TV',     ar: 'وسائل التواصل + تلفزيون'  }, date: '2025-03-01', status: 'active',    reach: 840_000, engagement: 0.062 },
  { id: 'CAM-02', title: { en: 'School Safety Awareness Drive',  ar: 'حملة السلامة المدرسية'         }, channel: { en: 'Schools + Radio',       ar: 'مدارس + راديو'             }, date: '2025-02-10', status: 'active',    reach: 230_000, engagement: 0.094 },
  { id: 'CAM-03', title: { en: 'Emergency Evacuation Guides',    ar: 'أدلة الإخلاء الطارئ'           }, channel: { en: 'Print + Digital',       ar: 'مطبوع + رقمي'              }, date: '2025-01-15', status: 'completed', reach: 520_000, engagement: 0.043 },
  { id: 'CAM-04', title: { en: 'Ramadan Safety Campaign',        ar: 'حملة سلامة رمضان'              }, channel: { en: 'Social Media + Mosques',ar: 'وسائل التواصل + مساجد'    }, date: '2025-04-01', status: 'planned',   reach: 0,       engagement: 0     },
];

export const LESSONS_LEARNED = [
  { id: 'LL-001', title: { en: 'Response delay at high-rise fires',                ar: 'تأخر الاستجابة لحرائق الأبراج'                 }, category: { en: 'Fire Response', ar: 'مكافحة الحريق' }, sev: 'high',     insights: 4, applied: true,  incident: 'INC-0047' },
  { id: 'LL-002', title: { en: 'Gas leak detection protocol gaps',                  ar: 'فجوات بروتوكول كشف تسرب الغاز'                }, category: { en: 'Detection',     ar: 'الكشف'         }, sev: 'high',     insights: 3, applied: false, incident: 'INC-0039' },
  { id: 'LL-003', title: { en: 'Evacuation route signage deficiency',               ar: 'قصور في لافتات طرق الإخلاء'                   }, category: { en: 'Evacuation',    ar: 'الإخلاء'       }, sev: 'medium',   insights: 5, applied: true,  incident: 'INC-0041' },
  { id: 'LL-004', title: { en: 'Multi-unit coordination during high-rise incidents',ar: 'التنسيق في الحوادث متعددة الطوابق'            }, category: { en: 'Operations',    ar: 'العمليات'      }, sev: 'critical', insights: 6, applied: false, incident: 'INC-0033' },
];

export const CONTENT_LIBRARY = [
  { category: { en: 'Safety Guides',      ar: 'أدلة السلامة'      }, count: 24 },
  { category: { en: 'Training Videos',    ar: 'مقاطع التدريب'     }, count: 18 },
  { category: { en: 'Infographics',       ar: 'انفوجرافيك'         }, count: 31 },
  { category: { en: 'Training Courses',   ar: 'الدورات التدريبية' }, count: 9  },
  { category: { en: 'Newsletters',        ar: 'النشرات الإخبارية' }, count: 14 },
  { category: { en: 'Emergency Plans',    ar: 'خطط الطوارئ'       }, count: 7  },
];
