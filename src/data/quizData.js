/**
 * קובץ הנתונים המרכזי של אפליקציית "מה עוקץ אותך?"
 * ====================================================
 * כל המזיקים, השאלות, אפשרויות התשובה ומטריצת הדירוג מרוכזים כאן
 * כדי לאפשר עריכה, כיול והרחבה פשוטים ללא צורך בשינוי קוד הממשק.
 */

/**
 * מדרג הניקוד מול כל מזיק:
 * - STRONG  (+2): התאמה חזקה למאפייני המזיק
 * - NEUTRAL (0):  ניטרלי / אפשרי אך אינו מובהק
 * - NONE    (-3): לא מתאים / מפחית משמעותית את הסבירות למזיק
 */
export const MATCH_LEVELS = {
  STRONG: 2,
  NEUTRAL: 0,
  NONE: -3,
};

/**
 * הפרש הניקוד המרבי (בנקודות) מהמזיק המוביל כדי להציג מזיק נוסף
 * תחת "אפשרות נוספת שכדאי לבדוק"
 */
export const CLOSE_MATCH_THRESHOLD = 2;

/**
 * מזהי 7 המזיקים במערכת (לשימוש עקבי במטריצת הדירוג)
 */
export const PEST_IDS = {
  FLEAS: 'fleas',
  FIRE_ANT: 'fire_ant',
  BED_BUG: 'bed_bug',
  TIGER_MOSQUITO: 'tiger_mosquito',
  CULEX_MOSQUITO: 'culex_mosquito',
  MITES: 'mites',
  SANDFLY: 'sandfly',
};

const { STRONG, NEUTRAL, NONE } = MATCH_LEVELS;

/**
 * מערך 7 המזיקים העוקצים הנפוצים בישראל
 * כל התמונות נטענות מתוך תיקיית public/images/
 */
