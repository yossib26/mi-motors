// ---- DUMMY model data (placeholder figures — replace with official data) ----
// Used by index.html (gallery) and model.html (full model page).
// Image item formats are documented in common.js.

// Gallery per model. Slots: m = main, a = side top, b = side tall, p/q = bottom pair.
const GALLERIES = {
  su7: {
    m: {s:'A', x:355, y:855,  w:634, h:349},
    a: {s:'A', x:35,  y:855,  w:307, h:176},
    b: {s:'A', x:35,  y:1045, w:307, h:325},
    p: {s:'A', x:677, y:1218, w:312, h:152},
    q: {s:'A', x:355, y:1218, w:309, h:152}
  },
  visiongt: {
    m: {s:'B', x:170, y:228, w:690, h:192, fit:'contain', bg:'linear-gradient(180deg,#bcd2e6,#dbe6f0 60%,#cddbe7)'},
    a: {s:'A', x:180, y:265, w:260, h:150},
    b: {s:'B', x:610, y:240, w:210, h:200},
    p: {s:'A', x:560, y:250, w:300, h:147},
    q: {s:'B', x:240, y:290, w:240, h:118}
  },
  su7ultra: {
    m: {s:'A', x:318, y:670, w:186, h:76, fit:'contain', bg:'#fff'},
    a: null, b: null, p: null, q: null
  },
  skynomad: {
    m: {s:'B', x:358, y:615, w:309, h:177},
    a: {s:'A', x:760, y:668, w:186, h:76, fit:'contain', bg:'#fff'},
    b: {s:'B', x:455, y:625, w:170, h:165},
    p: {s:'B', x:372, y:685, w:200, h:98},
    q: {s:'B', x:520, y:640, w:146, h:72}
  }
};

// Road-test videos per model (shown in the model page gallery, "videos" tab).
//   youtube: a YouTube link or video ID  -> embedded player (youtube-nocookie)
//   mp4:     a local file, e.g. 'videos/su7-range.mp4'
//   neither  -> "video coming soon" placeholder
//   poster:  image item (see common.js); null -> placeholder
// DUMMY: titles/durations are placeholders. All entries currently point to the same demo video
// ("Xiaomi SU7 2026 Review", Inside China Auto) — replace each with the model's own video.
const VIDEOS = {
  su7: [
    {title:'מבחן טווח: 812 ק״מ בטעינה אחת', source:'מבחן דרכים', duration:'18:24', youtube:'https://www.youtube.com/watch?v=cnQzGfKlZoU', poster:{s:'A', x:677, y:1218, w:312, h:152}},
    {title:'SU7 Max: מבחן תאוצה 0-100 קמ״ש', source:'מבחן ביצועים', duration:'6:12', youtube:'https://www.youtube.com/watch?v=cnQzGfKlZoU', poster:{s:'A', x:355, y:855, w:634, h:349}},
    {title:'סיור בתא הנוסעים ובמערכת HyperOS', source:'סקירה', duration:'9:47', youtube:'https://www.youtube.com/watch?v=cnQzGfKlZoU', poster:{s:'A', x:35, y:1045, w:307, h:325}}
  ],
  su7ultra: [
    {title:'SU7 Ultra במסלול: הקפה מלאה מנקודת מבט הנהג', source:'מבחן מסלול', duration:'8:30', youtube:'https://www.youtube.com/watch?v=cnQzGfKlZoU', poster:{s:'A', x:318, y:670, w:186, h:76, fit:'contain', bg:'#fff'}},
    {title:'מבחן בלימה: בלמי קרמיקה-פחמן', source:'מבחן ביצועים', duration:'5:05', youtube:'https://www.youtube.com/watch?v=cnQzGfKlZoU', poster:null}
  ],
  skynomad: [
    {title:'מבחן שטח: N90 Max בדרכי העפר של הנגב', source:'מבחן דרכים', duration:'14:02', youtube:'https://www.youtube.com/watch?v=cnQzGfKlZoU', poster:{s:'B', x:372, y:685, w:200, h:98}},
    {title:'סוף שבוע של קמפינג עם אוהל הגג', source:'מבחן דרכים', duration:'11:18', youtube:'https://www.youtube.com/watch?v=cnQzGfKlZoU', poster:{s:'B', x:455, y:625, w:170, h:165}},
    {title:'SkyNomad בכביש המהיר: נוחות ושקט', source:'מבחן דרכים', duration:'7:40', youtube:'https://www.youtube.com/watch?v=cnQzGfKlZoU', poster:{s:'B', x:358, y:615, w:309, h:177}}
  ],
  visiongt: [
    {title:'מאחורי הקלעים: Vision GT במנהרת הרוח', source:'מאחורי הקלעים', duration:'6:55', youtube:'https://www.youtube.com/watch?v=cnQzGfKlZoU', poster:{s:'A', x:180, y:265, w:260, h:150}},
    {title:'Vision GT: החשיפה הרשמית', source:'השקה', duration:'3:20', youtube:'https://www.youtube.com/watch?v=cnQzGfKlZoU', poster:{s:'B', x:170, y:228, w:690, h:192, fit:'contain', bg:'linear-gradient(180deg,#bcd2e6,#dbe6f0 60%,#cddbe7)'}}
  ]
};