export const PESTS = [
  {
    id: PEST_IDS.FLEAS,
    name: 'פרעושים',
    scientificName: 'Ctenocephalides felis',
    image: '/images/FLEA.jpg',
    shortTagline: 'קופצניים, כהים ומעדיפים עקיצות באזור הקרסוליים והשוקיים',
    behavior:
      'חרקים קטנים, חומים-כהים וחסרי כנפיים הניזונים מדם ונעים באמצעות קפיצות מהירות. לרוב מגיעים לסביבת הבית דרך חתולי רחוב, כלבים, חצרות, מקלטים או חדרי מדרגות. הביצים והזחלים שלהם מתפתחים בסדקים, שטיחים ואדמה.',
    biteCharacteristics:
      'עקיצות קטנות, אדומות ומגרדות מאוד, לרוב במקבצים או בשורות קצרות. אופייניות במיוחד ברגליים מגובה הברך ומטה (קרסוליים ושוקיים) או באזור קו הגרביים והמותניים.',
    initialActions: [
      'לבדוק ולטפל בחיות המחמד (כלבים וחתולים) בתכשירים מותאמים נגד פרעושים בהתייעצות עם וטרינר.',
      'לשאוב ביסודיות שטיחים, ספות, מזרנים ומסילות חלונות ולרוקן מיד את מיכל השואב מחוץ לבית.',
      'לכבס מצעים, שמיכות וריפודים של חיות מחמד בטמפרטורה של 60 מעלות לפחות.',
      'לאתר מוקדי רביצה של חתולים בחצר, במחסן או בחדר המדרגות ולהזמין מדביר מוסמך לטיפול משולב בבוגרים ובדרגות הצעירות.',
    ],
  },
  {
    id: PEST_IDS.FIRE_ANT,
    name: 'נמלת האש הקטנה',
    scientificName: 'Wasmannia auropunctata',
    image: '/images/WASMAMMIA.jpg',
    shortTagline: 'נמלה זעירה ואדמדמה הגורמת לתחושת צריבה עזה וממושכת',
    behavior:
      'נמלה פולשת זעירה (כ-1.5 מ"מ) בצבע חום-אדמדם כתמתם, הנעה באיטיות בשיירות על צמחייה, עציצים, דשא, אדמה ולעיתים חודרת לבית או צפה על פני מי בריכה. עוקצת כאשר היא נלכדת בין העור לבגדים או בעת מגע אקראי.',
    biteCharacteristics:
      'עקיצה המלווה בצריבה חריפה וממושכת (בדומה לכווייה או סרפד) היכולה להימשך שעות ואף ימים. לעיתים נוצרת שלפוחית לבנה קטנה או נפיחות אדומה לא סימטרית, גם מתחת לבגדים.',
    initialActions: [
      'לבדוק עציצים חדשים, דשא, שיחים וסביבת הבריכה — אפשר להניח "פיתיון ניטור" (מקלון עם חמאת בוטנים או במבה) בחצר ל-30 דקות לבדיקת נוכחותן.',
      'להימנע מריסוס ביתי רגיל המפזר את הקן ומקשה על הטיפול.',
      'להשתמש בגרגירי פיתיון ייעודיים ומורשים לנמלת האש הקטנה או להזמין מדביר מוסמך המתמחה במין זה.',
      'להרגעת הצריבה ניתן לקרר את המקום בקומפרס קר; במקרה של תגובה אלרגית חריפה יש לפנות לטיפול רפואי.',
    ],
  },
  {
    id: PEST_IDS.BED_BUG,
    name: 'פשפש המיטה',
    scientificName: 'Cimex lectularius',
    image: '/images/BED_BUGS.jpg',
    shortTagline: 'פעיל בלילה, מסתתר בתפרי המזרן והמיטה ומשאיר כתמים כהים',
    behavior:
      'חרק זוחל, שטוח וחסר כנפיים בצבע חום-אדמדם (דומה לגרעין תפוח). מסתתר ביום בתפרי מזרנים, מסגרות מיטה, שקעי חשמל ורהיטים סמוכים, ויוצא לעקוץ בלילה בזמן השינה. לרוב מגיע לבית במזוודות מחופשה או ברהיטים יד שנייה.',
    biteCharacteristics:
      'עקיצות אדומות, נפוחות ומגרדות מאוד, המופיעות לעיתים קרובות בתבנית של טור (שורה של 3 עקיצות ומעלה) או מקבץ בצורת חצי עיגול, באזורים החשופים בשינה. סימן מובהק נוסף הוא כתמים כהים קטנים (הפרשות/דם) על המצעים או תפרי המזרן.',
    initialActions: [
      'לבדוק בעזרת פנס את תפרי המזרן, פינות בסיס המיטה והראש-מיטה אחר חרקים קטנים, נשלים או נקודות שחורות.',
      'לא לזרוק מזרנים ורהיטים ולא להעביר מצעים מחדר לחדר ללא אטימה בשקיות, כדי למנוע הפצה לשאר הבית.',
      'לכבס את כל המצעים והבגדים מהחדר ב-60 מעלות ולייבש במייבש בחום גבוה למשך 45 דקות לפחות.',
      'פשפש המיטה עמיד לרוב תרסיסי ההדברה הביתיים — מומלץ לפנות בהקדם למדביר מוסמך המתמחה בהדברת פשפשים (שילוב קיטור/חום, שאיבה והדברה ייעודית).',
    ],
  },
  {
    id: PEST_IDS.TIGER_MOSQUITO,
    name: 'יתוש הטיגריס האסייני',
    scientificName: 'Aedes albopictus',
    image: '/images/ALBOPICTUS.jpg',
    shortTagline: 'יתוש שחור עם פסים לבנים העוקץ באגרסיביות בשעות היום',
    behavior:
      'יתוש פולש בולט בצבע שחור עם פסים לבנים על הגוף והרגליים. פעיל בעיקר בשעות היום ובין הערביים, בעיקר בחצרות מוצלות, גינות, מרפסות וסביב בריכות. מתרבה במקווי מים זעירים מאוד — אפילו בתחתיות עציצים, צעצועים בגינה ומרזבים.',
    biteCharacteristics:
      'עקיצות תכופות ומציקות בשעות היום, לעיתים קרובות באזור הרגליים והקרסוליים אך גם בשאר האזורים החשופים. יוצרות נפיחות עגולה וגירוי עז וממושך יותר מיתוש רגיל.',
    initialActions: [
      'לייבש ולרוקן אחת לשבוע כל מים עומדים בחצר ובמרפסת: תחתיות עציצים, דליים, צמיגים, מרזבים וכלי שתייה לחיות.',
      'להתקין רשתות תקינות על חלונות ודלתות ולשקול הפעלת מאוורר בעת ישיבה בחצר (יתושים מתקשים לעוף ברוח).',
      'להשתמש בתכשיר דוחה יתושים מאושר בעת שהייה בגינה או בחצר בשעות היום.',
      'אם המטרד מגיע משטחים ציבוריים או שכנים — לדווח למוקד העירוני (106) לצורך ניטור וטיפול במקורות דגירה.',
    ],
  },
  {
    id: PEST_IDS.CULEX_MOSQUITO,
    name: 'יתושי קולקס',
    scientificName: 'Culex pipiens',
    image: '/images/CULEX.jpg',
    shortTagline: 'יתוש הבית המוכר — פעיל בעיקר בלילה ומלווה בזמזום',
    behavior:
      'יתוש הבית הנפוץ בישראל, בצבע חום-בהיר. פעיל בעיקר משעות הדמדומים ולאורך הלילה, חודר בקלות לדירות גם בקומות גבוהות יותר ונמשך לחום הגוף ולפחמן הדו-חמצני הנפלט בנשימה.',
    biteCharacteristics:
      'עקיצות עגולות, לרוב מפוזרות באזורים החשופים (פנים, ידיים, רגליים). הגירוד לרוב קל עד בינוני וחולף יחסית מהר בהשוואה לפרעושים או פשפשים.',
    initialActions: [
      'לוודא שהרשתות בחלונות שלמות ואטומות, במיוחד משעות הערב.',
      'להפעיל מאוורר או מזגן בחדר השינה, ולהיעזר במכשיר דוחה יתושים מאושר במידת הצורך.',
      'לבדוק ולייבש מקורות מים עומדים בסביבת הבניין, בביוב, במקלטים או במרזבים.',
      'במקרה של מטרד מתמשך באזור המגורים, לפנות למוקד הרשות המקומית לבדיקת מקורות מים עומדים ותעלות ניקוז.',
    ],
  },
  {
    id: PEST_IDS.MITES,
    name: 'קרציונים',
    scientificName: 'Ornithonyssus / Dermanyssus spp.',
    image: '/images/MITES.jpg',
    shortTagline: 'טפילים זעירים (פחות ממילימטר) המגיעים לרוב מקיני יונים או מכרסמים',
    behavior:
      'טפילים זעירים ממשפחת האקריות (קטנים ממילימטר, לעיתים נראים כנקודות זזות שקופות, אפורות או אדמדמות). לרוב חיים בקיני יונים, ציפורים או מכרסמים במסתורי כביסה, על מזגנים או בגגות, וחודרים הביתה דרך חלונות ופתחי אוורור כשהגוזלים עוזבים את הקן.',
    biteCharacteristics:
      'עקיצות קטנות מאוד, מרובות ומגרדות ביותר, המופיעות בכל הגוף ובעיקר מתחת לבגדים ובאזור המותניים, החזה, הצוואר והכתפיים. נפוצות גם בקומות גבוהות ולעיתים מורגשת תחושת "הליכה" על העור.',
    initialActions: [
      'לבדוק מיד מסתורי כביסה, אדני חלונות, מנועי מזגנים ועליות גג לאיתור קיני יונים, ציפורים או סימני מכרסמים.',
      'הטיפול האפקטיבי חייב לכלול הרחקת הקינים, ניקוי יסודי והתקנת רשתות/דוקרנים למניעת חזרת יונים (ולא רק ריסוס).',
      'לכבס מצעים ובגדים בטמפרטורה גבוהה ולשאוב בקפידה את סביבת החלונות והמיטה.',
      'להזמין מדביר מוסמך לטיפול מקצועי במוקד החדירה ובחלל החדר.',
    ],
  },
  {
    id: PEST_IDS.SANDFLY,
    name: 'זבובי חול',
    scientificName: 'Phlebotomus spp.',
    image: '/images/Phlebotomus.jpg',
    shortTagline: 'מעופף זעיר, שקט ובהיר הפעיל בלילה קרוב לקרקע',
    behavior:
      'יתוש זעיר ושעיר בצבע חול-צהבהב (כ-2 מ"מ) המכונה גם בקה. מעופף בשקט מוחלט (ללא זמזום) בתנועה קופצנית-קצרה קרוב לקרקע, ולכן נפוץ בעיקר בדירות קרקע, חצרות, אזורים מסולעים או סמוך לקרקע לחה. פעיל בשעות הערב והלילה.',
    biteCharacteristics:
      'עקיצות אדומות ומגרדות מאוד, לעיתים לא סימטריות או ממושכות במיוחד (יכולות להישאר מגרדות ימים ארוכים ואף שבועיים). מופיעות באזורים חשופים בערב ובלילה. באזורים מסוימים בארץ עלול להעביר את טפיל הלישמניה ("שושנת יריחו").',
    initialActions: [
      'להתקין רשתות צפופות במיוחד (רשתות רגילות לא תמיד חוסמות אותו בשל גודלו הזעיר) ולשמור על חלונות סגורים בערב.',
      'להפעיל מאוורר בחדר השינה ובישיבה בחצר — זבוב החול הוא מעופף חלש מאוד ואינו עומד בזרם אוויר.',
      'להימרח בתכשיר דוחה יתושים יעיל בשעות הערב בחצרות, ולהפחית תאורה חיצונית חזקה המושכת אותו.',
      'אם פצע עקיצה אינו מחלים תוך מספר שבועות ומתפתח לכיב — יש לפנות לבדיקת רופא עור.',
    ],
  },
];

/**
 * מפה נוחה לשליפת מזיק לפי מזהה
 */
export const PESTS_BY_ID = Object.fromEntries(PESTS.map((pest) => [pest.id, pest]));

/**
 * 10 שאלות האבחון המדויקות שחולצו מקובץ QUSTIONARY.pdf
 * ---------------------------------------------------------
 * לכל אפשרות תשובה מוגדר אובייקט `scores` מול כל 7 המזיקים:
 *   STRONG  (+2) | NEUTRAL (0) | NONE (-3)
 *
 * שדות לכל שאלה:
 * - id: מזהה ייחודי לשאלה
 * - title: נוסח השאלה המוצג למשתמש
 * - subtitle: הנחיה משלימה (בחירה יחידה / מרובה)
 * - multiSelect: האם ניתן לבחור יותר מתשובה אחת (בהתאם לקובץ ה-PDF)
 * - options: מערך אפשרויות התשובה, כשלכל אפשרות `id`, `label`, אופציונלי `exclusive` (בחירה שמבטלת אחרות כמו "לא יודע"), ו-`scores`.
 */
export const QUESTIONS = [
  {
    id: 'q1_location',
    title: 'היכן מתרחשות העקיצות?',
    subtitle: 'ניתן לבחור יותר מתשובה אחת',
    multiSelect: true,
    options: [
      {
        id: 'home',
        label: 'בבית',
        // דוגמה ראשית לדירוג שאלה 1 ('בבית' מול 'בחצר')
        scores: {
          [PEST_IDS.FLEAS]: STRONG,
          [PEST_IDS.FIRE_ANT]: NEUTRAL,
          [PEST_IDS.BED_BUG]: STRONG,
          [PEST_IDS.TIGER_MOSQUITO]: NEUTRAL,
          [PEST_IDS.CULEX_MOSQUITO]: STRONG,
          [PEST_IDS.MITES]: STRONG,
          [PEST_IDS.SANDFLY]: NEUTRAL,
        },
      },
      {
        id: 'specific_rooms',
        label: 'בחדרים מסויימים',
        scores: {
          [PEST_IDS.FLEAS]: STRONG,
          [PEST_IDS.FIRE_ANT]: NEUTRAL,
          [PEST_IDS.BED_BUG]: STRONG,
          [PEST_IDS.TIGER_MOSQUITO]: NEUTRAL,
          [PEST_IDS.CULEX_MOSQUITO]: NEUTRAL,
          [PEST_IDS.MITES]: STRONG,
          [PEST_IDS.SANDFLY]: NEUTRAL,
        },
      },
      {
        id: 'yard',
        label: 'בחצר',
        // דוגמה ראשית לדירוג שאלה 1 ('בחצר')
        scores: {
          [PEST_IDS.FLEAS]: STRONG,
          [PEST_IDS.FIRE_ANT]: STRONG,
          [PEST_IDS.BED_BUG]: NONE,
          [PEST_IDS.TIGER_MOSQUITO]: STRONG,
          [PEST_IDS.CULEX_MOSQUITO]: NEUTRAL,
          [PEST_IDS.MITES]: NONE,
          [PEST_IDS.SANDFLY]: STRONG,
        },
      },
      {
        id: 'pool',
        label: 'בבריכה',
        scores: {
          [PEST_IDS.FLEAS]: NONE,
          [PEST_IDS.FIRE_ANT]: STRONG,
          [PEST_IDS.BED_BUG]: NONE,
          [PEST_IDS.TIGER_MOSQUITO]: STRONG,
          [PEST_IDS.CULEX_MOSQUITO]: NEUTRAL,
          [PEST_IDS.MITES]: NONE,
          [PEST_IDS.SANDFLY]: NEUTRAL,
        },
      },
      {
        id: 'unknown_location',
        label: 'לא יודע',
        exclusive: true,
        scores: {
          [PEST_IDS.FLEAS]: NEUTRAL,
          [PEST_IDS.FIRE_ANT]: NEUTRAL,
          [PEST_IDS.BED_BUG]: NEUTRAL,
          [PEST_IDS.TIGER_MOSQUITO]: NEUTRAL,
          [PEST_IDS.CULEX_MOSQUITO]: NEUTRAL,
          [PEST_IDS.MITES]: NEUTRAL,
          [PEST_IDS.SANDFLY]: NEUTRAL,
        },
      },
    ],
  },
  {
    id: 'q2_floor',
    title: 'קומת מגורים?',
    subtitle: 'יש לבחור תשובה אחת',
    multiSelect: false,
    options: [
      {
        id: 'ground',
        label: 'קרקע',
        scores: {
          [PEST_IDS.FLEAS]: STRONG,
          [PEST_IDS.FIRE_ANT]: STRONG,
          [PEST_IDS.BED_BUG]: NEUTRAL,
          [PEST_IDS.TIGER_MOSQUITO]: STRONG,
          [PEST_IDS.CULEX_MOSQUITO]: NEUTRAL,
          [PEST_IDS.MITES]: NEUTRAL,
          [PEST_IDS.SANDFLY]: STRONG,
        },
      },
      {
        id: 'floors_1_3',
        label: '1-3',
        scores: {
          [PEST_IDS.FLEAS]: NEUTRAL,
          [PEST_IDS.FIRE_ANT]: NEUTRAL,
          [PEST_IDS.BED_BUG]: NEUTRAL,
          [PEST_IDS.TIGER_MOSQUITO]: NEUTRAL,
          [PEST_IDS.CULEX_MOSQUITO]: STRONG,
          [PEST_IDS.MITES]: STRONG,
          [PEST_IDS.SANDFLY]: NEUTRAL,
        },
      },
      {
        id: 'floors_4_plus',
        label: '4 ומעלה',
        scores: {
          [PEST_IDS.FLEAS]: NEUTRAL,
          [PEST_IDS.FIRE_ANT]: NONE,
          [PEST_IDS.BED_BUG]: STRONG,
          [PEST_IDS.TIGER_MOSQUITO]: NONE,
          [PEST_IDS.CULEX_MOSQUITO]: NEUTRAL,
          [PEST_IDS.MITES]: STRONG,
          [PEST_IDS.SANDFLY]: NONE,
        },
      },
    ],
  },
  {
    id: 'q3_time',
    title: 'זמן העקיצה',
    subtitle: 'ניתן לבחור יותר מתשובה אחת',
    multiSelect: true,
    options: [
      {
        id: 'day',
        label: 'ביום',
        scores: {
          [PEST_IDS.FLEAS]: STRONG,
          [PEST_IDS.FIRE_ANT]: STRONG,
          [PEST_IDS.BED_BUG]: NONE,
          [PEST_IDS.TIGER_MOSQUITO]: STRONG,
          [PEST_IDS.CULEX_MOSQUITO]: NONE,
          [PEST_IDS.MITES]: NEUTRAL,
          [PEST_IDS.SANDFLY]: NONE,
        },
      },
      {
        id: 'night',
        label: 'בלילה',
        scores: {
          [PEST_IDS.FLEAS]: NEUTRAL,
          [PEST_IDS.FIRE_ANT]: NEUTRAL,
          [PEST_IDS.BED_BUG]: STRONG,
          [PEST_IDS.TIGER_MOSQUITO]: NONE,
          [PEST_IDS.CULEX_MOSQUITO]: STRONG,
          [PEST_IDS.MITES]: STRONG,
          [PEST_IDS.SANDFLY]: STRONG,
        },
      },
      {
        id: 'unknown_time',
        label: 'לא יודע',
        exclusive: true,
        scores: {
          [PEST_IDS.FLEAS]: NEUTRAL,
          [PEST_IDS.FIRE_ANT]: NEUTRAL,
          [PEST_IDS.BED_BUG]: NEUTRAL,
          [PEST_IDS.TIGER_MOSQUITO]: NEUTRAL,
          [PEST_IDS.CULEX_MOSQUITO]: NEUTRAL,
          [PEST_IDS.MITES]: NEUTRAL,
          [PEST_IDS.SANDFLY]: NEUTRAL,
        },
      },
    ],
  },
  {
    id: 'q4_body_part',
    title: 'באיזה חלק בגוף?',
    subtitle: 'ניתן לבחור יותר מתשובה אחת',
    multiSelect: true,
    options: [
      {
        id: 'legs_below_knee',
        label: 'בעיקר ברגליים מגובה הברך ומטה',
        scores: {
          [PEST_IDS.FLEAS]: STRONG,
          [PEST_IDS.FIRE_ANT]: NEUTRAL,
          [PEST_IDS.BED_BUG]: NONE,
          [PEST_IDS.TIGER_MOSQUITO]: STRONG,
          [PEST_IDS.CULEX_MOSQUITO]: NEUTRAL,
          [PEST_IDS.MITES]: NONE,
          [PEST_IDS.SANDFLY]: NEUTRAL,
        },
      },
      {
        id: 'waist_belt',
        label: 'בעיקר באזור המותניים/חגורה',
        scores: {
          [PEST_IDS.FLEAS]: STRONG,
          [PEST_IDS.FIRE_ANT]: NEUTRAL,
          [PEST_IDS.BED_BUG]: NEUTRAL,
          [PEST_IDS.TIGER_MOSQUITO]: NONE,
          [PEST_IDS.CULEX_MOSQUITO]: NONE,
          [PEST_IDS.MITES]: STRONG,
          [PEST_IDS.SANDFLY]: NONE,
        },
      },
      {
        id: 'whole_body',
        label: 'בכל הגוף',
        scores: {
          [PEST_IDS.FLEAS]: NEUTRAL,
          [PEST_IDS.FIRE_ANT]: NEUTRAL,
          [PEST_IDS.BED_BUG]: STRONG,
          [PEST_IDS.TIGER_MOSQUITO]: NEUTRAL,
          [PEST_IDS.CULEX_MOSQUITO]: STRONG,
          [PEST_IDS.MITES]: STRONG,
          [PEST_IDS.SANDFLY]: STRONG,
        },
      },
      {
        id: 'under_clothes',
        label: 'גם מתחת לבגדים',
        scores: {
          [PEST_IDS.FLEAS]: STRONG,
          [PEST_IDS.FIRE_ANT]: STRONG,
          [PEST_IDS.BED_BUG]: NEUTRAL,
          [PEST_IDS.TIGER_MOSQUITO]: NONE,
          [PEST_IDS.CULEX_MOSQUITO]: NONE,
          [PEST_IDS.MITES]: STRONG,
          [PEST_IDS.SANDFLY]: NONE,
        },
      },
    ],
  },
  {
    id: 'q5_pattern',
    title: 'תבנית העקיצות',
    subtitle: 'ניתן לבחור יותר מתשובה אחת',
    multiSelect: true,
    options: [
      {
        id: 'scattered',
        label: 'תפזורת',
        scores: {
          [PEST_IDS.FLEAS]: NEUTRAL,
          [PEST_IDS.FIRE_ANT]: STRONG,
          [PEST_IDS.BED_BUG]: NEUTRAL,
          [PEST_IDS.TIGER_MOSQUITO]: STRONG,
          [PEST_IDS.CULEX_MOSQUITO]: STRONG,
          [PEST_IDS.MITES]: STRONG,
          [PEST_IDS.SANDFLY]: STRONG,
        },
      },
      {
        id: 'line',
        label: 'טור',
        scores: {
          [PEST_IDS.FLEAS]: STRONG,
          [PEST_IDS.FIRE_ANT]: NEUTRAL,
          [PEST_IDS.BED_BUG]: STRONG,
          [PEST_IDS.TIGER_MOSQUITO]: NONE,
          [PEST_IDS.CULEX_MOSQUITO]: NONE,
          [PEST_IDS.MITES]: NEUTRAL,
          [PEST_IDS.SANDFLY]: NONE,
        },
      },
      {
        id: 'semicircle_cluster',
        label: 'מקבץ בצורת חצי עיגול',
        scores: {
          [PEST_IDS.FLEAS]: STRONG,
          [PEST_IDS.FIRE_ANT]: NEUTRAL,
          [PEST_IDS.BED_BUG]: STRONG,
          [PEST_IDS.TIGER_MOSQUITO]: NONE,
          [PEST_IDS.CULEX_MOSQUITO]: NONE,
          [PEST_IDS.MITES]: NEUTRAL,
          [PEST_IDS.SANDFLY]: NEUTRAL,
        },
      },
    ],
  },
  {
    id: 'q6_size_shape',
    title: 'גודל/צורת העקיצה',
    subtitle: 'ניתן לבחור יותר מתשובה אחת',
    multiSelect: true,
    options: [
      {
        id: 'small_circle',
        label: 'עיגול קטן',
        scores: {
          [PEST_IDS.FLEAS]: STRONG,
          [PEST_IDS.FIRE_ANT]: NEUTRAL,
          [PEST_IDS.BED_BUG]: NEUTRAL,
          [PEST_IDS.TIGER_MOSQUITO]: NEUTRAL,
          [PEST_IDS.CULEX_MOSQUITO]: NEUTRAL,
          [PEST_IDS.MITES]: STRONG,
          [PEST_IDS.SANDFLY]: STRONG,
        },
      },
      {
        id: 'large_circle',
        label: 'עיגול גדול',
        scores: {
          [PEST_IDS.FLEAS]: NEUTRAL,
          [PEST_IDS.FIRE_ANT]: STRONG,
          [PEST_IDS.BED_BUG]: STRONG,
          [PEST_IDS.TIGER_MOSQUITO]: STRONG,
          [PEST_IDS.CULEX_MOSQUITO]: STRONG,
          [PEST_IDS.MITES]: NONE,
          [PEST_IDS.SANDFLY]: NEUTRAL,
        },
      },
      {
        id: 'asymmetric',
        label: 'לא סימטרי',
        scores: {
          [PEST_IDS.FLEAS]: NEUTRAL,
          [PEST_IDS.FIRE_ANT]: STRONG,
          [PEST_IDS.BED_BUG]: STRONG,
          [PEST_IDS.TIGER_MOSQUITO]: NEUTRAL,
          [PEST_IDS.CULEX_MOSQUITO]: NEUTRAL,
          [PEST_IDS.MITES]: NEUTRAL,
          [PEST_IDS.SANDFLY]: STRONG,
        },
      },
    ],
  },
  {
    id: 'q7_animals',
    title: 'האם יש בעלי חיים בבית/בסמוך לבית/בחצר?',
    subtitle: 'ניתן לבחור יותר מתשובה אחת',
    multiSelect: true,
    options: [
      {
        id: 'dog',
        label: 'כלב',
        scores: {
          [PEST_IDS.FLEAS]: STRONG,
          [PEST_IDS.FIRE_ANT]: NEUTRAL,
          [PEST_IDS.BED_BUG]: NEUTRAL,
          [PEST_IDS.TIGER_MOSQUITO]: NEUTRAL,
          [PEST_IDS.CULEX_MOSQUITO]: NEUTRAL,
          [PEST_IDS.MITES]: NEUTRAL,
          [PEST_IDS.SANDFLY]: NEUTRAL,
        },
      },
      {
        id: 'cat',
        label: 'חתול',
        scores: {
          [PEST_IDS.FLEAS]: STRONG,
          [PEST_IDS.FIRE_ANT]: NEUTRAL,
          [PEST_IDS.BED_BUG]: NEUTRAL,
          [PEST_IDS.TIGER_MOSQUITO]: NEUTRAL,
          [PEST_IDS.CULEX_MOSQUITO]: NEUTRAL,
          [PEST_IDS.MITES]: NEUTRAL,
          [PEST_IDS.SANDFLY]: NEUTRAL,
        },
      },
      {
        id: 'rodents_birds',
        label: 'מכרסמים/ציפורים',
        scores: {
          [PEST_IDS.FLEAS]: NEUTRAL,
          [PEST_IDS.FIRE_ANT]: NEUTRAL,
          [PEST_IDS.BED_BUG]: NEUTRAL,
          [PEST_IDS.TIGER_MOSQUITO]: NEUTRAL,
          [PEST_IDS.CULEX_MOSQUITO]: NEUTRAL,
          [PEST_IDS.MITES]: STRONG,
          [PEST_IDS.SANDFLY]: NEUTRAL,
        },
      },
      {
        id: 'pigeons',
        label: 'יונים',
        scores: {
          [PEST_IDS.FLEAS]: NEUTRAL,
          [PEST_IDS.FIRE_ANT]: NEUTRAL,
          [PEST_IDS.BED_BUG]: NEUTRAL,
          [PEST_IDS.TIGER_MOSQUITO]: NEUTRAL,
          [PEST_IDS.CULEX_MOSQUITO]: NEUTRAL,
          [PEST_IDS.MITES]: STRONG,
          [PEST_IDS.SANDFLY]: NEUTRAL,
        },
      },
      {
        id: 'no_animals',
        label: 'אין בעל חיים',
        exclusive: true,
        scores: {
          [PEST_IDS.FLEAS]: NEUTRAL,
          [PEST_IDS.FIRE_ANT]: NEUTRAL,
          [PEST_IDS.BED_BUG]: NEUTRAL,
          [PEST_IDS.TIGER_MOSQUITO]: NEUTRAL,
          [PEST_IDS.CULEX_MOSQUITO]: NEUTRAL,
          [PEST_IDS.MITES]: NEUTRAL,
          [PEST_IDS.SANDFLY]: NEUTRAL,
        },
      },
    ],
  },
  {
    id: 'q8_reaction',
    title: 'תגובה לאחר העקיצה',
    subtitle: 'יש לבחור תשובה אחת',
    multiSelect: false,
    options: [
      {
        id: 'intense_itch',
        label: 'גירוי עז מתמשך הגורם לגירוד',
        scores: {
          [PEST_IDS.FLEAS]: STRONG,
          [PEST_IDS.FIRE_ANT]: NEUTRAL,
          [PEST_IDS.BED_BUG]: STRONG,
          [PEST_IDS.TIGER_MOSQUITO]: STRONG,
          [PEST_IDS.CULEX_MOSQUITO]: NEUTRAL,
          [PEST_IDS.MITES]: STRONG,
          [PEST_IDS.SANDFLY]: STRONG,
        },
      },
      {
        id: 'mild_quick',
        label: 'גירוי קל. חולף מהר',
        scores: {
          [PEST_IDS.FLEAS]: NONE,
          [PEST_IDS.FIRE_ANT]: NONE,
          [PEST_IDS.BED_BUG]: NONE,
          [PEST_IDS.TIGER_MOSQUITO]: NEUTRAL,
          [PEST_IDS.CULEX_MOSQUITO]: STRONG,
          [PEST_IDS.MITES]: NONE,
          [PEST_IDS.SANDFLY]: NONE,
        },
      },
      {
        id: 'prolonged_burn',
        label: 'צריבה ממושכת',
        scores: {
          [PEST_IDS.FLEAS]: NONE,
          [PEST_IDS.FIRE_ANT]: STRONG,
          [PEST_IDS.BED_BUG]: NONE,
          [PEST_IDS.TIGER_MOSQUITO]: NONE,
          [PEST_IDS.CULEX_MOSQUITO]: NONE,
          [PEST_IDS.MITES]: NEUTRAL,
          [PEST_IDS.SANDFLY]: NEUTRAL,
        },
      },
    ],
  },
  {
    id: 'q9_pest_info',
    title: 'מידע על העוקץ',
    subtitle: 'ניתן לבחור יותר מתשובה אחת (אם לא ראית את העוקץ, בחר באפשרות האחרונה)',
    multiSelect: true,
    options: [
      {
        id: 'flying',
        label: 'מעופף',
        scores: {
          [PEST_IDS.FLEAS]: NONE,
          [PEST_IDS.FIRE_ANT]: NONE,
          [PEST_IDS.BED_BUG]: NONE,
          [PEST_IDS.TIGER_MOSQUITO]: STRONG,
          [PEST_IDS.CULEX_MOSQUITO]: STRONG,
          [PEST_IDS.MITES]: NONE,
          [PEST_IDS.SANDFLY]: STRONG,
        },
      },
      {
        id: 'jumping',
        label: 'קופץ',
        scores: {
          [PEST_IDS.FLEAS]: STRONG,
          [PEST_IDS.FIRE_ANT]: NONE,
          [PEST_IDS.BED_BUG]: NONE,
          [PEST_IDS.TIGER_MOSQUITO]: NONE,
          [PEST_IDS.CULEX_MOSQUITO]: NONE,
          [PEST_IDS.MITES]: NONE,
          [PEST_IDS.SANDFLY]: NEUTRAL,
        },
      },
      {
        id: 'crawling',
        label: 'מתהלך/מטפס',
        scores: {
          [PEST_IDS.FLEAS]: NEUTRAL,
          [PEST_IDS.FIRE_ANT]: STRONG,
          [PEST_IDS.BED_BUG]: STRONG,
          [PEST_IDS.TIGER_MOSQUITO]: NONE,
          [PEST_IDS.CULEX_MOSQUITO]: NONE,
          [PEST_IDS.MITES]: STRONG,
          [PEST_IDS.SANDFLY]: NONE,
        },
      },
      {
        id: 'black',
        label: 'שחור',
        scores: {
          [PEST_IDS.FLEAS]: STRONG,
          [PEST_IDS.FIRE_ANT]: NONE,
          [PEST_IDS.BED_BUG]: NEUTRAL,
          [PEST_IDS.TIGER_MOSQUITO]: STRONG,
          [PEST_IDS.CULEX_MOSQUITO]: NONE,
          [PEST_IDS.MITES]: NEUTRAL,
          [PEST_IDS.SANDFLY]: NONE,
        },
      },
      {
        id: 'reddish_brown',
        label: 'אדמדם/חום',
        scores: {
          [PEST_IDS.FLEAS]: STRONG,
          [PEST_IDS.FIRE_ANT]: STRONG,
          [PEST_IDS.BED_BUG]: STRONG,
          [PEST_IDS.TIGER_MOSQUITO]: NONE,
          [PEST_IDS.CULEX_MOSQUITO]: STRONG,
          [PEST_IDS.MITES]: STRONG,
          [PEST_IDS.SANDFLY]: NEUTRAL,
        },
      },
      {
        id: 'under_1mm',
        label: 'קטן ממילימטר',
        scores: {
          [PEST_IDS.FLEAS]: NEUTRAL,
          [PEST_IDS.FIRE_ANT]: STRONG,
          [PEST_IDS.BED_BUG]: NONE,
          [PEST_IDS.TIGER_MOSQUITO]: NONE,
          [PEST_IDS.CULEX_MOSQUITO]: NONE,
          [PEST_IDS.MITES]: STRONG,
          [PEST_IDS.SANDFLY]: NEUTRAL,
        },
      },
      {
        id: 'transparent',
        label: 'שקוף',
        scores: {
          [PEST_IDS.FLEAS]: NONE,
          [PEST_IDS.FIRE_ANT]: NONE,
          [PEST_IDS.BED_BUG]: NEUTRAL,
          [PEST_IDS.TIGER_MOSQUITO]: NONE,
          [PEST_IDS.CULEX_MOSQUITO]: NONE,
          [PEST_IDS.MITES]: STRONG,
          [PEST_IDS.SANDFLY]: NEUTRAL,
        },
      },
      {
        id: 'not_seen',
        label: 'לא ראיתי את העוקץ',
        exclusive: true,
        scores: {
          [PEST_IDS.FLEAS]: NEUTRAL,
          [PEST_IDS.FIRE_ANT]: NEUTRAL,
          [PEST_IDS.BED_BUG]: NEUTRAL,
          [PEST_IDS.TIGER_MOSQUITO]: NEUTRAL,
          [PEST_IDS.CULEX_MOSQUITO]: NEUTRAL,
          [PEST_IDS.MITES]: NEUTRAL,
          [PEST_IDS.SANDFLY]: NEUTRAL,
        },
      },
    ],
  },
  {
    id: 'q10_bed_stains',
    title: 'כתמים כהים על מצעי המיטה?',
    subtitle: 'יש לבחור תשובה אחת',
    multiSelect: false,
    options: [
      {
        id: 'yes',
        label: 'כן',
        scores: {
          [PEST_IDS.FLEAS]: NEUTRAL,
          [PEST_IDS.FIRE_ANT]: NONE,
          [PEST_IDS.BED_BUG]: STRONG,
          [PEST_IDS.TIGER_MOSQUITO]: NONE,
          [PEST_IDS.CULEX_MOSQUITO]: NONE,
          [PEST_IDS.MITES]: NEUTRAL,
          [PEST_IDS.SANDFLY]: NONE,
        },
      },
      {
        id: 'no',
        label: 'לא',
        scores: {
          [PEST_IDS.FLEAS]: NEUTRAL,
          [PEST_IDS.FIRE_ANT]: NEUTRAL,
          [PEST_IDS.BED_BUG]: NEUTRAL,
          [PEST_IDS.TIGER_MOSQUITO]: NEUTRAL,
          [PEST_IDS.CULEX_MOSQUITO]: NEUTRAL,
          [PEST_IDS.MITES]: NEUTRAL,
          [PEST_IDS.SANDFLY]: NEUTRAL,
        },
      },
    ],
  },
];