// Spec rows: [label, value]  — value is a string (same for every trim) or an array (one per trim, in trims order).
const MODEL_DATA = {
  su7: {
    tagline: 'סדאן ספורט חשמלית חכמה',
    intro: 'ה-Xiaomi SU7 משלבת עיצוב ספורטיבי, ביצועים מרשימים וטכנולוגיה חכמה שמתחברת לכל עולם ה-Xiaomi — מהטלפון ועד הבית.',
    trims: [
      {id:'std', name:'SU7',     price:219900, perf:{hp:299, torque:400, accel:5.28, top:210}, energy:{battery:73.6,  range:620, cons:14.8, dc:25, ac:10.5},
       features:['הנעה אחורית', 'סוללת 73.6 קוט״ש', 'מסך מרכזי 16.1 אינץ׳', 'חבילת סיוע לנהג בסיסית']},
      {id:'pro', name:'SU7 Pro', price:254900, perf:{hp:299, torque:400, accel:5.7,  top:210}, energy:{battery:94.3,  range:760, cons:14.2, dc:28, ac:13}, recommended:true,
       features:['סוללה מוגדלת 94.3 קוט״ש', 'טווח של עד 760 ק״מ', 'מערכת שמע 25 רמקולים', 'מתלי אוויר מתכווננים']},
      {id:'max', name:'SU7 Max', price:309900, perf:{hp:673, torque:838, accel:2.78, top:265}, energy:{battery:101,   range:800, cons:16.1, dc:19, ac:14},
       features:['הנעה כפולה, 673 כ״ס', '0-100 קמ״ש ב-2.78 שניות', 'ארכיטקטורת 800 וולט', 'נהיגה אוטונומית מתקדמת']}
    ],
    specs: [
      {group:'מידות ומשקל', rows:[
        ['אורך / רוחב / גובה (מ״מ)', '4,997 / 1,963 / 1,455'],
        ['בסיס גלגלים (מ״מ)', '3,000'],
        ['משקל עצמי (ק״ג)', ['1,980', '2,090', '2,205']],
        ['נפח תא מטען (ליטר)', '517, ועוד 105 בתא הקדמי']
      ]},
      {group:'הנעה וסוללה', rows:[
        ['מערך הנעה', ['אחורית', 'אחורית', 'כפולה (4X4)']],
        ['מתח מערכת', ['400V', '400V', '800V']],
        ['כימיית סוללה', ['LFP', 'NMC', 'NMC']]
      ]},
      {group:'שלדה', rows:[
        ['מתלים', ['פסיביים', 'מתלי אוויר', 'מתלי אוויר + בולמים אדפטיביים']],
        ['בלמים קדמיים', ['דיסקים מאווררים', 'דיסקים מאווררים', 'Brembo 4 בוכנות']],
        ['חישוקים', ['19 אינץ׳', '19 אינץ׳', '20 אינץ׳']]
      ]},
      {group:'טכנולוגיה ונוחות', rows:[
        ['מסך מרכזי', '16.1 אינץ׳ 3K'],
        ['תצוגה עילית (HUD)', ['—', '56 אינץ׳', '56 אינץ׳']],
        ['מערכת שמע', ['12 רמקולים', '25 רמקולים', '25 רמקולים']],
        ['מערכת הפעלה', 'Xiaomi HyperOS']
      ]},
      {group:'בטיחות', rows:[
        ['כריות אוויר', '7'],
        ['בלימה אוטונומית (AEB)', 'כן'],
        ['שמירה על נתיב ובקרת שיוט אדפטיבית', 'כן'],
        ['חניה אוטומטית', ['—', 'כן', 'כן, כולל מרחוק']]
      ]}
    ]
  },

  su7ultra: {
    tagline: 'ביצועי מסלול. אישור לכביש.',
    intro: 'ה-SU7 Ultra היא גרסת הביצועים הקיצונית של המשפחה — שלושה מנועים חשמליים, מרכב מסיבי פחמן ואווירודינמיקה אקטיבית.',
    trims: [
      {id:'ultra', name:'SU7 Ultra',            price:389900, perf:{hp:1548, torque:1770, accel:1.98, top:350}, energy:{battery:93.7, range:560, cons:19.5, dc:11, ac:12}, recommended:true,
       features:['3 מנועים, 1,548 כ״ס', '0-100 קמ״ש ב-1.98 שניות', 'מרכב עם רכיבי סיבי פחמן', 'מצב מסלול עם טלמטריה']},
      {id:'track', name:'SU7 Ultra Track Pack', price:429900, perf:{hp:1548, torque:1770, accel:1.98, top:350}, energy:{battery:93.7, range:530, cons:20.6, dc:11, ac:12},
       features:['כל אבזור ה-Ultra', 'בלמי קרמיקה-פחמן', 'כנף אחורית אקטיבית', 'צמיגי מסלול חצי-סליק']}
    ],
    specs: [
      {group:'מידות ומשקל', rows:[
        ['אורך / רוחב / גובה (מ״מ)', '5,115 / 1,970 / 1,465'],
        ['משקל עצמי (ק״ג)', ['1,900', '1,870']]
      ]},
      {group:'הנעה וסוללה', rows:[
        ['מערך הנעה', '3 מנועים, הנעה כפולה'],
        ['מתח מערכת', '897V'],
        ['הספק טעינה מרבי (DC)', '480 קילוואט']
      ]},
      {group:'שלדה', rows:[
        ['בלמים', ['דיסקי פלדה, 6 בוכנות', 'קרמיקה-פחמן, 6 בוכנות']],
        ['אווירודינמיקה', ['ספוילר קבוע', 'כנף אחורית אקטיבית']],
        ['חישוקים', '21 אינץ׳ מחושלים']
      ]},
      {group:'בטיחות', rows:[
        ['כריות אוויר', '7'],
        ['מצב מסלול', 'כן, עם טלמטריה'],
        ['בקרת יציבות מתכווננת', 'כן']
      ]}
    ]
  },

  skynomad: {
    tagline: 'רכב השטח החכם לכל הדרכים',
    intro: 'סדרת SkyNomad נועדה למשפחות ולחובבי טבע — מרחב פנימי גדול, מערכות שטח מתקדמות ואבזור ייעודי לטיולים וקמפינג.',
    trims: [
      {id:'n70', name:'SkyNomad N70 Pro',       price:279900, perf:{hp:400, torque:520, accel:5.9, top:200}, energy:{battery:90,  range:600, cons:17.5, dc:24, ac:13},
       features:['הנעה כפולה, 400 כ״ס', '7 מושבים', 'מתלי אוויר', 'מסך 16.1 אינץ׳']},
      {id:'n90', name:'SkyNomad N90 Max',       price:339900, perf:{hp:600, torque:780, accel:3.9, top:220}, energy:{battery:101, range:680, cons:18.2, dc:20, ac:14}, recommended:true,
       features:['600 כ״ס', 'מצב שטח ונעילת דיפרנציאל', 'גג פנורמי', 'נהיגה אוטונומית מתקדמת']},
      {id:'studio', name:'SkyNomad N90 Max Studio', price:369900, perf:{hp:600, torque:780, accel:4.1, top:210}, energy:{battery:101, range:650, cons:19.0, dc:20, ac:14},
       features:['אוהל גג חכם', 'שקע חשמל חיצוני 3.3 קילוואט', 'מקרר מובנה', 'חבילת קמפינג מלאה']}
    ],
    specs: [
      {group:'מידות ומשקל', rows:[
        ['אורך / רוחב / גובה (מ״מ)', ['4,995 / 1,996 / 1,775', '5,120 / 1,996 / 1,785', '5,120 / 1,996 / 1,985']],
        ['מרווח גחון (מ״מ)', 'מתכוונן, בין 200 ל-245'],
        ['מושבים', ['7', '6', '6']],
        ['נפח תא מטען (ליטר)', ['610', '650', '650']]
      ]},
      {group:'הנעה וסוללה', rows:[
        ['מערך הנעה', 'כפולה (4X4)'],
        ['נעילת דיפרנציאל', ['—', 'כן', 'כן']],
        ['כושר גרירה (ק״ג)', '2,000']
      ]},
      {group:'שטח וטיולים', rows:[
        ['מצבי שטח', ['3', '6', '6']],
        ['אוהל גג', ['—', 'אופציה', 'סטנדרט']],
        ['שקע חשמל חיצוני (V2L)', ['—', '3.3 קילוואט', '3.3 קילוואט']]
      ]},
      {group:'בטיחות', rows:[
        ['כריות אוויר', '9'],
        ['דירוג בטיחות', '5 כוכבים'],
        ['מצלמות 360°', 'כן']
      ]}
    ]
  },

  visiongt: {
    concept: true,
    tagline: 'עוצב על ידי הרוח',
    intro: 'ה-Vision GT הוא רכב קונספט שמציג את החזון העיצובי והטכנולוגי של Xiaomi — קווים זורמים, גלגלים סגורים ותא נהג בהשראת מטוסי קרב.',
    trims: [
      {id:'concept', name:'Vision GT Concept', price:null, perf:{hp:1800, torque:2000, accel:1.9, top:350}, energy:{battery:120, range:700, cons:17.0, dc:12, ac:null},
       features:['רכב קונספט', 'מקדם גרר 0.19', 'גלגלים סגורים', 'תא נהג בהשראת מטוסי קרב']}
    ],
    specs: [
      {group:'מידות', rows:[
        ['אורך / רוחב / גובה (מ״מ)', '4,850 / 2,050 / 1,150'],
        ['מקדם גרר', '0.19']
      ]},
      {group:'הנעה', rows:[
        ['מערך הנעה', '4 מנועים חשמליים (מוערך)'],
        ['מתח מערכת', '1,000V (מוערך)']
      ]}
    ]
  }
};
