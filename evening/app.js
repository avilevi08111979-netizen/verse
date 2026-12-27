/* the pack of the evening: eight figures, eight stones, eight worlds, and four golden mirrors in which the evening is already going on. swap this file and the hall is another site */
window.HALL = (() => {
  /* name, name on two lines, colour of the light, eyes, face. a mirror has only its light */
  const M = 0, D = [
    ['המקום', 'המקום', '#E3B65B', [0.4235, 0.3334, 0.5725, 0.3334], [.5, 0.388, .30, .66]],
    ['תמונות', 'תמונות', '#F2CF94', [0.407, 0.307, 0.6, 0.307], [.5, 0.362, .30, .66]],
    M,
    ['הסרט', 'הסרט', '#F6E8D2', [0.4235, 0.377, 0.5805, 0.377], [.5, 0.432, .30, .66]],
    M,
    ['לפני ואחרי', 'לפני|ואחרי', '#E8B85E', [0.395, 0.395, 0.603, 0.395], [.5, 0.45, .30, .66]],
    ['התפריט', 'התפריט', '#F6E8D2', [0.4175, 0.3677, 0.5745, 0.3677], [.5, 0.423, .30, .66]],
    ['מחירים', 'מחירים', '#F0C878', [0.4195, 0.33, 0.5785, 0.33], [.5, 0.385, .30, .66]],
    M,
    ['מספרים עלינו', 'מספרים|עלינו', '#E8B85E', [0.403, 0.36, 0.591, 0.36], [.5, 0.415, .30, .66]],
    M,
    ['התאריך שלכם', 'התאריך|שלכם', '#F3E6DC', [0.393, 0.387, 0.605, 0.387], [.5, 0.442, .30, .66]]
  ];
  const p = i => String(i).padStart(2, '0');
  const H = {
    title: 'הערב הגדול', key: 'evening2', dir: 'rtl', fonts: { display: 'Plex' }, silent: 'media/ui/silent.mp4', under: 'media/gala/mirrors.mp4', gala: { crystals: 2600, stands: [{ src: 'media/gala/orchid.webp', w: 1.42, h: 1.83, r: 8.98, flames: [[.068, .905], [.164, .869], [.262, .841], [.363, .809], [.632, .809], [.735, .841], [.834, .869], [.930, .911]], glow: .36 }, { src: 'media/gala/candelabra.webp', w: .92, h: 2.15, r: 8.70, at: [2, 4, 8, 10].flatMap(m => [m * 30 - 10.6, m * 30 + 10.6]), flames: [[.5, .03], [.30, .118], [.70, .118], [.12, .14], [.879, .14], [.211, .165], [.792, .165], [.364, .164], [.635, .163]] }] }, ceil: 'media/film/ceil.mp4', floor: 'media/film/floor.mp4', floorS: { src: 'media/film/floor_s.mp4', cut: [616 / 1920, 0, 688 / 1920, 1] }, her: { src: 'media/film/she.mp4', pic: 'media/ui/she.webp', asp: 432 / 964, still: 0 }, maxDpr: 2,
    doors: D.map((d, i) => Object.assign(d ? { name: d[0], word: d[1], color: d[2], eyes: d[3], face: d[4] } : { name: '', mirror: 1, color: '#FFC76B' }, { calm: `media/calm/${p(i)}.webp`, awake: `media/awake/${p(i)}.webp`, ani: `media/ani/${p(i)}.webp`, sto: `media/sto/${p(i)}.webp`, room: { v: `media/world/${p(i)}.webp`, s: `media/roo/${p(i)}.webp`, wide: d ? `media/wide/${p(i)}.webp` : undefined } }))
  };
  [.47, .51, .42, .40, .46, .50, .53, .49, .41, .50, .58, .46].forEach((y, i) => { H.doors[i].room.eye = y; });
  Object.entries({ 1: [.80, .5], 11: [.53, .45] }).forEach(([i, w]) => { H.doors[i].room.water = w; });
  return H;
})();

/* the words of the site. everything here is what a business replaces. arches 2, 4, 8 and 10 are mirrors: they have no room and say nothing */
Object.assign(window.HALL, {
  ui: {
    enter: 'היכנסו', sub: 'שמונה דלתות. ובמראות, הערב כבר התחיל.', phones: 'עם אוזניות זה עולם אחר.', menu: 'תפריט', back: 'אחורה', close: 'סגירה', sound: 'צליל', access: 'נגישות', mirror: 'מראת זהב. בתוכה הערב כבר התחיל.',
    hint: 'גררו לכל כיוון. החזיקו כדי ללכת. געו בדלת כדי להיכנס.', hintMouse: 'גררו לכל כיוון. החזיקו כדי ללכת. לחצו על דלת כדי להיכנס.', skip: 'דילוג', where: 'לאן?',
    feast: { send: 'בדקו זמינות בוואטסאפ', waits: 'מחכה לכם', guests: 'אורחים', many: 'מספר האורחים', less: 'פחות אורחים', more: 'עוד אורחים', cal: 'ליומן', nav: 'ניווט', title: 'הערב הגדול', hello: 'שלום, הדלקנו את הערב שלנו באתר.\nהתאריך: %\nמספר האורחים: #\nהתאריך פנוי?' },
    a11y: { h: 'נגישות', motion: 'פחות תנועה', captions: 'כתוביות לדיבור', text: 'טקסט גדול', contrast: 'רקע כהה יותר', note: 'אפשר לטייל גם במקלדת: חצים כדי להסתובב, Enter כדי להיכנס, Esc כדי לחזור.', ai: 'הדמויות, הקולות והעולמות באתר נוצרו בבינה מלאכותית.' }
  },
  /* what each figure says, for captions */
  says: ['אתם עומדים להכיר אותנו. חיכינו לכם.', 'אתם עומדים להיכנס לתמונות.', null, 'אתם עומדים להיכנס לסרט. בואו לרקוד!', null, 'אתם עומדים לראות לפני ואחרי. תעצרו את הנשימה.', 'אתם עומדים להיכנס לתפריט. תבואו רעבים.', 'אתם עומדים להיכנס למחירים. כמה כוסות למזוג?', null, 'אתם עומדים לשמוע מה מספרים עלינו. תקשיבו טוב.', null, 'אתם עומדים לבחור את התאריך שלכם. אני כבר בחרתי.'],
  sound: { noteBase: 1140,
    /* the song stands in A flat major: the notes of the doors stand in it too. loop: where one round begins in the file and how long it is. swell: the bar in which everybody comes in, and where the quiet before it begins */
    notes: [311.1, 349.2, 415.3, 466.2, 523.3, 622.3, 698.5, 830.6, 932.3, 1046.5, 1244.5, 1396.9], loop: [.1, 106.6667], swell: { from: 38.37, hit: 42.68 }, files: { music: 'media/sound/music.mp3', note: 'media/sound/note.mp3', steps: 'media/sound/steps.mp3', spark: 'media/sound/spark.mp3', boom: 'media/sound/boom.mp3', crumble: 'media/sound/crumble.mp3', fall: 'media/sound/fall.mp3' } },
  slugs: ['place', 'pictures', null, 'film', null, 'before', 'dishes', 'prices', null, 'words', null, 'date'],
  rooms: [
    { kind: 'story', dim: .62, h: 'חיכינו לכם', lines: ['הנרות דולקים. השולחנות ערוכים. רק דבר אחד חסר באולם: אתם.', 'אנחנו זוכרים שמות. מי יושב קרוב לרחבה, מי לא אוכל בשר, ואיזה שיר פותח את הערב.', 'ובסוף הערב, כשהאורות יורדים, האולם חוזר לחכות לסיפור הבא.'], next: 'המשיכו', again: 'מההתחלה' },
    { kind: 'gallery', dim: .5, h: 'תחייכו', label: 'גלריית תמונות. מחליקים לצד או לוחצים על החצים', foot: 'החליקו לתמונה הבאה.', footMouse: 'לחצו על החץ לתמונה הבאה.', prev: 'התמונה הקודמת', nextP: 'התמונה הבאה', wide: [['media/joy/dance_w.webp', 'חתן וכלה בריקוד הראשון, עלי כותרת באוויר'], [5, 'שולחנות ארוכים לאור נרות תחת תקרה של ורדים'], ['media/joy/friends_w.webp', 'חברים רוקדים עם ידיים למעלה בקונפטי זהב'], [11, 'חופה לבנה על אגם שקט לפני הזריחה'], ['media/joy/toast_w.webp', 'חתן וכלה מרימים כוס ליד מגדל שמפניה'], [0, 'שולחן אחד ארוך באולם שיש שחור, אלפי נרות וכוכבים'], ['media/joy/cake_w.webp', 'חותכים את עוגת החתונה'], [7, 'אולם אוניקס זהוב ובמרכזו בריכת שמפניה'], ['media/joy/all_w.webp', 'כל האולם רוקד מתחת לנברשת']], pics: [['media/joy/dance_t.webp', 'חתן וכלה בריקוד הראשון, עלי כותרת באוויר'], ['media/world/05.webp', 'שולחנות ארוכים תחת תקרה של ורדים'], ['media/joy/friends_t.webp', 'חברים רוקדים עם ידיים למעלה בקונפטי זהב'], ['media/world/11.webp', 'חופה לבנה על אגם שקט'], ['media/joy/toast_t.webp', 'חתן וכלה מרימים כוס ליד מגדל שמפניה'], ['media/gala/m02.webp', 'שולחנות ערוכים בנרות, רגע לפני שנכנסים'], ['media/joy/cake_t.webp', 'חותכים את עוגת החתונה'], ['media/joy/walk_t.webp', 'חתן וכלה נכנסים לאולם בין קשתות של פרחים'], ['media/joy/all_t.webp', 'כל האולם רוקד מתחת לנברשת']] },
    null,
    { kind: 'film', fix: 1, dim: .96, h: 'בואו לרקוד', src: 'media/film/show.mp4', tall: 'media/film/show_v.mp4', small: 'media/film/show_s.mp4', poster: 'media/film/poster.webp', screen: [.2482, .3862, .7518, 0.54554], pool: [.2490, .7370, .7510, .8735], poolFilm: 'media/film/show_pool.mp4', open: 'הפעלת הסרט במסך מלא', close: 'סגירת הסרט', pause: 'עצירת הסרט', resume: 'המשך הסרט', seek: 'המקום בסרט', foot: 'לחצו על המסך לסרט המלא.' },
    null,
    { kind: 'reveal', fix: 1, dim: .97, h: 'לפני ואחרי', label: 'כמה מגלים מהתמונה של אחרי', before: 'לפני', after: 'אחרי', pickLabel: 'בחירת מקום', items: [{ name: 'האולם', before: 'media/world/05b.webp', after: '', alt: 'האולם ערוך: תקרת פרחים, שולחנות ארוכים ונרות' }, { name: 'הגן', before: 'media/pairs/2b.webp', after: 'media/pairs/2a.webp', alt: 'הגן בערב: אלפי נורות קטנות בין העצים ושולחנות ערוכים' }, { name: 'השולחן', before: 'media/pairs/3b.webp', after: 'media/pairs/3a.webp', alt: 'השולחן ערוך: ורדים, קריסטל ונרות' }] },
    { kind: 'dishes', dim: 1, h: 'תבואו רעבים', lift: 'הרימו את הפעמון', next: 'המנה הבאה', again: 'מההתחלה', bell: 'media/dish/bell.webp', at: { tall: [.18, .3362, .82, .652], wide: [.333, .2236, .665, .741] }, items: [['קרודו דניס', 'תפוז דם, שמן זית ועשבים.', 1], ['חציל בגחלים', 'טחינה, רימון ונענע.', 2], ['קרפצ׳יו סלק', 'פיסטוק וחזרת.', 3], ['כתף טלה', 'בישול ארוך, שורשים ורוטב כהה.', 4], ['אנטריקוט', 'כרישה חרוכה ותפוח אדמה.', 5], ['כדור שוקולד', 'פירות יער ועלה זהב.', 6]].map(x => [x[0], x[1], `media/dish/${x[2]}t.webp`, `media/dish/${x[2]}w.webp`]) },
    { kind: 'tower', fix: 1, dim: .84, h: 'כמה כוסות למזוג?', label: 'מספר האורחים. משכו את ראש המגדל למעלה או למטה', pic: 'media/gala/tower.webp', at: { tall: [.2871, .222, .7129, .597], wide: [.2871, .222, .7129, .597] }, min: 50, max: 600, step: 10, on: 250, rows: 12, unit: 'אורחים', coin: '₪', base: 1, foot: 'המחירים כאן לדוגמה. העסק קובע אותם.', wa: 'שלחו לנו בוואטסאפ', hello: 'שלום, מזגנו לעצמנו ערב באתר:', total: 'הסכום', bye: 'נשמח לפרטים.', sets: [{ name: 'סגנון', on: 0, items: [['חגיגי', 320], ['עשיר', 400], ['מלכותי', 510]] }, { name: 'מתי', on: 1, items: [['אמצע שבוע', .85], ['סוף שבוע', 1]] }] },
    null,
    { kind: 'lanterns', dim: .49, h: 'במילים שלהם', label: 'מה לקוחות מספרים', items: [['כאן ייכנס משפט של לקוחה אמיתית, בדיוק כמו שהיא אמרה אותו.', 'שם הלקוחה'], ['משפט אחד מהלב שווה יותר מעשרה כוכבים.', 'שם הלקוח'], ['וכאן אפשר לשים גם סרטון קצר, אם יש.', 'שם הזוג']] },
    null,
    { kind: 'date', dim: .58, h: 'מתי הערב הגדול?', label: 'בחירת יום', prev: 'החודש הקודם', nextM: 'החודש הבא', months: 24, ask: 'בחרו יום, ואנחנו נדליק את האור.', light: 'הדליקו את הערב', fine: 'נחזור אליכם לאשר שהתאריך פנוי.', fineDemo: 'באתר של העסק יופיעו רק תאריכים פנויים.' }
  ]
});

window.HALL_BIZ={"demo": true, "name": "הערב הגדול", "short": "", "line": "שמונה דלתות. ובמראות, הערב כבר התחיל.", "logo": "", "site": "https://avilevi08111979-netizen.github.io/verse/evening/", "icon": "", "legalName": "", "phone": "", "whatsapp": "", "hello": "שלום, הגעתי מהאתר ואשמח לפרטים על אירוע.", "address": "", "email": "", "accessPerson": "", "accessPhone": "", "accessEmail": "", "updated": "26.12.2026", "leads": {"url": "https://l.cinemacome.workers.dev", "id": "zibotest", "keepDays": 1}};
HALL.films={"0": {"hold": 0.92, "from": 0.97, "to": 4.21}, "1": {"hold": 1.38, "from": 1.43, "to": 3.26}, "3": {"hold": 1.05, "from": 1.1, "to": 5.19}, "5": {"hold": 0.92, "from": 0.97, "to": 5.18}, "6": {"hold": 0.84, "from": 0.89, "to": 5.18}, "7": {"hold": 1.01, "from": 1.06, "to": 5.03}, "9": {"hold": 0.84, "from": 0.89, "to": 4.42}, "11": {"hold": 0.88, "from": 0.93, "to": 4.9}};Object.entries(HALL.films).forEach(([i,f])=>{HALL.doors[i].film=Object.assign({src:`media/film/${String(i).padStart(2,"0")}.mp4`},f)});HALL.worlds={"9": {}, "11": {}, "5": {}, "6": {}, "7": {}, "1": {}, "3": {}, "0": {}};Object.entries(HALL.worlds).forEach(([i,f])=>{Object.assign(HALL.doors[i].room,{film:`media/live/${String(i).padStart(2,"0")}.mp4`},f)});
HALL.bake=1;
HALL.hud={"title": "הערב הגדול", "doors": ["המקום", "תמונות", "", "הסרט", "", "לפני ואחרי", "התפריט", "מחירים", "", "מספרים עלינו", "", "התאריך שלכם"]};
HALL.crystals=[[0.3375, 0.2311], [0.6306, 0.2233], [0.7594, 0.27], [0.175, 0.3167], [0.2431, 0.3056], [0.1575, 0.3667], [0.3075, 0.2389], [0.4994, 0.44], [0.5394, 0.21], [0.4056, 0.2556], [0.2194, 0.3167], [0.5938, 0.2156], [0.1369, 0.3889], [0.3038, 0.72], [0.4494, 0.21], [0.3638, 0.2222], [0.7887, 0.2867], [0.1025, 0.4411], [0.24, 0.27], [0.3519, 0.4767], [0.43, 0.78], [0.3419, 0.7633], [0.1969, 0.6633], [0.8944, 0.5756], [0.6125, 0.4611], [0.1056, 0.5822], [0.4025, 0.2167], [0.6475, 0.7678], [0.6206, 0.74], [0.2831, 0.2489], [0.6631, 0.4889], [0.6762, 0.2344], [0.7106, 0.7478], [0.4112, 0.7789], [0.4406, 0.4444], [0.5681, 0.4478], [0.3306, 0.2711], [0.3088, 0.5178], [0.2606, 0.7011], [0.7919, 0.67], [0.6769, 0.76], [0.54, 0.66], [0.7356, 0.7033], [0.4956, 0.2478], [0.1781, 0.6822], [0.6056, 0.7767], [0.8469, 0.3733], [0.2006, 0.2933], [0.8138, 0.3033], [0.4131, 0.6511], [0.5012, 0.7867], [0.8825, 0.4567], [0.6931, 0.2433], [0.765, 0.6878], [0.5381, 0.7511], [0.4656, 0.7856], [0.3581, 0.6267], [0.8769, 0.6156], [0.5656, 0.6333], [0.27, 0.2933], [0.8275, 0.6767], [0.7288, 0.2533], [0.2206, 0.6789], [0.4456, 0.6589], [0.4931, 0.6633], [0.5925, 0.65], [0.1725, 0.64], [0.4069, 0.46], [0.6812, 0.5589], [0.8269, 0.6411], [0.3094, 0.5778], [0.5619, 0.2511], [0.3862, 0.7411], [0.3787, 0.47], [0.8069, 0.6944], [0.5712, 0.7822], [0.2806, 0.7433], [0.7881, 0.7078], [0.0988, 0.4944], [0.6625, 0.2711], [0.1231, 0.6178], [0.4781, 0.7522], [0.3356, 0.5844], [0.5188, 0.45], [0.1369, 0.6389], [0.6031, 0.2578], [0.4475, 0.75], [0.4638, 0.45], [0.6456, 0.6244], [0.9056, 0.4656], [0.88, 0.4156], [0.4275, 0.2533], [0.6119, 0.6433], [0.0938, 0.5389], [0.3831, 0.64], [0.5819, 0.7456], [0.8588, 0.6433], [0.4831, 0.42], [0.7612, 0.7256], [0.3369, 0.6622], [0.9062, 0.5222], [0.7744, 0.3167], [0.4181, 0.4322], [0.6312, 0.2633], [0.91, 0.6033], [0.6862, 0.3756], [0.5019, 0.5289], [0.3137, 0.4133], [0.2281, 0.7789], [0.7925, 0.43]];
window.HALL_V={"media/ani/00.webp":"4b2d872e","media/ani/01.webp":"ae87b6a5","media/ani/02.webp":"980070df","media/ani/03.webp":"e146c62b","media/ani/04.webp":"02b86b63","media/ani/05.webp":"72739885","media/ani/06.webp":"072dea3d","media/ani/07.webp":"e1ea1fbd","media/ani/08.webp":"acafc568","media/ani/09.webp":"0b6a4c3e","media/ani/10.webp":"a27051e9","media/ani/11.webp":"964faf3f","media/awake/00.webp":"a291e61c","media/awake/01.webp":"c89bd82f","media/awake/02.webp":"0e0eba98","media/awake/03.webp":"16ef7999","media/awake/04.webp":"36e7e17d","media/awake/05.webp":"547eec6a","media/awake/06.webp":"cc26a90d","media/awake/07.webp":"c636bb10","media/awake/08.webp":"dc245ea6","media/awake/09.webp":"7c476dfa","media/awake/10.webp":"1b7b9133","media/awake/11.webp":"47e5f2bc","media/bake/col.webp":"be4a8f32","media/bake/d00.webp":"170ca1b5","media/bake/d01.webp":"cff02f21","media/bake/d02.webp":"d9fa6d1f","media/bake/d03.webp":"5f67aa20","media/bake/d04.webp":"6bd277db","media/bake/d05.webp":"3c9f61c8","media/bake/d06.webp":"86a8e86b","media/bake/d07.webp":"eae23432","media/bake/d08.webp":"1f1629aa","media/bake/d09.webp":"1a53e044","media/bake/d10.webp":"2af6d2bd","media/bake/d11.webp":"d792c625","media/bake/m00.webp":"ef10844f","media/bake/m01.webp":"9dce2dc5","media/bake/m02.webp":"ef10844f","media/bake/m03.webp":"9dce2dc5","media/bake/m04.webp":"ef10844f","media/bake/m05.webp":"9dce2dc5","media/bake/m06.webp":"ef10844f","media/bake/m07.webp":"9dce2dc5","media/bake/m08.webp":"ef10844f","media/bake/m09.webp":"9dce2dc5","media/bake/m10.webp":"ef10844f","media/bake/m11.webp":"9dce2dc5","media/bake/w00.webp":"362627e5","media/bake/w01.webp":"3a1eef0f","media/bake/w02.webp":"3109c605","media/bake/w03.webp":"ff8b05ff","media/bake/w04.webp":"7b2ea340","media/bake/w05.webp":"4ce0c109","media/bake/w06.webp":"147e6b30","media/bake/w07.webp":"222eb88a","media/bake/w08.webp":"cf20a5f4","media/bake/w09.webp":"ce1a2ce8","media/bake/w10.webp":"8d298979","media/bake/w11.webp":"7463671d","media/calm/00.webp":"db22f7dc","media/calm/01.webp":"186a3354","media/calm/02.webp":"0e0eba98","media/calm/03.webp":"2513214b","media/calm/04.webp":"36e7e17d","media/calm/05.webp":"da145d3a","media/calm/06.webp":"7ede683a","media/calm/07.webp":"f00761bf","media/calm/08.webp":"dc245ea6","media/calm/09.webp":"fb3f4144","media/calm/10.webp":"1b7b9133","media/calm/11.webp":"6c90d357","media/carve/col.webp":"d0ebd95c","media/carve/d00.webp":"ea01c846","media/carve/d01.webp":"c83f4812","media/carve/d02.webp":"ea01c846","media/carve/d03.webp":"c83f4812","media/carve/d04.webp":"ea01c846","media/carve/d05.webp":"c83f4812","media/carve/d06.webp":"ea01c846","media/carve/d07.webp":"c83f4812","media/carve/d08.webp":"ea01c846","media/carve/d09.webp":"c83f4812","media/carve/d10.webp":"ea01c846","media/carve/d11.webp":"c83f4812","media/carve/env.webp":"cddca3b1","media/carve/hall.bin":"8a1a0168","media/carve/s/d00.webp":"cab69e22","media/carve/s/d01.webp":"18761517","media/carve/s/d02.webp":"cab69e22","media/carve/s/d03.webp":"18761517","media/carve/s/d04.webp":"cab69e22","media/carve/s/d05.webp":"18761517","media/carve/s/d06.webp":"cab69e22","media/carve/s/d07.webp":"18761517","media/carve/s/d08.webp":"cab69e22","media/carve/s/d09.webp":"18761517","media/carve/s/d10.webp":"cab69e22","media/carve/s/d11.webp":"18761517","media/carve/s/w00.webp":"c5a5cdc7","media/carve/s/w01.webp":"9977ba46","media/carve/s/w02.webp":"2a21e76b","media/carve/s/w03.webp":"1cc2d0be","media/carve/s/w04.webp":"d1b3a16e","media/carve/s/w05.webp":"a2795193","media/carve/s/w06.webp":"fe11d3b3","media/carve/s/w07.webp":"4824a7f0","media/carve/s/w08.webp":"953a749e","media/carve/s/w09.webp":"9a71be93","media/carve/s/w10.webp":"a2921ffa","media/carve/s/w11.webp":"4a44b9c4","media/carve/w00.webp":"98fe1e03","media/carve/w01.webp":"5828937e","media/carve/w02.webp":"3f9b33ed","media/carve/w03.webp":"ae34d02c","media/carve/w04.webp":"7303f0eb","media/carve/w05.webp":"651291d8","media/carve/w06.webp":"b94c5609","media/carve/w07.webp":"fb8aebff","media/carve/w08.webp":"493f9743","media/carve/w09.webp":"766bd79e","media/carve/w10.webp":"1b1d2482","media/carve/w11.webp":"a5d2b95c","media/dish/1t.webp":"cfee232f","media/dish/1w.webp":"2414ea22","media/dish/2t.webp":"4c2b0387","media/dish/2w.webp":"662e6065","media/dish/3t.webp":"c421baef","media/dish/3w.webp":"d6116d29","media/dish/4t.webp":"be4fa4c5","media/dish/4w.webp":"8f47aad4","media/dish/5t.webp":"e5813bd9","media/dish/5w.webp":"19b992b8","media/dish/6t.webp":"39392656","media/dish/6w.webp":"335db28a","media/dish/bell.webp":"890814ac","media/film/00.mp4":"d210e04b","media/film/01.mp4":"44a3cbd7","media/film/02.mp4":"7ddda503","media/film/03.mp4":"309a1cd0","media/film/04.mp4":"ef36f106","media/film/05.mp4":"29d742af","media/film/06.mp4":"a6c1697f","media/film/07.mp4":"480a1636","media/film/08.mp4":"65a440aa","media/film/09.mp4":"3a119a63","media/film/10.mp4":"3df5f0c4","media/film/11.mp4":"7fd6a4f2","media/film/ceil.mp4":"7db6ae1e","media/film/floor.mp4":"187ec202","media/film/floor_s.mp4":"f5b5dcc9","media/film/lamp.mp4":"99330660","media/film/poster.webp":"2488ded2","media/film/she.mp4":"7cb3c9d1","media/film/show.mp4":"0a47caf9","media/film/show_pool.mp4":"5c985d59","media/film/show_s.mp4":"8f1f421d","media/film/show_v.mp4":"0df5aa4e","media/gal/00.webp":"e3bb40fa","media/gal/01.webp":"ae87fb6c","media/gal/02.webp":"d18d6893","media/gal/03.webp":"4215f803","media/gal/04.webp":"ac98f66b","media/gal/05.webp":"fae96a94","media/gal/06.webp":"45e2d302","media/gal/07.webp":"21d3ebc6","media/gal/08.webp":"dbff77cd","media/gal/09.webp":"4e9f4617","media/gal/10.webp":"819f3d0d","media/gal/11.webp":"93a910ac","media/gala/candelabra.webp":"718893a7","media/gala/m02.webp":"9dfc76c4","media/gala/m04.webp":"df8a26b0","media/gala/m08.webp":"95eb5f3e","media/gala/m10.webp":"46643e71","media/gala/mirrors.mp4":"c9a76988","media/gala/orchid.webp":"e5638b02","media/gala/tower.webp":"3c5fa285","media/hud/a00.webp":"911efd5a","media/hud/a01.webp":"a52f197a","media/hud/a02.webp":"8ff26857","media/hud/a03.webp":"6065a4e3","media/hud/a04.webp":"f9bd2072","media/hud/a05.webp":"54e479d4","media/hud/a06.webp":"34705f0b","media/hud/a07.webp":"03f53430","media/hud/a08.webp":"a8250d40","media/hud/a09.webp":"2fe0c977","media/hud/a10.webp":"df3f0c58","media/hud/a11.webp":"3d26cbdf","media/hud/acc.webp":"653640c2","media/hud/back.webp":"9a160ff4","media/hud/ceil.webp":"b4f0b426","media/hud/col.webp":"5c8b65b0","media/hud/full.webp":"665834c6","media/hud/g00.webp":"e45d9f58","media/hud/g01.webp":"628dac1b","media/hud/g03.webp":"b657bd22","media/hud/g05.webp":"a1a46416","media/hud/g06.webp":"de1ef45e","media/hud/g07.webp":"0db00f64","media/hud/g09.webp":"4f2334bb","media/hud/g11.webp":"de951c62","media/hud/menu.webp":"c22794c8","media/hud/menux.webp":"4627a65c","media/hud/mute.webp":"4caaa1f6","media/hud/names.json":"ef5ef842","media/hud/p_back.webp":"6b4276c3","media/hud/p_close.webp":"e787bb64","media/hud/p_enter.webp":"2537385f","media/hud/p_menu.webp":"08463483","media/hud/p_n00.webp":"c07ad12d","media/hud/p_n01.webp":"4bbaa140","media/hud/p_n03.webp":"88b5eb51","media/hud/p_n05.webp":"ebf7973d","media/hud/p_n06.webp":"4443d367","media/hud/p_n07.webp":"3e254b7d","media/hud/p_n09.webp":"b8abf63c","media/hud/p_n11.webp":"5fb7616b","media/hud/p_skip.webp":"c4220b72","media/hud/p_title.webp":"e6b7c693","media/hud/s/00.webp":"143ee035","media/hud/s/01.webp":"b9c7a8e7","media/hud/s/02.webp":"0240b491","media/hud/s/03.webp":"e3bd55fc","media/hud/s/04.webp":"85bfb4d4","media/hud/s/05.webp":"6e41f5d1","media/hud/s/06.webp":"392f94cc","media/hud/s/07.webp":"7a854c69","media/hud/s/08.webp":"ea07dd26","media/hud/s/09.webp":"fb5def0f","media/hud/s/10.webp":"cf224b9d","media/hud/s/11.webp":"78d7ee0e","media/hud/small.webp":"86e8ecd6","media/hud/snd.webp":"0c4442dd","media/hud/tel.webp":"daf0730d","media/hud/w_0.webp":"9e0f03e0","media/hud/w_1.webp":"9ece44c0","media/hud/wa.webp":"df697661","media/joy/all_t.webp":"12a11e01","media/joy/all_w.webp":"193a4556","media/joy/cake_t.webp":"c4bb9252","media/joy/cake_w.webp":"e1127560","media/joy/dance_t.webp":"df61e12a","media/joy/dance_w.webp":"cf92ab91","media/joy/friends_t.webp":"f432e554","media/joy/friends_w.webp":"cf271b8b","media/joy/toast_t.webp":"61062a1b","media/joy/toast_w.webp":"02e0175a","media/joy/walk_t.webp":"dd16419e","media/live/00.mp4":"363bc0b6","media/live/01.mp4":"27c35a7c","media/live/02.mp4":"a7163f46","media/live/03.mp4":"aab0d309","media/live/04.mp4":"127978d0","media/live/05.mp4":"1bd94146","media/live/06.mp4":"e0f2c4db","media/live/07.mp4":"1f1e6527","media/live/08.mp4":"0adbdf71","media/live/09.mp4":"9b559d2f","media/live/10.mp4":"364f6a1e","media/live/11.mp4":"9b8fb7c5","media/live/all.mp4":"a84e16d5","media/pairs/2a.webp":"e5a7c921","media/pairs/2b.webp":"1770dfb2","media/pairs/3a.webp":"6fed3db1","media/pairs/3b.webp":"23c898cd","media/roo/00.webp":"a75cc9f4","media/roo/01.webp":"1a85dd47","media/roo/02.webp":"8ff9df8e","media/roo/03.webp":"98b3ea20","media/roo/04.webp":"f0e07255","media/roo/05.webp":"e3dfbdd9","media/roo/06.webp":"1d7ef2a1","media/roo/07.webp":"743287c8","media/roo/08.webp":"6104dbc5","media/roo/09.webp":"b3e7c46c","media/roo/10.webp":"a1a60eae","media/roo/11.webp":"ec2521c3","media/sound/boom.mp3":"2559c1ae","media/sound/crumble.mp3":"ba45c5fe","media/sound/fall.mp3":"05a84e24","media/sound/music.mp3":"4554a905","media/sound/note.mp3":"65c78d6c","media/sound/spark.mp3":"645a07ce","media/sound/steps.mp3":"38c888ee","media/sto/00.webp":"1aee73ba","media/sto/01.webp":"b01af240","media/sto/02.webp":"46376628","media/sto/03.webp":"060efcdb","media/sto/04.webp":"542408b0","media/sto/05.webp":"572fcba6","media/sto/06.webp":"9b789683","media/sto/07.webp":"913e2201","media/sto/08.webp":"71f6f5eb","media/sto/09.webp":"d5cbbad8","media/sto/10.webp":"9d4f2953","media/sto/11.webp":"75f697c5","media/ui/ceil.webp":"a32c23b5","media/ui/col.webp":"668e2371","media/ui/dome.webp":"77adbdc8","media/ui/icon-180.png":"60f1091c","media/ui/icon-192.png":"b98e2a94","media/ui/icon-32.png":"9a27bed7","media/ui/icon-48.png":"dce405d0","media/ui/icon-512.png":"fb46db3f","media/ui/lamp.webp":"c477b860","media/ui/lamp2.webp":"23ae4a56","media/ui/light.webp":"604dc1f2","media/ui/oculus.webp":"dc194326","media/ui/she.webp":"e92bc8f7","media/ui/silent.mp4":"49ee5678","media/ui/sky.webp":"7d37f1f5","media/ui/vein.webp":"5745ba02","media/ui/wall.webp":"1dbb63bf","media/wide/00.webp":"b21972e7","media/wide/01.webp":"0526ace2","media/wide/02.webp":"bb4a1dc7","media/wide/03.webp":"0740c399","media/wide/04.webp":"9ca5ffd1","media/wide/05.webp":"45faceae","media/wide/05b.webp":"c7a65012","media/wide/06.webp":"8d882a0a","media/wide/07.webp":"19289a6e","media/wide/08.webp":"c5fe3248","media/wide/09.webp":"fcfdb249","media/wide/10.webp":"84d7aef7","media/wide/11.webp":"d2368ae3","media/world/00.webp":"581cb550","media/world/01.webp":"36c2185e","media/world/02.webp":"ac12d22a","media/world/03.webp":"a3ce7167","media/world/04.webp":"63f483a1","media/world/05.webp":"3e6fe078","media/world/05b.webp":"c5f653e4","media/world/06.webp":"f637d0eb","media/world/07.webp":"0d94de2b","media/world/08.webp":"af3b29a9","media/world/09.webp":"dc2b3767","media/world/10.webp":"ceb2739a","media/world/11.webp":"e41c66ac"};
/* עולם המראות · hall12 · fresh.js · v1
   A phone remembers pages and films. Two promises: every picture, film and sound is asked for by the mark of its own content, so an old film can never be
   dressed on a new hall; and a page that is not the newest one replaces itself before anybody goes in. */
'use strict';
window.HallFresh = (() => {
  const V = window.HALL_V || {}, root = document.documentElement, mine = root.dataset.v || '';
  /* the address of a picture, a film or a sound, with its mark */
  const at = p => { if (typeof p !== 'string') return p; const q = p.replace(/\?v=.*$/, ''); return V[q] ? q + '?v=' + V[q] : p; };
  const done = new Set(), walk = o => { if (!o || typeof o !== 'object' || done.has(o)) return; done.add(o); for (const k of Object.keys(o)) { const x = o[k]; if (typeof x === 'string') { const y = at(x); if (y !== x) o[k] = y; } else walk(x); } };
  walk(window.HALL); walk(window.HALL_BIZ);
  /* is this the newest page? asked at the entrance, and again when someone comes back to a tab that was left alone for ten minutes */
  const LONG = 6e5; let asked = 0, away = 0;
  async function ask(back) {
    if (!mine || !/^http/.test(location.protocol)) return; asked = Date.now();
    try {
      const r = await fetch((root.dataset.vf || 'v.txt') + '?' + asked.toString(36), { cache: 'no-store', credentials: 'omit' }), v = r.ok ? (await r.text()).trim() : '';
      if (!/^[0-9a-f]{8}$/.test(v) || v === mine) return;
      if (!back && root.dataset.state !== 'entry' && !root.classList.contains('flat')) return;                                          /* whoever is inside already is left in peace */
      if ([...document.querySelectorAll('.letter input,.letter textarea')].some(x => x.value)) return;   /* and so is a letter that is being written */
      const k = (sessionStorage.getItem('hall12.v') || '').split(' '); if (k[0] === v && Date.now() - k[1] < 6e4) return;       /* never round in a circle */
      sessionStorage.setItem('hall12.v', v + ' ' + Date.now()); const u = new URL(location.href); u.searchParams.set('v', v); location.replace(u.href);
    } catch (_) { }
  }
  try { const u = new URL(location.href); if (u.searchParams.has('v')) { u.searchParams.delete('v'); history.replaceState(history.state, '', u.href); } } catch (_) { }
  ask();
  document.addEventListener('visibilitychange', () => { if (document.hidden) away = Date.now(); else if (away && Date.now() - away > LONG) ask(true); });
  addEventListener('pageshow', e => { if (e.persisted && Date.now() - asked > LONG) ask(true); });
  return { at, ask, mine };
})();

/* עולם המראות · hall12 · gl.js · v2
   WebGL2 helpers: programs, textures, matrices. No dependencies. */
'use strict';
const GLX = (() => {
  function prog(gl, vs, fs, name) {
    const mk = (type, src) => {
      const s = gl.createShader(type);
      gl.shaderSource(s, '#version 300 es\nprecision highp float;\n' + src);
      gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS) && !gl.isContextLost())
        throw new Error('shader ' + name + ': ' + gl.getShaderInfoLog(s));
      return s;
    };
    const p = gl.createProgram();
    gl.attachShader(p, mk(gl.VERTEX_SHADER, vs));
    gl.attachShader(p, mk(gl.FRAGMENT_SHADER, fs));
    gl.bindAttribLocation(p, 0, 'aP');
    gl.bindAttribLocation(p, 1, 'aT');
    gl.linkProgram(p);
    if (!gl.getProgramParameter(p, gl.LINK_STATUS) && !gl.isContextLost())
      throw new Error('link ' + name + ': ' + gl.getProgramInfoLog(p));
    const u = {}, n = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS) || 0;
    for (let i = 0; i < n; i++) {
      const nm = gl.getActiveUniform(p, i).name;
      u[nm.replace('[0]', '')] = gl.getUniformLocation(p, nm);
    }
    return { p, u };
  }

  /* a heavy program is prepared on the side, so the page never freezes while it waits */
  function later(gl, vs, fs, name) {
    const x = gl.getExtension('KHR_parallel_shader_compile'), H = '#version 300 es\nprecision highp float;\n', mk = (t, s) => { const o = gl.createShader(t); gl.shaderSource(o, H + s); gl.compileShader(o); return o; };
    const p = gl.createProgram(), v = mk(gl.VERTEX_SHADER, vs), f = mk(gl.FRAGMENT_SHADER, fs), o = { p, u: null, bad: false };
    gl.attachShader(p, v); gl.attachShader(p, f); gl.bindAttribLocation(p, 0, 'aP'); gl.bindAttribLocation(p, 1, 'aT'); gl.linkProgram(p);
    o.ready = () => {
      if (o.u) return true; if (o.bad || gl.isContextLost() || (x && !gl.getProgramParameter(p, x.COMPLETION_STATUS_KHR))) return false;
      if (!gl.getProgramParameter(p, gl.LINK_STATUS)) { o.bad = true; throw new Error('shader ' + name + ': ' + (gl.getShaderInfoLog(f) || gl.getShaderInfoLog(v) || gl.getProgramInfoLog(p))); }
      const u = {}, n = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS) || 0; for (let i = 0; i < n; i++) { const nm = gl.getActiveUniform(p, i).name; u[nm.replace('[0]', '')] = gl.getUniformLocation(p, nm); } o.u = u; return true;
    };
    return o;
  }

  /* interleaved position(3) + texture(2) */
  function mesh(gl, data, idx) {
    const vao = gl.createVertexArray();
    gl.bindVertexArray(vao);
    const vb = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, vb);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(data), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 20, 0);
    gl.enableVertexAttribArray(1);
    gl.vertexAttribPointer(1, 2, gl.FLOAT, false, 20, 12);
    let n = data.length / 5, ib = null;
    if (idx) {
      ib = gl.createBuffer();
      gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, ib);
      gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(idx), gl.STATIC_DRAW);
      n = idx.length;
    }
    gl.bindVertexArray(null);
    return {
      draw(mode) {
        gl.bindVertexArray(vao);
        if (ib) gl.drawElements(mode === undefined ? gl.TRIANGLES : mode, n, gl.UNSIGNED_SHORT, 0);
        else gl.drawArrays(mode === undefined ? gl.TRIANGLES : mode, 0, n);
      }
    };
  }

  function tex(gl, o) {
    o = o || {};
    const t = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, t);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE,
      new Uint8Array(o.px || [228, 222, 210, 255]));
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    const w = o.repeat ? gl.REPEAT : gl.CLAMP_TO_EDGE;
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, w);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, o.repeatY ? gl.REPEAT : gl.CLAMP_TO_EDGE);
    return t;
  }

  let aniso;
  function upload(gl, t, src, o) {
    o = o || {};
    gl.bindTexture(gl.TEXTURE_2D, t);
    gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, !!o.alpha && !o.straight);
    gl.texImage2D(gl.TEXTURE_2D, 0, o.alpha ? gl.RGBA : gl.RGB8, o.alpha ? gl.RGBA : gl.RGB, gl.UNSIGNED_BYTE, src);
    gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);
    if (o.mip) { gl.generateMipmap(gl.TEXTURE_2D); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); }
    if (!o.live) {
      gl.generateMipmap(gl.TEXTURE_2D);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
      if (aniso === undefined) aniso = gl.getExtension('EXT_texture_filter_anisotropic') || null;
      if (aniso) gl.texParameterf(gl.TEXTURE_2D, aniso.TEXTURE_MAX_ANISOTROPY_EXT, 4);
    }
  }

  /* column-major 4x4 */
  const M = {
    persp(fy, a, n, f) {
      const t = 1 / Math.tan(fy / 2);
      return new Float32Array([t / a, 0, 0, 0, 0, t, 0, 0, 0, 0, (f + n) / (n - f), -1, 0, 0, 2 * f * n / (n - f), 0]);
    },
    mul(a, b) {
      const o = new Float32Array(16);
      for (let c = 0; c < 4; c++) for (let r = 0; r < 4; r++)
        o[c * 4 + r] = a[r] * b[c * 4] + a[4 + r] * b[c * 4 + 1] + a[8 + r] * b[c * 4 + 2] + a[12 + r] * b[c * 4 + 3];
      return o;
    },
    /* yaw 0 looks at -z and grows to the right; pitch grows upwards; roll in radians */
    view(p, yaw, pitch, roll) {
      const cy = Math.cos(yaw), sy = Math.sin(yaw), cp = Math.cos(pitch), sp = Math.sin(pitch);
      const f = [sy * cp, sp, -cy * cp];
      let r = [cy, 0, sy];
      let u = [r[1] * f[2] - r[2] * f[1], r[2] * f[0] - r[0] * f[2], r[0] * f[1] - r[1] * f[0]];
      if (roll) {
        const cr = Math.cos(roll), sr = Math.sin(roll);
        const r2 = [0, 1, 2].map(i => r[i] * cr + u[i] * sr), u2 = [0, 1, 2].map(i => u[i] * cr - r[i] * sr);
        r = r2; u = u2;
      }
      const d = (v) => -(v[0] * p[0] + v[1] * p[1] + v[2] * p[2]);
      return new Float32Array([r[0], u[0], -f[0], 0, r[1], u[1], -f[1], 0, r[2], u[2], -f[2], 0, d(r), d(u), -d(f), 1]);
    },
    project(m, x, y, z) {
      const w = m[3] * x + m[7] * y + m[11] * z + m[15];
      return [(m[0] * x + m[4] * y + m[8] * z + m[12]) / w, (m[1] * x + m[5] * y + m[9] * z + m[13]) / w, w];
    }
  };
  return { prog, later, mesh, tex, upload, M };
})();

/* עולם המראות · hall12 · shaders.js · v2
   What is not in the photograph: dust, stone crumbs, a veil, and the world on the whole screen. */
'use strict';
const SH = {};
SH.noise = `
float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
  return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float s=0.,a=.5;for(int i=0;i<4;i++){s+=a*vn(p);p=p*2.03+vec2(17.1,9.2);a*=.5;}return s;}
`;
SH.domeV = `in vec3 aP;in vec2 aT;out vec2 vS;void main(){vS=aP.xy;gl_Position=vec4(aP.xy,.99999,1.);}`;
SH.moteV = `in vec3 aP;in vec2 aT;uniform mat4 uVP;uniform float uT,uPx,uFlip;out float vA;
void main(){vec3 p=aP;float s=aT.x;
  p.y=mod(p.y-uT*(.025+.05*s),5.6)+.1;
  p.x+=sin(uT*.16+s*40.)*.35;p.z+=cos(uT*.13+s*57.)*.35;p.y*=uFlip;
  gl_Position=uVP*vec4(p,1.);
  vA=(.35+.65*pow(.5+.5*sin(uT*(.5+s)+s*60.),3.))*smoothstep(.35,1.1,length(p.xz));
  gl_PointSize=clamp(uPx*(.010+.018*aT.y)/gl_Position.w,1.,26.);}`;
SH.moteF = `in float vA;out vec4 o;uniform vec3 uC;uniform float uA;
void main(){float d=length(gl_PointCoord-.5)*2.;float a=exp(-d*d*5.)*vA*uA;o=vec4(uC*a,0.);}`;
SH.veilF = `in vec2 vS;out vec4 o;uniform vec3 uC;uniform float uA,uEdge;
void main(){float v=dot(vS,vS);float a=clamp(uA+uEdge*v,0.,1.);o=vec4(uC*a,a);}`;
/* a world on the whole screen. the film stands in the middle, upright, as it was filmed. on a wide screen the same world goes on to both sides
   in its own wide picture; until that picture is here, the edges of the film melt into their own light. nothing is ever repeated */
SH.wide = `
const float WID=3.1605;                                     /* a wide picture is this many film widths across */
/* w: where the water of this world begins, and how much it moves. t: the time. the water beside the film moves with it, and every lamp and star flickers for itself */
vec3 sides(sampler2D W,sampler2DArray S,float has,int i,vec2 q,vec2 w,float t){
  vec2 u=vec2(q.x/WID+.5,.5-q.y);
  float e=max(abs(q.x)-.40,0.),x=.5+sign(q.x)*(.40-.30*(1.-exp(-e*1.5)));vec3 b=vec3(0.);                     /* the soft light of the edge */
  if(has<.999){for(int k=0;k<5;k++){float y=float(k)-2.;b+=textureLod(S,vec3(clamp(vec2(x+y*.012,.5-q.y+y*.018),vec2(.01),vec2(.99)),float(i)),4.6).rgb;}b*=.2*mix(1.,.34,smoothstep(0.,1.5,e));}
  if(has<.001)return b;
  if(w.y>0.&&u.y>w.x){float z=(u.y-w.x)/(1.-w.x),f=smoothstep(0.,.10,z)*w.y;u.x+=sin(u.y*mix(520.,150.,z)+t*2.1+sin(u.x*24.+t*.7)*1.8)*.0026*(.35+z)*f;u.y+=(sin(u.x*62.+t*1.2+u.y*70.)+sin(u.x*113.-t*1.7+u.y*40.)*.6)*.0036*z*f;}
  u=clamp(u,vec2(.001),vec2(.999));vec3 c=texture(W,u).rgb,m=textureLod(W,u,4.6).rgb;float l=max(c.r,max(c.g,c.b))-max(m.r,max(m.g,m.b)),ph=u.x*61.+u.y*43.+sin(u.x*23.+u.y*31.)*2.6;
  c*=1.+smoothstep(.10,.42,l)*(.13*sin(t*1.9+ph)+.08*sin(t*4.3+ph*1.7));                                       /* only what is small and bright: a lamp, a star, a spark. never the sky */
  return mix(b,c,has);
}`;
SH.coverF = `
precision highp sampler2DArray;
in vec2 vS;out vec4 o;uniform sampler2D uTex,uWide;uniform sampler2DArray uRoo;uniform float uA,uZoom,uSAsp,uTAsp,uDim,uHasWide,uI,uFit,uT;uniform vec2 uWat;uniform vec2 uPan;uniform vec3 uCol;
${SH.wide}
void main(){
  float w=uSAsp/uTAsp,fit=uFit;                                          /* the screen, in film widths */
  vec2 q=vec2(vS.x*.5*max(w,1.)/fit*(w<1.?w:1.),vS.y*.5/fit)/uZoom+uPan;
  float f=.10,a=w>1.02?smoothstep(.5,.5-f,abs(q.x)):1.;vec3 c=texture(uTex,clamp(vec2(q.x+.5,.5-q.y),vec2(.002),vec2(.998))).rgb;
  if(a<.999)c=mix(sides(uWide,uRoo,uHasWide,int(uI+.5),q,uWat,uT),c,a);
  /* the words stand in the middle: there it is quiet, and to the sides the world keeps its light */
  float dm=mix(uDim,min(1.,uDim*1.72),smoothstep(.55,1.25,abs(q.x)));o=vec4(c*dm*uA,uA);}`;

/* a filmed frame of the hall, laid exactly over the hall */
SH.plateF = `in vec2 vS;out vec4 o;uniform sampler2D uTex;uniform float uA,uDim,uZone;uniform vec2 uS;uniform vec4 uCrop;
void main(){vec2 q=vS*.5*uS+.5;q.y=1.-q.y;vec3 c=texture(uTex,clamp((q-uCrop.xy)/uCrop.zw,vec2(.001),vec2(.999))).rgb;vec2 v=vS*.5;c*=1.-.10*dot(v,v)*(1.-uZone);
/* of the ceiling only the lamp is film: the dome around it is the hall itself, and stands still */
float a=uA;if(uZone>.5)a*=1.-smoothstep(.86,1.,length((q-vec2(.505,.545))/vec2(.215,.345)));o=vec4(c*uDim*a,a);}`;

/* עולם המראות · hall12 · stage.js · v4
   The palace. A round wall of twelve photographed arches, a real dome of photographed glass, a ring of light under it,
   and a glass floor: every door that is closed above stands open below, and its world is seen through it.
   Nothing here is drawn: stone, gold, glass, floor and lamp are photographs, the animals and the worlds are films. */
'use strict';
/* where a point of the picture of now was in the picture of a moment ago. s: its place on the screen. z: how it stands off the wall, as stageF writes it */
SH.wasF = `uniform vec4 uLo,uEy1,uOl;uniform vec3 uFl,uRi,uE0,uO;uniform vec2 uJi,uAf,uLt;uniform mat3 uM;
vec2 was(vec2 s,float z){vec3 r=vec3((s.x-.5)*uAf.x/uAf.y,(uEy1.x-1.+s.y)/uAf.y,1.);vec2 dw=vec2(dot(uRi,r),dot(uFl,r));float A=max(dot(dw,dw),1e-6),B=dot(uE0.xz,dw),C=dot(uE0.xz,uE0.xz)-uEy1.w*uEy1.w,tw=max((-B+sqrt(max(B*B-A*C,0.)))/A,.3);z=(z-.50196)/.498;if(abs(z)<.006)z=0.;
  vec3 v=uM*r+uO*max(1./tw+z*abs(z),0.);return v.z<.01?vec2(-9.):vec2(v.x/v.z*uEy1.z/uAf.x+.5,1.-uEy1.y+v.y/v.z*uEy1.z);}`;
Object.assign(SH, {
  stageV: `in vec3 aP;in vec2 aT;out vec2 vS;uniform vec2 uJi;void main(){vS=vec2(aP.x*.5,-aP.y*.5)+.5+uJi;gl_Position=vec4(aP.xy,0.,1.);}`,
  stageF: `
precision highp sampler2DArray;
in vec2 vS;out vec4 o;
uniform sampler2D uWall,uDome,uOcu,uVein,uSky,uA,uW,uLamp,uLady,uCol,uAll,uWide,uCau;uniform float uHasWide;uniform vec2 uWat;
uniform vec4 uAir;                                                   /* the wind: how strong, where the lamp has swung to (right, forward), how strong in the dome */
uniform vec4 uEy[12],uBr[12];uniform float uBl[12];
uniform vec4 uTc;uniform vec3 uTk;                                  /* the light of the finger: where it meets the hall, how strong, its colour */                          /* the eyes of every animal, and how closed they are */uniform sampler2DArray uSto,uAni,uRoo;
uniform vec3 uCam;            /* where the eye is: right, up, forward. the floor is 0, the middle of the hall is 0 */
uniform vec3 uLens;           /* focal length in screen heights, the horizon, how far the head is lifted */
uniform vec4 uGeo;            /* radius, height of the wall picture, half width of a door, top of a door */
uniform vec4 uTop;            /* where the dome springs, how high it is, radius of the oculus, plane of the doors */
uniform float uAsp,uYaw,uYaw0,uN0,uT,uLight,uPx,uDim;
uniform vec3 uC2,uCa[12];uniform vec4 uLit[12];                     /* glow, path on, how far its light has run, how far the animal is out */
uniform vec4 uQ;uniform float uTd,uAlive,uMir,uMe,uFilm,uOpen,uCrack,uHaze,uHasW,uIdle,uK,uLive;uniform vec2 uPan;uniform vec3 uWin;uniform vec4 uFace;
uniform vec4 uHer,uL;uniform vec2 uSw;uniform vec2 uLook;uniform vec4 uStep[5];uniform vec3 uPa[12];uniform vec2 uCo[12];   /* her; the lamp; her steps; from her feet to every door */
${SH.noise}
${SH.wide}
const float PA=.5625,TAU=6.2831853,SECT=.52359878;
uniform float uZo;float gZ=22.,gW=22.,gD=0.;                          /* how deep the picture is at this point: only a hall in motion asks */
float gFP;                                                           /* how much one screen pixel covers, a metre away */
int door(float n){return int(mod(uN0+n+24.,12.)+.5)%12;}
float jag(float y){return (vn(vec2(y*7.,3.))-.5)*.085+(vn(vec2(y*23.,9.))-.5)*.036+(vn(vec2(y*71.,1.))-.5)*.012;}
float rnd(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
/* a door is 3.5 m of film wide: from the place on the door to the place in the picture */
vec2 film(float x,float y){return vec2(x/3.5+.5,.055+(uGeo.w-y)/3.5*PA);}

vec4 wallT(float th,float y,float fp,float graze,out float n){
  n=floor(th/SECT+.5);float u=th/SECT-n+.5;if(mod(n+uN0+24.,2.)>.5)u=1.-u;
  return textureGrad(uWall,vec2(clamp(u,.0012,.9988),1.-y/uGeo.y),vec2(fp*.72/graze/(uGeo.x*SECT),0.),vec2(0.,fp*.72/uGeo.y));
}
vec3 wand(vec3 c,vec3 p){if(uTc.w<.004)return c;vec3 q=p-uTc.xyz;float d=dot(q,q),k=uTc.w*(.75*exp(-d*.42)+.60*exp(-d*3.2));return c+c*uTk*k*1.5+uTk*k*.055;}
/* the light of the glass wanders on the stone, like the light of water on the wall beside it. two webs of light, each going its own way */
float shim(float th,float y){float t=uT*.026;th=(th+uYaw0)/TAU;float a=textureLod(uCau,vec2(th*14.+t,y*.214-t*1.4),2.).r,b=textureLod(uCau,vec2(th*19.-t*.9+.37,y*.291-t*.8+.2),2.).r;return min(a,b)*2.4+a*b*1.6;}
/* the crystals throw small spots of light on the walls. when the lamp swings, all of them slide. n: where on the ring, right and forward */
vec3 spots(float th,float y,vec2 n){vec2 q=textureLod(uCau,vec2((th+uYaw0)/TAU*10.+dot(uAir.yz,vec2(n.y,-n.x))*.55+uT*.0024,y*.153+dot(uAir.yz,n)*.38),0.).gb;return vec3(q.x,(q.x+q.y)*.47,q.y*.86);}
/* nothing that lives stands quite still: a breath, a small turn of the head. uBr: the breath, the turn, where the light lies on the polished stone */
vec2 breath(vec2 t,int i){vec2 q=(t-vec2(.5,.47))*vec2(1.,1.7778);float b=max(0.,1.-dot(q,q)*2.6);b*=b;vec4 B=uBr[i];return t-(q*vec2(1.,.5625)*B.x+B.yz)*b;}
/* the lids: the brow slides over the eye, and back */
vec2 lids(vec2 t,int i){float k=uBl[i];if(k<.004)return t;vec4 e=uEy[i];if(e.x+e.z<.01)return t;
  /* a lid as a face has it: the brow stays where it is, the skin between the brow and the lashes grows down over the eye, in the shape of an almond */
  for(int n=0;n<2;n++){float w=e.w,dx=(t.x-(n==0?e.x:e.z))/(.054*w),a=1.-dx*dx;if(a<=0.)continue;float yu=e.y-.0172*w*a,yl=e.y+.0158*w*a,yb=e.y-.0305*w,y1=mix(yu,yl,k);if(t.y>yb&&t.y<y1){t.y=yb+(t.y-yb)*(yu-yb)/(y1-yb);break;}}
  return t;}
vec3 stone(vec2 t,int i,bool me,float lod){
  vec4 L=uLit[i];vec3 a=textureLod(uSto,vec3(t,float(i)),max(lod-1.,0.)).rgb;float k=0.;
  if(L.w>.002){vec2 q=(t-vec2(.5,.46))*vec2(1.,1.7778);float fld=length(q)/.68+(.5-fbm(t*vec2(1.,1.7778)*8.))*.6;k=smoothstep(0.,.20,L.w*2.35-fld-.02);
    a=mix(a,textureLod(uAni,vec3(t,float(i)),lod).rgb,k);a+=mix(uCa[i],vec3(1.,.93,.8),.45)*k*(1.-k)*4.*(.25+.9*step(.80,vn(t*vec2(380.,676.))));}
  if(me&&uFilm>.002){vec2 q=(t-uFace.xy)*vec2(1.,1.7778);float b=exp(-dot(q,q)/(uFace.z*uFace.z));a=mix(a,textureLod(uA,clamp(t-uLook*b,vec2(.003),vec2(.997)),0.).rgb,uFilm);}
  return a;
}
vec3 light(vec3 c,vec2 t,vec3 col,float g){float low=exp(-(1.-t.y)*3.4);float y=dot(c,vec3(.3,.5,.2));c=max(mix(vec3(y),c,1.15),0.);c=mix(c,c*c*(3.-2.*c),.34);return c*(1.08+.16*g)+c*col*low*.55*g+mix(col,vec3(1.,.95,.86),.7)*exp(-(1.-t.y)*46.)*.55;}
/* the world behind. it stands in the doorway, and as she walks it only grows, until it is the whole screen. on a wide screen it goes on to both sides */
vec3 world(vec2 at){
  float w=uAsp/PA;vec2 q=vec2((at.x-.5)*w,uWin.x-at.y)/uWin.y+uPan*uK;
  float a=w>1.02?smoothstep(.5,.40,abs(q.x)):1.;vec2 z=vec2(q.x+.5,.5-q.y),far=max(abs(z-.5)-.5,0.);vec3 c=textureLod(uW,clamp(1.-abs(1.-mod(z+2.,2.)),vec2(.002),vec2(.998)),0.).rgb*uHasW/(1.+dot(far,far)*9.);   /* beside the picture the place goes on as its own mirror image: never a stretched edge */
  if(a<.999)c=mix(sides(uWide,uRoo,uHasWide,int(uMe+.5),q,uWat,uT),c,a);
  vec2 o2=(q+vec2(0.,.05))*vec2(1.,1.78);float r=length(o2),an=atan(o2.y,o2.x),ry=.5+.5*sin(an*17.+sin(an*5.)*2.3);ry=mix(.5,1.,ry*ry);
  vec3 l=mix(uC2,vec3(1.,.95,.86),.62);
  return c;
}
/* what stands in an arch: closed, breaking, or open */
vec3 inArch(vec3 e,vec3 d,float n,float fp){
  float a=n*SECT,ca=cos(a),sa=sin(a);vec3 E=vec3(e.x*ca-e.z*sa,e.y,e.z*ca+e.x*sa),V=vec3(d.x*ca-d.z*sa,d.y,d.z*ca+d.x*sa);
  int i=door(n);bool me=door(n)==int(uMe+.5);vec3 col=uCa[i];float Z=uTop.w,hw=1.75,lod=max(0.,log2(max(1.,164.*fp))-.45),g=uLit[i].x;if(V.z<.02)V.z=.02;
  if(me&&uOpen>.003){
    float al=uOpen*1.60,cc=cos(al),ss=sin(al);
    for(int sd=0;sd<2;sd++){                                                  /* two halves on their hinges, they fall inwards */
      float m=sd==0?1.:-1.,ex=E.x*m+hw,dx=V.x*m,ez=Z-E.z;                       /* hinge at x=0,z=0; the leaf points to +x when closed */
      float den=dx*ss-V.z*cc;if(abs(den)<1e-5)continue;float tt=-(ex*ss+ez*cc)/den;if(tt<0.)continue;
      float hx=ex+dx*tt,hz=V.z*tt-ez,u=hx*cc+hz*ss,yy=E.y+V.y*tt;if(u<0.||u>hw*1.1||yy<0.)continue;
      float dum;float sh=1.-wallT(asin(clamp((u-hw)/uGeo.x,-1.,1.)),yy,fp,1.,dum).a;if(sh<.5||yy>uGeo.w+.05)continue;
      vec2 q=film((u-hw)*m,yy);float fx=u/(2.*hw),jj=.5+jag(q.y)*m;if(fx>jj-.004-.01*uOpen)continue;
      float ed=exp(-(jj-.004-fx)*60.);
      return light(stone(q,i,true,lod),q,col,1.)*mix(1.,.40,uOpen)+mix(col,vec3(1.,.95,.84),.6)*ed*(.5+.7*uHaze);
    }
    return world(vS);
  }
  float t=(Z-E.z)/V.z;vec3 p=E+V*t;if(abs(p.x)>1.72){float k=clamp((abs(p.x)-1.72)*2.4,0.,1.);return mix(vec3(.20,.17,.14),vec3(.60,.55,.48),k)*(.55+.45*smoothstep(0.,1.5,p.y))+col*.10*g;}vec2 q=film(p.x,p.y);vec3 c=light(stone(lids(breath(q,i),i),i,me,lod),q,col,g);
  {float w=(q.x-.5)*1.5+(q.y-.45)*.55-uBr[i].w;w=max(0.,1.-w*w*4.);c*=1.+.30*w*w*min(1.,(c.r+c.g+c.b)*.8);}
  float dep=abs(p.x)-uGeo.z;c*=1.-.45*exp(min(dep,0.)*9.)-.30*exp(-max(uGeo.w-p.y,0.)*3.)*smoothstep(.0,1.6,abs(p.x));     /* the door stands a little inside the stone */
  if(me&&uCrack>0.){float jx=p.x/(2.*hw)-jag(q.y),up=smoothstep(0.,.10,uCrack*1.35-(1.-q.y));
    c*=1.-.55*exp(-abs(jx)*70.)*up*(1.-uCrack*.6);
    c+=(uC2*.45+vec3(.75,.70,.60))*exp(-abs(jx)*mix(420.,120.,uCrack))*up*(1.2+1.4*uCrack)+(uC2*.7+.25)*exp(-abs(jx)*mix(40.,9.,uCrack))*up*uCrack*.75;}
  return c;
}
/* a ray on the wall. mode 0: seen by the eye. 1: seen through the floor, where every door is open. 2: seen in the mirrors. alpha 0 where there is only sky */
vec4 onWall(vec3 e,vec3 d,float t,int mode,float t0){
  float A=dot(d.xz,d.xz);vec3 p=e+d*t;float fp=gFP*(t+t0)*(mode==2?1.:length(d)),graze=max(abs(dot(normalize(p.xz),d.xz/sqrt(A))),.06),th=atan(p.x,p.z),n;
  vec4 w=wallT(th,p.y,fp,graze,n);vec3 c=w.rgb;float wy=dot(c,vec3(.3,.5,.2)),ws=smoothstep(.22,.48,(c.r-c.b)/max(c.r,.05));c=max(mix(vec3(wy),c,mix(.80,1.30,ws)),0.);c=mix(c,c*c*(3.-2.*c),.46)*mix(vec3(1.10,1.10,1.10),vec3(1.14,1.08,1.),ws);int i=door(n);vec4 L=uLit[i];bool me=i==int(uMe+.5);
  float ax=abs(sin(th-n*SECT)*uGeo.x),dd=length(max(vec2(ax-uGeo.z,p.y-uGeo.w+.9),0.));
  {float sm=(abs(th/SECT-n)-.5)*SECT*uGeo.x;c*=1.-.46*exp(-sm*sm*1.9)*step(p.y,uGeo.y*.83);}
  c*=1.+uCa[i]*L.x*exp(-dd*1.5)*.55;                                          /* the colour of an awake door lies on its arch */
  if(me)c+=c*(uC2*.7+.4)*uOpen*uHaze*exp(-dd*.9)*1.1;
  float sh=0.;vec3 sp=vec3(0.);if(mode==0&&uQ.w>.5){sh=shim(th,p.y);sp=spots(th,p.y,p.xz/uGeo.x)*(.35+.9*sh+.45*uAir.x);c*=.985+sh*(.085+.20*exp(-p.y*.38))*(1.+.8*uAir.x);c+=c*sp*.46+sp*.030;}
  if(mode==0)c=wand(c,p);
  if(w.a>.996)return vec4(mode==1?c*.66:c,1.);
  if(p.y>uGeo.w+1.)return vec4(c,w.a);
  vec3 b;
  if(mode==0){b=inArch(e,d,n,fp);if(!(me&&uOpen>.003)){vec3 b0=b*(.985+sh*.13*(1.+.7*uAir.x)+sp*.30);b=mix(b0,wand(b0,p),.52);}}
  else{float a=n*SECT,ca=cos(a),sa=sin(a),ez=e.z*ca+e.x*sa,vz=max(d.z*ca+d.x*sa,.02),tt=(uTop.w-ez)/vz,x=(e.x*ca-e.z*sa)+(d.x*ca-d.z*sa)*tt,y=e.y+d.y*tt;
    if(me&&uOpen>.35){vec2 q=vec2(x/3.5+.5,film(x,y).y);b=textureLod(uRoo,vec3(clamp(q,vec2(.002),vec2(.998)),float(i)),max(0.,log2(max(1.,123.*fp))-.4)).rgb;if(me&&uLive>.01)b=mix(b,textureLod(uW,clamp(q,vec2(.002),vec2(.998)),0.).rgb,uLive);
      b*=mix(1.45,1.7,L.x)*(1.-.5*exp(-max(uGeo.z-abs(x),0.)*8.));b*=.9+uHaze;}
    else{vec2 q=film(x,y);if(mode==1)q=breath(q,i);b=light(stone(clamp(q,vec2(.002),vec2(.998)),i,me,max(0.,log2(max(1.,164.*fp))-.3)),q,uCa[i],L.x);}}
  if(mode==1){c*=.66;b*=1.5;}                                                  /* in the glass the doors glow and the stone is quiet */
  return vec4(c+b*(1.-w.a),1.);
}
/* the paths of light: from her feet, wherever she stands, to all twelve doors. cov is how much of the glass they cover */
vec3 paths(vec2 G,float pg,float mb,bool fine,out float cov){
  vec3 c=vec3(0.);cov=0.;vec2 g=G-uHer.xy;float gl=max(length(g),1e-3);vec2 u=g/gl;float bh=dot(uHer.xy,u);vec2 w0=uHer.xy+u*(-bh+sqrt(max(bh*bh-dot(uHer.xy,uHer.xy)+uGeo.x*uGeo.x,0.)));
  float k0=floor(atan(w0.x,w0.y)/SECT)+uN0+24.;
  for(int j=0;j<2;j++){int i=int(mod(k0+float(j),12.)+.5)%12;vec3 q=uPa[i];float z=dot(g,q.xy);if(z<.02||z>q.z)continue;float xx=g.x*q.y-g.y*q.x,ax=abs(xx);
    vec3 pc=uCa[i],pv=pow(pc,vec3(1.2))*1.15;vec4 lt=uLit[i];float fr=lt.z*q.z/uGeo.x;
    float w=mix(.17,.28,smoothstep(0.,2.2,z))*mix(.60,1.,smoothstep(0.,.03,1.-dot(q.xy,vec2(sin(uYaw),cos(uYaw))))),fd=smoothstep(.02,.35,z),cv=smoothstep(w+pg,w-pg,ax)*fd;
    float run=smoothstep(fr+.3,fr-1.6,z)*lt.y,head=exp(-pow((z-fr)*1.1,2.))*lt.y*step(lt.z,uGeo.x+.4),lv=uIdle*(.92+.16*sin(z*1.1-uT*1.3+float(i)*2.1));lv=mix(lv,1.22,run)+head*.8;
    cov=max(cov,cv*min(lv,1.));
    if(!fine){c+=(pv*.9+.12)*cv*lv;continue;}
    {float fl=textureLod(uCau,vec2(z*.105-uT*.120+float(i)*.37,xx*.55+float(i)*.21),max(0.,log2(max(1.,pg*30.)))).r,wv=fract(z*.085-uT*.145+float(i)*.29)-.5;lv*=.86+.62*fl+.42*exp(-wv*wv*60.)*(1.+.5*uAir.x);}
    float ed=exp(-pow((ax-w)/(.022+pg*1.2),2.))*fd,core=exp(-pow(xx/(w*.62),2.))*fd;cv=smoothstep(w+pg+.015,w-pg-.075,ax)*fd;
    c+=(mix(pv,vec3(1.),.16+.12*run)*core*.62+mix(pv,vec3(1.),.30)*cv*.56)*lv*mb+mix(pc,vec3(1.),.55)*ed*lv*.30+pv*exp(-max(ax-w,0.)*3.4)*lv*.20*smoothstep(.1,1.2,z);}
  return c;
}
/* the lamp, a double ring of crystal: the same photograph for the eye, for the floor and for the mirrors */
vec4 lamp(vec3 e,vec3 d,float tmax){
  vec3 L=vec3(uSw.x,uL.x+dot(uSw,uSw)*.10,uSw.y),v=L-e;float D=length(v);vec3 n=v/D;float dn=dot(d,n);if(dn<1e-3||uL.z<.004)return vec4(0.);float t=D/dn;if(t>tmax)return vec4(0.);
  vec3 p=e+d*t-L,r=normalize(vec3(n.z,0.,-n.x)+vec3(1e-5,0.,0.)),u=cross(n,r);float el=clamp(abs(n.y)/.37,.28,2.7);
  vec2 q=vec2(dot(p,r)/uL.y+.5,.48-dot(p,u)/(uL.y*.5625*el));if(q.x<.02||q.x>.98||q.y<.02||q.y>.98)return vec4(0.);
  vec3 c=textureLod(uLamp,q,log2(max(1.,1400./uL.y*gFP*t*length(d)))).rgb;float l=max(c.r,max(c.g,c.b)),a=smoothstep(.02,.34,l)*smoothstep(.02,.16,q.y);
  {vec2 zz=q*vec2(150.,84.),z=floor(zz),zf=fract(zz)-.5;float h=rnd(z);c*=1.12+1.15*exp(-dot(zf,zf)*9.)*smoothstep(.45,.8,l)*pow(.5+.5*sin(uT*(1.6+2.8*h)+h*50.),6.)*(1.+.8*uAir.x);}return vec4(c*a,a*.86)*uL.z;
}
/* she, small, in the mirrors */
vec4 lady(vec3 e,vec3 d){
  vec2 v=uHer.xy-e.xz;float D=length(v);if(D<.05||uHer.z<.01)return vec4(0.);vec2 n=v/D;float dn=dot(d.xz,n);if(dn<1e-3)return vec4(0.);float t=D/dn;vec3 p=e+d*t;float y=p.y/1.76+.043,x=dot(p.xz-uHer.xy,vec2(n.y,-n.x))/(1.76*uHer.w)+.5;
  if(y<0.||y>1.||x<0.||x>1.)return vec4(0.);vec3 c=textureLod(uLady,vec2(clamp(x,.01,.99)*.5,1.-y),2.6).rgb;float a=textureLod(uLady,vec2(clamp(x,.01,.99)*.5+.5,1.-y),2.6).g*uHer.z,l=dot(c,vec3(.3,.5,.2));return vec4(vec3(.86,.89,1.)*l*1.25*a,a);
}
/* the dome of mirrors: every pane between the golden ribs is a flat mirror of its own, tilted like the glass it sits in.
   it gives back the hall, the twelve animals, the paths and her, broken into hundreds of pieces, over the stars */
vec4 mirror(vec3 p,vec3 r,float t0){
  float A=dot(r.xz,r.xz),B=dot(p.xz,r.xz),C=dot(p.xz,p.xz)-uGeo.x*uGeo.x,t=(-B+sqrt(max(B*B-A*C,0.)))/max(A,1e-6);vec3 c;
  if(r.y<0.&&-p.y/r.y<t){t=-p.y/r.y;vec2 G=p.xz+r.xz*t;float cov,k=length(G)/uGeo.x;c=mix(vec3(.050,.085,.180),vec3(.16,.17,.21),k*k);vec3 q=paths(G,gFP*(t+t0),1.,false,cov);c=c*(1.-cov*.6)+q*1.15;vec2 h=G-uHer.xy;c+=vec3(1.,.95,.86)*exp(-dot(h,h)*1.6)*.7;
    vec4 w=lady(p,r);c=c*(1.-w.a)+w.rgb;}
  else{vec3 q=p+r*t;if(q.y>=uGeo.y*.955)return vec4(0.);c=onWall(p,r,t,2,t0).rgb;}
  vec4 l=lamp(p,r,t);return vec4(c*(1.-l.a)+l.rgb,1.);
}
/* eye: seen by the eye itself. what is written with it is built only once, so a small machine is ready in half the time */
vec3 dome(vec3 e,vec3 d,float t0,bool eye){
  float R=uGeo.x,k=R/uTop.y;vec3 a=vec3(e.x,(e.y-uTop.x)*k,e.z),b=vec3(d.x,d.y*k,d.z);
  float A=dot(b,b),B=dot(a,b),C=dot(a,a)-R*R,t=(-B+sqrt(max(B*B-A*C,0.)))/A;vec3 p=a+b*t;
  if(eye)gD=t;float r=length(p.xz),yo=uTop.x+uTop.y*sqrt(1.-uTop.z*uTop.z/(R*R)),ld=length(d),fp=gFP*(t+t0)*ld;
  float ph=asin(clamp(p.y/R,0.,1.)),pm=acos(uTop.z*1.02/R),th=atan(p.x,p.z),n=floor(th/SECT+.5),u=th/SECT-n+.5,v=ph/pm;
  vec3 c=textureGrad(uDome,vec2(u,1.-v),vec2(fp*.7/max(r*SECT,.3),0.),vec2(0.,fp*.9/(R*pm))).rgb;
  float gold=smoothstep(.00,.10,c.r-c.b+.04),up=1.05+.22*vn(vec2(th*40.,ph*70.)+uTd*.35)*smoothstep(.42,.8,max(c.r,c.b));c*=up;
  /* every pane is a small round mirror hung in the glass, and each is turned to one of the animals, or to her: from wherever you stand
     the faces look back at you. they wake and fade slowly, so there are always stars between them */
  if(eye&&v<1.02&&gold<.99&&uMir>.01){
    vec2 id=vec2(clamp(floor((u-.08)/.21),0.,3.),clamp(floor(v*6.),0.,5.));float dn=float(door(n)),s1=rnd(id+vec2(dn*7.,3.)),s2=rnd(id*3.1+vec2(1.,dn*5.)),s3=rnd(id*1.7+vec2(dn*2.3,9.));
    float on=smoothstep(-.35,.25,sin(uTd*.16+s1*TAU)+.30);
    if(on>.01){float tc=(n-.5+.08+.21*(id.x+.5))*SECT,pc=(id.y+.5)/6.*pm;vec3 Cs=vec3(cos(pc)*sin(tc),sin(pc),cos(pc)*cos(tc))*R,Cr=vec3(Cs.x,uTop.x+Cs.y/k,Cs.z),pr=vec3(p.x,uTop.x+p.y/k,p.z);
      float td=(n+6.+floor(s2*5.)-2.)*SECT;vec3 tg=s3<.16?vec3(uHer.x,.9,uHer.y):vec3(sin(td)*R,2.75,cos(td)*R);
      vec3 to=normalize(tg-Cr),ey=normalize(e-Cr);ey.y=-abs(ey.y);vec3 N=normalize(to+ey);vec3 off=pr-Cr;off-=N*dot(off,N);
      N=normalize(N+off*mix(.070,.105,s2)+vec3(sin(uTd*.62+s1*TAU*2.),.4*sin(uTd*.5+s3*TAU),cos(uTd*.53+s2*TAU*2.))*(.012+.022*uAir.w));vec3 dr=d/ld;vec4 mm=mirror(pr+N*.02,reflect(dr,N),(t+t0)*ld);
      vec2 cu=fract(vec2((u-.08)/.21,v*6.));float rim=smoothstep(.0,.10,min(min(cu.x,1.-cu.x),min(cu.y,1.-cu.y)));
      vec3 m=mm.rgb*vec3(.86,.93,1.06)*mix(.55,1.,rim);c=mix(c,mix(c*(1.-.80*mm.a)+m*.94,c,gold),on*uMir);c+=vec3(.55,.70,1.)*(1.-rim)*.10*on*(1.-gold);}}
  if(d.y>0.){float t2=(yo-e.y)/d.y;vec2 q=(e+d*t2).xz;float rr=length(q)/uTop.z;if(rr<1.16){vec2 w=q/uTop.z*.448;float f2=gFP*(t2+t0)*ld/uTop.z*.448;
    vec3 k3=textureGrad(uOcu,w+.5,vec2(f2*.7,0.),vec2(0.,f2*1.2)).rgb;k3=k3*.90+vec3(1.,.93,.80)*.10*smoothstep(.62,.3,rr);c=mix(c,k3,smoothstep(1.005,.992,rr));}
    c+=vec3(1.,.90,.70)*.16*exp(-max(rr-.9,0.)*2.2);}
  return c;
}
/* twelve columns, round: each is the photographed column, and it turns the same side to every eye */
vec4 column(vec3 e,vec3 d,inout float tw,float t0,bool eye){
  if(e.y+d.y*tw>uGeo.y*1.35)return vec4(0.);
  float dl=length(d.xz);vec2 f=d.xz/dl;float best=tw,X=0.;vec2 Cb=vec2(0.);
  float bb=dot(e.xz,f),rc=uGeo.x-.5;vec2 hc=e.xz+f*(-bb+sqrt(max(bb*bb-dot(e.xz,e.xz)+rc*rc,0.)));float tg=(f.x*hc.y-f.y*hc.x)/rc,k0=floor(atan(hc.x,hc.y)/SECT)+24.,sd0=tg>0.?-1.:1.;int nn=abs(tg)>.86?3:abs(tg)>.05?2:1;
  for(int j=0;j<3;j++){if(j>=nn)break;vec2 C=uCo[int(mod(k0+(j==0?0.:j==1?sd0:-sd0),12.)+.5)%12],v=C-e.xz;float x=v.x*f.y-v.y*f.x;if(abs(x)>.921)continue;float al=dot(v,f),t=al/dl,y=e.y+d.y*t,ay=1.-y/uGeo.y,ww=ay>.945?.68:ay>.905?.62:ay>.292?.46:ay>.183?.92:.80;
    if(al>.3&&abs(x)<ww&&t<best&&y>0.&&ay>.022){best=t;X=x;Cb=C;}}
  if(best>=tw)return vec4(0.);
  float y=e.y+d.y*best,fp=gFP*(best+t0)*length(d);vec2 q=vec2(.5-X/(.92*112./97.)*.5,1.-y/uGeo.y);vec4 c=textureGrad(uCol,q,vec2(fp*.72/2.1,0.),vec2(0.,fp*.72/uGeo.y));
  float wy=dot(c.rgb,vec3(.3,.5,.2)),ws=smoothstep(.22,.48,(c.r-c.b)/max(c.r,.05));c.rgb=max(mix(vec3(wy),c.rgb,mix(.80,1.30,ws)),0.);c.rgb=mix(c.rgb,c.rgb*c.rgb*(3.-2.*c.rgb),.46)*mix(vec3(1.10),vec3(1.14,1.08,1.),ws);
  float nx=clamp(X/.46,-1.,1.),nz=sqrt(1.-nx*nx);vec2 N=-f*nz-vec2(f.y,-f.x)*nx,In=-normalize(Cb);{float rd=smoothstep(.185,.200,1.-y/uGeo.y)*smoothstep(.945,.935,1.-y/uGeo.y);c.rgb*=mix(1.,.50+.66*clamp(dot(N,In)*.6+.5,0.,1.)-.18*nx*nx,.9*rd);}
  /* the two doors beside it lay their colours on it */
  float a=atan(Cb.x,Cb.y)/SECT;vec2 rt=vec2(-In.y,In.x);float sd=dot(N,rt);int i0=door(floor(a)),i1=door(floor(a)+1.);c.rgb+=c.rgb*(uCa[i0]*uLit[i0].x*max(-sd,0.)+uCa[i1]*uLit[i1].x*max(sd,0.))*.8*exp(-max(y-3.,0.)*.5);
  if(eye&&uQ.w>.5){float at=atan(Cb.x,Cb.y)+X*.085;c.rgb*=.985+shim(at,y)*(.085+.20*exp(-y*.38))*(1.+.8*uAir.x);vec3 sp=spots(at,y,Cb/uGeo.x)*(.70+.45*uAir.x);c.rgb+=c.rgb*sp*.46;c.rgb=wand(c.rgb,e+d*best);}
  c.rgb*=c.a;tw=best;return c;
}
/* a ray of the eye, or of the floor: the wall, the dome over it, the lamp before them */
vec3 look(vec3 e,vec3 d,bool below,float t0){
  float A=dot(d.xz,d.xz),B=dot(e.xz,d.xz),C=dot(e.xz,e.xz)-uGeo.x*uGeo.x,t=(-B+sqrt(max(B*B-A*C,0.)))/max(A,1e-6);vec3 c;
  float wa=0.;c=vec3(0.);if(e.y+d.y*t<uGeo.y){vec4 w=onWall(e,d,t,below?1:0,t0);c=w.rgb;wa=w.a;}if(wa<.996)c+=dome(e,d,t0,!below)*(1.-wa);
  if(!below)gZ=wa<.5&&gD>0.?gD:t;float tc=t;vec4 k=vec4(0.);if(uQ.z>.5)k=column(e,d,tc,t0,!below);if(!below&&k.a>.5)gZ=tc;if(k.a>.004)c=c*(1.-k.a)+k.rgb;else tc=t;
  if(!below&&uZo>.5)return c;vec4 l=lamp(e,d,tc);return c*(1.-l.a)+l.rgb;
}
/* what is under the glass: twelve worlds, each under its own door, standing in a sea of night clouds far below */
vec3 worldAt(int i,vec2 q,float lod){
  vec3 a=textureLod(uRoo,vec3(q,float(i)),lod).rgb;
  if(uAlive>.004){vec2 c=vec2(float(i%4),float(i/4));q=clamp(q,vec2(.008,.005),vec2(.992,.995));a=mix(a,textureLod(uAll,(c+q)/vec2(4.,3.),max(lod-.4,0.)).rgb,uAlive);}
  if(i==int(uMe+.5)&&uLive>.01)a=mix(a,textureLod(uW,q,0.).rgb,uLive);
  return a;
}
vec3 under(vec3 g,vec3 d,float t0){
  float A=dot(d.xz,d.xz),B=dot(g.xz,d.xz),R=uGeo.x+1.6,C=dot(g.xz,g.xz)-R*R,t=(-B+sqrt(max(B*B-A*C,0.)))/max(A,1e-6),ld=length(d),deep=11.5,tp=deep/max(-d.y,1e-4);
  vec3 p=g+d*min(t,tp);float y=-p.y,HB=R*SECT/PA,fp=gFP*(min(t,tp)+t0)*ld;
  /* the clouds */
  vec3 q=g+d*tp;vec2 cu=q.xz/19.+vec2(uT*.0125,uT*.0070);float cl=log2(max(1.,97.*gFP*(tp+t0)*ld/19.*14.));vec3 sky=textureLod(uSky,cu,min(cl,5.)).rgb;sky=mix(sky,textureLod(uSky,cu*.53+vec2(.37-uT*.0066,.61),min(cl,5.)).rgb,.35);
  sky=pow(sky,vec3(.86))*vec3(1.05,1.12,1.30);
  float w=t<tp+4.?smoothstep(deep+.2,deep-4.6,y):0.;if(w<.004)return sky;
  float th=atan(p.x,p.z)/SECT,n=floor(th+.5),u=th-n+.5,ty=y/HB+.012,lod=max(0.,log2(max(1.,432./(R*SECT)*fp))-.5);
  int i=door(n);vec3 a=worldAt(i,vec2(u,ty),lod);
  /* one world melts into the next */
  float e=min(u,1.-u),k=smoothstep(.13,0.,e)*.5;if(k>.002){int o=door(n+(u<.5?-1.:1.));a=mix(a,worldAt(o,vec2(u<.5?.002+.996*(1.-e):.002+.996*e,ty),lod),k);}
  a=a*1.16+uCa[i]*uLit[i].x*.05;
  return mix(sky,a,w);
}
/* the floor is clear glass. the hall only gleams on it, and far below it the worlds go on */
vec3 glass(vec3 e,vec3 d,float tg){
  vec3 g=e+d*tg;vec2 G=g.xz;float R=uGeo.x,len=length(d),s=-d.y/len,pg=gFP*tg*len,r=length(G);
  vec3 c=under(vec3(G.x,0.,G.y),d,tg),rf=vec3(.2);if(uQ.x>.5)rf=look(vec3(G.x,0.,G.y),vec3(d.x,-d.y,d.z),true,tg);
  float fr=.12+.62*pow(1.-s,4.6);c=c*vec3(.93,.98,1.)*(1.-fr*.82)+rf*fr;
  vec2 vt=G/3.1;float ve=textureGrad(uVein,vt,vec2(pg/3.1,0.),vec2(0.,pg/max(s,.05)/3.1)).r;c+=vec3(.75,.86,1.)*max(ve-.10,0.)*.16;
  float a0=floor(atan(G.x,G.y)/SECT+.5);
  float na=a0,cov=0.;vec3 pl=vec3(0.);if(uQ.y>.5&&uZo<.5)pl=paths(G,pg,.72+1.9*max(ve-.06,0.),true,cov);vec2 hb=G-uHer.xy;r=length(hb);c=c*(1.-cov*.50)+pl*(1.-.62*exp(-r*r*1.0));
  c+=vec3(1.,.96,.90)*(exp(-r*r*2.6)*.55+exp(-r*r*.45)*.10);
  /* a line of light under every door */
  {float b=na*SECT,xx=dot(G,vec2(cos(b),-sin(b))),z=dot(G,vec2(sin(b),cos(b))),ins=smoothstep(uGeo.z+.10,uGeo.z-.10,abs(xx));int i=door(na);
   c+=mix(uCa[i],vec3(1.,.95,.86),.72)*ins*(exp(-abs(R-.06-z)*8.)*1.35+exp(-max(R-z,0.)*1.5)*.20)*(.85+.5*uLit[i].x);
   if(door(na)==int(uMe+.5))c+=(uC2*.42+vec3(.56,.50,.42))*min(1.,uOpen*1.6)*exp(-abs(R-z)*.36)*exp(-xx*xx*.16)*(.34+.62*uHaze)*.42;}
  {float b=(floor(atan(G.x,G.y)/SECT)+.5)*SECT;vec2 q=G-vec2(sin(b),cos(b))*(R-.50);c*=1.-.32*exp(-dot(q,q)*2.2);}
  if(uTc.w>.004){vec3 q=vec3(G.x,0.,G.y)-uTc.xyz;float dd=dot(q,q);c+=uTk*uTc.w*(exp(-dd*1.1)*.20+exp(-dd*9.)*.35)+c*uTk*uTc.w*exp(-dd*.5)*.6;}
  vec2 hd=(G-uHer.xy)*vec2(1.,1.7);c*=1.-.28*uHer.z*exp(-dot(hd,hd)*8.);
  for(int i=0;i<5;i++){vec4 q4=uStep[i];if(q4.z<0.)continue;float dd=length(G-q4.xy),ag=q4.z;c+=(uC2*.85+.15)*(exp(-pow((dd-ag*1.5)*4.6,2.))*exp(-ag*1.6)*.42+exp(-dd*dd*14.)*exp(-ag*2.8)*.35);}
  return c;
}

void main(){
  vec2 s=vec2((vS.x-.5)*uAsp/uLens.x,(uLens.y-vS.y)/uLens.x);gFP=1./uPx;
  float cy=cos(uYaw),sy=sin(uYaw),cp=cos(uLens.z),sp=sin(uLens.z),fw=cp-s.y*sp;vec3 d=vec3(s.x*cy+sy*fw,s.y*cp+sp,cy*fw-s.x*sy),e=uCam;vec3 c;
  float A=max(dot(d.xz,d.xz),1e-6),B=dot(e.xz,d.xz),C=dot(e.xz,e.xz)-uGeo.x*uGeo.x,tw=(-B+sqrt(max(B*B-A*C,0.)))/A,tg=d.y<-1e-4?-e.y/d.y:1e6;
  gW=max(tw,.3);float ed=clamp((e.y+d.y*tw)/(gFP*tw*length(d))+.5,0.,1.);
  if(ed>0.)c=look(e,d,false,0.);if(ed<1.){float t3=min(tg,tw);vec3 g=glass(e,vec3(d.x,min(d.y,-e.y/t3),d.z),t3);if(uZo<.5){vec4 l=lamp(e,d,t3);g=g*(1.-l.a)+l.rgb;}c=ed>0.?mix(g,c,ed):g;if(ed<.5)gZ=tw;tw=t3;}
  /* the shaft of light from the eye of the dome */
  float tm=clamp(-B/A,0.,tw);vec3 m=e+d*tm;float dm=length(m.xz);c+=vec3(1.,.95,.86)*(.085*exp(-dm*dm*.22)+.05*exp(-dm*dm*1.6))*(1.+.22*sin(uT*.31)+.10*sin(uT*.83+1.))*smoothstep(0.,7.,m.y+1.5)*smoothstep(20.,11.,m.y)*(1.-uK);
  c*=mix(.34,1.,uLight);
  vec2 vq=(vS-.5)*vec2(min(uAsp,1.),1.);c*=1.-.40*dot(vq,vq)*(1.-uK);c*=1.-.40*smoothstep(.88,1.,vS.y)*(1.-uK);
  c+=(rnd(vS*913.)-.5)*.007*(1.-uK);
  /* light that is too strong rolls off softly, it never burns the picture */
  {vec3 h=max(c-.74,0.);c=min(c,.74)+.26*(1.-exp(-h/.34));}
  o=vec4(c*uDim,uZo>1.5?1.-ed:uZo>.5?.50196+sign(gW-gZ)*sqrt(min(abs(1./max(gZ,.3)-1./gW),1.))*.498:1.);}`,
  /* her: filmed on green, walking. the light of the path climbs her gown */
  herV: `in vec3 aP;in vec2 aT;uniform mat4 uVP;uniform vec4 uB;uniform float uFl,uYaw;out vec2 vT;out float vH;void main(){vT=aT;vH=1.-aT.y;
  gl_Position=uVP*vec4(uB.x+cos(uYaw)*aP.x*uB.z,(uFl<0.?-1.:1.)*(vH-.043)*uB.w,uB.y+sin(uYaw)*aP.x*uB.z,1.);}`,
  herF: `in vec2 vT;in float vH;out vec4 o;uniform sampler2D uTex;uniform vec3 uC;uniform vec2 uWi;uniform float uA,uK,uFl,uBack,uLight,uT,uDim;
float h2(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
void main(){vec2 t=vT;if(uFl<0.)t.x+=sin(vH*60.+uT)*.004*vH;
  {float w=smoothstep(.46,.0,vH),g=.30+1.5*uWi.x,x=t.x-.5;w*=w;t.x+=w*(sin(uT*1.55+vH*10.)*.013+sin(uT*2.6-vH*17.+x*9.)*.010)*g-w*uWi.y*.060;t.x+=(sin(uT*.55)*.0045+sin(uT*.31+1.)*.003)*smoothstep(.0,.8,vH);t.y+=sin(uT*1.25)*.0011*smoothstep(.55,.85,vH);}t.x=clamp(t.x,.004,.996)*.5;vec3 c=texture(uTex,t).rgb;float a=texture(uTex,t+vec2(.5,0.)).g;a=smoothstep(.04,.96,a);
  /* what is gown and what is skin is judged on a patch, not on one point, or every sequin flips between the two */vec3 cw=textureLod(uTex,t,3.6).rgb;cw=mix(cw,c,.18);
  float l=dot(c,vec3(.3,.5,.2)),mx=max(cw.r,max(cw.g,cw.b)),sat=(mx-min(cw.r,min(cw.g,cw.b)))/max(mx,.03),gown=smoothstep(.34,.14,sat)*smoothstep(.70,.62,vH);
  float up=exp(-vH*1.9);l=pow(l,1.02)*1.22+.34*smoothstep(.55,.90,l);
  vec3 lit=l*mix(vec3(.80,.84,.95),uC*1.42+.12,uK*(.26+.56*up))*(.62+.75*up*uK);
  lit+=mix(uC,vec3(1.),.35)*smoothstep(.62,.95,l)*(.30+.45*uK);
  {vec2 zz=vT*vec2(74.,164.),z=floor(zz);float h=h2(z);vec2 zf=fract(zz)-.5-(vec2(h2(z+7.),h2(z+19.))-.5)*.5;float b=pow(.5+.5*sin(uT*(1.4+2.6*h)+h*70.+uWi.x*3.),26.)*1.7*exp(-dot(zf,zf)*15.);lit+=mix(uC,vec3(1.),.6)*b*step(.45,h)*smoothstep(.20,.55,l)*(.9+.9*uWi.x);}
  {vec3 h=max(lit-.58,0.);lit=min(lit,.58)+.40*(1.-exp(-h/.62));}
  c=mix(c*mix(vec3(.62,.60,.60),uC*.7+.38,uK*.45),lit,gown);
  c*=mix(.34,1.,uLight);
  /* the light of the open world: she becomes a shape with a burning rim */
  float rim=smoothstep(0.,.5,a)*(1.-smoothstep(.55,1.,a));c=mix(c,c*.34+uC*.06,uBack);c+=(uC*.6+.4)*rim*uBack*1.4;
  if(uFl<0.)a*=uFl<-1.5?.50*exp(-vH*1.15):.26*exp(-vH*2.2);   /* black marble gives her back almost whole, glass only a breath of her */
  c=mix(c,uC*.5+vec3(.52,.48,.40),smoothstep(1.,.2,uA)*uBack*.55);
  a*=mix(uA,smoothstep(0.,.85,uA),uBack);o=vec4(c*a*uDim,a);}`,
  /* a hall that was drawn aside: along a hard edge it is smoothed, everywhere else it is made a little crisper */
  upV: `in vec3 aP;in vec2 aT;out vec2 vS;void main(){vS=aP.xy*.5+.5;gl_Position=vec4(aP.xy,0.,1.);}`,
  fineF: `in vec2 vS;out vec4 o;uniform sampler2D uT;uniform vec4 uPx;uniform float uSh;
void main(){vec2 px=uPx.xy,lo2=px*.5,hi2=(uPx.zw-.5)*px,u=vS*uPx.zw*px;
  #define T(q) textureLod(uT,clamp(q,lo2,hi2),0.).rgb
  vec3 c=T(u),n=T(u+vec2(0.,px.y)),m=T(u-vec2(0.,px.y)),l=T(u-vec2(px.x,0.)),r=T(u+vec2(px.x,0.));
  const vec3 Y=vec3(.3,.59,.11);float yn=dot(n,Y),ym=dot(m,Y),yl=dot(l,Y),yr=dot(r,Y),yc=dot(c,Y),lo=min(yc,min(min(yn,ym),min(yl,yr))),hi=max(yc,max(max(yn,ym),max(yl,yr)));
  vec3 k=clamp(c+(c*4.-n-m-l-r)*uSh,min(c,min(min(n,m),min(l,r))),max(c,max(max(n,m),max(l,r))));float e=smoothstep(.10,.30,hi-lo);
  if(e>.01){vec2 G=vec2(yr-yl,yn-ym);float q=length(G);if(q>.05){vec2 a=vec2(-G.y,G.x)/q*px;vec3 s=(T(u+a*.65)+T(u-a*.65))*.32+(T(u+a*1.7)+T(u-a*1.7))*.18;k=mix(k,s,e*smoothstep(.05,.18,q));}}
  o=vec4(k,1.);}`,
  /* a hall in motion. every frame brings only a part of the points, each time at other places between them; everything that was seen a moment ago
     is carried to where it stands now (the depth of every point is known), and the new points are laid into it. so a moving hall is as crisp as one that stands.
     what was not there a moment ago, or has changed, is taken from the new points alone */
  /* what is around every new point: the middle of the nine and how far they spread; and where this point of the hall was on the screen a moment ago.
     most of the hall is the round wall, and where the wall stands is known to a hair: only what is not on it carries its own depth. small, before the big step */
  nineF: `layout(location=0) out vec4 o;layout(location=1) out vec4 o1;uniform sampler2D uT;uniform float uCl,uGo;${SH.wasF}
void main(){ivec2 p=ivec2(gl_FragCoord.xy),t=ivec2(uLo.xy)-1;vec3 a=vec3(0.),b=vec3(0.);float z=0.;for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec4 c=texelFetch(uT,clamp(p+ivec2(x,y),ivec2(0),t),0);a+=c.rgb;b+=c.rgb*c.rgb;if(x==0||y==0)z=max(z,c.a);}a/=9.;b=sqrt(max(b/9.-a*a,0.));
  vec2 v=(gl_FragCoord.xy+uJi)/uLo.xy;o=vec4(a,max(b.r,max(b.g,b.b))*uCl*.5+.004);o1=vec4(uGo>.5?was(v,z)-v:vec2(0.),0.,1.);}`,
  tsrF: `in vec2 vS;out vec4 o;uniform sampler2D uT,uB,uN,uD;uniform float uHist,uKe,uCr,uSp,uSn,uRj;${SH.wasF}
void main(){
  vec2 c=vS*uLo.xy-uJi,g=clamp(c,vec2(.5),uLo.xy-.5)*uLt;vec3 n=textureLod(uT,g,0.).rgb;if(uHist<.5){o=vec4(n,1.);return;}
  #ifdef MV
  vec2 u=vS+textureLod(uD,g,0.).xy;
  #else
  vec2 u=was(vS,texelFetch(uT,ivec2(clamp(c,vec2(0.),uLo.xy-1.)),0).a);
  #endif
  if(u.x<0.||u.x>1.||u.y<0.||u.y>1.){o=vec4(n,1.);return;}
  /* the old picture, read with a sharp kernel, or it would soften a little in every frame */
  vec2 p=u*uOl.xy,t1=floor(p-.5)+.5,f=p-t1,w0=f*(-uCr+f*(2.*uCr-uCr*f)),w1=1.+f*f*(uCr-3.+(2.-uCr)*f),w3=f*f*(-uCr+uCr*f),w2=1.-w0-w1-w3,wm=w1+w2,tm=min(t1+w2/wm,uOl.xy-.5)*uOl.zw,ta=(t1-1.)*uOl.zw,tb=min(t1+2.,uOl.xy-.5)*uOl.zw;
  float a0=wm.x*w0.y,a1=w0.x*wm.y,a2=wm.x*wm.y,a3=w3.x*wm.y,a4=wm.x*w3.y;
  #define H(q) textureLod(uB,q,0.).rgb
  vec3 h=(H(vec2(tm.x,ta.y))*a0+H(vec2(ta.x,tm.y))*a1+H(tm)*a2+H(vec2(tb.x,tm.y))*a3+H(vec2(tm.x,tb.y))*a4)/(a0+a1+a2+a3+a4),h0=h;
  vec4 m=textureLod(uN,g,0.);m.a*=2.;h=clamp(h,m.rgb-m.a,m.rgb+m.a);h0=abs(h-h0);
  /* the new point goes only where it was really seen. where the old picture was wrong, the new points are spread softly instead of being printed one by one */
  vec2 d=(clamp(floor(c),vec2(0.),uLo.xy-1.)+.5-c)*uLo.zw/uLo.xy;n=max(n+(n-m.rgb)*uSn,0.);o=vec4(mix(h,n,max(uKe*exp(-dot(d,d)*uSp)+.006,min(max(h0.r,max(h0.g,h0.b))*uRj,.6))),1.);}`,
  /* the eye stands, only lights and films move: every old point is exactly where it was. nothing is read twice, nothing softens, and in a blink the picture is whole */
  holdF: `in vec2 vS;out vec4 o;uniform sampler2D uT,uB,uN;uniform vec4 uLo,uOl;uniform vec2 uJi,uLt;uniform float uKe,uSp,uSn,uRj;
void main(){vec2 c=vS*uLo.xy-uJi,g=clamp(c,vec2(.5),uLo.xy-.5)*uLt,d=(clamp(floor(c),vec2(0.),uLo.xy-1.)+.5-c)*uLo.zw/uLo.xy;/* under the glass the worlds live: there the new points count for more */
  vec4 m=textureLod(uN,g,0.),n4=textureLod(uT,g,0.);m.a*=2.*(1.-.35*n4.a);vec3 h0=texelFetch(uB,ivec2(gl_FragCoord.xy),0).rgb,h=clamp(h0,m.rgb-m.a,m.rgb+m.a),n=n4.rgb;
  h0=abs(h-h0);n=max(n+(n-m.rgb)*uSn,0.);o=vec4(mix(h,n,max(max(uKe,.6*n4.a)*exp(-dot(d,d)*uSp)+.004,min(max(h0.r,max(h0.g,h0.b))*uRj,.6))),1.);}`,
  /* on to the screen. while the hall stands, the new picture melts into the old one */
  upF: `in vec2 vS;out vec4 o;uniform sampler2D uA,uB;uniform vec4 uRa,uRb;uniform float uK,uSu;
/* a picture that was gathered on fewer points than the screen has is spread on it with a sharp kernel */
vec3 wide(vec2 v){vec2 s=.5/uRa.zw,p=v*uRa.xy*s,t=floor(p-.5)+.5,f=p-t,w0=f*(-uSu+f*(2.*uSu-uSu*f)),w1=1.+f*f*(uSu-3.+(2.-uSu)*f),w3=f*f*(-uSu+uSu*f),w2=1.-w0-w1-w3,m=w1+w2,e=uRa.xy*s-.5,a=min(t+w2/m,e)/s,b=(t-1.)/s,c=min(t+2.,e)/s;float a0=m.x*w0.y,a1=w0.x*m.y,a2=m.x*m.y,a3=w3.x*m.y,a4=m.x*w3.y;
return max((textureLod(uA,vec2(a.x,b.y),0.).rgb*a0+textureLod(uA,vec2(b.x,a.y),0.).rgb*a1+textureLod(uA,a,0.).rgb*a2+textureLod(uA,vec2(c.x,a.y),0.).rgb*a3+textureLod(uA,vec2(a.x,c.y),0.).rgb*a4)/(a0+a1+a2+a3+a4),0.);}
void main(){vec3 c=uSu>0.?wide(vS):textureLod(uA,clamp(vS*uRa.xy,uRa.zw,uRa.xy-uRa.zw),0.).rgb;if(uK<.999)c=mix(textureLod(uB,clamp(vS*uRb.xy,uRb.zw,uRb.xy-uRb.zw),0.).rgb,c,uK);o=vec4(c,1.);}`
});
/* while the hall moves, the lamp hangs in the air on its own, in front of everything, with every point it has */
{ const s = SH.stageF, a = s.indexOf('vec4 lamp('), b = s.indexOf('/* she, small'), two = window.HALL && HALL.gala, L2 = `uniform sampler2D uLamp2;
vec4 lamp(vec3 e,vec3 d,float tmax){
  vec3 L=vec3(uSw.x,uL.x+dot(uSw,uSw)*.10,uSw.y),v=L-e;float D=length(v);vec3 n=v/D;float dn=dot(d,n);if(dn<1e-3||uL.z<.004)return vec4(0.);float t=D/dn;if(t>tmax)return vec4(0.);
  vec3 p=e+d*t-L,r=normalize(vec3(n.z,0.,-n.x)+vec3(1e-5,0.,0.)),u=cross(n,r);float up=abs(n.y),k=smoothstep(.58,.72,up),fs=1.-smoothstep(.70,.86,up),sd=max(sqrt(1.-up*up),.42),lod=log2(max(1.,1400./uL.y*gFP*t*length(d)));vec3 c=vec3(0.);
  if(fs>.001){vec2 q=vec2(dot(p,r)/uL.y+.5,.49-dot(p,u)/(uL.y*.5625*sd));if(q.x>.02&&q.x<.98&&q.y>.02&&q.y<.98)c+=textureLod(uLamp,q,lod).rgb;}   /* one view is whole before the other goes: the lamp is never a ghost */
  vec4 b=vec4(0.);if(k>.001){float w=3.63*mix(1.,2.3,smoothstep(.80,.97,up));vec2 q=vec2(dot(p,r)/w+.5,.5-(dot(p,u)+.9*sd)/(w*max(up,.5)));if(q.x>.004&&q.x<.996&&q.y>.004&&q.y<.996)b=textureLod(uLamp2,q,max(log2(max(1.,869./w*gFP*t*length(d)))-.35,0.))*k;}
  float l=max(c.r,max(c.g,c.b)),a=smoothstep(.015,.30,l)*fs;if(a<.004&&b.a<.004)return vec4(0.);
  if(b.a>.004){float y=dot(b.rgb,vec3(.3,.59,.11))/max(b.a,.05);vec2 zz=vec2(dot(p,r),dot(p,u))*17.,z=floor(zz),zf=fract(zz)-.5;float h=rnd(z);b.rgb*=.86+.75*y+1.5*exp(-dot(zf,zf)*9.)*smoothstep(.35,.8,y)*pow(.5+.5*sin(uT*(1.1+2.*h)+h*50.),7.);}
  {vec2 zz=vec2(dot(p,r),dot(p,u))*21.,z=floor(zz),zf=fract(zz)-.5;float h=rnd(z);c*=1.08+1.35*exp(-dot(zf,zf)*9.)*smoothstep(.42,.8,l)*pow(.5+.5*sin(uT*(1.2+2.2*h)+h*50.+dot(n.xz,vec2(37.,53.))),7.)*(1.+.8*uAir.x);}return vec4(c*a*(1.-b.a)+b.rgb,max(a*.92,b.a))*uL.z;
}
`; SH.lampF = `in vec2 vS;out vec4 o;uniform sampler2D uLamp;uniform vec4 uL,uAir;uniform vec2 uSw;uniform vec3 uCam,uLens;uniform float uAsp,uYaw,uT,uPx,uLight,uDim,uK;float gFP;
float rnd(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
` + (two ? L2 : s.slice(a, b)) + `
void main(){gFP=1./uPx;vec2 q=vec2(vS.x,1.-vS.y),s=vec2((q.x-.5)*uAsp/uLens.x,(uLens.y-q.y)/uLens.x);float cy=cos(uYaw),sy=sin(uYaw),cp=cos(uLens.z),sp=sin(uLens.z),fw=cp-s.y*sp;vec3 d=vec3(s.x*cy+sy*fw,s.y*cp+sp,cy*fw-s.x*sy);
  vec4 l=lamp(uCam,d,1e6);if(l.a<.004)discard;vec2 vq=(q-.5)*vec2(min(uAsp,1.),1.);vec3 c=l.rgb*mix(${two ? '.94' : '.34'},1.,uLight)*(1.-.40*dot(vq,vq)*(1.-uK))*(1.-.40*smoothstep(.88,1.,q.y)*(1.-uK));{vec3 h=max(c-.74,0.);c=min(c,.74)+.26*(1.-exp(-h/.34));}o=vec4(c*uDim,l.a);}`; }
/* and the paths of light lie on the glass on their own too: the glass shows what is far under it, the paths are on it, and in motion the two part.
   one strip for every path, from her feet to its door. the same light as paths() above */
SH.pathV = `in vec3 aP;in vec2 aT;uniform mat4 uVP;uniform vec4 uA,uB;out vec3 vP;out vec2 vZ;void main(){vZ=vec2(aP.y*uB.x,aP.x*2.*uB.y);vP=vec3(uA.x+uA.z*vZ.x-uA.w*vZ.y,0.,uA.y+uA.w*vZ.x+uA.z*vZ.y);gl_Position=uVP*vec4(vP,1.);}`;
SH.pathF = `in vec3 vP;in vec2 vZ;out vec4 o;uniform sampler2D uCau;uniform vec4 uA,uB,uLit,uTn,uHer;uniform vec3 uC,uEye,uScr;uniform float uT;
void main(){float z=vZ.x,ax=abs(vZ.y),pg=length(vP-uEye)*uTn.x;if(z>uB.x)discard;float fr=uLit.z*uB.x/uB.z,w=mix(.15,.24,smoothstep(0.,2.2,z))*uB.w,fd=smoothstep(.25,1.05,z),far=smoothstep(uB.x,uB.x-1.6,z);if(uHer.y>.5&&ax>w*2.6)discard;
  /* how far its light has run, and the breath of it */
  float run=smoothstep(fr+.3,fr-1.6,z)*uLit.y,head=exp(-pow((z-fr)*1.1,2.))*uLit.y*step(uLit.z,uB.z+.4),on=clamp(uLit.x,0.,1.),lv=.74+.34*on*run+head*.30+.03*sin(z*.9-uT*.8+uTn.y*2.1);
  float cv=mix(smoothstep(w+pg*.8,w-pg*.8,ax),exp(-pow(ax/w,2.)*1.5)*smoothstep(1.1,.6,ax),uHer.y)*fd,l0=max(0.,log2(max(1.,pg*30.))),fl=textureLod(uCau,vec2(z*.080-uT*.018+uTn.y*.37,vZ.y*.42+uTn.y*.21),l0+1.).r,vn_=textureLod(uCau,vec2(z*.21+uTn.y*.11,vZ.y*.9+.3),l0).r;
  float y=dot(uC,vec3(.3,.59,.11));vec3 pv=mix(vec3(y),uC,.80),stone=mix(pv,vec3(1.,.96,.90),.30)*(.62+.46*fl+.26*vn_),soft=vec3(1.)*(.70+.30*exp(-pow(ax/(w*.75),2.)));
  vec3 c=mix(stone*soft,pv*vec3(1.,.90,.74)*(.20+.42*fl+.22*vn_),uHer.y)*lv*cv*mix(.55,1.,far)*mix(1.,mix(1.75/uScr.z,1.,smoothstep(.45,1.,uScr.z)),uHer.y);
  /* brass */
  float bw=.011+pg*.55,br=exp(-pow((ax-w-.010)/bw,2.))*fd*(.011/bw*.45+.55)*(1.-uHer.y);c+=vec3(.80,.64,.40)*br*(.34+.42*run*on+.10*sin(z*2.3+uTn.y));
  float hl=exp(-max(ax-w,0.)*4.6)-.04;c+=pv*max(hl,0.)*lv*.085*smoothstep(.4,1.6,z)*(1.-cv);
  vec2 q=gl_FragCoord.xy*uScr.xy,vq=(q-.5)*vec2(min(uScr.y/uScr.x,1.),1.);float qk=1.-uTn.w;c*=uScr.z*(1.-.40*dot(vq,vq)*qk)*(1.-.40*smoothstep(.12,0.,q.y)*qk);
  {const float b=.27;c+=b;vec3 g=max(c-.74,0.);c=min(c,.74)+.26*(1.-exp(-g/.34))-b;}
  o=vec4(c*uHer.w,(1.-(1.-mix(.52,.06,uHer.y)*cv)*(1.-.35*br)*(1.-.10*clamp(max(c.r,max(c.g,c.b)),0.,1.)))*uHer.x);}`;
/* ---------- a hall that is remembered ----------
   the stone, the animals and the dome do not change from one moment to the next, only the eye does. so a small card draws each of the twelve arches and each piece of the dome once,
   with every point and from the very place she stands, and keeps them. from then on a whole hall is only looked up: every point of the screen, in every frame, also in the hand.
   what lives is still drawn anew: the door that speaks, the breath, the light on the stone, the glass and the worlds under it, the lamp, the snow and she herself */
{
  const s = SH.stageF, cut = s.indexOf('void main(){'), fn = (t, name) => { const a = t.indexOf(name); let i = t.indexOf('{', a), n = 0; for (; i < t.length; i++) { if (t[i] === '{') n++; else if (t[i] === '}' && !--n) break; } return [a, i + 1]; };
  const must = (t, a, b) => { if (t.split(a).length !== 2) throw new Error('remembered hall: ' + a.slice(0, 40)); return t.replace(a, () => b); };
  /* once: one arch, or one piece of the dome. in the alpha of an arch stands what is sky above it, and what is door in it */
  SH.bakeF = must(must(s.slice(0, cut), 'if(d.y>0.){float t2=', 'if(d.y>1e9){float t2='), 'if(p.y>uGeo.w+1.)return vec4(c,w.a);', 'gM=p.y>uGeo.w+1.?w.a:1.-.5*(1.-w.a);if(p.y>uGeo.w+1.)return vec4(c,w.a);')
    .replace('float gFP;', 'uniform vec4 uBk;float gM=1.;float gFP;') + `
void main(){const vec3 e=vec3(0.,2.64,-9.6);float R=uGeo.x,th=(vS.x-.5)*SECT*1.04;vec3 c;
  if(uBk.x<.5){vec3 P=vec3(sin(th)*R,(1.-vS.y)*uGeo.y,cos(th)*R),d=P-e;gFP=SECT*R*1.04/uBk.y/length(d);c=onWall(e,d,1.,0,0.).rgb;o=vec4(c*.8,gM);}
  else{float k=R/uTop.y,pm=acos(uTop.z*1.02/R),ph=(1.-vS.y)*pm;vec3 P=vec3(cos(ph)*sin(th)*R,uTop.x+sin(ph)*R/k,cos(ph)*cos(th)*R),d=P-e;gFP=SECT*R*1.04/uBk.y/length(d);c=dome(e,d,0.,true);o=vec4(c*.8,1.);}}`;
  let t = s.slice(0, cut);
  /* a ray on the wall, looked up */
  { const [a, b] = fn(t, 'vec4 onWall('); t = t.slice(0, a) + `vec4 onWall(vec3 e,vec3 d,float t,int mode,float t0){
  vec3 p=e+d*t;float A=dot(d.xz,d.xz),fp=gFP*(t+t0)*length(d),graze=max(abs(dot(p.xz,d.xz))/(uGeo.x*sqrt(A)),.06),th=atan(p.x,p.z),n=floor(th/SECT+.5),u=th/SECT-n;
  int i=door(n);vec4 L=uLit[i];bool me=i==int(uMe+.5);float x=sin(u*SECT)*uGeo.x,ax=abs(x);vec2 uv=vec2(u/1.04+.5,p.y/uGeo.y),q=film(x,p.y);
  if(mode==0&&ax<1.72&&p.y<uGeo.w){vec2 g=lids(breath(q,i),i)-q;uv+=vec2(g.x*3.5/(SECT*uGeo.x*1.04),-g.y*3.5/PA/uGeo.y);}
  vec4 w=textureGrad(uBw,vec3(uv,float(i)),vec2(fp*.72/graze/(uGeo.x*SECT*1.04),0.),vec2(0.,fp*.72/uGeo.y));vec3 c=w.rgb*1.25;bool low=p.y<uGeo.w+1.;float dm=low?clamp((1.-w.a)*2.,0.,1.):0.,al=low?1.:w.a;
  float dd=length(max(vec2(ax-uGeo.z,p.y-uGeo.w+.9),0.));
  c*=mix(1.+uCa[i]*L.x*exp(-dd*1.5)*.55,vec3(1.+.148*L.x)+uCa[i]*exp(-(1.-q.y)*3.4)*.51*L.x,dm);
  if(me)c+=c*(uC2*.7+.4)*uOpen*uHaze*exp(-dd*.9)*1.1*(1.-dm);
  if(mode==1){if(dm>.01&&me&&uOpen>.35){vec2 q2=clamp(q,vec2(.002),vec2(.998));vec3 b=textureLod(uRoo,vec3(q2,float(i)),max(0.,log2(max(1.,123.*fp))-.4)).rgb;if(uLive>.01)b=mix(b,textureLod(uW,q2,0.).rgb,uLive);c=mix(c,b*1.6*(.9+uHaze),dm);}return vec4(c*mix(.66,1.5,dm),al);}
  float sh=0.;vec3 sp=vec3(0.);if(uQ.w>.5){sh=shim(th,p.y);sp=spots(th,p.y,p.xz/uGeo.x)*(.35+.9*sh+.45*uAir.x);}
  if(dm>.004&&me&&uDyn>.5){float f=smoothstep(.0,.5,dm);c=mix(c,inArch(e,d,n,fp),f);}
  if(uQ.w>.5&&!(me&&uOpen>.003&&dm>.5)){c*=mix(.985+sh*(.085+.20*exp(-p.y*.38))*(1.+.8*uAir.x),.985+sh*.13*(1.+.7*uAir.x),dm);c+=c*sp*mix(.46,.30,dm)+sp*.030*(1.-dm);}
  vec3 lt=wand(c,p);return vec4(mix(lt,mix(c,lt,.52),dm),al);
}` + t.slice(b); }
  { const [a, b] = fn(t, 'vec3 dome('); t = t.slice(0, a) + `vec3 dome(vec3 e,vec3 d,float t0,bool eye){
  float R=uGeo.x,k=R/uTop.y;vec3 a=vec3(e.x,(e.y-uTop.x)*k,e.z),b=vec3(d.x,d.y*k,d.z);float A=dot(b,b),B=dot(a,b),C=dot(a,a)-R*R,t=(-B+sqrt(max(B*B-A*C,0.)))/A;vec3 p=a+b*t;if(eye)gD=t;
  float r=length(p.xz),yo=uTop.x+uTop.y*sqrt(1.-uTop.z*uTop.z/(R*R)),ld=length(d),fp=gFP*(t+t0)*ld,pm=acos(uTop.z*1.02/R),v=asin(clamp(p.y/R,0.,1.))/pm,th=atan(p.x,p.z),n=floor(th/SECT+.5),u=th/SECT-n;
  vec3 c=v>1.03?vec3(0.):textureGrad(uBd,vec3(u/1.04+.5,v,float(door(n))),vec2(fp*.7/max(r*SECT*1.04,.3),0.),vec2(0.,fp*.9/(R*pm))).rgb*1.25;
  if(d.y>0.){float t2=(yo-e.y)/d.y;vec2 q=(e+d*t2).xz;float rr=length(q)/uTop.z;if(rr<1.16){vec2 w=q/uTop.z*.448;float f2=gFP*(t2+t0)*ld/uTop.z*.448;
    vec3 k3=textureGrad(uOcu,w+.5,vec2(f2*.7,0.),vec2(0.,f2*1.2)).rgb;k3=k3*.90+vec3(1.,.93,.80)*.10*smoothstep(.62,.3,rr);c=mix(c,k3,smoothstep(1.005,.992,rr));}
    c+=vec3(1.,.90,.70)*.16*exp(-max(rr-.9,0.)*2.2);}
  return c;
}` + t.slice(b); }
  /* the clouds far below are looked for only where no world covers them */
  t = must(must(t, 'vec3 sky=textureLod(uSky,cu,min(cl,5.)).rgb;', 'float w=t<tp+4.?smoothstep(deep+.2,deep-4.6,y):0.;vec3 sky=vec3(0.);if(w<.996){sky=textureLod(uSky,cu,min(cl,5.)).rgb;'), 'float w=t<tp+4.?smoothstep(deep+.2,deep-4.6,y):0.;if(w<.004)return sky;', '}if(w<.004)return sky;');
  SH.liteF = t.replace('float gFP;', 'uniform float uDyn;uniform sampler2DArray uBw,uBd;float gFP;') + s.slice(cut);
}
/* ---------- the remembered hall, built ----------
   and because every arch and every piece of the dome is a finished picture, the hall can simply stand there: a round wall, a dome, twelve columns, a floor. the card does what it was made for,
   it lays pictures on things. the glass gives back a second hall that hangs below it. so a small card shows every point of the screen, sixty times a second, wherever one turns */
{
  const s = SH.stageF, get = name => { const a = s.indexOf(name); if (a < 0) throw new Error('built hall: ' + name); let i = s.indexOf('{', a), n = 0; for (; i < s.length; i++) { if (s[i] === '{') n++; else if (s[i] === '}' && !--n) break; } return s.slice(a, i + 1) + '\n'; };
  const must = (t, a, b) => { if (t.split(a).length !== 2) throw new Error('built hall: ' + a.slice(0, 40)); return t.replace(a, () => b); };
  const head = must(s.slice(0, s.indexOf('float gFP;')), 'in vec2 vS;out vec4 o;', 'in vec3 vW;in vec2 vU;flat in int vI;out vec4 o;uniform vec4 uScr,uSo;\n#define vS vec2(gl_FragCoord.x*uScr.x,1.-gl_FragCoord.y*uScr.y)\nuniform float uMy;uniform sampler2DArray uBw,uBd;uniform sampler2D uRef;uniform vec4 uFe,uMi;uniform float uGa;') + 'float gFP;\n' + get('int door(float n)') + 'vec2 film(float x,float y){return vec2(x/3.5+.5,.055+(uGeo.w-y)/3.5*PA);}\n' + get('vec3 wand(') + get('float shim(') + get('vec3 spots(') + get('vec2 breath(') + get('vec2 lids(') + `
vec3 fin(vec3 c,vec3 P){vec3 d=P-uCam;float A=max(dot(d.xz,d.xz),1e-6),tm=clamp(-dot(uCam.xz,d.xz)/A,0.,1.);vec3 m=uCam+d*tm;float q=dot(m.xz,m.xz);
  if(q<18.){float hi=smoothstep(2.,10.5,m.y);c+=vec3(1.,.95,.86)*(.085*exp(-q*.22)+(q<3.?.05*exp(-q*1.6):0.)+hi*.11*exp(-q*.55))*uScr.z*smoothstep(0.,7.,m.y+1.5)*smoothstep(20.,11.,m.y);}
  c*=1.23-.17*min(c,1.);   /* the light of the approved picture: more of it in the quiet places, hardly more where it is bright */
  c*=mix(.32,1.,uLight);if(uFe.x>.002)c*=1.+uFe.x*uFe.z*vec3(.07,.035,-.03);vec2 s=gl_FragCoord.xy*uScr.xy,v=(s-.5)*vec2(min(uAsp,1.),1.);c*=(1.-.34*dot(v,v)*uScr.w)*(1.-.34*smoothstep(.12,0.,s.y)*uScr.w);
  c+=(fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))-.5)*.007*uScr.w;if(max(c.r,max(c.g,c.b))>.74){vec3 h=max(c-.74,0.);c=min(c,.74)+.26*(1.-exp(-h/.34));}return c*uDim;}
`;
  /* the wall, the dome and the floor are one net of twelve pieces. u across a piece, v along it */
  SH.netV = `in vec3 aP;in vec2 aT;uniform mat4 uVP;uniform vec4 uGeo,uTop,uSo;uniform float uMy;out vec3 vW;out vec2 vU;flat out int vI;flat out vec2 vCs;flat out vec4 vCc;
void main(){float R=uGeo.x,a=(aP.x+aP.z)*.52359878,m=aP.z*.52359878;vCs=vec2(cos(m),sin(m));vCc=vec4(sin(m-.26179939),cos(m-.26179939),sin(m+.26179939),cos(m+.26179939))*(R-.50);vec3 p;vI=int(aP.z+.5);vU=aP.xy;
  if(uSo.x<.5)p=vec3(sin(a)*R,aP.y*uGeo.y,cos(a)*R);else if(uSo.x<1.5){float ph=aP.y*1.014*acos(uTop.z*1.02/R);p=vec3(cos(ph)*sin(a)*R,uTop.x+sin(ph)*uTop.y,cos(ph)*cos(a)*R);}else{float r=aP.y*(R+.55);p=vec3(sin(a)*r,0.,cos(a)*r);}
  vW=p;gl_Position=uVP*vec4(p.x,p.y*uMy,-p.z,1.);}`;
  /* one flat thing in the hall: from its corner along x and y */
  SH.flatV = `in vec3 aP;in vec2 aT;uniform mat4 uVP;uniform vec3 uO,uX,uY;uniform float uMy;out vec3 vW;out vec2 vU;flat out int vI;void main(){vec3 p=uO+uX*aP.x+uY*aP.y;vI=0;vW=p;vU=aP.xy;gl_Position=uVP*vec4(p.x,p.y*uMy,-p.z,1.);}`;
  SH.sWallF = head + `
void main(){int i=vI;vec4 L=uLit[i];bool me=i==int(uMe+.5);float u=vU.x,y=vW.y,x=sin(u*SECT)*uGeo.x,ax=abs(x);vec2 uv=vec2(u/1.04+.5,y/uGeo.y),q=film(x,y);
  if(uSo.y<.5&&ax<1.72&&y<uGeo.w){vec2 g=lids(breath(q,i),i)-q;uv+=vec2(g.x*3.5/(SECT*uGeo.x*1.04),-g.y*3.5/PA/uGeo.y);}
  vec4 w=texture(uBw,vec3(uv,float(i)),-.45);vec3 c=w.rgb*1.25;bool low=y<uGeo.w+1.;float dm=low?clamp((1.-w.a)*2.,0.,1.):0.,al=low?1.:w.a;if(al<.004)discard;c/=al;
  if(L.x>.003){float dd=length(max(vec2(ax-uGeo.z,y-uGeo.w+.9),0.));c*=mix(1.+uCa[i]*L.x*exp(-dd*1.5)*.55,vec3(1.+.148*L.x)+uCa[i]*exp(-(1.-q.y)*3.4)*.51*L.x,dm);}
  if(uSo.y>.5){if(dm>.01&&me&&uOpen>.35){vec2 q2=clamp(q,vec2(.002),vec2(.998));vec3 b=texture(uRoo,vec3(q2,float(i))).rgb;if(uLive>.01)b=mix(b,textureLod(uW,q2,0.).rgb,uLive);c=mix(c,b*1.6*(.9+uHaze),dm);}o=vec4(c*mix(.66,1.5,dm)*.5*al,al);return;}
  if(uQ.w>.5){float th=(u+float(i))*SECT,sh=shim(th,y);vec3 sp=spots(th,y,vW.xz/uGeo.x)*(.35+.9*sh+.45*uAir.x);c*=mix(.985+sh*(.085+.20*exp(-y*.38))*(1.+.8*uAir.x),.985+sh*.13*(1.+.7*uAir.x),dm);c+=c*sp*mix(.46,.30,dm)+sp*.030*(1.-dm);}
  if(uTc.w>.004){vec3 lt=wand(c,vW);c=mix(lt,mix(c,lt,.52),dm);}
  al*=clamp((uGeo.y-y)/max(fwidth(y),1e-4),0.,1.);o=vec4(fin(c,vW)*al,al);}`;
  SH.sDomeF = head + `
void main(){vec3 e=vec3(uCam.x,uCam.y*uMy,uCam.z),d=vW-e;vec3 c=texture(uBd,vec3(vU.x/1.04+.5,min(vU.y*1.014,.999),float(vI)),-.35).rgb*1.25;
  if(d.y>0.){vec2 q=(e+d*((uSo.z-e.y)/d.y)).xz;c+=vec3(1.,.90,.70)*.16*exp(-max(length(q)/uTop.z-.9,0.)*2.2);}
  o=uSo.y>.5?vec4(c*.5,1.):vec4(fin(c,vW),1.);}`;
  /* the eye of the dome. it turns with the nearest door, as it always did */
  SH.sEyeF = head + `
void main(){vec2 q=vW.xz/uTop.z;float rr=length(q);if(rr>1.01)discard;vec3 c=texture(uOcu,vec2(q.x*uSo.z-q.y*uSo.w,q.x*uSo.w+q.y*uSo.z)*.448+.5,-.3).rgb;c=c*.90+vec3(1.,.93,.80)*.10*smoothstep(.62,.3,rr)+vec3(1.,.90,.70)*.16*exp(-max(rr-.9,0.)*2.2);
  float a=smoothstep(1.005,.992,rr);o=uSo.y>.5?vec4(c*.5*a,a):vec4(fin(c,vW)*a,a);}`;
  /* a column. uSo: is it the one in the glass, the angle it stands at. uFace: where it stands */
  SH.sColF = head + `
uniform vec2 uCb;
void main(){float X=-vU.x*1.842,y=vW.y,ay=1.-y/uGeo.y,ww=ay>.945?.68:ay>.905?.62:ay>.292?.46:ay>.183?.92:.80;if(abs(X)>ww)discard;vec4 c=texture(uCol,vec2(.5-X/(.92*112./97.)*.5,ay),-.45);if(c.a<.004)discard;
  float wy=dot(c.rgb,vec3(.3,.5,.2)),ws=smoothstep(.22,.48,(c.r-c.b)/max(c.r,.05));c.rgb=max(mix(vec3(wy),c.rgb,mix(.80,1.30,ws)),0.);c.rgb=mix(c.rgb,c.rgb*c.rgb*(3.-2.*c.rgb),.46)*mix(vec3(1.10),vec3(1.14,1.08,1.),ws);
  vec2 f=normalize(uCb-uCam.xz);float nx=clamp(X/.46,-1.,1.),nz=sqrt(1.-nx*nx);vec2 N=-f*nz-vec2(f.y,-f.x)*nx,In=-normalize(uCb);{float rd=smoothstep(.185,.200,ay)*smoothstep(.945,.935,ay);c.rgb*=mix(1.,.50+.66*clamp(dot(N,In)*.6+.5,0.,1.)-.18*nx*nx,.9*rd);}
  float a=uSo.z/SECT;vec2 rt=vec2(-In.y,In.x);float sd=dot(N,rt);int i0=door(floor(a)),i1=door(floor(a)+1.);c.rgb+=c.rgb*(uCa[i0]*uLit[i0].x*max(-sd,0.)+uCa[i1]*uLit[i1].x*max(sd,0.))*.8*exp(-max(y-3.,0.)*.5);
  if(uSo.y>.5){o=vec4(c.rgb*.5*c.a,c.a);return;}
  if(uQ.w>.5){float at=uSo.z+X*.085;c.rgb*=.985+shim(at,y)*(.085+.20*exp(-y*.38))*(1.+.8*uAir.x);vec3 sp=spots(at,y,uCb/uGeo.x)*(.70+.45*uAir.x);c.rgb+=c.rgb*sp*.46;c.rgb=wand(c.rgb,vW);}
  o=vec4(fin(c.rgb,vW)*c.a,c.a);}`;
  let G = get('vec3 glass(');
  G = must(G, 'if(uQ.x>.5)rf=look(vec3(G.x,0.,G.y),vec3(d.x,-d.y,d.z),true,tg);', 'rf=textureLod(uRef,gl_FragCoord.xy*uScr.xy*uSo.w,0.).rgb*2.;'); G = must(G, 'if(uQ.y>.5&&uZo<.5)pl=paths(G,pg,.72+1.9*max(ve-.06,0.),true,cov);', '');
  let U = get('vec3 under('); U = must(U, 'vec3 sky=textureLod(uSky,cu,min(cl,5.)).rgb;', 'float w=t<tp+4.?smoothstep(deep+.2,deep-4.6,y):0.;vec3 sky=vec3(0.);if(w<.996){sky=textureLod(uSky,cu,min(cl,5.)).rgb;'); U = must(U, 'float w=t<tp+4.?smoothstep(deep+.2,deep-4.6,y):0.;if(w<.004)return sky;', '}if(w<.004)return sky;');
  /* what lies only near something is looked for only there */
  G = must(G, 'float a0=floor(atan(G.x,G.y)/SECT+.5);', ''); G = must(G, 'float na=a0,cov=0.;', 'float na=float(vI),cov=0.;');
  G = must(G, 'c=c*(1.-cov*.50)+pl*(1.-.62*exp(-r*r*1.0));', ''); G = must(G, 'c+=vec3(1.,.96,.90)*(exp(-r*r*2.6)*.55+exp(-r*r*.45)*.10);', 'if(r<3.6)c+=vec3(1.,.96,.90)*((r<1.6?exp(-r*r*2.6)*.55:0.)+exp(-r*r*.45)*.10);');
  G = must(G, '{float b=na*SECT,xx=dot(G,vec2(cos(b),-sin(b))),z=dot(G,vec2(sin(b),cos(b))),', '{float xx=dot(G,vec2(vCs.x,-vCs.y)),z=dot(G,vCs.yx);if(z>R-4.6||uOpen>.001){float ');
  G = must(G, '*(.34+.62*uHaze)*.42;}', '*(.34+.62*uHaze)*.42;}cx=xx;}'); G = must(G, 'if(door(na)==int(uMe+.5))c+=', 'if(uOpen>.001&&door(na)==int(uMe+.5))c+='); G = must(G, 'vec3 pl=vec3(0.);', 'float cx=0.;');
  G = must(G, '{float b=(floor(atan(G.x,G.y)/SECT)+.5)*SECT;vec2 q=G-vec2(sin(b),cos(b))*(R-.50);c*=1.-.32*exp(-dot(q,q)*2.2);}', '{vec2 q=G-(cx<0.?vCc.xy:vCc.zw);float qq=dot(q,q);if(qq<2.6)c*=1.-.32*exp(-qq*2.2);}');
  G = must(G, 'c*=1.-.28*uHer.z*exp(-dot(hd,hd)*8.);', '{float qq=dot(hd,hd);if(qq<.8)c*=1.-.28*uHer.z*exp(-qq*8.);}');
  SH.sFloorF = must(head, 'flat in int vI;', 'flat in int vI;flat in vec2 vCs;flat in vec4 vCc;') + get('vec3 worldAt(') + U + G + `
void main(){vec3 P=vec3(vW.x,0.,vW.z),e=uCam;gFP=1./uPx;float r=length(P.xz),a=clamp((uGeo.x-r)/max(fwidth(r),1e-4)+.5,0.,1.);if(a<.004)discard;vec3 c=glass(e,P-e,1.);o=vec4(fin(c,P)*a,a);}`;
  /* the door that lives: it speaks, it breaks, it opens and the world stands behind it. it is laid into its arch, and only there it is drawn anew */
  SH.sDoorF = head + get('float jag(') + 'vec4 wallT(float th,float y,float fp,float graze,out float n){n=floor(th/SECT+.5);float u=th/SECT-n+.5;if(mod(n+uN0+24.,2.)>.5)u=1.-u;return textureGrad(uWall,vec2(clamp(u,.0012,.9988),1.-y/uGeo.y),vec2(fp*.72/graze/(uGeo.x*SECT),0.),vec2(0.,fp*.72/uGeo.y));}\n' + get('vec3 stone(') + get('vec3 light(') + get('vec3 world(vec2') + get('vec3 inArch(') + `
void main(){int i=int(uMe+.5);vec3 e=uCam,d=vW-e;gFP=1./uPx;float A=dot(d.xz,d.xz),B=dot(e.xz,d.xz),C=dot(e.xz,e.xz)-uGeo.x*uGeo.x,t=(-B+sqrt(max(B*B-A*C,0.)))/A;vec3 p=e+d*t;float a0=float(i)*SECT,ca=cos(a0),sa=sin(a0),th=atan(p.x*ca-p.z*sa,p.z*ca+p.x*sa);
  vec4 w=texture(uBw,vec3(th/SECT/1.04+.5,p.y/uGeo.y,float(i)),-.45);float dm=smoothstep(0.,.5,clamp((1.-w.a)*2.,0.,1.))*step(p.y,uGeo.w+.9)*step(-.02,p.y);if(dm<.004)discard;
  vec3 c=inArch(e,d,float(i),gFP*length(d));
  if(uOpen<=.003){if(uQ.w>.5){float sh=shim(th+a0,p.y);vec3 sp=spots(th+a0,p.y,p.xz/uGeo.x)*(.35+.9*sh+.45*uAir.x);c=c*(.985+sh*.13*(1.+.7*uAir.x)+sp*.30);}c=mix(c,wand(c,p),.52);}
  o=vec4(fin(c,p)*dm,dm);}`;
  /* the lamp, as the glass gives it back */
  SH.sLampF = head + `
void main(){vec2 q=vec2(vU.x+.5,1.-vU.y);if(q.x<.02||q.x>.98||q.y<.02||q.y>.98)discard;vec3 c=texture(uLamp,q,-.3).rgb;float l=max(c.r,max(c.g,c.b)),a=smoothstep(.02,.34,l)*smoothstep(.02,.16,q.y);c*=1.12;o=vec4(c*a*.5,a*.86)*uSo.z;}`;

  /* ---------- the hall, carved ----------
     every arch, every animal, every column is there: films/carve.py read out of the photographs how deep they are, films/lamps.py lit them as a museum is lit.
     the photograph lies on the carving. what moves with the eye is only what moves in the world: one thing slides before another, and the light runs over the gold and over the polished stone */
  SH.carveV = `layout(location=0) in vec4 aP;layout(location=1) in vec2 aT;layout(location=2) in vec3 aN;layout(location=3) in vec4 aL;layout(location=4) in vec3 aQ;uniform mat4 uVP;uniform float uMy,uRel;uniform vec4 uAt[12],uFe,uMi;out vec3 vW,vN;out vec4 vL;out vec2 vU,vF;out float vG;
/* a mirror as a lamp: a warm window of light in its arch. uFe: how much of the evening is out, how far its light has run. uMi: which arches are mirrors */
float win(float m,vec3 w,vec3 n){if(m<-.5)return 0.;float a=m*.52359878;vec3 d=vec3(sin(a),0.,cos(a)),l=d*10.15+vec3(0.,2.7,0.)-w;float q=length(l);l/=max(q,.01);return(.20+.80*max(dot(n,l),0.))*max(dot(l,d)*.92+.08,0.)/(1.+q*q*.026)*smoothstep(uFe.y+1.2,uFe.y-1.8,q);}
void main(){vec4 at=uAt[gl_InstanceID+int(aP.w*32767.+.5)];float rel=uRel<0.?at.w:uRel;vec3 p=mix(aQ,aP.xyz,rel)*12.;vW=vec3(p.x*at.x+p.z*at.y,p.y,p.z*at.x-p.x*at.y);vec3 n=mix(vec3(0.,0.,-1.),aN,rel);vN=vec3(n.x*at.x+n.z*at.y,n.y,n.z*at.x-n.x*at.y);vU=aT;vL=aL;vF=at.zw;vG=uFe.x<.002?0.:win(uMi.x,vW,vN)+win(uMi.y,vW,vN)+win(uMi.z,vW,vN)+win(uMi.w,vW,vN);gl_Position=uVP*vec4(vW.x,vW.y*uMy,-vW.z,1.);}`;
  const chead = must(must(head, 'flat in int vI;', 'in vec2 vF;in float vG;\n#define vI int(vF.x+.5)\n'), 'in vec2 vU;', 'in vec2 vU;in vec3 vN;in vec4 vL;uniform sampler2D uEnv;uniform vec4 uKi;') + `
/* the edge of a door, measured where the stone really stands: inside it full light, a hand's breadth of shade, and behind the arch nothing */
float rim(float a){float x=vW.x*cos(a)-vW.z*sin(a),y=vW.y-3.64,k=y>0.?length(vec2(x/1.655,y/1.598)):abs(x)/1.668;return .008+.992*smoothstep(1.,.962,k);}
/* at the very edge of a door, where the photograph has the wall already, its stone goes on as its own mirror image. asked at every point and not at the corners of the net: a net of few points would drag the picture along */
vec2 foldP(vec2 p){float yc=uGeo.w-1.60,m=uGeo.z-.045-.030*uGa*smoothstep(0.,.5,p.y-yc);if(p.y>yc){float r=length(vec2(p.x,p.y-yc));if(r>m){float f=(2.*m-r)/r;p=vec2(p.x*f,yc+(p.y-yc)*f);}}else if(abs(p.x)>m)p.x=sign(p.x)*(2.*m-abs(p.x));return p;}
vec2 fold(vec2 u){float th=(u.x-.5)*1.04*SECT,dz=uTop.w+9.6,k=dz/(cos(th)*uGeo.x+9.6);vec2 p=vec2(sin(th)*uGeo.x*k,2.64+(u.y*uGeo.y-2.64)*k),f=foldP(p);if(f==p)return u;
  float A=f.x*f.x+dz*dz,B=-9.6*dz,tt=(-B+sqrt(max(B*B-A*(92.16-uGeo.x*uGeo.x),0.)))/A;return vec2(atan(f.x*tt,dz*tt-9.6)/SECT/1.04+.5,(2.64+(f.y-2.64)*tt)/uGeo.y);}
bool glassy(int i){vec4 q=abs(uMi-float(i));return min(min(q.x,q.y),min(q.z,q.w))<.5;}
vec3 warm(vec3 c){if(uFe.x<.002)return c;float g=vG/(1.+.55*vG);return c*mix(vec3(1.),vec3(.90,.85,.80),uFe.x)+(c*vec3(1.,.745,.46)*1.30+vec3(1.,.66,.30)*.012)*g*uFe.x;}
vec3 envAt(vec3 r,float l){return textureLod(uEnv,vec2(atan(r.x,r.z)/TAU+.5,acos(clamp(r.y,-1.,1.))*.31830989),l).rgb*2.;}
float isGold(vec3 c){return smoothstep(.33,.50,(c.r-c.b)/max(c.r,.05))*smoothstep(.05,.16,c.r);}
/* gold gives back the room it stands in; the photograph knows its shape. polished stone gives back a little, and more when one looks along it */
vec3 gleam(vec3 c,float g,float wet,float ro){vec3 V=normalize(uCam-vW),N=normalize(vN);float nv=clamp(dot(N,V),0.,1.);vec3 r=reflect(-V,N);float f=1.-nv;f*=f;f*=f*(1.-nv);
  vec3 e=envAt(r,g>.5?1.8:ro);e=mix(vec3(dot(e,vec3(.30,.59,.11))),e,mix(.62,.25,g));vec3 gold=c*(.50+vec3(1.06,1.,.92)*e*1.30);c=mix(c,gold,g*.80);return c+(1.-min(c,.96))*e*(wet*(.055+.62*f))*(1.-g);}
`;
  SH.cStoneF = chead + `
void main(){int i=vI;vec4 L=uLit[i];bool me=i==int(uMe+.5);float door=uKi.x;vec2 uv=door>.5?fold(vU):vU;float th=(uv.x-.5)*1.04*SECT,x=sin(th)*uGeo.x,ax=abs(x),y=uv.y*uGeo.y;vec2 q=film(x,y);
  bool mir=door>.5&&glassy(i);if(door>.5&&!mir&&uSo.y<.5){vec2 g=lids(breath(q,i),i)-q;uv+=vec2(g.x*3.5/(SECT*uGeo.x*1.04),-g.y*3.5/PA/uGeo.y);}
  vec3 c=texture(uBw,vec3(uv,float(i)),uSo.z-.5).rgb*1.25;if(door<.5)c*=vL.a*2.5;
  /* the opening: the bare slab, and the animal comes out of it, from its heart outwards. the edge of what is already there follows the grain of the stone */
  if(vF.y<.999&&door>.5){vec3 b=texture(uSto,vec3(q,float(i))).rgb*1.25;float f=length((q-vec2(.5,.46))*vec2(1.,1.7778))/.70,n=dot(b,vec3(.33)),k=smoothstep(0.,.34,vF.y*1.42-f*(1.12-.55*n)-.02);c=mix(b,c,k)+mix(uCa[i],vec3(1.,.93,.8),.5)*k*(1.-k)*vF.y*(1.-vF.y)*2.6;}
  if(L.x>.003){float dd=length(max(vec2(ax-uGeo.z,y-uGeo.w+.9),0.));c*=door>.5?vec3(1.+.12*L.x)+uCa[i]*exp(-(1.-q.y)*3.4)*.34*L.x:1.+uCa[i]*L.x*exp(-dd*1.5)*.30;}
  float gls=0.;if(mir){float yc=uGeo.w-1.60,d=y>yc?1.725-length(vec2(x,y-yc)):min(1.725-ax,y),l=dot(c,vec3(.3,.59,.11));gls=smoothstep(.336,.352,d);
    /* the evening in the mirror moves: a pane of the film lies exactly where the still picture hangs */
    if(uAlive>.004){vec2 a=clamp((uv-vec2(.2485,.040))/vec2(.503,.643),vec2(.004,.003),vec2(.996,.997));c=mix(c,texture(uAll,vec2((float(i<3?0:i<6?1:i<9?2:3)+a.x)*.25,1.-a.y)).rgb*1.25,smoothstep(.385,.410,d)*uAlive);l=dot(c,vec3(.3,.59,.11));}
    float tw=vn(vec2(q.x*34.+7.*float(i),q.y*60.)+uT*vec2(.8,1.5))+vn(vec2(q.x*71.,q.y*126.+3.*float(i))-uT*vec2(1.1,2.3))-1.;c*=(1.+gls*smoothstep(.34,.80,l)*tw*.30)*(1.+gls*.34);float f=uFe.x*smoothstep(0.,2.,uFe.y);c+=(c*vec3(.56,.47,.34)*(1.-.62*gls*min(l,1.))+vec3(1.,.78,.48)*(.006+.03*l))*f*mix(.35,1.,gls);}
  if(door>.5&&uGa>.5)c*=rim(float(i)*SECT);
  c=mix(warm(c),c,gls*.8);
  /* what is brightest in the evening stays gold, and the crystal and the linen keep their folds: it is pressed down whole, in its own colour */
  if(gls>.01&&uFe.x>.002){c*=1.-.12*gls*uFe.x;float mx=max(c.r,max(c.g,c.b));if(mx>.74)c*=mix(1.,(.74+.52*(1.-exp((.74-mx)/.70)))/mx,gls*uFe.x*.88);}
  if(mir)c*=1.+2.0*(1.-smoothstep(.10,.75,uLight))*uFe.x*mix(.25,1.,gls);   /* while the hall is dark, the mirrors are its only windows */
  if(uSo.y>.5){if(door>.5&&me&&uOpen>.12){vec2 q2=clamp(q,vec2(.002),vec2(.998));vec3 b=texture(uRoo,vec3(q2,float(i))).rgb;if(uLive>.01)b=mix(b,textureLod(uW,q2,0.).rgb,uLive);c=mix(c,b*mix(1.6,1.05,uGa)*(.9+uHaze),smoothstep(.12,.70,uOpen));}o=vec4(c*mix(.74,1.12,door)*.5,1.);return;}
  float g=door>.5?(mir?isGold(c)*(1.-gls)*.75:0.):isGold(c),lm=dot(c,vec3(.3,.59,.11));c=gleam(c,g,mir?mix(.5,1.15,gls):door>.5?vL.a*(.35+1.5*lm):uKi.w*(.4+.8*lm),mir?.7:door>.5?1.7:.6);
  if(uQ.w>.5){float tw=th+float(i)*SECT;vec3 sp=spots(tw,vW.y,vW.xz/uGeo.x)*(.45+.45*uAir.x);c+=c*sp*mix(.30,.20,door)+sp*.012*(1.-door);}
  if(uTc.w>.004){vec3 lt=wand(c,vW);c=mix(lt,mix(c,lt,.52),door);}
  o=vec4(fin(c,vW),1.);}`;
  SH.cColF = chead + `
void main(){vec2 mu=vU;if(vU.y>.285&&vU.x<.632){int q=int(floor(vF.y/SECT+.25));if((q&1)==1)mu.x=.631-vU.x;if((q&2)==2)mu.y=1.284-vU.y;}   /* no two neighbours are cut from the same side of the block */
  vec3 t=texture(uCol,mu,uSo.z-.5).rgb,l=vL.rgb*2.5;bool leaf=vU.y<.285&&vU.x>.655;float g=leaf?0.:isGold(t);vec3 c=t*l;float a=vF.y/SECT;vec3 N=normalize(vN);
  c=warm(c);if(uSo.y>.5){o=vec4(c*.74*.5,1.);return;}
  /* the door beside it lights its flank */
  {vec2 In=normalize(vec2(sin(vF.y),cos(vF.y))),rt=vec2(In.y,-In.x);float sd=dot(N.xz,rt);int i0=door(floor(a)),i1=door(floor(a)+1.);c+=c*(uCa[i0]*uLit[i0].x*max(-sd,0.)+uCa[i1]*uLit[i1].x*max(sd,0.))*.42*exp(-max(vW.y-3.,0.)*.5);}
  if(leaf){vec3 V=normalize(uCam-vW),rr=reflect(-V,N);float oc=smoothstep(.05,.42,vL.a),nv=clamp(dot(N,V),0.,1.);vec3 e=envAt(rr,1.6);e=mix(vec3(dot(e,vec3(.30,.59,.11))),e,.22)*(1.+.9*vG*uFe.x);c=t*(l*.74*(.40+.60*oc)+e*vec3(1.07,1.,.86)*(1.10+.5*pow(1.-nv,3.))*(.12+.88*oc));}
  else c=gleam(c,g,uKi.w*.8*clamp(vL.a*3.2,.25,1.),2.4);
  if(uQ.w>.5){vec3 sp=spots(vF.y+vU.x*.2,vW.y,vW.xz/uGeo.x)*(.5+.45*uAir.x);c+=c*sp*.30;c=wand(c,vW);}
  o=vec4(fin(c,vW),1.);}`;
  SH.cDomeF = chead + `
void main(){vec3 e=vec3(uCam.x,uCam.y*uMy,uCam.z),d=vW-e;vec3 c=texture(uBd,vec3(vU,float(vI)),-.4).rgb*1.25;
  if(d.y>0.){vec2 q=(e+d*((uSo.z-e.y)/d.y)).xz;c+=vec3(1.,.90,.70)*.10*exp(-max(length(q)/uTop.z-.9,0.)*2.2);}
  c=warm(c);if(uSo.y>.5){o=vec4(c*.5,1.);return;}
  float g=isGold(c)*step(.404,abs(vU.x-.5)*1.04);c=gleam(c,g,.55*(1.-g),.6);o=vec4(fin(c,vW),1.);}`;
  /* the door that lives, on the same carving */
  if (window.HALL && HALL.gala) SH.sLampF = head + `
uniform sampler2D uLamp2;void main(){float k=smoothstep(.58,.72,uSo.w),sd=1.-smoothstep(.70,.86,uSo.w);vec2 q=vec2(vU.x+.5,1.-vU.y);vec3 c=vec3(0.);if(sd>.001&&q.x>.02&&q.x<.98&&q.y>.02&&q.y<.98)c=texture(uLamp,q,-.3).rgb;   /* one view is whole before the other goes: it is never a ghost */
  /* seen from below it is a round thing of its own, cut out, and nearer to the eye */
  vec2 z=(q-vec2(.5,.52))*vec2(2.045,1.15)/mix(1.15,2.5,smoothstep(.80,.97,uSo.w))+.5;vec4 b=vec4(0.);if(k>.001&&z.x>.004&&z.x<.996&&z.y>.004&&z.y<.996)b=texture(uLamp2,z,-.4)*k;float l=max(c.r,max(c.g,c.b)),a=smoothstep(.015,.30,l)*sd;c*=1.12;float y=dot(b.rgb,vec3(.3,.59,.11));o=vec4(c*a*.5*(1.-b.a)+b.rgb*(.62+.75*y),max(a*.90,b.a))*uSo.z;}`;
  { const D = SH.sDoorF.slice(head.length); let t = must(D, get('vec3 light('), `vec3 light(vec3 c,vec2 t,vec3 col,float g){float low=exp(-(1.-t.y)*3.4);return c*(1.+.12*g)+c*col*low*.34*g+mix(col,vec3(1.,.95,.86),.75)*exp(-(1.-t.y)*46.)*.30*g;}
`);
    /* the stone of the door is the carved picture that hangs there. only what the film brings is new, and it is put into the same light */
    t = must(t, get('vec3 stone('), `vec3 gL=vec3(1.);float gM=1.;   /* gM: how many points of the film one point of the screen covers. from afar it is read in four places, so the veins of a dark stone do not glitter */
vec3 stone(vec2 t,int i,bool me,float lod){vec2 fp=foldP(vec2((t.x-.5)*3.5,uGeo.w-(t.y-.055)*3.5/PA));float dx=fp.x,dy=fp.y,dz=uTop.w+9.6,A=dx*dx+dz*dz,B=-9.6*dz,tt=(-B+sqrt(max(B*B-A*(92.16-uGeo.x*uGeo.x),0.)))/A;
  vec2 uv=vec2(atan(dx*tt,dz*tt-9.6)/SECT/1.04+.5,(2.64+(dy-2.64)*tt)/uGeo.y);vec3 a=textureLod(uBw,vec3(uv,float(i)),max(lod+.2,0.)).rgb*1.25;
  if(me&&uFilm>.002){vec2 q=(t-uFace.xy)*vec2(1.,1.7778);float b=exp(-dot(q,q)/(uFace.z*uFace.z));vec2 z=clamp(t-uLook*b,vec2(.004),vec2(.996)),w=min(max(gM-1.,0.)*.27,1.4)*vec2(1./720.,1./1280.);vec3 c=.25*(textureLod(uA,z+w,0.).rgb+textureLod(uA,z-w,0.).rgb+textureLod(uA,z+vec2(w.x,-w.y),0.).rgb+textureLod(uA,z+vec2(-w.x,w.y),0.).rgb);float y=dot(c,vec3(.30,.59,.11));c=mix(vec3(y),c,uKi.y);c=mix(c,c*c*(3.-2.*c),.18)*vec3(1.02,.99,.965)*gL*uKi.w;a=mix(a,c,uFilm);}
  return a;}
`);
    t = t.slice(0, t.indexOf('\nvoid main(){'));
    SH.cDoorF = chead + t + `
void main(){int i=int(uMe+.5);float a0=float(i)*SECT,ca=cos(a0),sa=sin(a0),th=(vU.x-.5)*1.04*SECT;vec3 e=uCam,d=vW-e,p=vec3(sin(a0+th)*uGeo.x,vU.y*uGeo.y,cos(a0+th)*uGeo.x);gFP=1./uPx;float fp=gFP*length(d);gM=fp*205.7;gL=mix(vL.rgb*2.5,vec3(1.),clamp(uOpen*3.,0.,1.));vec3 c;
  /* while it is closed the picture lies on the carving, seen from where it was photographed. open, it is a real doorway. one question, asked once: some cards take minutes to learn a program that asks it twice */
  bool shut=uOpen<=.003;vec3 e0=shut?vec3(-sa*9.6,2.64,-ca*9.6):e,d0=shut?p-e0:d;c=inArch(e0,d0,float(i),fp);float k=shut?1.-uCrack:0.;
  /* the shade of the niche, the warmth of the evening and the glints come and go with the way of the door, or the slab would jump in its arch in the very moment it shuts */
  float sh=smoothstep(.14,.0,uOpen);vec3 rm=uGa>.5?vec3(rim(a0)):vec3(1.);
  c=mix(textureLod(uBw,vec3(fold(vU),float(i)),max(0.,log2(fp*190.)-.5)).rgb*1.25*rm,c*mix(vec3(1.),rm,sh),uKi.x);float lm=dot(c,vec3(.3,.59,.11));c=gleam(c,0.,uKi.z*(.35+1.5*lm)*k,1.7);
  if(sh>.001){c=mix(c,warm(c),sh);if(uQ.w>.5){vec3 sp=spots(th+a0,vW.y,vW.xz/uGeo.x)*(.45+.45*uAir.x);c+=c*sp*.20*sh;}c=mix(c,wand(c,vW),.52*sh);}
  o=vec4(fin(c,vW),1.);}`; }
{ let F = must(SH.sFloorF, 'a=clamp((uGeo.x-r)/max(fwidth(r),1e-4)+.5,0.,1.);if(a<.004)discard;', 'a=1.;');
    F = must(F, 'float fr=.12+.62*pow(1.-s,4.6);c=c*vec3(.93,.98,1.)*(1.-fr*.82)+rf*fr;', 'float cl=dot(c,vec3(.3,.59,.11));c=mix(vec3(cl),c,.80);c*=c*.40+.33;float fr=.17+.66*pow(1.-s,4.2);c=c*vec3(.90,.97,1.06)*(1.-fr*.86)+rf*fr;');
    F = must(F, 'c+=vec3(.75,.86,1.)*max(ve-.10,0.)*.16;', 'c+=vec3(.80,.88,1.)*max(ve-.10,0.)*.23;');
    F = must(F, 'if(r<3.6)c+=vec3(1.,.96,.90)*((r<1.6?exp(-r*r*2.6)*.55:0.)+exp(-r*r*.45)*.10);', 'if(r<3.6)c+=vec3(1.,.93,.82)*((r<1.6?exp(-r*r*3.4)*.30:0.)+exp(-r*r*.5)*.05);');
    F = must(F, '(exp(-abs(R-.06-z)*8.)*1.35+exp(-max(R-z,0.)*1.5)*.20)*(.85+.5*uLit[i].x)', '(exp(-abs(R+.10-z)*13.)*.62+exp(-max(R-z,0.)*1.7)*.11)*(.80+.6*uLit[i].x)');
    F = must(F, 'vec3 c=glass(e,P-e,1.);', 'vec3 c=glass(e,P-e,1.);if(uFe.x>.002)c+=(pool(uMi.x,P)+pool(uMi.y,P)+pool(uMi.z,P)+pool(uMi.w,P))*uFe.x;'); F = must(F, '\nvoid main(){vec3 P=', `
vec3 pool(float m,vec3 P){if(m<-.5)return vec3(0.);float a=m*SECT;vec2 d=vec2(sin(a),cos(a));float z=10.25-dot(P.xz,d),x=abs(P.x*d.y-P.z*d.x),w=1.35+z*.20;if(z<0.||x>w)return vec3(0.);
  float f=smoothstep(w,w*.62,x)*exp(-z*.135)*smoothstep(uFe.y+1.2,uFe.y-2.,z),k=textureLod(uCau,vec2(x*.16+m*.3,z*.13-uT*.03),2.).r;return vec3(1.,.70,.36)*f*(.16+.30*k);}
void main(){vec3 P=`);
    SH.cFloorF = F;
    /* the floor of a gala: polished black marble, a mirror, and golden lines let into it. nothing lies under it. the lines are drawn, so they are sharp from every place */
    SH.noirF = must(head, 'flat in int vI;', 'flat in int vI;flat in vec2 vCs;flat in vec4 vCc;') + F.slice(F.indexOf('vec3 pool('), F.indexOf('void main(){vec3 P=')) + `
/* qn: how wide a point of the screen lies on the stone, across a line: the flatter one looks along it, the wider. a line is as soft as the point it falls in, so it never breaks into dashes, and a line thinner than a point grows paler instead */
vec3 gE;float gS;vec2 qn(vec2 n){float p=min(gE.x+gE.x*abs(dot(n,gE.yz))*gS,.16);return vec2(p,1./p);}
float ln(float d,float w,vec2 p){float t=clamp((w+p.x-abs(d))*p.y*.7407,0.,1.);return t*t*(3.-t-t)*min(1.,.34+w*p.y);}
void main(){vec3 P=vec3(vW.x,0.,vW.z),d=P-uCam;float len=length(d),s=-d.y/len,r=length(P.xz),R=uGeo.x;vec2 G=P.xz;gE=vec3(len/uPx,d.xz/max(length(d.xz),1e-3));gS=1./max(s,.063)-1.;
  vec2 sp=gl_FragCoord.xy*uScr.xy*uSo.w;vec3 rf=textureLod(uRef,sp,0.).rgb*2.;
  vec3 m=texture(uVein,G/3.6+vec2(.13,.41)).rgb;float lamp=.42+.95*exp(-r*r*.030),fr=.20+.72*pow(1.-s,3.1);
  float x=dot(G,vec2(vCs.x,-vCs.y)),z=dot(G,vCs.yx),g=0.;vec2 cz=x<0.?vCc.xy:vCc.zw,cN;cz/=length(cz);cN=vec2(cz.y,-cz.x);vec2 q=qn(vec2(vCs.x,-vCs.y)),qc=qn(cN),qr=qn(G/max(r,1e-3));
  /* two lines to every door, one to every column, and in the middle a rose of twelve petals between two rings */
  g=max(g,ln(abs(x)-.115,.014,q)*step(2.06,r)*step(r,R-1.02));{float cx=dot(G,cN);g=max(g,ln(cx,.009,qc)*step(2.06,r)*step(r,R-1.35)*step(0.,dot(G,cz)));}
  g=max(g,ln(r-2.06,.022,qr));g=max(g,ln(r-1.90,.008,qr));g=max(g,ln(r-(R-1.02),.020,qr));g=max(g,ln(r-(R-1.16),.007,qr));
  /* the rose, as it lies in the photographed floor: twelve long leaves to the doors, twelve behind them, each with its rib and its veins */
  if(r<1.90){float k=clamp((z-.40)/1.36,0.,1.),w1=.215*pow(sin(3.14159*pow(k,.86)),.80)*step(.40,z)*step(z,1.76),ax=abs(x),in1=step(ax,w1);g=max(g,ln(ax-w1,.0105,q)*step(.40,z)*step(z,1.77));g=max(g,ln(x,.0065,q)*step(.40,z)*step(z,1.70));
    float vn2=abs(fract((z-ax*1.25)*8.2)-.5)/8.2;vec2 qv=qn(vCs.yx)*vec2(1.4,.714);g=max(g,ln(vn2,.0045,qv)*in1*step(.52,z)*step(z,1.60)*clamp((.075-qv.x)*18.,0.,.85));
    float x2=abs(dot(G,cN)),z2=dot(G,cz),k2=clamp((z2-.62)/1.06,0.,1.),w2=.20*pow(sin(3.14159*pow(k2,.95)),.85)*step(.62,z2)*step(z2,1.68);g=max(g,ln(x2-w2,.0095,qc)*step(.80,z2)*step(z2,1.69)*(1.-in1));g=max(g,ln(x2,.006,qc)*step(.95,z2)*step(z2,1.62)*(1.-in1));
    g=max(g,ln(r-.37,.017,qr));g=max(g,ln(r-.29,.007,qr));}
  vec3 c=m*lamp*1.05*(1.-fr*.70)+rf*fr*vec3(1.02,1.,.97);
  /* the gold gives back the room in its own colour, and a little of it always shines */
  float l=dot(rf,vec3(.3,.59,.11));vec3 go=vec3(.94,.66,.31)*(.20+.42*lamp+.95*l*(.45+fr));c=mix(c,go,g*.94);
  {vec2 q2=G-(x<0.?vCc.xy:vCc.zw);float qq=dot(q2,q2);if(qq<2.6)c*=1.-.45*exp(-qq*2.4);}c*=1.-.42*smoothstep(R-.62,R+.02,r);
  int i=door(float(vI));{float ins=smoothstep(uGeo.z+.10,uGeo.z-.10,abs(x));c+=mix(uCa[i],vec3(1.,.86,.62),.72)*ins*exp(-max(R-z,0.)*1.7)*.10*(.35+.9*uLit[i].x);
   if(uOpen>.001&&i==int(uMe+.5))c+=(uC2*.42+vec3(.56,.50,.42))*min(1.,uOpen*1.6)*exp(-abs(R-z)*.36)*exp(-x*x*.16)*(.34+.62*uHaze)*.26;}
  if(uTc.w>.004){vec3 q3=vec3(G.x,0.,G.y)-uTc.xyz;float dd=dot(q3,q3);c+=uTk*uTc.w*(exp(-dd*1.1)*.10+exp(-dd*9.)*.30)+c*uTk*uTc.w*exp(-dd*.5)*.6;}
  vec2 hd=(G-uHer.xy)*vec2(1.,1.7);{float qq=dot(hd,hd);if(qq<.8)c*=1.-.40*uHer.z*exp(-qq*8.);}
  for(int k=0;k<5;k++){vec4 q4=uStep[k];if(q4.z<0.)continue;float dd=length(G-q4.xy),ag=q4.z;c+=(vec3(1.,.80,.50)*.85+.15)*(exp(-pow((dd-ag*1.5)*4.6,2.))*exp(-ag*1.6)*.30+exp(-dd*dd*14.)*exp(-ag*2.8)*.25);}
  if(uFe.x>.002)c+=(pool(uMi.x,P)+pool(uMi.y,P)+pool(uMi.z,P)+pool(uMi.w,P))*uFe.x*.8;
  o=vec4(fin(c,P),1.);}`; }
}

/* עולם המראות · hall12 · sound.js · v1
   Every sound comes from the place where it happens. The doors are tuned: looking round the hall plays it. */
'use strict';
window.HallSound = (() => {
  const C = window.HALL.sound || {}, TAU = Math.PI * 2;
  let ac, master, hall, musicG, sfx, voiceG, duckT = 1, on = true, started = false; const buf = {}, last = {};
  const NOTES = C.notes || [329.6, 392, 440, 493.9, 587.3, 659.3, 784, 880, 987.8, 1174.7, 1318.5, 1568], BASE = C.noteBase || 1140;
  const AC = window.AudioContext || window.webkitAudioContext;
  function init() {                                       /* inside the first touch */
    if (ac || !AC) { if (ac && ac.state !== 'running') ac.resume(); return; }
    ac = new AC({ latencyHint: 'interactive' }); if (ac.state !== 'running') ac.resume();
    const comp = ac.createDynamicsCompressor(); comp.threshold.value = -9; comp.ratio.value = 5; comp.attack.value = .004; comp.release.value = .22; comp.connect(ac.destination);
    master = ac.createGain(); master.gain.value = on ? 1 : 0; master.connect(comp);
    sfx = ac.createGain(); sfx.connect(master); voiceG = ac.createGain(); voiceG.connect(master);
    musicG = ac.createGain(); musicG.gain.value = 0; musicG.connect(master);
    /* the hall answers: two long echoes that cross from ear to ear */
    hall = ac.createGain(); hall.gain.value = .34; const lp = ac.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 2600;
    const a = ac.createDelay(1), b = ac.createDelay(1), fa = ac.createGain(), fb = ac.createGain(), m = ac.createChannelMerger(2); a.delayTime.value = .137; b.delayTime.value = .211; fa.gain.value = fb.gain.value = .46;
    hall.connect(lp); lp.connect(a); a.connect(fa); fa.connect(b); b.connect(fb); fb.connect(a); a.connect(m, 0, 0); b.connect(m, 0, 1); m.connect(master);
    for (const k in C.files || {}) if (k !== 'music') load(k);
    /* the music is not a player that a phone may stop when a figure speaks. it is held whole, and goes round for ever, to the sample */
    try { if (navigator.audioSession) navigator.audioSession.type = 'playback'; } catch (e) { }
    if (C.files && C.files.music) fetchSong().then(b => new Promise((ok, no) => ac.decodeAudioData(b, ok, no))).then(b => { buf.music = b; if (started) song(0, .05); }).catch(() => { });
    document.addEventListener('visibilitychange', () => { if (!ac) return; if (document.hidden) { ac.suspend(); } else ac.resume(); });
    const up = () => { if (ac.state !== 'running' && !document.hidden) ac.resume(); }; addEventListener('pointerup', up, true); addEventListener('touchend', up, true);
  }
  let early = null, mus = null, t0 = 0; const LOOP = C.loop || [.1, 72];
  const fetchSong = () => early || (early = fetch(C.files.music).then(r => { if (!r.ok) throw 0; return r.arrayBuffer(); }).catch(e => { early = null; throw e; }));
  if (C.files && C.files.music) addEventListener('load', () => setTimeout(() => fetchSong().catch(() => { }), 1500));   /* it is there before the first touch, and stands in nobody's way */
  /* the song from any second of it. the one that plays now goes out while the new one comes in */
  function song(from, fade) {
    if (!ac || !buf.music) return false; const t = ac.currentTime + .02, f = fade || .02, s = ac.createBufferSource(), g = ac.createGain(); s.buffer = buf.music; s.loop = true; s.loopStart = LOOP[0]; s.loopEnd = Math.min(buf.music.duration, LOOP[0] + LOOP[1]); s.connect(g); g.connect(musicG);
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(1, t + f); s.start(t, LOOP[0] + (from || 0)); if (mus) { const o = mus; o.g.gain.cancelScheduledValues(t); o.g.gain.setValueAtTime(1, t); o.g.gain.linearRampToValueAtTime(0, t + f); try { o.s.stop(t + f + .05); } catch (e) { } }
    mus = { s, g }; t0 = t - (from || 0); return true;
  }
  /* how many seconds until the song comes to this place. null: nothing is heard */
  const until = x => !mus || !ac || ac.state !== 'running' ? null : ((x - (ac.currentTime - t0)) % LOOP[1] + LOOP[1]) % LOOP[1];
  const load = k => fetch(C.files[k]).then(r => r.arrayBuffer()).then(b => new Promise((ok, no) => ac.decodeAudioData(b, ok, no))).then(b => { buf[k] = b; }).catch(() => { });
  function begin() {                                      /* the music rises out of the dark */
    if (!ac || started) return; started = true; song(0, .05);
    level(.62, 1.6);
  }
  function level(v, s) { if (!ac) return; duckT = v; const g = musicG.gain, t = ac.currentTime; g.cancelScheduledValues(t); g.setValueAtTime(g.value, t); g.linearRampToValueAtTime(v, t + (s || .5)); }
  /* a point in the hall: angle from the north door, distance in metres */
  function place(th, r, y) {
    const p = ac.createPanner(); p.panningModel = 'HRTF'; p.distanceModel = 'inverse'; p.refDistance = 4; p.rolloffFactor = .55; move(p, th, r, y); return p;
  }
  function move(p, th, r, y) { const x = Math.sin(th) * r, z = -Math.cos(th) * r; if (p.positionX) { p.positionX.value = x; p.positionY.value = y || 0; p.positionZ.value = z; } else p.setPosition(x, y || 0, z); }
  function play(k, o) {
    if (!ac || !on || !buf[k]) return null; o = o || {};
    const now = ac.currentTime, gap = o.gap || .03; if (last[k] && now - last[k] < gap) return null; last[k] = now;
    const s = ac.createBufferSource(), g = ac.createGain(); s.buffer = buf[k]; s.playbackRate.value = o.rate || 1; g.gain.value = o.vol === undefined ? 1 : o.vol; s.connect(g);
    let out = g; if (o.th !== undefined) { const p = place(o.th, o.r || 6, o.y || 0); g.connect(p); out = p; }
    out.connect(sfx); if (o.echo) { const e = ac.createGain(); e.gain.value = o.echo; g.connect(e); e.connect(hall); }
    if (o.off !== undefined) s.start(now + (o.wait || 0), o.off, o.dur || 1); else s.start(now + (o.wait || 0)); return s;
  }
  const note = (i, th, vol, wait) => { last.note = 0; return play('note', { rate: NOTES[i % NOTES.length] / BASE, vol: vol || .2, th, r: 6.5, y: 1, echo: .8, wait }); };
  let stepN = 0;
  function step(side) { stepN = (stepN + 1 + Math.floor(Math.random() * 2)) % 6; play('steps', { off: stepN * .5, dur: .46, vol: .5, th: side > 0 ? 1.2 : -1.2, r: 1, y: -1.6, echo: 1.1, rate: .94 + Math.random() * .1 }); }
  /* the voice of a figure stays on its own door while she turns her head */
  function voice(video, th) {
    if (!ac) return null;
    if (!video._src) { try { video._src = ac.createMediaElementSource(video); video._g = ac.createGain(); video._p = place(th, 6, .6); video._src.connect(video._g); video._g.connect(video._p); video._p.connect(voiceG); const e = ac.createGain(); e.gain.value = .22; video._g.connect(e); e.connect(hall); video._g.gain.value = 1.35; } catch (e) { return null; } }
    move(video._p, th, 6, .6); return video._g;
  }
  function look(yaw, pitch, x, z) {
    if (!ac) return; const l = ac.listener, fx = Math.sin(yaw), fz = -Math.cos(yaw);
    if (l.forwardX) { l.forwardX.value = fx; l.forwardY.value = 0; l.forwardZ.value = fz; l.upX.value = 0; l.upY.value = 1; l.upZ.value = 0; l.positionX.value = x || 0; l.positionY.value = 0; l.positionZ.value = z || 0; }
    else { l.setOrientation(fx, 0, fz, 0, 1, 0); l.setPosition(x || 0, 0, z || 0); }
  }
  function mute(m) { on = !m; if (!ac) return; const g = master.gain, t = ac.currentTime; g.cancelScheduledValues(t); g.setValueAtTime(g.value, t); g.linearRampToValueAtTime(on ? 1 : 0, t + .25); }
  return { init, begin, level, song, until, play, note, step, voice, look, mute, get on() { return on; }, get ready() { return !!ac; }, get ctx() { return ac; }, buf };
})();

/* עולם המראות · hall12 · biz.js · v1
   The business in the hall: its name in gold, one button that is always there, the two documents the law asks for, and the way a lead goes home. */
'use strict';
window.HallBiz = (() => {
  const B = window.HALL_BIZ || {}, D = document, esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const intl = p => { const d = String(p || '').replace(/\D/g, ''); return !d ? '' : d.startsWith('972') ? d : '972' + d.replace(/^0/, ''); };
  const wa = t => intl(B.whatsapp) ? `https://wa.me/${intl(B.whatsapp)}?text=${encodeURIComponent(t || B.hello || '')}` : '', tel = () => B.phone ? 'tel:+' + intl(B.phone) : '', waze = () => B.address ? 'https://waze.com/ul?navigate=yes&q=' + encodeURIComponent(B.address) : '';
  const say = t => { const e = D.querySelector('#toast'); if (!e) return; e.textContent = t; e.classList.add('on'); clearTimeout(say.t); say.t = setTimeout(() => e.classList.remove('on'), 3400); };
  /* a link when the business gave its details. an example when it did not, and only in the example site */
  const EX = { wa: 'לדוגמה: כאן נפתח הוואטסאפ של העסק.', tel: 'לדוגמה: כאן מתחילה שיחה עם העסק.', waze: 'לדוגמה: כאן נפתח הניווט אל העסק.', send: 'לדוגמה: אצל העסק ההודעה מגיעה ישר אליו. כאן בוחרים למי לשלוח.' };
  function wire(a, kind, text) {
    const u = kind === 'wa' ? wa(text) : kind === 'tel' ? tel() : waze(); a.hidden = !u && !B.demo;
    if (u) { a.href = u; if (kind !== 'tel') { a.target = '_blank'; a.rel = 'noopener'; } a.onclick = null; } else { a.href = '#'; a.setAttribute('role', 'button'); a.onclick = e => { e.preventDefault(); say(EX[kind]); }; }
    return a;
  }
  /* a green button with a message that is already written. in the example site nobody is waiting for it yet, so whoever tries it chooses where it goes */
  const GREEN = t => `<svg viewBox="0 0 26 26" aria-hidden="true"><path d="M13 3.600a9.200 9.200 0 00-7.900 13.900L3.800 22.200l4.900-1.250A9.200 9.200 0 1013 3.600z"/><path d="M9.900 9.300c-.5 3.200 3.500 7.200 6.700 6.700l.7-1.900-2.200-1.300-1.100.9c-1-.5-1.700-1.300-2.100-2.200l.9-1.100-1.200-2.100z"/></svg>${esc(t)}`;
  function send(a, text) { const n = intl(B.whatsapp); a.hidden = !n && !B.demo; a.href = `https://wa.me/${n}?text=${encodeURIComponent(text)}`; a.target = '_blank'; a.rel = 'noopener'; a.onclick = n ? null : () => say(EX.send); return a; }
  const miss = (v, what) => v ? esc(v) : `<mark>[${what}]</mark>`, who = () => miss(B.legalName || (B.demo ? '' : B.name), 'שם העסק'), mail = (p, e) => [p && `טלפון ${esc(p)}`, e && `דוא״ל ${esc(e)}`].filter(Boolean).join(', ') || '<mark>[טלפון או דוא״ל]</mark>';
  const access = () => `<p>${who()} רוצה שכל אדם יוכל להשתמש באתר, גם מי שגולש עם קורא מסך, רק במקלדת או בלי צליל.</p>
<h4>מה הותאם</h4><ul><li>כל האתר עובד במקלדת: חצים, Enter ו־Esc, עם סימון ברור של המקום.</li><li>שמות לכל הכפתורים והתמונות, עבור קוראי מסך.</li><li>כתוביות לדיבור של הדמויות.</li><li>טקסט גדול, רקע כהה יותר, ומצב של פחות תנועה.</li><li>ניגודיות הטקסטים נבחרה לפי רמה AA.</li><li>השתקת הצליל בלחיצה אחת.</li></ul>
<h4>מה עוד לא מלא</h4><p>האולם התלת־ממדי והסרטים הם חוויה חזותית. כל התוכן נמצא גם בתפריט ובחדרים כטקסט, אבל אין תיאור קולי לסרטים.</p>
<p>ההתאמות נעשו לפי תקנות שוויון זכויות לאנשים עם מוגבלות (התאמות נגישות לשירות), התשע״ג־2013, והתקן הישראלי 5568, ברמה AA.${B.accessChecked ? ` בדיקת נגישות: ${esc(B.accessChecked)}.` : ''}</p>
<h4>נתקלתם בקושי? ספרו לנו</h4><p>${miss(B.accessPerson, 'שם אחראי הנגישות')}. ${mail(B.accessPhone || B.phone, B.accessEmail || B.email)}. כתבו מה ניסיתם לעשות ובאיזה מכשיר, ונטפל בזה.</p><p>ההצהרה עודכנה ב־${esc(B.updated)}.</p>`;
  const live = () => !!(B.leads && B.leads.url && B.leads.id);
  const privacy = () => `${B.demo && live() ? '<p>זה אתר לדוגמה של עולם. שם וטלפון שתשאירו כאן מגיעים לחדר הבדיקה שלנו ונמחקים אחרי 24 שעות. הסימונים הצהובים מתמלאים בפרטים של כל עסק.</p>' : ''}<p>מי אחראי על המידע: ${who()}. ${mail(B.phone, B.email)}.</p>
<h4>איזה מידע, ולמה</h4>${window.HALL && HALL.gala ? '<p>האתר לא מבקש מכם פרטים. כשאתם בוחרים תאריך, נפתחת הודעת וואטסאפ מוכנה, ואתם מחליטים אם לשלוח אותה. מי ששולח, מוסר את הטלפון שלו ואת מה שכתב. אין חובה בחוק למסור פרטים, וזה תלוי רק ברצונכם.</p>' : '<p>בטופס ״צרו קשר״ אנחנו מבקשים שם וטלפון, כדי לחזור אליכם בקשר לפנייה. אין חובה בחוק למסור אותם, וזה תלוי רק ברצונכם. בלי הפרטים פשוט לא נוכל לחזור אליכם.</p>'}
<h4>למי המידע מגיע</h4><p>${live() ? `לעסק בלבד. הפרטים נשמרים אצל ספק אחסון (Cloudflare) עבור העסק, ונמחקים ${B.leads.keepDays <= 1 ? 'אחרי 24 שעות' : `אחרי ${+B.leads.keepDays} ימים`}.` : (window.HALL && HALL.gala ? 'ההודעה מגיעה לעסק בלבד, ושום דבר ממנה לא נשמר באתר.' : 'באתר הזה הטופס פותח הודעה, והפרטים לא נשמרים באתר.')} אם תבחרו בוואטסאפ או בווייז, השימוש שם הוא לפי התנאים שלהם.</p>
<h4>הזכויות שלכם</h4><p>אתם יכולים לבקש לראות את המידע עליכם, לתקן אותו או למחוק אותו. פשוט פנו אלינו.</p>
<h4>מה נשמר במכשיר</h4><p>רק ההעדפות שלכם: צליל, נגישות, ואילו דלתות כבר פתחתם. אין באתר עוגיות פרסום ואין מעקב. חברת האחסון של האתר עשויה לרשום כתובת IP לצורכי אבטחה.</p><p>המדיניות עודכנה ב־${esc(B.updated)}.</p>`;
  /* the lead: straight to the managers' room of the business. nothing about it stays in this page */
  async function lead(name, phone) {
    if (!live()) return B.demo ? 'example' : 'none'; const c = new AbortController(), t = setTimeout(() => c.abort(), 9000);
    try { const r = await fetch(`${B.leads.url}/v1/${encodeURIComponent(B.leads.id)}`, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ name, phone, src: 'hall' }), signal: c.signal, credentials: 'omit', referrerPolicy: 'no-referrer' }); return r.ok ? 'sent' : 'fail'; } catch (e) { return 'fail'; } finally { clearTimeout(t); }
  }
  /* the name, engraved in gold in the crown of the dome */
  function engrave(im) {
    const c = D.createElement('canvas'); c.width = im.width; c.height = im.height; const x = c.getContext('2d'), W = c.width; x.drawImage(im, 0, 0); if (!B.name) return c;
    /* a ring of lapis round the skylight, the name set in it in gold. the letters stand on the inside, so the far half reads upright */
    const R = W * .228, z = W * .074, w = W * .098, t = B.name + ' ✦ '; x.save(); x.translate(W / 2, W / 2); x.font = `400 ${z}px Plex, system-ui, sans-serif`; x.textAlign = 'center'; x.textBaseline = 'middle';
    const k0 = [...t].reduce((q, k) => q + x.measureText(k).width + z * .05, 0), n = Math.max(1, Math.round(Math.PI * 2 * R / k0)), s = [...t.repeat(n)], fit = Math.min(1, Math.PI * 2 * R / (k0 * n)); if (fit < 1) x.font = `400 ${z * fit}px Plex, system-ui, sans-serif`;
    x.lineWidth = w; x.strokeStyle = '#0b0908'; x.beginPath(); x.arc(0, 0, R, 0, 7); x.stroke(); x.lineWidth = W * .006; x.strokeStyle = '#D9A94F'; for (const q of [-.5, .5]) { x.beginPath(); x.arc(0, 0, R + w * q, 0, 7); x.stroke(); }
    const wd = s.map(k => x.measureText(k).width + z * .05), sum = wd.reduce((a, b) => a + b, 0), mid = wd.slice(0, [...B.name].length).reduce((a, b) => a + b, 0) / 2; let a = -mid; x.fillStyle = '#F3CD7E';
    s.forEach((k, i) => { const m = a + wd[i] / 2; a += wd[i]; x.save(); x.rotate(-m / sum * Math.PI * 2); x.translate(0, -R); x.fillText(k, 0, z * .04); x.restore(); }); x.restore(); return c;
  }
  return { B, wire, send, GREEN, wa, tel, waze, say, access, privacy, lead, live, engrave, esc };
})();

/* עולם המראות · hall12 · air.js · v1
   One wind for the whole hall. Every few seconds a breath of air goes round it, and everything answers it together: the snow that comes in
   through the eye of the dome, the gold dust, the lamp and its crystals, the light on the marble, her gown. The hand is a wind too. */
'use strict';
window.HallAir = (() => {
  const TAU = Math.PI * 2, clamp = (v, a, b) => v < a ? a : v > b ? b : v, lerp = (a, b, t) => a + (b - a) * t, soft = t => t * t * (3 - 2 * t);
  let seed = 11; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;

  /* ---------- the wind ---------- */
  const W = { t: 0, g: 0, om: .02, th: 0, next: 3.2, t0: -99, len: 5, pow: 1, dir: 1, hand: 0, hx: 0, hz: 0, sx: 0, sz: 0, vx: 0, vz: 0, nx: 0, ny: 0, nz: 0, gusts: 0 };
  const STEP = .125, LONG = 280, buf = new Float32Array(LONG), H = new Float32Array(64); let head = 0, tb = 0;
  /* how far the air had turned at a moment in the past */
  function was(t) {
    const x = (t - tb) / STEP + head; if (x >= head) return lerp(buf[head % LONG], W.th, clamp((t - tb) / Math.max(1e-3, W.t - tb), 0, 1));
    if (x <= Math.max(0, head - LONG + 2)) return buf[Math.max(0, head - LONG + 2) % LONG]; const i = Math.floor(x); return lerp(buf[i % LONG], buf[(i + 1) % LONG], x - i);
  }
  function blow(p, dir) { W.t0 = W.t; W.len = 4.8 + 1.8 * rnd(); W.pow = p || .8 + .35 * rnd(); W.dir = dir || (rnd() < .7 ? W.dir : -W.dir); W.next = W.t + W.len + 2 + 3.4 * rnd(); W.gusts++; if (W.on) W.on(W.pow); }
  function update(dt, o) {
    W.t += dt; if (W.t >= W.next) blow();
    const u = (W.t - W.t0) / W.len, e = u < 0 || u > 1 ? 0 : soft(clamp(u / .24, 0, 1)) * (1 - soft(clamp((u - .24) / .76, 0, 1)));
    const want = e * W.pow * (1 + .15 * Math.sin(W.t * 2.7) + .08 * Math.sin(W.t * 4.9 + 1)); W.g += (want - W.g) * (1 - Math.exp(-dt * 5));
    W.hand *= Math.exp(-dt * 1.5); const om = .022 + W.dir * W.g * .21 + W.hand; W.om += (om - W.om) * (1 - Math.exp(-dt * 2.6)); W.th += W.om * dt;
    while (W.t - tb >= STEP) { tb += STEP; head++; buf[head % LONG] = lerp(buf[(head - 1) % LONG], W.th, clamp(STEP / Math.max(STEP, W.t - tb + STEP), 0, 1)); }
    for (let j = 0; j < 64; j++) H[j] = was(W.t - j * .5);
    /* the lamp hangs on long cables: a pendulum, 4.2 seconds, pushed by the same wind */
    const w0 = TAU / 4.2, a = W.t * .11 + .6, push = W.g * .30 * W.dir + W.hand * .5, n = Math.max(1, Math.ceil(dt / .02)), h = dt / n;
    for (let i = 0; i < n; i++) {
      const fx = Math.cos(a) * push + .009 * Math.sin(W.t * w0 * .97), fz = Math.sin(a) * push + .007 * Math.sin(W.t * w0 * 1.04 + 1.1);
      W.vx += ((fx - W.sx) * w0 * w0 - 2 * .085 * w0 * W.vx) * h; W.vz += ((fz - W.sz) * w0 * w0 - 2 * .085 * w0 * W.vz) * h; W.sx += W.vx * h; W.sz += W.vz * h;
    }
    /* the air right in front of the eye moves the way the ring of air moves where the eye stands */
    const x = o.x, z = o.z, v = W.om * 1.1; W.nx += -z * v * dt; W.nz += x * v * dt; W.ny += dt * (.46 - .22 * W.g);
  }

  /* ---------- what is carried by it ---------- */
  const SNOWV = `in vec3 aP;in vec2 aT;uniform mat4 uVP;uniform vec3 uEye,uGo;uniform float uT,uPx,uA,uG,uMin,uMax,uFlip,uKind,uH[64];uniform vec3 uDir[12],uCol[12];uniform vec4 uHer;uniform vec3 uTint;out vec4 vC;out vec2 vB;
  float past(float a){float x=min(a*2.,62.);int i=int(x);return mix(uH[i],uH[i+1],x-float(i));}
  void main(){
    float r1=aP.x,r2=aP.y,r3=aP.z,r4=aT.x,r5=aT.y,al=1.,sz,blur=0.;vec3 p,c=vec3(.93,.96,1.);const float TAU=6.2831853;
    float w1=.55+.75*r5;vec2 fl=vec2(sin(uT*w1+r1*50.),cos(uT*w1*.83+r2*50.))*(.09+.15*r4);
    if(uKind<.5){                                             /* through the eye of the dome, and out over the whole floor */
      float L=mix(15.,25.,r4),a=mod(uT+r3*L,L),k=a/L,r=sqrt(r1)*mix(2.9,9.3,pow(k,.62));
      float th=r2*TAU+(uH[0]-past(a))*(1.3-.5*r/9.3)*(.75+.5*r5);
      p=vec3(sin(th)*r+fl.x,10.9*(1.-k),-cos(th)*r+fl.y);p.y+=uG*.35*sin(uT*1.3+r1*20.)*smoothstep(0.,1.,p.y);
      al=smoothstep(0.,.07,k)*smoothstep(0.,.03,1.-k);sz=mix(.014,.036,r5*r5);al*=.80;
    }else if(uKind<1.5){                                      /* right in front of the eye */
      const float B=6.4;vec3 q=vec3(r1,r2,r3)*B+vec3(uGo.x*(.8+.4*r5)+fl.x,-uGo.y*(.75+.6*r4),uGo.z*(.8+.4*r5)+fl.y);
      p=mod(q-uEye+.5*B,B)-.5*B;vec3 m=abs(p)/(.5*B);al=(1.-smoothstep(.72,1.,m.x))*(1.-smoothstep(.72,1.,m.y))*(1.-smoothstep(.72,1.,m.z));p+=uEye;
      al*=smoothstep(9.7,9.1,length(p.xz))*smoothstep(0.,.25,p.y);sz=mix(.0050,.0125,r5*r5);float d=distance(p,uEye);blur=smoothstep(1.9,.45,d);sz*=1.+1.5*blur;al*=mix(.80,.16,blur)*smoothstep(.22,.45,d);
    }else if(uKind<2.5){                                      /* gold dust: it is seen only when the wind takes it */
      float r=mix(1.4,9.2,sqrt(r1)),th=r2*TAU+uH[0]*(1.7+r4)*(1.35-.65*r/9.2);p=vec3(sin(th)*r,.25+5.8*r3*r3+.5*sin(uT*.7+r4*30.)*uG,-cos(th)*r);
      al=smoothstep(.10,.55,uG)*(.30+.90*pow(.5+.5*sin(uT*(3.+4.*r5)+r1*60.),4.));sz=.010+.014*r5;c=vec3(1.,.78,.36)*1.6;
    }else{                                                    /* inside a world: a few lights in the air, in its own colour */
      p=vec3((fract(r1+sin(uT*.05+r2*9.)*.05+uT*.006*(r5-.5))-.5)*2.4,(fract(r2-uT*(.010+.014*r4))-.5)*2.4,0.);
      vC=vec4(uTint,uA*(.25+.75*pow(.5+.5*sin(uT*(.5+r4)+r3*50.),2.))*(.25+.75*r5));vB=vec2(.8,0.);gl_Position=vec4(p.xy,0.,1.);gl_PointSize=uMin*mix(1.6,9.,r5*r5*r5);return;
    }
    vec3 P=vec3(p.x,p.y*uFlip,p.z);gl_Position=uVP*vec4(P,1.);float w=max(gl_Position.w,.02),ps=uPx*sz/w;
    if(ps<uMin){al*=pow(ps/uMin,1.25);ps=uMin;}
    if(uKind<1.5){
      c+=vec3(1.,.93,.80)*.22*exp(-dot(p.xz,p.xz)*.10)*smoothstep(-2.,7.,p.y);                     /* the light that falls from the eye */
      vec2 dl=vec2(length(p.xz)-2.8,(p.y-7.)*1.2);c+=vec3(1.,.70,.34)*.55*exp(-dot(dl,dl)*.55);     /* the warm ring of the lamp */
      vec3 tn=vec3(0.);vec2 g=p.xz-uHer.xy;for(int i=0;i<12;i++){vec2 d=uDir[i].xy;float z=dot(g,d),x=g.x*d.y-g.y*d.x;tn+=uCol[i]*exp(-x*x*5.)*smoothstep(.1,.8,z)*step(z,uDir[i].z);}
      float m=max(tn.r,max(tn.g,tn.b))*exp(-p.y*.62);c=mix(c,tn*1.15+.30,clamp(m*1.15,0.,.82));      /* over a path it takes the colour of the path */
    }
    /* what is behind her is hidden by her */
    {vec2 e=uEye.xz,h=uHer.xy-e,q=p.xz-e;float dh=length(h),df=length(q);if(df>dh+.05&&uHer.z>.5){vec3 m=uEye+(p-uEye)*(dh/df);float x=length(m.xz-uHer.xy);al*=1.-smoothstep(.26,.17,x)*smoothstep(1.76,1.70,m.y)*step(0.,m.y);}}
    vC=vec4(c,al*uA);vB=vec2(blur,uKind>1.5&&uKind<2.5?1.:0.);gl_PointSize=min(ps*(1.+.35*step(1.5,uKind)),uMax);}`;
  const SNOWF = `in vec4 vC;in vec2 vB;out vec4 o;void main(){float d=length(gl_PointCoord-.5)*2.;if(d>1.)discard;
    if(vB.y>.5){float a=exp(-d*d*5.)*vC.a;o=vec4(vC.rgb*a,a*.30);return;}
    float k=smoothstep(1.,mix(.30,.05,vB.x),d),sh=smoothstep(1.,.25,d)*.20*(1.-vB.x);o=vec4(vC.rgb*k*vC.a,(k*.90+sh*(1.-k))*vC.a);}`;
  /* a crystal that catches the light, a mirror that turns to it, a leaf of gold */
  const GLV = `in vec3 aP;in vec2 aT;uniform mat4 uVP;uniform vec3 uEye;uniform vec4 uLamp;uniform vec2 uSw;uniform float uT,uG,uA,uS,uDome;out vec4 vC;out float vR;
  void main(){float kind=floor(aT.x),r=fract(aT.x),r2=aT.y;vec3 p=aP;
    if(kind<.5){vec3 L=vec3(uSw.x,uLamp.x+dot(uSw,uSw)*.10,uSw.y),n=normalize(L-uEye),R=normalize(vec3(-n.z,0.,n.x)+vec3(1e-5,0.,0.)),U=cross(R,n);float el=clamp(abs(n.y)/.37,.28,2.7);p=L+R*(aP.x-.5)*uLamp.y+U*(.48-aP.y)*(uLamp.y*.5625*el);}
    float T=1.5+2.6*r,ph=fract(uT/T+r2),f=max(0.,1.-abs(ph-.5)*2.*T/(.30+.30*r2));f=f*f*(3.-2.*f);float lot=kind<.5?.42+.6*uG:kind<1.5?(.16+.42*uG)*uDome:.10+.40*uG;
    float cyc=floor(uT/T+r2),pick=fract(sin(cyc*12.9898+r*78.233+r2*37.7)*43758.5453);f*=step(pick,lot)*(.55+.45*r2);
    gl_Position=uVP*vec4(p,1.);if(f<.01||gl_Position.w<.1){gl_Position=vec4(3.,3.,0.,1.);gl_PointSize=1.;return;}
    vec3 c=kind<.5?vec3(1.,.93,.80):kind<1.5?vec3(.86,.93,1.):vec3(1.,.84,.50);vC=vec4(c,f*uA*uLamp.w);vR=r2;gl_PointSize=uS*mix(.45,1.,r)*(.55+.45*f)*clamp(9./gl_Position.w,.7,1.7);}`;
  const GLF = `in vec4 vC;in float vR;out vec4 o;void main(){vec2 q=(gl_PointCoord-.5)*2.;float a=.18+vR*.5,s=sin(a),c=cos(a);vec2 u=vec2(q.x*c-q.y*s,q.x*s+q.y*c);float d=dot(q,q),e=clamp(1.-d,0.,1.);
    float st=exp(-abs(u.x)*26.)*exp(-abs(u.y)*3.4)+exp(-abs(u.y)*26.)*exp(-abs(u.x)*3.4),k=exp(-d*34.)*1.5+exp(-d*6.)*.10;vec3 rb=.5+.5*cos(6.2831*(sqrt(d)*1.3+vec3(0.,.33,.67)));
    vec3 l=(vC.rgb*(k+st*.8)+rb*st*.35*smoothstep(.08,.5,sqrt(d)))*e*vC.a;o=vec4(l,0.);}`;
  /* where a flake touches the glass it leaves a small circle of light */
  const RGV = `in vec3 aP;in vec2 aT;uniform mat4 uVP;uniform vec3 uEye;uniform float uPx,uA;uniform vec4 uR[24];out vec3 vQ;
  void main(){vec4 r=uR[int(aP.x+.5)];vec3 p=vec3(r.x,.004,r.y);gl_Position=uVP*vec4(p,1.);if(r.z<0.||r.z>1.||gl_Position.w<.1){gl_Position=vec4(3.,3.,0.,1.);gl_PointSize=1.;return;}
    float e=1.-pow(1.-r.z,2.4);vQ=vec3(clamp(uEye.y/distance(p,uEye),.08,1.),pow(1.-r.z,1.6)*uA,mix(.35,.92,e));gl_PointSize=clamp(uPx*2.*r.w/gl_Position.w,3.,150.);}`;
  const RGF = `in vec3 vQ;out vec4 o;void main(){vec2 q=(gl_PointCoord-.5)*2.;q.y/=vQ.x;float l=length(q);if(l>1.)discard;float k=exp(-pow((l-vQ.z)*8.,2.))*.55+exp(-l*l*30.)*.5*(1.-vQ.z);o=vec4(vec3(.86,.94,1.)*k*vQ.y,0.);}`;

  let P = null, M = {}, drops = [], dT = 0;
  function build(gl, C, geo) {
    P = { snow: GLX.prog(gl, SNOWV, SNOWF, 'snow'), glint: GLX.prog(gl, GLV, GLF, 'glint'), ring: GLX.prog(gl, RGV, RGF, 'ring') };
    seed = 23; const five = n => { const a = []; for (let i = 0; i < n * 5; i++) a.push(rnd()); return GLX.mesh(gl, a); };
    M = { hall: five(1100), near: five(210), gold: five(260), room: five(60) };
    const g = []; (C.crystals || []).forEach(q => g.push(q[0], q[1], 0, rnd() * .999, rnd()));
    const { R, top, high, ocu } = geo, k = R / high, pm = Math.acos(ocu * 1.02 / R), SECT = TAU / 12;                      /* the panes of the dome */
    for (let i = 0; i < 76; i++) { const n = Math.floor(rnd() * 12), x = Math.floor(rnd() * 4), y = Math.floor(rnd() * 5), t = (n - .5 + .08 + .21 * (x + .5)) * SECT, p = (y + .5) / 6 * pm; g.push(Math.cos(p) * Math.sin(t) * R * .985, top + Math.sin(p) * R / k * .985, -Math.cos(p) * Math.cos(t) * R * .985, 1 + rnd() * .999, rnd()); }
    for (let i = 0; i < 30; i++) { const t = (Math.floor(rnd() * 12) + .5) * SECT + (rnd() - .5) * .07; g.push(Math.sin(t) * (R - .95), 6.35 + rnd() * .5, -Math.cos(t) * (R - .95), 2 + rnd() * .999, rnd()); }
    M.glint = GLX.mesh(gl, g); const r = []; for (let i = 0; i < 24; i++) r.push(i, 0, 0, 0, 0); M.ring = GLX.mesh(gl, r); drops = []; for (let i = 0; i < 24; i++) drops.push({ x: 0, z: 0, t: -9, l: 1, s: .2 });
  }
  const U = p => { return p.u; }, rg = new Float32Array(96), dir = new Float32Array(36);
  /* o: vp, eye, t, px (pixels in a metre, a metre away), h (height of the canvas), alpha, her [x,z,seen], doors, col, dome */
  function draw(gl, o) {
    if (!P || o.a <= .003) return; const u = U(P.snow);
    gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    for (let i = 0; i < 12; i++) { const d = o.doors[i % o.doors.length], x = d[0] - o.her[0], z = d[1] - o.her[1], l = Math.max(.01, Math.hypot(x, z)); dir[i * 3] = x / l; dir[i * 3 + 1] = z / l; dir[i * 3 + 2] = l; }
    /* circles on the glass */
    if (o.glass > .01) {
      if (o.t > dT) { dT = o.t + .10 + Math.random() * .22; const d = drops.reduce((a, b) => b.t < a.t ? b : a), a = Math.random() * TAU, r = Math.sqrt(Math.random()) * 7.4; d.x = o.her[0] * .5 + Math.sin(a) * r; d.z = o.her[1] * .5 + Math.cos(a) * r; d.t = o.t; d.l = 1.1 + Math.random() * .7; d.s = .12 + Math.random() * .16; }
      drops.forEach((d, i) => { rg[i * 4] = d.x; rg[i * 4 + 1] = d.z; rg[i * 4 + 2] = (o.t - d.t) / d.l; rg[i * 4 + 3] = d.s; });
      const r = U(P.ring); gl.useProgram(P.ring.p); gl.uniformMatrix4fv(r.uVP, false, o.vp); gl.uniform3fv(r.uEye, o.eye); gl.uniform1f(r.uPx, o.px); gl.uniform1f(r.uA, .16 * o.a * o.glass); gl.uniform4fv(r.uR, rg); M.ring.draw(gl.POINTS);
    }
    gl.useProgram(P.snow.p); gl.uniformMatrix4fv(u.uVP, false, o.vp); gl.uniform3fv(u.uEye, o.eye); gl.uniform3f(u.uGo, W.nx, W.ny, W.nz); gl.uniform1f(u.uT, o.t); gl.uniform1f(u.uPx, o.px); gl.uniform1f(u.uG, clamp(W.g + Math.abs(W.hand) * 1.6, 0, 1.2)); gl.uniform1f(u.uMin, o.min); gl.uniform1f(u.uMax, Math.max(12, o.h * .050));
    gl.uniform1fv(u.uH, H); gl.uniform3fv(u.uDir, dir); gl.uniform3fv(u.uCol, o.col); gl.uniform4f(u.uHer, o.her[0], o.her[1], o.her[2], 0);
    const go = (m, kind, a, flip) => { gl.uniform1f(u.uKind, kind); gl.uniform1f(u.uA, a * o.a); gl.uniform1f(u.uFlip, flip || 1); m.draw(gl.POINTS); };
    if (o.glass > .01) go(M.hall, 0, .22 * o.glass, -1);            /* the snow meets itself in the glass */
    go(M.hall, 0, .95); go(M.gold, 2, .9); go(M.near, 1, .85);
    /* sparks of light */
    gl.blendFunc(gl.ONE, gl.ONE); const g = U(P.glint); gl.useProgram(P.glint.p); gl.uniformMatrix4fv(g.uVP, false, o.vp); gl.uniform3fv(g.uEye, o.eye); gl.uniform4f(g.uLamp, o.lamp[0], o.lamp[1], 0, 1); gl.uniform2f(g.uSw, o.sw[0], o.sw[1]); gl.uniform1f(g.uT, o.t); gl.uniform1f(g.uG, clamp(W.g, 0, 1.2)); gl.uniform1f(g.uA, o.a * o.spark); gl.uniform1f(g.uS, o.h * .040 * (o.big || 1)); gl.uniform1f(g.uDome, o.dome); M.glint.draw(gl.POINTS);
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
  }
  /* inside a world */
  function room(gl, o) {
    if (!P || o.a <= .003) return; const u = U(P.snow); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE); gl.useProgram(P.snow.p);
    gl.uniform1f(u.uKind, 3); gl.uniform1f(u.uA, o.a); gl.uniform1f(u.uT, o.t); gl.uniform1f(u.uMin, o.min); gl.uniform3fv(u.uTint, o.col); gl.uniform1f(u.uFlip, 1); M.room.draw(gl.POINTS); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
  }
  return { W, H, build, update, draw, room, blow, hand(v) { W.hand = clamp(W.hand + v, -.75, .75); }, was };
})();

/* הערב הגדול · gala.js · v1
   What makes a hall a gala: a sky of cut crystal that really hangs there, drop by drop, and an arrangement of white flowers and candles at the foot of every column.
   every drop flashes for itself when the eye moves or the air does, as crystal does. all of it stands once more, upside down, in the black floor. */
'use strict';
window.HallGala = (() => {
  const TAU = Math.PI * 2; let g = null, P = null, Q = null, n = 0, pics = [], G = null;
  const V = `in vec3 aP;in vec2 aT;uniform mat4 uVP;uniform vec3 uE;uniform float uPx,uT,uMy,uMin;uniform vec4 uL;out vec4 vC;out float vS;out float vY;
void main(){vec3 v=aP-uE;float D=length(v);v/=max(D,.01);float h=aT.y;vec3 a=vec3(fract(h*17.31),fract(h*71.7),fract(h*43.3))-.5;
  /* one facet at a time finds the light */
  float ph=dot(normalize(a),v)*30.+uT*(.35+fract(h*9.7)*.75)+h*61.,s=pow(.5+.5*sin(ph),42.),far=smoothstep(1.4,3.2,D),r=length(aP.xz),wave=uL.y<.001?0.:smoothstep(uL.z+1.,uL.z-3.,length(vec2(r,aP.y)))*uL.y;
  float k=(uL.x*(.62+.38*fract(h*5.3))+wave*.55)*far;gl_Position=uVP*vec4(aP.x,aP.y*uMy,-aP.z,1.);gl_PointSize=clamp(uPx*aT.x/D*(1.+s*1.5),uMin,72.);
  vec3 hue=.5+.5*cos(6.2832*(h*7.+vec3(0.,.33,.67)));vC=vec4(mix(vec3(1.,.90,.74),hue,.20+.35*s),k);vS=s*(1.+wave*.8);vY=uMy;}`;
  const F = `in vec4 vC;in float vS;in float vY;out vec4 o;uniform float uD;
void main(){vec2 q=gl_PointCoord*2.-1.;q.y*=vY;float z=1.+vS*1.5;q*=z;float w=mix(.05,.50,smoothstep(-1.,.45,q.y))*smoothstep(1.02,.62,q.y),b=smoothstep(w+.16,w*.55,abs(q.x))*step(abs(q.y),1.02),f=.42+.58*abs(fract(q.y*1.9+q.x*1.7+vC.r*3.)*2.-1.);
  vec2 a=abs(q)/z;float st=(exp(-a.x*22.)*exp(-a.y*3.)+exp(-a.y*22.)*exp(-a.x*3.6))*smoothstep(1.,.5,max(a.x,a.y)*1.02)+exp(-dot(q,q)*5.)*.9;
  vec3 c=vC.rgb*(b*f*.78+st*vS*1.7)*vC.a*uD;if(max(c.r,c.g)<.004)discard;o=vec4(c,0.);}`;
  /* the threads they hang on, with small beads that catch the light */
  const TV = `in vec3 aP;in vec2 aT;uniform mat4 uVP;uniform vec3 uE;uniform float uMy;uniform vec4 uL;out float vK;out vec2 vZ;void main(){vec3 v=aP-uE;float D=length(v),r=length(aP.xz);vZ=vec2(aP.y,aT.y);vK=(uL.x*.9+uL.y*.5)*smoothstep(1.6,3.4,D)*mix(1.25,.70,clamp((r-2.)/7.,0.,1.))*aT.x;gl_Position=uVP*vec4(aP.x,aP.y*uMy,-aP.z,1.);}`;
  const TF = `in float vK;in vec2 vZ;out vec4 o;uniform float uD,uT;void main(){float b=fract(vZ.x*7.+vZ.y*9.),s=smoothstep(.36,.0,abs(b-.5)),h=fract(sin(floor(vZ.x*7.+vZ.y*9.)*91.7+vZ.y*311.)*43758.5),f=pow(.5+.5*sin(uT*(.6+h)+h*60.),24.);o=vec4(vec3(1.,.88,.70)*vK*(.075+s*(.16+f*.75))*uD,0.);}`;
  /* a picture that stands on the floor (or hangs) and turns to whoever looks */
  const PV = `in vec3 aP;in vec2 aT;uniform mat4 uVP;uniform vec3 uE;uniform float uMy;uniform vec4 uAt[12];uniform vec4 uSz;out vec2 vU;out vec3 vW;out float vI;
void main(){vec4 at=uAt[gl_InstanceID];vec2 d=normalize(uE.xz-at.xz+vec2(1e-4,0.)),r=vec2(d.y,-d.x);vec3 p=vec3(at.x+r.x*aP.x*uSz.x,at.y+aP.y*uSz.y,at.z+r.y*aP.x*uSz.x);vW=p;vI=float(gl_InstanceID);vU=vec2(aP.x*at.w+.5,1.-aP.y);gl_Position=uVP*vec4(p.x,p.y*uMy,-p.z,1.);
  /* it turns to whoever looks, so from the side its edge would sink into the column behind it and be cut. for the eye it stays where it is, and only its depth steps forward */
  vec4 b=uVP*vec4(p.x+d.x*.65,p.y*uMy,-p.z-d.y*.65,1.);gl_Position.z=b.z/b.w*gl_Position.w;}`;
  const PF = `in vec2 vU;in vec3 vW;in float vI;out vec4 o;uniform sampler2D uTex;uniform vec4 uL;uniform float uD,uT,uB;
float rn(float n){return fract(sin(n*12.9898)*43758.5453);}float ns(float x){float i=floor(x);return mix(rn(i),rn(i+1.),smoothstep(0.,1.,fract(x)));}
void main(){vec4 c=texture(uTex,vU,uB);if(c.a<.012)discard;float hot=smoothstep(.62,.98,c.r)*smoothstep(.10,.34,c.r-c.b),fl=ns(uT*7.+vI*13.+floor(vU.x*9.)*5.)*.6+ns(uT*17.+vI*7.+floor(vU.x*9.)*3.)*.4;
  c.rgb*=mix(1.,1.02+.46*fl,hot);c.rgb*=mix(uL.x,1.,hot*.85)*(1.+uL.y*vec3(.22,.12,.02));vec3 h=max(c.rgb-.80*c.a,0.);c.rgb=min(c.rgb,.80*c.a)+.20*(1.-exp(-h/.26));o=vec4(c.rgb*uD,c.a);}`;
  /* every flame has its own small light in the air, and none of them burns like the next */
  const GV = `in vec3 aP;in vec2 aT;uniform mat4 uVP;uniform vec3 uE;uniform float uMy;uniform int uN;uniform vec4 uAt[12],uSz;uniform vec2 uFl[12];out vec2 vQ;out float vI;
void main(){int i=gl_InstanceID/uN,k=gl_InstanceID-i*uN;vec4 at=uAt[i];vec2 f=uFl[k],d=normalize(uE.xz-at.xz+vec2(1e-4,0.)),r=vec2(d.y,-d.x);float x=(f.x-.5)*uSz.x*at.w+aP.x*uSz.z,y=(1.-f.y)*uSz.y+(aP.y-.5)*uSz.z;vec3 p=vec3(at.x+r.x*x+d.x*.05,at.y+y,at.z+r.y*x+d.y*.05);vQ=vec2(aP.x*2.,aP.y*2.-1.);vI=float(i*13+k*7);gl_Position=uVP*vec4(p.x,p.y*uMy,-p.z,1.);vec4 b=uVP*vec4(p.x+d.x*.65,p.y*uMy,-p.z-d.y*.65,1.);gl_Position.z=b.z/b.w*gl_Position.w;}`;
  const GF = `in vec2 vQ;in float vI;out vec4 o;uniform float uD,uT;uniform vec4 uL;float rn(float n){return fract(sin(n*12.9898)*43758.5453);}float ns(float x){float i=floor(x);return mix(rn(i),rn(i+1.),smoothstep(0.,1.,fract(x)));}
void main(){float q=dot(vQ,vQ);if(q>1.)discard;float f=.72+.40*ns(uT*6.+vI*3.1)+.16*ns(uT*15.+vI*5.7),e=1.-q;vec2 c=vQ*vec2(1.7,1.);float g=exp(-q*7.)*.42*e+exp(-dot(c,c)*150.)*1.5;o=vec4(vec3(1.,.66,.30)*g*f*(1.+uL.y*.35)*uD+vec3(1.,.93,.78)*exp(-dot(c,c)*420.)*f*uD,0.);}`;
  function build(gl, C, geo) {
    g = gl; G = C.gala; P = Q = null; pics = []; if (!G) return; const { R, HT, DOME } = geo; P = { c: GLX.prog(gl, V, F, 'crystals'), t: GLX.prog(gl, TV, TF, 'threads'), p: GLX.prog(gl, PV, PF, 'arrangements'), g: GLX.prog(gl, GV, GF, 'flames') };
    /* where every drop hangs: denser and shorter near the walls, longer towards the middle, and never before the lamp */
    let s = 11; const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647, m = [], th = [], yo = DOME[0]; n = G.crystals || 2600;
    for (let i = 0; i < n; i++) { const a = rnd() * TAU, u = Math.sqrt(rnd()), r = 1.0 + u * (R - 1.55), roof = yo + DOME[1] * Math.sqrt(Math.max(0, 1 - (r / R) * (r / R))), low = Math.max(HT * .90, yo - .35 + (1 - u) * 1.15 + (r < 3.6 ? (3.6 - r) * .55 : 0)), y = low + Math.pow(rnd(), 1.5) * Math.max(.2, roof - low - .1); const sd = rnd(); m.push(Math.sin(a) * r, y, Math.cos(a) * r, .075 + .085 * Math.pow(rnd(), 2.0), sd); if (i % 2 === 0) { th.push(Math.sin(a) * r, y + .04, Math.cos(a) * r, 1, sd, Math.sin(a) * r, Math.max(y + .3, roof - .05), Math.cos(a) * r, .35, sd); } }
    Q = GLX.mesh(gl, m); Q.t = GLX.mesh(gl, th); { const few = []; for (let i = 0; i < th.length; i += 30) few.push(...th.slice(i, i + 10)); Q.f = GLX.mesh(gl, few); }   /* every third thread, for a card that is not strong while the hall turns */ const vao = gl.createVertexArray(), b = gl.createBuffer(); gl.bindVertexArray(vao); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-.5, 0, 0, .5, 0, 0, -.5, 1, 0, .5, 1, 0]), gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 12, 0); gl.bindVertexArray(null); P.v = vao;
    (G.stands || []).forEach(d => { const t = GLX.tex(gl, { px: [0, 0, 0, 0] }), o = { t, d, ok: 0, at: [] }; (d.at || Array.from({ length: 12 }, (_, i) => i * 30 + 15)).forEach((g, i) => { const a = g * Math.PI / 180; o.at.push([Math.sin(a) * d.r, d.y || 0, Math.cos(a) * d.r, i % 2 ? -1 : 1]); }); pics.push(o); const im = new Image(); im.onload = () => { if (g !== gl) return; GLX.upload(gl, t, im, { alpha: true }); gl.generateMipmap(gl.TEXTURE_2D); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); o.ok = 1; if (G.dirty) G.dirty(); }; im.src = window.HallFresh.at(d.src); });
  }
  /* o: mat, my (1, or -1 for the floor), eye, px, min, t, light, dim, fest, front, few */
  function draw(o) {
    if (!P || !G) return; const gl = g, k = o.my < 0 ? .5 : 1;
    if (pics.length) { const u = P.p.u; gl.useProgram(P.p.p); gl.bindVertexArray(P.v); gl.uniformMatrix4fv(u.uVP, false, o.mat); gl.uniform3f(u.uE, o.eye[0], o.eye[1], o.eye[2]); gl.uniform1f(u.uMy, o.my); gl.uniform4f(u.uL, .30 + .70 * o.light, o.fest, o.front, 0); gl.uniform1f(u.uD, o.dim * k); gl.uniform1f(u.uT, o.t); gl.uniform1f(u.uB, o.my < 0 ? .3 : -.6);
      for (const q of pics) { if (!q.ok) continue; const at = q.at.map(a => [a, Math.hypot(a[0] - o.eye[0], a[2] - o.eye[2])]).filter(a => a[1] > 1.9).sort((a, b) => b[1] - a[1]); if (!at.length) continue; gl.activeTexture(gl.TEXTURE15); gl.bindTexture(gl.TEXTURE_2D, q.t); gl.uniform1i(u.uTex, 15);   /* a place of its own: on the first place hangs the wall that gives the doors their shape */ gl.uniform4f(u.uSz, q.d.w, q.d.h, 0, 0); gl.uniform4fv(u.uAt, at.flatMap(a => a[0])); gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, at.length); q.near = at; }
      const w = P.g.u; gl.useProgram(P.g.p); gl.uniformMatrix4fv(w.uVP, false, o.mat); gl.uniform3f(w.uE, o.eye[0], o.eye[1], o.eye[2]); gl.uniform1f(w.uMy, o.my); gl.uniform1f(w.uD, o.dim * k); gl.uniform1f(w.uT, o.t); gl.uniform4f(w.uL, o.light, o.fest, 0, 0);
      for (const q of pics) { const fl = q.d.flames, at = q.near; if (!q.ok || !fl || !at || !at.length) continue; gl.uniform1i(w.uN, fl.length); gl.uniform4f(w.uSz, q.d.w, q.d.h, q.d.glow || .5, 0); gl.uniform4fv(w.uAt, at.flatMap(a => a[0])); gl.uniform2fv(w.uFl, fl.flat()); gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, at.length * fl.length); } gl.bindVertexArray(null); }
    if (n && (o.few | 0) < 2) { const u = P.t.u; gl.useProgram(P.t.p); gl.uniformMatrix4fv(u.uVP, false, o.mat); gl.uniform3f(u.uE, o.eye[0], o.eye[1], o.eye[2]); gl.uniform1f(u.uMy, o.my); gl.uniform4f(u.uL, .22 + .78 * o.light, o.fest, o.front, 0); gl.uniform1f(u.uD, o.dim * k); gl.uniform1f(u.uT, o.t); (o.few ? Q.f : Q.t).draw(gl.LINES); }
    if (n) { const u = P.c.u; gl.useProgram(P.c.p); gl.uniformMatrix4fv(u.uVP, false, o.mat); gl.uniform3f(u.uE, o.eye[0], o.eye[1], o.eye[2]); gl.uniform1f(u.uPx, o.px); gl.uniform1f(u.uT, o.t); gl.uniform1f(u.uMy, o.my); gl.uniform1f(u.uMin, o.min); gl.uniform4f(u.uL, .22 + .78 * o.light, o.fest, o.front, 0); gl.uniform1f(u.uD, o.dim * k); Q.draw(gl.POINTS); }
  }
  return { build, draw, get on() { return !!(P && G); } };
})();

/* עולם המראות · hall12 · hall.js · v7
   The palace: a photographed ring of twelve arches. She walks ahead on the path of light,
   the figures come out of the stone and speak, the stone breaks and the camera follows her in. */
'use strict';
window.Hall = (() => {
  const C = window.HALL, D = document, AIR = window.HallAir;
  const N = C.doors.length, TAU = Math.PI * 2, SECT = TAU / N;
  const M = GLX.M, clamp = (v, a, b) => v < a ? a : v > b ? b : v, lerp = (a, b, t) => a + (b - a) * t;
  const wrap = a => { a %= TAU; return a > Math.PI ? a - TAU : a < -Math.PI ? a + TAU : a; };
  const hex = h => [1, 3, 5].map(i => Math.pow(parseInt(h.slice(i, i + 2), 16) / 255, 1.0));
  const E = {                                   /* the same curves as the interface */
    out: t => 1 - Math.pow(1 - t, 4), inout: t => t < .5 ? 8 * t * t * t * t : 1 - Math.pow(-2 * t + 2, 4) / 2,
    soft: t => t * t * (3 - 2 * t), burst: t => { const c = 1.35; return 1 + (c + 1) * Math.pow(t - 1, 3) + c * Math.pow(t - 1, 2); }, lin: t => t
  };
  /* the palace in metres: its radius, its wall, its arches (all of them measured on the photograph) */
  const PL = Object.assign({ HT: .7152, top: .5039, half: 9.316 }, C.palace), PA = 9 / 16, R = 10.4, HT = PL.HT * R, DH = PL.top * R, DW = 2 * R * Math.sin(PL.half * Math.PI / 180), HW = 6.9;
  const DOME = [HT * .955, 4.35, 3.4, R + .13], LAMP = [7.0, 6.2];       /* where the dome springs, its height, its eye; the lamp: height, width */
  const near = 2.4, close = 7.0, HH = 1.76;      /* the eye and she, when the stone breaks. at rest she stands in the very middle and the eye behind her */

  const POSE = { ceil: { y: .9, back: 3.4, pitch: 1.24, f: .40, hz: .5 }, high: { y: 5.7, back: 8.8, pitch: -.43, f: .79, hz: .5 }, rest: { y: 2.64, back: 9.6, pitch: 0, f: .79, hz: .593 } }, FA = 16 / 9;

  let gl, cv, P = {}, Q = {}, T = {}, ok = false, lost = false;
  const S = {
    w: 1, h: 1, asp: 1, q: 1, t: 0, x: 0, y: 0, z: 0, yaw: 0, pitch: 0, roll: 0, vy: 0, vp: 0, dp: 0, shake: 0,
    mode: 'sleep', side: 0, focus: -1, still: 0, veil: 1, edge: 0, day: 0, light: 1, room: -1, roomK: 0, top: 0,
    gyro: 0, dim: 1, lampK: 1, pa: 0, lk: 0, hold: 0, td: 5, fk: 0, fa: 0, fyy: 2.9, fon: 0, fp: null, bloom: 1, px: 0, py: 0, hover: -1, drag: null, steps: [], dust: [], first: true
  };
  const doors = C.doors.map((d, i) => ({
    i, d, th: i * SECT, col: hex(d.color), wake: 0, glow: 0, front: 0, on: 0, open: 0, far: 1, film: 0, said: false,
    tx: {}, state: 'calm', want: 0, haze: 0, out: 0, filmK: 0
  }));
  /* an arch is a door or a mirror. a mirror has no figure, no name and no way in: the hall may rest before it, but nothing opens. LIVE: the doors, in the order of the hall. SLOT: arch -> its place among the doors */
  const glassy = i => i >= 0 && !!doors[i % N].d.mirror, LIVE = doors.filter(d => !d.d.mirror).map(d => d.i), SLOT = doors.map(d => LIVE.indexOf(d.i)), beside = (i, k) => { const s = k < 0 ? -1 : 1; do i = ((i + s) % N + N) % N; while (glassy(i)); return i; };
  const GLASS = doors.filter(d => d.d.mirror).map(d => d.i).concat(-9, -9, -9, -9).slice(0, 4);
  const cb = { feast() { }, glass() { }, born() { }, focus() { }, tap() { }, crack() { }, boom() { }, say() { }, wake() { }, sleep() { }, step() { }, frame() { }, near() { } };

  /* free: she stands anywhere (her.x, her.z) and the eye goes round her. on the way into a door both move on the axis of that door (s along it, lat beside it) */
  const walk = { s: 0, lat: 0, k: 0, y: 2.64, back: 9.6 }, her = { s: 0, lat: 0, x: 0, z: 0, a: 1, back: 0, k: 0, go: 0 }, rest = () => -S.back, FAR = 7.7;
  const onAxis = () => S.mode === 'walk' && walk.d;
  const fwd = a => [Math.sin(a), -Math.cos(a)], side = a => [Math.cos(a), Math.sin(a)];

  /* ---------- tweens: every one can be caught mid-way ---------- */
  const tw = new Map();
  function to(key, obj, prop, target, ms, ease, done) {
    if (!Number.isFinite(obj[prop])) obj[prop] = target;                 /* a value nobody has set yet starts where it is going */
    if (ms <= 0) { obj[prop] = target; tw.delete(key); if (done) done(); return; }
    tw.set(key, { obj, prop, a: obj[prop], b: target, t0: performance.now(), ms, e: ease || E.inout, done });
  }
  function runTweens(now) {
    for (const [k, w] of tw) {
      const p = clamp((now - w.t0) / w.ms, 0, 1);
      w.obj[w.prop] = w.a + (w.b - w.a) * w.e(p);
      if (p >= 1) { if (tw.get(k) === w) tw.delete(k); if (w.done) w.done(); }
    }
  }
  const stop = (...k) => k.forEach(x => tw.delete(x));

  /* ---------- setting up ---------- */
  function init(canvas) {
    cv = canvas;
    gl = cv.getContext('webgl2', { antialias: !!HB.solid && !LIGHT && (!WEAK || /[?&]aa\b/.test(location.search)), depth: true, alpha: false, powerPreference: 'high-performance', preserveDrawingBuffer: !!C.debug });
    if (!gl) return false;
    cv.addEventListener('webglcontextlost', e => { e.preventDefault(); lost = true; if (HB.solid && !LIGHT) { let n = 1; try { n = +(sessionStorage.getItem('hall12.lost') || 0) + 1; sessionStorage.setItem('hall12.lost', n); } catch (_) { } if (n > 1 && !(S.room >= 0)) { const u = new URL(location.href); u.searchParams.set('light', '1'); location.replace(u.href); } } });
    cv.addEventListener('webglcontextrestored', () => { lost = false; const at = S.room; build(); [wv, hv, av, lv, ...pool, ...Object.values(reels)].forEach(p => { if (p && p.tex) p.tex = GLX.tex(gl); }); doors.forEach(d => { d.tx = {}; d.loaded = 0; if (d.filmTex) d.filmTex = null; d.film = 0; });
      /* whoever stands in a world when the card lets go gets that world back, picture and film, and not a black wall */
      if (wv && wv.d) { wv.d.world = null; wv.d = null; } if (at >= 0) { bring(doors[at]); S.room = at; S.roomK = 1; } dirty(); loadAround(0, true).then(worlds); });
    build(); size(); ok = true;
    return true;
  }
  function build() {
    BK.todo = null; BK.ok = 0; SOL.p = null; HB.tex = HB.nine = null; HB.key = ''; HB.k = 0; HB.front = -1; HB.sure = 0; clock.on = null; clock.x = gl.getExtension('EXT_disjoint_timer_query_webgl2');
    HB.mv = gl.getExtension('EXT_color_buffer_float') || gl.getExtension('EXT_color_buffer_half_float') ? 1 : 0;
    P = {
      stage: HB.solid ? { p: null, u: {}, ready: () => solidOk() } : GLX.later(gl, SH.stageV, SH.stageF, 'stage'), her: GLX.prog(gl, SH.herV, SH.herF, 'her'), mote: GLX.prog(gl, SH.moteV, SH.moteF, 'mote'),
      veil: GLX.prog(gl, SH.domeV, SH.veilF, 'veil'), dust: GLX.prog(gl, DUSTV, DUSTF, 'dust'), cover: GLX.prog(gl, SH.domeV, SH.coverF, 'cover'), ...(HB.solid && SOFT ? { soft: GLX.prog(gl, SH.domeV, SOFTF, 'soft') } : {}), plate: GLX.prog(gl, SH.domeV, SH.plateF, 'plate'), ...(HB.solid ? {} : { fine: GLX.prog(gl, SH.upV, SH.fineF, 'fine'), tsr: GLX.prog(gl, SH.upV, (HB.mv ? '#define MV\n' : '') + SH.tsrF, 'tsr'), nine: GLX.prog(gl, SH.upV, SH.nineF, 'nine'), hold: GLX.prog(gl, SH.upV, SH.holdF, 'hold'), up: GLX.prog(gl, SH.upV, SH.upF, 'up') }), lamp: GLX.prog(gl, SH.upV, SH.lampF, 'lamp'), path: GLX.prog(gl, SH.pathV, SH.pathF, 'path')
    };
    const q = (x0, y0, x1, y1, u0, v0, u1, v1) => [x0, y0, 0, u0, v0, x1, y0, 0, u1, v0, x1, y1, 0, u1, v1, x0, y1, 0, u0, v1], I = [0, 1, 2, 0, 2, 3];
    Q.full = GLX.mesh(gl, q(-1, -1, 1, 1, 0, 0, 1, 1), I); Q.unit = GLX.mesh(gl, q(-.5, 0, .5, 1, 0, 1, 1, 0), I);
    const m = []; let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    for (let i = 0; i < 170; i++) { const a = rnd() * TAU, r = 1.6 + Math.pow(rnd(), .7) * (R - 3); m.push(Math.sin(a) * r, rnd() * 5.6, -Math.cos(a) * r, rnd(), rnd()); }
    Q.mote = GLX.mesh(gl, m);
    const ds = []; for (let i = 0; i < 260; i++) ds.push(rnd(), rnd(), rnd(), rnd(), rnd()); Q.dust = GLX.mesh(gl, ds);
    T = { blank: GLX.tex(gl, { px: [12, 13, 18, 255] }), sky: GLX.tex(gl, { px: [16, 26, 54, 255] }), her: null, sto: HB.solid ? layers(4, 4) : layers(432, 768), ani: HB.solid ? layers(4, 4) : layers(576, 1024), roo: layers(432, 768) };
    S.lit = 0; S.plate = 0; T.light = GLX.tex(gl, { px: [40, 40, 40, 255] }); AIR.build(gl, C, { R, top: DOME[0], high: DOME[1], ocu: DOME[2] }); if (window.HallGala) { if (C.gala) C.gala.dirty = dirty; HallGala.build(gl, C, { R, HT, DOME }); } ['wall', 'dome', 'col', 'oculus', 'lamp', 'vein', 'sky', 'light'].concat(C.gala ? ['lamp2'] : []).forEach(k => { if (!T[k]) T[k] = GLX.tex(gl, { px: k === 'lamp2' ? [0, 0, 0, 0] : [30, 34, 48, 255] }); (k === 'oculus' ? D.fonts.load('60px Plex', 'אבג').catch(() => { }) : Promise.resolve()).then(() => k === 'lamp2' ? new Promise((ok, no) => { const m = new Image(); m.onload = () => ok(m); m.onerror = no; m.src = window.HallFresh.at('media/ui/lamp2.webp'); }) : img('media/ui/' + k + '.webp')).then(i => { if (k === 'oculus') { i = window.HallBiz.engrave(i); }
      GLX.upload(gl, T[k], i, k === 'wall' || k === 'lamp2' ? { alpha: true } : k === 'col' ? { alpha: true, straight: true } : null); if (k === 'light') { gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.REPEAT); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.REPEAT); } if (k === 'sky' || k === 'vein') { gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.MIRRORED_REPEAT); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.MIRRORED_REPEAT); } if (k === 'wall' || k === 'dome' || k === 'col') S.plate++;
    }).catch(() => { }); });
    if (hv) hv.last = -1; if (C.her) { T.her = GLX.tex(gl); img(C.her.pic).then(i => { if (!hv || hv.last < 0) { GLX.upload(gl, T.her, i, { live: true, mip: true }); S.herOn = 1; } }).catch(() => { }); }
  }
  const DUSTV = `in vec3 aP;in vec2 aT;uniform mat4 uVP;uniform vec4 uO;uniform vec3 uX,uZ;uniform float uAge,uPx,uW,uH;out float vA;
  void main(){ /* crumbs of stone thrown out of the doorway */
    float s=aP.x*2.-1.,y=aP.y*uH;vec3 p=uO.xyz+uX*s*uW+vec3(0.,y,0.);
    float t=uAge*(.55+aP.z*.75);vec3 v=uX*s*(1.2+aT.x*2.2)+vec3(0.,.6+aT.y*2.6,0.)+uZ*(1.6+aT.x*4.6);
    p+=v*t+vec3(0.,-3.4*t*t,0.);p.y=max(p.y,uO.y+.02+aT.x*.02);
    gl_Position=uVP*vec4(p,1.);vA=smoothstep(1.9,.9,uAge)*smoothstep(0.,.05,uAge);
    gl_PointSize=clamp(uPx*(.010+.075*aT.y*aT.x*aT.x)/gl_Position.w,1.,90.);}`;
  const DUSTF = `in float vA;out vec4 o;uniform vec3 uC;void main(){vec2 q=gl_PointCoord-.5;float d=max(abs(q.x*1.2+q.y*.5),abs(q.y));
    if(d>.42)discard;float l=.55+.6*(q.y*-1.+.4);o=vec4(uC*l*vA,vA);}`;

  /* twelve pictures in one: every door can be seen at once, on any phone */
  let pen = null; const stale = new Set();
  function layers(w, h) {
    const t = gl.createTexture(), A = gl.TEXTURE_2D_ARRAY, x = gl.getExtension('EXT_texture_filter_anisotropic'); gl.bindTexture(A, t); gl.texStorage3D(A, Math.floor(Math.log2(Math.max(w, h))) + 1, gl.RGB8, w, h, 12);
    gl.texParameteri(A, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); gl.texParameteri(A, gl.TEXTURE_MAG_FILTER, gl.LINEAR); gl.texParameteri(A, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(A, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE); if (x) gl.texParameterf(A, x.TEXTURE_MAX_ANISOTROPY_EXT, 4);
    return { t, w, h, on: [] };
  }
  function lay(L, i, src) {
    if (L.on[i]) return L.on[i];
    return L.on[i] = img(src).then(im => {
      let p = im; if (im.width !== L.w || im.height !== L.h) { p = pen || (pen = D.createElement('canvas')); p.width = L.w; p.height = L.h; const x = p.getContext('2d'); x.imageSmoothingQuality = 'high'; x.drawImage(im, 0, 0, L.w, L.h); }
      for (let k = i; k < 12; k += N) { gl.bindTexture(gl.TEXTURE_2D_ARRAY, L.t); gl.texSubImage3D(gl.TEXTURE_2D_ARRAY, 0, 0, 0, k, L.w, L.h, 1, gl.RGB, gl.UNSIGNED_BYTE, p); } (L.ok || (L.ok = []))[i] = 1; stale.add(L); dirty();
    }).catch(() => { L.on[i] = null; });
  }
  const fresh = () => { stale.forEach(L => { gl.bindTexture(gl.TEXTURE_2D_ARRAY, L.t); gl.generateMipmap(gl.TEXTURE_2D_ARRAY); }); stale.clear(); };

  /* ---------- a big screen on a small card ----------
     every picture of the hall is whole: one eye, one moment. it is never stretched and never turned afterwards.
     a phone, and a strong card, draw it straight on the screen. a small card draws it aside: while the hall moves, with fewer points and in every frame;
     when it only glides, sharper, in every second frame; and when it stands, with every point of the screen, a band in every frame, and the new picture melts into the old one.
     she, the snow and the light are drawn on top of it, always sharp, and always from the very eye that saw the hall behind them */
  /* an old card is known by its name, before anything is asked of it. the little canvas that asked is left to go by itself: throwing it away by force took the hall with it, on such a card */
  /* phones, tablets and the big touch screens: the same picture, from fewer triangles */
  const HAND = !C.capture && matchMedia('(pointer: coarse)').matches;
  const LIGHT = /[?&]light\b/.test(location.search), WEAK = /[?&]weak\b/.test(location.search) || (() => { try { const q = D.createElement('canvas'); q.width = q.height = 1; const g = q.getContext('webgl2'), x = g.getExtension('WEBGL_debug_renderer_info'), n = String(g.getParameter(x ? x.UNMASKED_RENDERER_WEBGL : g.RENDERER)); const h = /UHD|Iris|Xe/i.test(n) ? null : /HD Graphics\s*P?(\d*)/i.exec(n); return !C.debug && (h ? !h[1] || +h[1] > 999 || +h[1] < 500 : /GMA|Basic Render|SwiftShader|llvmpipe/i.test(n)); } catch (e) { return false; } })();
  const HB = { gov: 0, on: 0, cost: 0, comp: 0, ex: 0, T: 16.7, front: -1, k: 0, n: 1, q: 1, w: 1, h: 1, key: '', kind: 'fast', eye: null, sure: 0, cap: 2.6, gaps: [], run: 0, qf: 1, nf: 1, qs: .3, ns: 1, nr: 2, up: 0, os: 1, px: .8, qh: .3, qw: .48, hn: 0, fix: '', phone: matchMedia('(pointer: coarse)').matches && Math.min(window.screen.width, window.screen.height) < 500 };
  HB.solid = C.bake && !C.capture && !/[?&]heavy\b/.test(location.search) ? 1 : 0; if (HB.solid && HB.phone) HB.cap = C.gala ? 1.6 : 1.9;
  const EYE = ['x', 'y', 'z', 'yaw', 'pitch', 'f', 'hz', 'hy', 'hx', 'hz2'], eye = () => { const e = {}; for (const k of EYE) e[k] = S[k]; return e; };
  /* how far two eyes are from each other, in points of the screen */
  const apart = (a, b) => { const p = S.h * S.f; return (Math.abs(wrap(a.yaw - b.yaw)) + Math.abs(a.pitch - b.pitch)) * p + Math.hypot(a.x - b.x, a.y - b.y, a.z - b.z) * p / 5 + Math.hypot(a.hx - b.hx, a.hz2 - b.hz2) * p / 9 + (Math.abs(a.f - b.f) + Math.abs(a.hz - b.hz)) * S.h; };
  /* how to draw, from what one whole hall costs on this card and from how long a frame of this screen is */
  function level() {
    if (HB.solid) { HB.on = 1; HB.T = HB.T || 16.7; return; } if (C.fixedQ || HB.hold) return; const was = HB.on; if (HB.phone || !HB.cost) { HB.on = 0; return; }
    const full = HB.full = HB.cost * S.w * S.h / 1e6 * 1.1 * Math.pow(1.13, HB.ex), c = HB.c = HB.comp || Math.min(7, 1 + full * .11), T = HB.T;
    /* a part of every frame belongs to the browser and to the films that arrive */
    HB.on = full + c > T * (was ? .56 : .66) ? 1 : 0; HB.nf = 1; {
      /* what is left for new points after the old picture is carried over. a small card carries it on fewer points, and has more left */
      const r = HB.res || S.w * S.h / 1e6 * 2.2, q1 = k => Math.sqrt(Math.max(T * .64 - c - r * k * k, 1.2) / full); HB.os = q1(1) < .36 ? Math.max(.64, .74 - .03 * HB.ex) : 1; HB.qf = clamp(q1(HB.os), .21, .72); HB.px = clamp(HB.qf * 1.8, .5, 1);
      /* slow: every point of the screen is kept, and a frame may be a little late, nobody sees it at that speed. standing: the old picture costs almost nothing. both read the pictures finer, and that costs half as much again */
      HB.qs = clamp(Math.sqrt(Math.max(T * .92 - c - r, 1.2) / full / 1.5), .2, .72); HB.qh = clamp(Math.sqrt(Math.max(T * .80 - c - (HB.held || r * .45), 1.2) / full / 1.5), .22, .72);
    }
    HB.nr = clamp(Math.ceil(full / Math.max(T * .70 - c, 3)), 2, 16); if (!HB.on) room4hall(0);
  }
  /* three pictures of the size of the screen: where the hall is being drawn, the one that is seen, and the one before it */
  /* an old card cannot draw every edge four times. it draws the hall aside, once, and then every stair on an edge is laid smooth, along the edge and not across it */
  const SOFT = WEAK && !LIGHT, SOFTF = `in vec2 vS;out vec4 o;uniform sampler2D uTex;uniform vec2 uPx,uSc;
  float L(vec3 c){return dot(c,vec3(.299,.587,.114));}vec3 T(vec2 p){return textureLod(uTex,min(p,uSc-uPx*.5),0.).rgb;}
  /* uSc: how much of the sheet was drawn on. while the hall moves it is less than all of it, and what is laid on the screen is made crisp again on the way */
  void main(){bool few=uSc.x<.999;vec2 p=gl_FragCoord.xy*uPx*uSc;vec3 m=few?T(p):texelFetch(uTex,ivec2(gl_FragCoord.xy),0).rgb;float a=L(T(p-uPx)),b=L(T(p+vec2(uPx.x,-uPx.y))),c=L(T(p+vec2(-uPx.x,uPx.y))),d=L(T(p+uPx)),e=L(m),lo=min(e,min(min(a,b),min(c,d))),hi=max(e,max(max(a,b),max(c,d)));
    float cr=few?clamp((e-(a+b+c+d)*.25)*.34,-.05,.05)*smoothstep(.02,.30,e):0.;if(hi-lo<max(.045,hi*.15)){o=vec4(max(m+cr,0.),1.);return;}
    vec2 g=vec2(c+d-a-b,a+c-b-d);g=clamp(g/(min(abs(g.x),abs(g.y))+max((a+b+c+d)*.031,.0078)),-7.,7.)*uPx;vec3 x=.5*(T(p-g*.1667)+T(p+g*.1667)),y=x*.5+.25*(T(p-g*.5)+T(p+g*.5));float l=L(y);o=vec4(max(mix(m,l<lo||l>hi?x:y,.92)+cr*.8,0.),1.);}`;
  function room4hall(on) {
    const key = on ? S.w + 'x' + S.h : ''; if (HB.key === key) return; HB.key = key; HB.k = 0; HB.front = -1; (HB.tex || []).concat(HB.nine || []).forEach(x => { gl.deleteTexture(x.t); if (x.f) gl.deleteFramebuffer(x.f); }); HB.tex = HB.nine = null; if (!on) return;
    if (HB.solid) { if (HB.zb) gl.deleteRenderbuffer(HB.zb); HB.zb = null; } HB.tex = (HB.solid ? SOFT ? [0, 2] : [0] : [0, 1, 2]).map(i => { const t = gl.createTexture(), f = gl.createFramebuffer(); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, t); gl.texStorage2D(gl.TEXTURE_2D, 1, i < 2 ? gl.RGB10_A2 : gl.RGBA8, S.w, S.h); for (const [p, v] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, p, v);
      gl.bindFramebuffer(gl.FRAMEBUFFER, f); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, t, 0); if (HB.solid) { if (!HB.zb) { HB.zb = gl.createRenderbuffer(); gl.bindRenderbuffer(gl.RENDERBUFFER, HB.zb); gl.renderbufferStorage(gl.RENDERBUFFER, gl.DEPTH_COMPONENT16, S.w, S.h); } gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.RENDERBUFFER, HB.zb); gl.bindFramebuffer(gl.FRAMEBUFFER, null); } return { t, f, w: 1, h: 1, q: 0, eye: null, at: 0, ms: 0 }; }); if (HB.solid) return;
    /* and the small ones, of the size they need and no more: a card that works in tiles carries the whole of a picture back and forth, also what nobody drew on */
    const lw = HB.lw = Math.ceil(S.w * .73), lh = HB.lh = Math.ceil(S.h * .73), small = (k, at, f) => { const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); gl.texStorage2D(gl.TEXTURE_2D, 1, k, lw, lh); for (const [p, v] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, p, v); gl.bindFramebuffer(gl.FRAMEBUFFER, f); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0 + at, gl.TEXTURE_2D, t, 0); return { t, f: at ? null : f }; };
    const f2 = gl.createFramebuffer(); HB.nine = [small(gl.RGBA8, 0, f2)]; if (HB.mv) { HB.nine.push(small(gl.RGBA16F, 1, f2)); gl.drawBuffers([gl.COLOR_ATTACHMENT0, gl.COLOR_ATTACHMENT1]); if (gl.checkFramebufferStatus(gl.FRAMEBUFFER) !== gl.FRAMEBUFFER_COMPLETE) throw new Error('hall: no room for the movement'); }
    HB.low = small(gl.RGBA8, 0, gl.createFramebuffer()); HB.nine.push(HB.low);
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
  }
  /* band i of n. the first one decides where the eye is and what the hour is, for all of them. x: what still has to be done in the last frame */
  const unload = () => gl.invalidateFramebuffer(gl.FRAMEBUFFER, [gl.COLOR_ATTACHMENT0]);
  function band(i, n, w, h, x, to) {
    const cut = k => k >= n ? h : Math.round(h * Math.pow(Math.min(1, k * x / n), .84)), hi = h - cut(i), lo = h - cut(i + 1); gl.bindFramebuffer(gl.FRAMEBUFFER, (to || HB.tex[2]).f); if (to) unload(); gl.viewport(0, 0, w, h); gl.disable(gl.BLEND);
    if (n > 1) { gl.enable(gl.SCISSOR_TEST); gl.scissor(0, lo, w, Math.max(1, hi - lo)); }
    if (i === 0) { HB.rec = []; stage(h); HB.bound = HB.rec; HB.rec = null; } else { gl.useProgram(P.stage.p); for (const [u, t, y] of HB.bound) { gl.activeTexture(gl.TEXTURE0 + u); gl.bindTexture(t, y); } Q.full.draw(); }
    gl.disable(gl.SCISSOR_TEST); gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.viewport(0, 0, S.w, S.h);
  }
  /* standing, gliding, or in the hand */
  function pace() {
    if (HB.fix) return HB.fix; if (stroll()) return 'walk'; if (HB.warm > 0) { HB.warm--; return 'fast'; } const now = performance.now(); if (S.v > 8 * S.h / 1080) HB.run = now + 60; if (now < HB.run) return 'fast'; if (S.v > .02) return 'slow';
    if (tw.size || S.goal || S.push || S.room >= 0 || S.mode === 'walk' || S.mode === 'turn' || S.fk > .02 || S.dust.some(q => S.t - q.t < 1.9) || S.steps.some(q => S.t - q.t < 2.4)) return 'hold';
    return doors.some(d => d.hit || d.wake > .002 && d.wake < .998 || d.film === 1 && (d.filmK < .985 || d.slot && !d.slot.v.paused) || d.film !== 1 && d.filmK > .01) || HB.hn < 30 ? 'hold' : 'rest';
  }
  const RANK = { rest: 0, slow: 1, fast: 2 };
  /* the hall in motion: one whole picture in every frame, from a part of the points, laid into the picture that was there a moment ago */
  const halton = (i, b) => { let f = 1, r = 0; while (i > 0) { f /= b; r += f * (i % b); i = Math.floor(i / b); } return r; }, RES = {}, HLD = {};
  const WAY = { walk: { ke: .7, cl: 2.1, cr: .5, sp: 2.4, sn: .5, rj: 5 }, fast: { ke: .55, cl: 2.7, cr: .55, sp: 2.8, sn: .7, rj: 4 }, slow: { ke: .8, cl: 3, cr: .5, sp: 3, sn: .4, rj: 2 }, hold: { ke: .6, cl: 4, cr: .5, sp: 6, sn: .6, rj: 1 }, rest: { ke: .25, cl: 6, cr: .5, sp: 8, sn: .6, rj: .5 } };
  function flow(kind, now, here, old) {
    const e1 = clamp(HB.hn / 22, 0, 1), Y = HB.way || (kind === 'fast' || kind === 'slow' || kind === 'walk' ? WAY[kind] : kind === 'rest' && HB.hn >= 30 ? WAY.rest : { ...WAY.hold, ke: lerp(.85, .6, e1), sp: lerp(2.6, 6, e1) }), fast = kind === 'fast', os = Y.os || (fast ? HB.os : 1), qk = Math.min(.72, Y.q || (fast ? HB.qf : kind === 'walk' ? HB.qw : kind === 'slow' ? HB.qs : HB.qh)), still = kind !== 'fast' && kind !== 'walk' && old && old.w === S.w && old.h === S.h && apart(old.eye, here) < .02; HB.px = Y.px || (fast ? clamp(HB.qf * 1.8, .5, 1) : kind === 'walk' ? clamp(HB.qw * 1.7, .6, 1) : 1.2); HB.hn = still ? HB.hn + 1 : 0; HB.still = still;
    HB.kind = kind; HB.k = 0; HB.n = 1; HB.q = qk; HB.w = Math.round(S.w * HB.q); HB.h = Math.round(S.h * HB.q); HB.nj = (HB.nj || 0) % 32 + 1; const ow = Math.round(S.w * os), oh = Math.round(S.h * os); HB.ji = [halton(HB.nj, 2) - .5, halton(HB.nj, 3) - .5];
    timed(HB, HB.w * HB.h / 1e6 * (fast ? 1 : 1.5), () => band(0, 1, HB.w, HB.h, 1, HB.low)); const B = HB.tex[HB.front === 0 ? 1 : 0], good = old && now - old.at < 4000 && Math.abs(old.eye.f - here.f) < .05 && apart(old.eye, here) < S.h * .5;
    /* from the eye of now to the eye of a moment ago. right, up, forward */
    const ax = e => { const a = Math.cos(e.yaw), b = Math.sin(e.yaw), c = Math.cos(e.pitch), d = Math.sin(e.pitch); return [[a, 0, -b], [-d * b, c, -d * a], [b * c, d, a * c]]; }, dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], o = good ? old.eye : here, P0 = ax(o), P1 = ax(here), mv = [here.x - o.x, here.y - o.y, o.z - here.z];
    const eyes = u => { gl.uniform4f(u.uLo, HB.w, HB.h, ow, oh); gl.uniform4f(u.uOl, good ? old.w : 1, good ? old.h : 1, 1 / S.w, 1 / S.h); gl.uniform2f(u.uJi, HB.ji[0], HB.ji[1]); gl.uniform2f(u.uLt, 1 / HB.lw, 1 / HB.lh); if (still) return; gl.uniform2f(u.uAf, S.asp, here.f); gl.uniform4f(u.uEy1, here.hz, o.hz, o.f, R); gl.uniform3f(u.uRi, P1[0][0], P1[1][0], P1[2][0]); gl.uniform3f(u.uFl, P1[0][2], P1[1][2], P1[2][2]); gl.uniform3f(u.uE0, here.x, here.y, -here.z); gl.uniformMatrix3fv(u.uM, false, [].concat(...P1.map(c => P0.map(r => dot(r, c))))); gl.uniform3fv(u.uO, P0.map(r => dot(r, mv))); };
    timed(still ? HLD : RES, os * os, () => {
      if (good) { gl.bindFramebuffer(gl.FRAMEBUFFER, HB.nine[0].f); gl.viewport(0, 0, HB.w, HB.h); const u = use(P.nine); eyes(u); gl.uniform1f(u.uCl, Y.cl); gl.uniform1f(u.uGo, still || !HB.mv ? 0 : 1); bindTex(u.uT, 0, HB.low.t); Q.full.draw(); }
      gl.bindFramebuffer(gl.FRAMEBUFFER, B.f); unload(); gl.viewport(0, 0, ow, oh); const u = use(still && good ? P.hold : P.tsr); eyes(u); gl.uniform1f(u.uHist, good ? 1 : 0); gl.uniform1f(u.uKe, Y.ke); gl.uniform1f(u.uCr, Y.cr); gl.uniform1f(u.uSp, Y.sp); gl.uniform1f(u.uSn, Y.sn); gl.uniform1f(u.uRj, Y.rj); bindTex(u.uT, 0, HB.low.t); bindTex(u.uB, 1, good ? old.t : HB.low.t); bindTex(u.uN, 2, HB.nine[0].t); if (HB.mv && !still) bindTex(u.uD, 3, HB.nine[1].t); Q.full.draw(); gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    });
    if (!good) HB.hn = 0; gl.viewport(0, 0, S.w, S.h); HB.ji = null; B.w = ow; B.h = oh; B.q = .9; B.eye = here; B.at = now; B.ms = 0; HB.front = HB.front === 0 ? 1 : 0; HB.shown = { A: B, Z: B, m: 1 }; return here;
  }
  /* the door that talks. everything around it stands, so it alone is drawn, with every point of the screen, straight into the picture that is seen */
  function talk(d) {
    const A = HB.tex[HB.front], s = Math.sin(d.th), c = Math.cos(d.th), x = [], y = []; project(); for (const a of [-1, 1]) for (const h of [0, DH + 1.5]) { const p = M.project(S.mat, s * R + c * a * (DW / 2 + .15), h, -c * R + s * a * (DW / 2 + .15)); if (p[2] < .2) return false; x.push(p[0]); y.push(p[1]); }
    const f = (v, m) => clamp(Math.round((v * .5 + .5) * m), 0, m), x0 = f(Math.min(...x), S.w), x1 = f(Math.max(...x), S.w), y0 = f(Math.min(...y), S.h), y1 = f(Math.max(...y), S.h); if (x1 <= x0 || y1 <= y0) return false; if ((x1 - x0) * (y1 - y0) > 1.6e5) return false;
    gl.bindFramebuffer(gl.FRAMEBUFFER, A.f); gl.viewport(0, 0, S.w, S.h); gl.disable(gl.BLEND); gl.enable(gl.SCISSOR_TEST); gl.scissor(x0, y0, x1 - x0, y1 - y0); HB.rec = []; HB.still = 0; stage(S.h); HB.rec = null; gl.disable(gl.SCISSOR_TEST); gl.bindFramebuffer(gl.FRAMEBUFFER, null); return true;
  }
  /* one step of the hall that is drawn aside. gives back the eye of the picture that is on the screen now, or nothing when the picture that is there already is the right one */
  function aside() {
    room4hall(1); const now = performance.now(), here = eye(), kind = pace(), old = HB.front < 0 ? null : HB.tex[HB.front], melt = old && old.ms ? clamp((now - old.at) / old.ms, 0, 1) : 1; let fresh = false;
    /* standing is gathered too, and never drawn anew: from the drag to the last quiet moment it is one picture that only grows sharper. when nothing moves, every second frame is enough */
    if (kind === 'rest' && old && !HB.fix) { if ((HB.odd = !HB.odd) && apart(old.eye, here) < .02) return old.eye; return flow(kind, now, here, old); }
    if (kind === 'hold' && old && old.w === S.w && !HB.fix && apart(old.eye, here) < .02 && HB.hn > 3 && (HB.odd = !HB.odd)) { const d = doors.find(d => d.film === 1 && d.slot && !d.slot.v.paused || d.filmK > .01 && d.filmK < .99); if (d && talk(d)) return old.eye; }
    if (kind !== 'rest' || !old) return flow(kind, now, here, old);
    if (HB.k && RANK[kind] > RANK[HB.kind]) HB.k = 0;                 /* the hall began to move: what was made for a hall that stands is let go */
    if (HB.k === 0) { HB.kind = kind; HB.n = old ? kind === 'fast' ? HB.nf : kind === 'slow' ? HB.ns : HB.nr : 1; HB.q = kind === 'rest' && old ? 1 : kind === 'fast' ? HB.qf : HB.qs; HB.w = Math.round(S.w * HB.q); HB.h = Math.round(S.h * HB.q); HB.eye = here; HB.x = 1.1 + (S.v > .02 && HB.full ? Math.min(.5, HB.c / (HB.full * HB.q * HB.q)) : 0); }
    const n = HB.n, own = HB.kind === 'rest' && n > 1, B = HB.tex[HB.front === 0 ? 1 : 0];
    if (HB.k < n) { const i = HB.k++; if (n === 1) timed(HB, HB.w * HB.h / 1e6, () => band(0, 1, HB.w, HB.h, 1)); else band(i, n, HB.w, HB.h, own ? 1 : HB.x); if (own) HB.k = i + 1; }
    else if (own) HB.k = n + 1;
    if (HB.k >= n + (own ? 1 : 0) && melt >= .97) {
      gl.bindFramebuffer(gl.FRAMEBUFFER, B.f); gl.viewport(0, 0, HB.w, HB.h); const u = use(P.fine); gl.uniform4f(u.uPx, 1 / S.w, 1 / S.h, HB.w, HB.h); gl.uniform1f(u.uSh, HB.q < .98 ? .30 : .12); bindTex(u.uT, 0, HB.tex[2].t); Q.full.draw(); gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.viewport(0, 0, S.w, S.h);
      B.w = HB.w; B.h = HB.h; B.q = HB.q; B.eye = HB.eye; B.at = now; const same = old && apart(old.eye, B.eye) < .30; B.ms = !same ? 0 : old.q < B.q - .03 ? 420 : (n + (own ? 1 : 0) > 1 ? (n + (own ? 1 : 0)) * HB.T : 0);
      HB.front = HB.front === 0 ? 1 : 0; HB.k = 0; fresh = true;
    }
    const A = HB.tex[HB.front]; if (!fresh && apart(A.eye, here) > .04) return null;
    const m = A.ms ? clamp((now - A.at) / A.ms, 0, 1) : 1, Z = HB.tex[1 - HB.front]; HB.shown = { A, Z, m }; return A.eye;
  }
  function show() { const { A, Z, m } = HB.shown, u = use(P.up); gl.uniform4f(u.uRa, A.w / S.w, A.h / S.h, .5 / S.w, .5 / S.h); gl.uniform4f(u.uRb, Z.w / S.w, Z.h / S.h, .5 / S.w, .5 / S.h); gl.uniform1f(u.uK, m); gl.uniform1f(u.uSu, A.w < S.w * .97 ? HB.su === undefined ? 1 : HB.su : 0); bindTex(u.uA, 0, A.t); bindTex(u.uB, 1, Z.t); Q.full.draw(); }
  function pathsOn() {
    const l = HB.lp; if (!l || !l.ls || (S.Q && S.Q[1] < .5) || l.pk >= 1) return; const u = use(P.path), F = fwd(S.yaw), X = S.hx, Z = S.hz2, dm = S.room >= 0 ? 1 : S.dim === undefined ? 1 : S.dim; gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    gl.uniformMatrix4fv(u.uVP, false, S.mat); gl.uniform3f(u.uEye, S.x, S.y, S.z); gl.uniform3f(u.uScr, 1 / S.w, 1 / S.h, lerp(.34, 1, S.light * clamp(S.plate / 3, 0, 1))); gl.uniform1f(u.uT, S.reduce ? 3 : S.t); gl.uniform4f(u.uHer, 1, 0, 0, dm); bindTex(u.uCau, 0, T.light);
    for (let i = 0; i < N; i++) { const o = doorPos(doors[i]), dx = o[0] - X, dz = o[1] - Z, n = Math.max(.01, Math.hypot(dx, dz)), a = dx / n, b = dz / n, k = i * 4, c = i * 3;
      if (doors[i].d.mirror) { const f = S.fest || 0; if (f < .004) continue; const m = Math.min(n, Math.max(0, (S.festR || 0) - .4)); if (m < .5) continue; { const k = Math.min(1, f * 1.6); gl.uniform4f(u.uHer, k, 1, 0, dm * k); } gl.uniform4f(u.uA, o[0], o[1], -a, -b); gl.uniform4f(u.uB, m, 1.15, R, 1.25); gl.uniform4f(u.uLit, 1, 1, R + .6, 1); gl.uniform3f(u.uC, 1, .74, .36); gl.uniform4f(u.uTn, 1 / (S.h * S.f), i, l.air[0], l.pk); Q.unit.draw(); continue; }
      const gn = C.gala ? clamp(l.ls[k] * 1.4, 0, 1) : 1; if (gn < .01) continue; gl.uniform4f(u.uHer, gn, 0, 0, dm * gn);   /* a light that goes out takes its shade with it */ gl.uniform4f(u.uA, X, Z, a, b); gl.uniform4f(u.uB, n, C.gala ? .62 : 1.0, R, lerp(.6, 1, E.soft(clamp((1 - a * F[0] - b * F[1]) / .03, 0, 1)))); gl.uniform4f(u.uLit, l.ls[k], l.ls[k + 1], l.ls[k + 2], l.ls[k + 3]); if (C.gala) gl.uniform3f(u.uC, lerp(S.ca[c], 1, .72), lerp(S.ca[c + 1], .76, .72), lerp(S.ca[c + 2], .40, .72)); else gl.uniform3f(u.uC, S.ca[c], S.ca[c + 1], S.ca[c + 2]); gl.uniform4f(u.uTn, 1 / (S.h * S.f), i, l.air[0], l.pk); Q.unit.draw(); }
  }
  function lampOn() {
    if (!HB.lp) return; const l = HB.lp, c0 = Math.cos(l.th), s0 = Math.sin(l.th), u = use(P.lamp); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    /* only the part of the screen where it hangs */
    const p = M.project(S.mat, l.w[0], l.w[1], l.w[2]), r = l.L[1] * .56 / Math.max(p[2], .3) * S.f, x = p[0] * .5 + .5, y = p[1] * .5 + .5, x0 = clamp(Math.floor((x - r / S.asp) * S.w), 0, S.w), x1 = clamp(Math.ceil((x + r / S.asp) * S.w), 0, S.w), y0 = clamp(Math.floor((y - r) * S.h), 0, S.h), y1 = clamp(Math.ceil((y + r) * S.h), 0, S.h); if (p[2] < .1 || x1 <= x0 || y1 <= y0) return;
    gl.enable(gl.SCISSOR_TEST); gl.scissor(x0, y0, x1 - x0, y1 - y0);
    gl.uniform4f(u.uL, l.L[0], l.L[1], C.gala ? l.L[2] / lerp(.35, 1, S.light) * lerp(.96, 1, S.light) : l.L[2], 0); gl.uniform4fv(u.uAir, l.air); gl.uniform2fv(u.uSw, l.sw); gl.uniform3f(u.uCam, S.x * c0 + S.z * s0, S.y, S.x * s0 - S.z * c0); gl.uniform3f(u.uLens, S.f, S.hz, S.pitch); gl.uniform1f(u.uAsp, S.asp); gl.uniform1f(u.uYaw, wrap(S.yaw - l.th)); gl.uniform1f(u.uT, S.reduce ? 3 : S.t); gl.uniform1f(u.uPx, S.h * S.f); gl.uniform1f(u.uLight, S.light * clamp(S.plate / 3, 0, 1)); gl.uniform1f(u.uDim, (S.room >= 0 ? 1 : S.dim === undefined ? 1 : S.dim) * (S.lampE === undefined ? 1 : S.lampE)); gl.uniform1f(u.uK, l.pk || 0);
    bindTex(u.uLamp, 0, lv && lv.seen ? lv.tex : T.lamp); if (u.uLamp2) bindTex(u.uLamp2, 1, T.lamp2); Q.full.draw(); gl.disable(gl.SCISSOR_TEST);
  }
  /* the watch of the card itself, where there is one: now and then it is asked how long a picture took */
  const clock = { x: null, on: null, n: 0, skip: 0 };
  function timed(o, mp, f) {
    if (!clock.x || clock.on || HB.phone || --clock.n > 0) return f(); clock.n = (HB.warm > 0 ? 3 : 8) + Math.floor(Math.random() * 3); const q = gl.createQuery(); gl.beginQuery(clock.x.TIME_ELAPSED_EXT, q); f(); gl.endQuery(clock.x.TIME_ELAPSED_EXT); clock.on = { o, q, mp };
  }
  function heard() {
    const c = clock.on; if (!c || !gl.getQueryParameter(c.q, gl.QUERY_RESULT_AVAILABLE)) return; const ms = gl.getQueryParameter(c.q, gl.QUERY_RESULT) / 1e6, bad = gl.getParameter(clock.x.GPU_DISJOINT_EXT); gl.deleteQuery(c.q); clock.on = null; if (clock.skip > 0) { clock.skip--; return; } if (bad || !(ms > .04 && ms < 900)) return;
    const L = c.o.got || (c.o.got = []); L.push(ms / c.mp); if (L.length > 11) L.shift(); if (L.length < 5) return; const v = L.slice().sort((a, b) => a - b)[2], was = c.o.val; if (was && Math.abs(v / was - 1) < .10) return; c.o.val = v; if (c.o === HB) HB.cost = v; else if (c.o === RES) HB.res = v; else if (c.o === HLD) HB.held = v; else if (c.o === LITE) return; else HB.comp = v + 1.2; level();
  }
  const COMP = {}, LITE = {};
  /* ---------- the hall that is remembered (see stage.js) ----------
     a small card draws every arch and every piece of the dome once, a strip in every frame, while the opening runs. after that every picture of the hall is whole, in every frame */
  const BK = { todo: null, ok: 0, w: 1152, h: 1536, dw: 640, dh: 1344 }, solidOk = () => !!(BK.ok && CV.ok && !C.noSolid && SOL.p && SOL.all.every(p => p.ready())), lite = () => HB.on && BK.ok && !HB.fix && !C.noLite && (solidOk() || BK.lite && BK.lite.ready());
  /* the walls and the dome were drawn beforehand (films/bake.py), every point four times. they only have to be hung: one in every frame */
  const array = (w, h) => { const A = gl.TEXTURE_2D_ARRAY, x = gl.getExtension('EXT_texture_filter_anisotropic'), t = gl.createTexture(); gl.bindTexture(A, t); gl.texStorage3D(A, 6, gl.RGBA8, w, h, 12); gl.texParameteri(A, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); gl.texParameteri(A, gl.TEXTURE_MAG_FILTER, gl.LINEAR); gl.texParameteri(A, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(A, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE); if (x) gl.texParameterf(A, x.TEXTURE_MAX_ANISOTROPY_EXT, 4); return t; };
  function learn() {
    const g = gl, L = BK.todo = [], q = LIGHT || WEAK || S.h < 900 || (navigator.deviceMemory || 8) < 4 ? .75 : 1; BK.left = 24; BK.w = 1152 * q; BK.h = 1536 * q; BK.dw = 640 * q; BK.dh = 1344 * q; BK.wall = array(BK.w, BK.h); BK.dome = array(BK.dw, BK.dh); solids();
    /* all of them are sent for together, but they are unrolled one after the other, and each goes straight to its place: an old card must not be asked for twenty things at once */
    const ring = [0, 1, 11, 2, 10, 3, 9, 4, 8, 5, 7, 6], list = ring.map(i => [0, i]).concat(ring.map(i => [1, i])), file = ([k, i]) => `media/carve/${q < 1 ? 's/' : ''}${k ? 'd' : 'w'}${String(i).padStart(2, '0')}.webp`, wait = ms => new Promise(r => setTimeout(r, ms));
    const load = (j, n) => fetch(window.HallFresh.at(file(j)), n ? { cache: 'reload' } : { priority: 'high' }).then(r => { if (!r.ok) throw 0; return r.blob(); }).then(b => window.createImageBitmap ? createImageBitmap(b).catch(() => plain(b)) : plain(b)).catch(() => wait(Math.min(700 * (n + 1), 4000)).then(() => load(j, n + 1)));
    const plain = b => new Promise((ok, no) => { const m = new Image(), u = URL.createObjectURL(b); m.onload = () => { URL.revokeObjectURL(u); ok(m); }; m.onerror = no; m.src = u; });
    let next = 0; const hand = async () => { while (next < list.length) { const j = list[next++], m = await load(j, 0); if (gl !== g || BK.todo !== L) return m.close && m.close(); L.push([j[0], j[1], m]); dirty(); while (L.length > 2) await wait(10); } }; hand(); hand(); hand(); hand();
  }
  /* nobody goes in before the walls hang */
  const whole = () => HB.solid ? new Promise(res => { const t = setInterval(() => { if (solidOk() && S.plate >= 3) { clearInterval(t); res(); } }, 50); }) : Promise.resolve();
  function hang() {
    const A = gl.TEXTURE_2D_ARRAY; if (BK.left <= 0) { gl.activeTexture(gl.TEXTURE0); if (BK.left === 0) { gl.bindTexture(A, BK.wall); gl.generateMipmap(A); BK.left = -1; } else if (BK.left === -1) { gl.bindTexture(A, BK.dome); gl.generateMipmap(A); BK.left = -2; } else if (CV.ok && SOL.all.every(p => p.ready())) { BK.ok = 1; if (cb.thin) cb.thin(1); } return dirty(); }
    const J = BK.todo.shift(); if (!J) return; const [k, i, m] = J; gl.activeTexture(gl.TEXTURE0); gl.bindTexture(A, k ? BK.dome : BK.wall); gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false); gl.texSubImage3D(A, 0, 0, 0, i, k ? BK.dw : BK.w, k ? BK.dh : BK.h, 1, gl.RGBA, gl.UNSIGNED_BYTE, m); if (m.close) m.close(); BK.left--; dirty();
  }
  /* the programs are learned one after the other too. the door that speaks comes last: nobody waits for it at the entrance */
  const brew = { q: [], on: null }; function boil() { if (brew.on) { if (!brew.on.ready()) return; brew.on = null; } const f = brew.q.shift(); if (f) brew.on = f(); }
  /* ---------- the carving ----------
     films/carve.py read out of the photographs how deep everything is. here it stands: one arch twelve times, one column twelve times, a piece of the dome twelve times, and twelve animals.
     from the place she looks from nothing has moved by a hair; from every other place it is really there */
  const SOL = { p: null, all: [] }, CV = { ok: 0, m: {}, d: [] }, WET = [.80, .55, .90, 1.0, .75, 1.0, .75, 1.0, .90, .95, .75, .60], SAT = [.90, .80, .84, .86, .95, .95, .92, .84, .86, .80, .92, 1.0], SAME = [.92, .99, .955, .98, .955, .96, .99, .95, .975, .905, 1, .90];
  function solids() {
    const net = (a, b) => { const v = [], x = []; for (let i = 0; i < 12; i++) { const o = v.length / 5; for (let k = 0; k <= b; k++) for (let j = 0; j <= a; j++) v.push(j / a - .5, k / b, i, 0, 0); for (let k = 0; k < b; k++) for (let j = 0; j < a; j++) { const q = o + k * (a + 1) + j; x.push(q, q + 1, q + a + 2, q, q + a + 2, q + a + 1); } } return GLX.mesh(gl, v, x); }, P1 = (v, f, n) => { const g = gl, o = { u: null, p: null, q: null, ready: () => !!(o.u || o.q && o.q.ready() && (o.p = o.q.p, o.u = o.q.u)) }; brew.q.push(() => { o.q = GLX.later(g, SH[v], SH[f], n); return o; }); return o; }; brew.q.length = 0; brew.on = null;
    SOL.p = { stone: P1('carveV', 'cStoneF', 'stone'), col: P1('carveV', 'cColF', 'column'), dome: P1('carveV', 'cDomeF', 'dome'), floor: P1('netV', C.gala ? 'noirF' : 'cFloorF', 'floor'), eye: P1('flatV', 'sEyeF', 'eye'), lamp: P1('flatV', 'sLampF', 'lamp below'), door: P1('carveV', 'cDoorF', 'door') }; SOL.all = Object.values(SOL.p).filter(p => p !== SOL.p.door); SOL.floor = net(8, 1);
    T.skin = GLX.tex(gl, { px: [200, 192, 176, 255] }); T.env = GLX.tex(gl, { px: [90, 82, 72, 255] }); CV.tx = 0;
    const get = (k, n) => img('media/carve/' + k + '.webp').then(i => { GLX.upload(gl, T[n], i); if (n === 'env') gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.REPEAT); CV.tx++; CV.ok = CV.cut && CV.tx > 1 ? 1 : 0; dirty(); }).catch(() => { imgs.delete(window.HallFresh.at('media/carve/' + k + '.webp')); setTimeout(() => get(k, n), 1500); }); get('col', 'skin'); get('env', 'env');
    carved();
  }
  function carved() {
    const g = gl; if (CV.bin) return hew(); CV.cut = 0;
    fetch(window.HallFresh.at('media/carve/hall.bin')).then(r => { if (!r.ok) throw 0; return r.arrayBuffer(); }).then(b => { CV.bin = b; if (g === gl) { hew(); dirty(); } }).catch(() => setTimeout(carved, 1500));
  }
  function hew() {
    const b = CV.bin, n = new DataView(b).getUint32(0, true), J = JSON.parse(new TextDecoder().decode(new Uint8Array(b, 4, n)).trim()), at = 4 + n, A = gl.ARRAY_BUFFER, X = gl.ELEMENT_ARRAY_BUFFER;
    const buf = (t, d) => { const q = gl.createBuffer(); gl.bindVertexArray(null); gl.bindBuffer(t, q); gl.bufferData(t, d, gl.STATIC_DRAW); return q; };
    const thing = (vb, ib, m, flat) => { const a = gl.createVertexArray(); gl.bindVertexArray(a); gl.bindBuffer(A, vb); [[4, gl.SHORT, 0], [2, gl.UNSIGNED_SHORT, 8], [4, gl.BYTE, 12], [4, gl.UNSIGNED_BYTE, 16]].forEach(([k, t, o], i) => { gl.enableVertexAttribArray(i); gl.vertexAttribPointer(i, k, t, true, 20, o); }); if (flat) { gl.bindBuffer(A, flat); gl.enableVertexAttribArray(4); gl.vertexAttribPointer(4, 4, gl.SHORT, true, 8, 0); } gl.bindBuffer(X, ib); gl.bindVertexArray(null); return n => { gl.bindVertexArray(a); if (n > 1) gl.drawElementsInstanced(gl.TRIANGLES, m, gl.UNSIGNED_SHORT, 0, n); else gl.drawElements(gl.TRIANGLES, m, gl.UNSIGNED_SHORT, 0); }; };
    for (const k of ['arch', 'arch_mid', 'arch_far', 'arch_lo', 'col', 'col_mid', 'col_lo', 'col_ref', 'dome', 'dome_lo']) { const [o, c, i, m] = J[k]; CV.m[k] = thing(buf(A, new Uint8Array(b, at + o, c * 20)), buf(X, new Uint16Array(b, at + i, m)), m); }
    /* the animals: how far every point stands out of the slab, and the light on it */
    const D = J.door, [nx, ny] = D.n, [lx, ly] = D.m, w = nx + 1, V = w * (ny + 1), ZD = DOME[3], e = [0, 2.64, -9.6], cut = (a, b, d) => { const ix = [], x1 = nx / a, y1 = ny / a; for (let z = 0; z < x1; z += 7) for (let y = 0; y < y1; y++) for (let x = z; x < Math.min(z + 7, x1); x++) { const q = (y * w + x) * a; ix.push(q, q + a, q + a * w + a, q, q + a * w + a, q + a * w); }   /* in narrow bands: the card remembers a few points only */ return new Uint16Array(ix); }, i1 = cut(1), i2 = cut(2), b1 = buf(X, i1), b2 = buf(X, i2), F = new Int16Array(V * 4), P = new Float32Array(V * 3), P0 = new Float32Array(V * 3), UV = new Uint16Array(V * 2);
    for (let y = 0, k = 0; y <= ny; y++) for (let x = 0; x <= nx; x++, k++) { const px = (x / nx - .5) * 3.5, py = DH - (y / ny - .055) * 3.5 / PA; P0[k * 3] = px; P0[k * 3 + 1] = py; P0[k * 3 + 2] = ZD; const dx = px, qy = py; const dz = ZD - e[2], a = dx * dx + dz * dz, B = e[2] * dz, t = (-B + Math.sqrt(B * B - a * (e[2] * e[2] - R * R))) / a; UV[k * 2] = Math.round(clamp(Math.atan2(dx * t, e[2] + dz * t) / SECT / 1.04 + .5, 0, 1) * 65535); UV[k * 2 + 1] = Math.round(clamp((e[1] + (qy - e[1]) * t) / HT, 0, 1) * 65535); for (let j = 0; j < 3; j++) F[k * 4 + j] = Math.round(P0[k * 3 + j] / 12 * 32767); }
    CV.d.length = 0; const all = new Uint8Array(12 * V * 20), F12 = new Int16Array(12 * V * 4), vbs = gl.createBuffer(), fbs = gl.createBuffer(); for (let i = 0; i < 12; i++) F12.set(F, i * V * 4);
    /* where a drawing begins in the store: b points in */
    const from = (ib, first) => { const a = gl.createVertexArray(); gl.bindVertexArray(a); gl.bindBuffer(A, vbs); [[4, gl.SHORT, 0], [2, gl.UNSIGNED_SHORT, 8], [4, gl.BYTE, 12], [4, gl.UNSIGNED_BYTE, 16]].forEach(([k, t, o], i) => { gl.enableVertexAttribArray(i); gl.vertexAttribPointer(i, k, t, true, 20, first * 20 + o); }); gl.bindBuffer(A, fbs); gl.enableVertexAttribArray(4); gl.vertexAttribPointer(4, 4, gl.SHORT, true, 8, first * 8); gl.bindBuffer(X, ib); gl.bindVertexArray(null); return a; };
    for (let i = 0; i < 12; i++) {
      const H8 = new Uint16Array(b, at + D.h + i * V * 2, V), L8 = new Uint8Array(b, at + D.l + i * lx * ly * 3, lx * ly * 3), h = new Float32Array(V), o = new DataView(new ArrayBuffer(V * 20)), g = (x, y) => H8[clamp(y, 0, ny) * w + clamp(x, 0, nx)];
      for (let y = 0, k = 0; y <= ny; y++) for (let x = 0; x <= nx; x++, k++) h[k] = (g(x, y) * 4 + (g(x - 1, y) + g(x + 1, y) + g(x, y - 1) + g(x, y + 1)) * 2 + g(x - 1, y - 1) + g(x + 1, y - 1) + g(x - 1, y + 1) + g(x + 1, y + 1)) / 16 / 65535 * D.top;
      for (let k = 0; k < V; k++) { const s = (h[k] - D.deep) / (ZD - e[2]); for (let j = 0; j < 3; j++) P[k * 3 + j] = P0[k * 3 + j] + (e[j] - P0[k * 3 + j]) * s; }
      for (let y = 0, k = 0; y <= ny; y++) for (let x = 0; x <= nx; x++, k++) {
        const a = (y * w + Math.max(0, x - 1)) * 3, c = (y * w + Math.min(nx, x + 1)) * 3, d = (Math.max(0, y - 1) * w + x) * 3, f = (Math.min(ny, y + 1) * w + x) * 3, u0 = P[c] - P[a], u1 = P[c + 1] - P[a + 1], u2 = P[c + 2] - P[a + 2], v0 = P[f] - P[d], v1 = P[f + 1] - P[d + 1], v2 = P[f + 2] - P[d + 2]; let n0 = u1 * v2 - u2 * v1, n1 = u2 * v0 - u0 * v2, n2 = u0 * v1 - u1 * v0; const l = (n2 > 0 ? -1 : 1) / Math.hypot(n0, n1, n2), q = k * 20;
        for (let j = 0; j < 3; j++) o.setInt16(q + j * 2, Math.round(P[k * 3 + j] / 12 * 32767), true); o.setUint16(q + 8, UV[k * 2], true); o.setUint16(q + 10, UV[k * 2 + 1], true); o.setInt8(q + 12, Math.round(n0 * l * 127)); o.setInt8(q + 13, Math.round(n1 * l * 127)); o.setInt8(q + 14, Math.round(n2 * l * 127));
        const X_ = x / nx * lx - .5, Y_ = y / ny * ly - .5, x0 = clamp(Math.floor(X_), 0, lx - 2), y0 = clamp(Math.floor(Y_), 0, ly - 2), tx = clamp(X_ - x0, 0, 1), ty = clamp(Y_ - y0, 0, 1); for (let j = 0; j < 3; j++) { const z = (yy, xx) => L8[((y0 + yy) * lx + x0 + xx) * 3 + j]; o.setUint8(q + 16 + j, Math.round((z(0, 0) * (1 - tx) + z(0, 1) * tx) * (1 - ty) + (z(1, 0) * (1 - tx) + z(1, 1) * tx) * ty)); } o.setUint8(q + 19, Math.round(WET[i] * 255)); o.setInt16(q + 6, i, true);
      }
      all.set(new Uint8Array(o.buffer), i * V * 20);
    }
    gl.bindVertexArray(null); gl.bindBuffer(A, vbs); gl.bufferData(A, all, gl.STATIC_DRAW); gl.bindBuffer(A, fbs); gl.bufferData(A, F12, gl.STATIC_DRAW);
    for (let i = 0; i < 12; i++) { const a1 = from(b1, i * V), a2 = from(b2, i * V), one = (a, m) => () => { gl.bindVertexArray(a); gl.drawElements(gl.TRIANGLES, m, gl.UNSIGNED_SHORT, 0); }; CV.d.push([one(a1, i1.length), one(a2, i2.length)]); }
    /* from far away they are drawn together, neighbours in one stroke */
    CV.run = [D.far, D.low].map(L => { const n = L.reduce((q, x) => q + x[1], 0), x = new Uint32Array(n), at_ = [0]; let k = 0; L.forEach(([o, m], i) => { const q = new Uint16Array(b, at + o, m); for (let j = 0; j < m; j++) x[k++] = q[j] + i * V; at_.push(k); }); const a = from(buf(X, x), 0); return (i, c) => { gl.bindVertexArray(a); gl.drawElements(gl.TRIANGLES, at_[i + c] - at_[i], gl.UNSIGNED_INT, at_[i] * 4); }; });
    CV.cut = 1; CV.ok = CV.tx > 1 ? 1 : 0;
  }
  /* how far each animal has come out of its stone. in the opening they rise one by one, each on its own note */
  const rise = i => { const d = doors[i % N]; return d.rise === undefined || !bare() ? 1 : d.rise; };
  /* the twelve slabs as they were before. they are here only for the opening, and leave after it */
  const bare = () => !!(T.slab && T.slab.ok && T.slab.ok.filter(Boolean).length === N);
  function slabs(on) {
    if (!on) { if (T.slab) { const L = T.slab; T.slab = null; stale.delete(L); gl.deleteTexture(L.t); } return; } if (!HB.solid || T.slab) return;
    /* after the walls hang, one in a frame, unrolled aside: nobody may feel it */
    const g = gl, L = T.slab = { ...layers(288, 512), ok: [] }, here = () => gl === g && T.slab === L, frame = () => new Promise(r => requestAnimationFrame(r)); (async () => {
      while (here() && !BK.ok) await new Promise(r => setTimeout(r, 120)); const get = i => fetch(window.HallFresh.at(`media/hud/s/${String(i).padStart(2, '0')}.webp`)).then(r => { if (!r.ok) throw 0; return r.blob(); }).then(b => window.createImageBitmap ? createImageBitmap(b) : Promise.reject());
      const all = Array.from({ length: N }, (_, i) => get(i)); for (const p of all) p.catch(() => { });
      for (let i = 0; i < N; i++) { const m = await all[i]; await frame(); if (!here()) return m.close(); gl.activeTexture(gl.TEXTURE7); gl.bindTexture(gl.TEXTURE_2D_ARRAY, L.t); gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false); gl.texSubImage3D(gl.TEXTURE_2D_ARRAY, 0, 0, 0, i, L.w, L.h, 1, gl.RGB, gl.UNSIGNED_BYTE, m); m.close(); gl.activeTexture(gl.TEXTURE0); }
      await frame(); if (!here()) return; gl.activeTexture(gl.TEXTURE7); gl.bindTexture(gl.TEXTURE_2D_ARRAY, L.t); gl.generateMipmap(gl.TEXTURE_2D_ARRAY); gl.activeTexture(gl.TEXTURE0); await frame(); if (here()) { for (let i = 0; i < N; i++) L.ok[i] = 1; dirty(); }
    })().catch(() => { if (here()) slabs(0); });
  }
  function solid() {
    room4hall(1); project(); const sc = SOFT ? HB.sc || 1 : 1, p = SOL.p, mat = S.mat, W = Math.round(S.w * sc), H = Math.round(S.h * sc), ref = HB.tex[0], K = S.room >= 0 ? E.soft(S.roomK) : 0, t = S.reduce ? 3 : S.t, e = [S.x, S.y, -S.z], ci = doors[idx(S.yaw)].th, yo = DOME[0] + DOME[1] * Math.sqrt(1 - DOME[2] * DOME[2] / (R * R)), lamp = [LAMP[0], LAMP[1] / .835];
    const unit = (n, x) => { gl.activeTexture(gl.TEXTURE0 + n); gl.bindTexture(gl.TEXTURE_2D, x); }, extra = u => { gl.uniformMatrix4fv(u.uVP, false, mat); if (u.uFe) gl.uniform4f(u.uFe, S.fest || 0, S.festR || 0, clamp(((S.festR || 0) - 8) / 8, 0, 1), 0); if (u.uMi) gl.uniform4f(u.uMi, GLASS[0], GLASS[1], GLASS[2], GLASS[3]); if (u.uGa) gl.uniform1f(u.uGa, C.gala ? 1 : 0); gl.uniform4f(u.uScr, 1 / W, 1 / H, (1 + .22 * Math.sin(t * .31) + .10 * Math.sin(t * .83 + 1)) * (1 - K), 1 - K); if (u.uEnv) { gl.uniform1i(u.uEnv, 13); if (u.uAll) { unit(14, av && av.seen ? av.tex : T.blank); gl.uniform1i(u.uAll, 14); } } if (u.uRel) gl.uniform1f(u.uRel, 1); return 1; };
    stage(H, p.stone, extra, 1); const ad = S.ad, dyn = ad.film > 0 || ad.filmK > .001 || ad.out < .999 || ad.open > 0 || ad.crack > 0; stage(H, p.col, extra, 1); stage(H, p.floor, extra, 1);
    /* the one that speaks melts out of its still picture, and back into it */
    if (CV.who !== ad.i) { CV.who = ad.i; CV.k = 0; } CV.k = !p.door.ready() ? 0 : S.reduce ? +dyn : clamp((CV.k || 0) + (dyn ? .09 : -.07), 0, 1); if (CV.k > 0 && (ad.open > 0 || ad.crack > 0)) CV.k = 1;
    /* a door that closes: the two halves meet, and in the last part of the way they grow together into the carved picture that hangs in the wall. only then the figure comes forward again out of its stone. nothing jumps */
    { const nw = performance.now(), dl = Math.min(60, nw - (CV.nw || nw)); CV.nw = nw; if (ad.open > .003) { if (ad.open < (CV.op || 0) - 1e-5) CV.cl = 1; else if (ad.open > (CV.op || 0) + 1e-5) CV.cl = 0; CV.sh = CV.cl ? 0 : 1; if (CV.cl && CV.k > 0) CV.k = Math.max(1e-4, E.soft(clamp(ad.open / .20, 0, 1))); } else if (CV.sh < 1 && p.door.ready() && !S.reduce) { CV.sh = Math.min(1, CV.sh + dl / 460); if (!(ad.crack > 0)) CV.k = Math.max(1e-4, ad.film > 0 ? CV.k : 0); } else CV.sh = 1; CV.op = ad.open; }
    if (CV.k > 0) stage(H, p.door, extra, 1);
    const light = S.light * clamp(S.plate / 3, 0, 1), dim = S.room >= 0 ? 1 : S.dim === undefined ? 1 : S.dim;
    for (const q of [p.dome, p.eye, p.lamp]) { const u = use(q); gl.uniform3f(u.uCam, e[0], e[1], e[2]); gl.uniform4f(u.uGeo, R, HT, DW / 2, DH); gl.uniform4fv(u.uTop, DOME); gl.uniform1f(u.uLight, light); gl.uniform1f(u.uAsp, S.asp); gl.uniform1f(u.uDim, dim); if (u.uBd) gl.uniform1i(u.uBd, 11); if (u.uOcu) gl.uniform1i(u.uOcu, 2); if (u.uLamp) gl.uniform1i(u.uLamp, 10); extra(u); }
    /* only what can be seen is drawn */
    const out = (a, w, r, h0, h1) => { let l = 0, q = 0, b = 0, up = 0, n = 0; for (const k of w) for (const rr of r) for (const y of [h0, h1]) { const z = M.project(mat, Math.sin(a + k) * rr, y, -Math.cos(a + k) * rr); n++; if (z[2] < .06) b++; else { if (z[0] < -1.02) l++; if (z[0] > 1.02) q++; if (z[1] > 1.02) up++; } } const m = Math.abs(S.pitch) < .3 ? b : 0; return b === n || m + l === n || m + q === n || m + up === n; };
    const near = (a, r) => Math.hypot(Math.sin(a) * r - e[0], Math.cos(a) * r - e[2]), arcs = [], cols = [], roofs = [];
    for (let i = 0; i < 12; i++) { const a = i * SECT, c = a + SECT / 2; if (!(Math.abs(S.pitch) < .35 && near(a, R) < 3 && (Math.sin(a) * R - e[0]) * Math.sin(S.yaw) + (Math.cos(a) * R - e[2]) * Math.cos(S.yaw) < .5) && !out(a, [-.27, -.13, 0, .13, .27], [R + .3, R - 1.1], 0, HT)) arcs.push([near(a, R), a, i]); if (near(c, R - .5) > 1.5 && !out(c, [-.1, .1], [R - 1.45, R - .5], 0, HT)) cols.push([near(c, R - .5), c]); if (!out(a, [-.27, 0, .27], [R, R * .7, 3.3], DOME[0], yo)) roofs.push([0, a, i]); } arcs.sort((a, b) => a[0] - b[0]); cols.sort((a, b) => a[0] - b[0]);
    const flat = (u, o, x, y) => { gl.uniform3f(u.uO, o[0], o[1], o[2]); gl.uniform3f(u.uX, x[0], x[1], x[2]); gl.uniform3f(u.uY, y[0], y[1], y[2]); Q.unit.draw(); };
    const rs = Math.min(1, (HB.gov > 0 || WEAK ? .5 : HAND ? C.gala ? .6 : .7 : 1) / sc), sk = CV.skip | 0, sf = sc < .999 ? .62 : 0, pass = b => { const my = b ? -1 : 1, far = b ? 9 : HB.gov > 0 || WEAK || HAND ? 1 : 0; let u; gl.enable(gl.DEPTH_TEST); gl.depthFunc(gl.LEQUAL); gl.depthMask(true); gl.clearDepth(1); gl.clear(gl.DEPTH_BUFFER_BIT); gl.disable(gl.BLEND); gl.enable(gl.CULL_FACE); gl.cullFace(gl.BACK); gl.frontFace(b ? gl.CCW : gl.CW);
      if (T.env) unit(13, T.env); unit(14, av && av.seen ? av.tex : T.blank); unit(12, T.skin);   /* 14 too: another program may have hung the picture of a room there, and then it stood in the golden mirrors */
      /* what is the same stands twelve times in one breath: the card is told once how it looks, and once where */
      const row = (u, list, pick) => { const g = {}; for (const c of list) { const k = pick(c[0]); (g[k] = g[k] || []).push(Math.cos(c[1]), Math.sin(c[1]), c[2] || 0, c[1]); } for (const k in g) { gl.uniform4fv(u.uAt, g[k]); CV.m[k](g[k].length / 4); } };
      if (!(sk & 1) && cols.length) { u = use(p.col); gl.uniform1f(u.uMy, my); gl.uniform4f(u.uKi, 0, 1, 0, .30); gl.uniform4f(u.uSo, 0, b, sf, 0); row(u, cols, d => b ? 'col_ref' : d > (far ? 3.5 : 8) ? d > (far ? 11 : 17) ? 'col_lo' : 'col_mid' : 'col'); }
      u = use(p.stone); gl.uniform1f(u.uMy, my); gl.uniform1f(u.uRel, 1); gl.uniform4f(u.uSo, 0, b, sf, 0); gl.uniform4f(u.uKi, 0, 1, 0, .26); if (!(sk & 2)) row(u, arcs, d => b ? 'arch_lo' : d > (far ? 7 : 17) ? 'arch_far' : d > (far ? 2.5 : 8) ? 'arch_mid' : 'arch');
      const places = u => { const q = []; for (let i = 0; i < 12; i++) q.push(Math.cos(i * SECT), Math.sin(i * SECT), i, rise(i)); gl.uniform4fv(u.uAt, q); };
      if (!(sk & 4) && arcs.length) { places(u); gl.uniform1f(u.uRel, -1); gl.uniform4f(u.uKi, 1, 1, 0, .26); const g = []; for (const c of arcs) { if (!b && CV.k > 0 && c[2] === ad.i) continue; if (b || c[0] > (far ? 7 : 16)) g.push(c[2]); else CV.d[c[2]][c[0] > (far ? 3 : 9) ? 1 : 0](); } g.sort((x, y) => x - y); for (let i = 0; i < g.length;) { let n = 1; while (g[i + n] === g[i] + n) n++; CV.run[b ? 1 : 0](g[i], n); i += n; } }
      if (!b && CV.k > 0) { u = use(p.door); const rel = ad.open > .003 ? 0 : rise(ad.i) * (1 - E.soft(clamp((ad.crack || 0) * 1.5, 0, 1))) * E.soft(CV.sh === undefined ? 1 : CV.sh); gl.uniform1f(u.uMy, 1); gl.uniform4f(u.uSo, 0, 0, 0, 0); gl.uniform4f(u.uKi, CV.k, SAT[ad.i], WET[ad.i], SAME[ad.i]); gl.uniform1f(u.uRel, rel); places(u); CV.d[ad.i][0](); }
      u = use(p.dome); gl.uniform1f(u.uMy, my); gl.uniform4f(u.uSo, 1, b, yo, 0); gl.uniform4f(u.uKi, 0, 1, 0, .2); if (!(sk & 8)) row(u, roofs, () => b ? 'dome_lo' : 'dome');
      gl.disable(gl.CULL_FACE); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); gl.depthMask(false); u = use(p.eye); gl.uniform1f(u.uMy, my); gl.uniform4f(u.uSo, 0, b, Math.cos(ci), Math.sin(ci)); { const w = DOME[2] * 2.04; flat(u, [0, yo, -w / 2], [w, 0, 0], [0, 0, w]); }
      if (window.HallGala && HallGala.on && !(sk & 128)) { HallGala.draw({ mat, my, eye: e, px: (b ? rs : 1) * H * S.f, min: Math.max(1, (b ? rs : 1) * H / S.ch * 1.1), t, light, dim: b ? 1 : dim, fest: S.fest || 0, front: S.festR || 0, few: WEAK || HB.gov > 0 ? (b ? 2 : 1) : b ? 1 : 0 }); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); } };
    /* the hall below: only as high as the glass reaches on the screen */
    let top = 0; for (let i = 0; i < 48; i++) { const a = i / 48 * TAU, q = M.project(mat, Math.sin(a) * (R + .4), 0, -Math.cos(a) * (R + .4)); if (q[2] > .1) top = Math.max(top, q[1]); else top = Math.max(top, -1); } top = clamp(Math.ceil((top * .5 + .5) * H) + 3, 0, H);
    if (top > 0 && !(sk & 64)) { gl.bindFramebuffer(gl.FRAMEBUFFER, ref.f); gl.depthMask(true); gl.clearColor(0, 0, 0, 1); gl.disable(gl.SCISSOR_TEST); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT); gl.viewport(0, 0, Math.round(W * rs), Math.round(H * rs)); gl.enable(gl.SCISSOR_TEST); gl.scissor(0, 0, Math.round(W * rs), Math.ceil(top * rs) + 1); pass(1); gl.disable(gl.DEPTH_TEST);
      { const u = use(p.lamp); if (u.uLamp2) { unit(9, T.lamp2); gl.uniform1i(u.uLamp2, 9); } unit(10, lv && lv.seen ? lv.tex : T.lamp); const l = HB.lp, L = [l.sw[0], lamp[0], l.sw[1]], v = [L[0] - e[0], L[1] + e[1], L[2] - e[2]], n = Math.hypot(...v), a = v.map(q => q / n), h = Math.hypot(a[0], a[2]) || 1, r = [a[2] / h, 0, -a[0] / h], up = [a[1] * r[2], a[2] * r[0] - a[0] * r[2], -a[1] * r[0]], up1 = Math.abs(a[1]), mk = clamp((up1 - .6) / .26, 0, 1), k = lamp[1] * .5625 * (C.gala ? lerp(Math.max(Math.sqrt(1 - up1 * up1), .42), Math.max(up1, .5), mk) : clamp(up1 / .37, .28, 2.7)); if (l.L[2] > .004) { gl.uniform1f(u.uMy, -1); gl.uniform4f(u.uSo, 0, 1, (C.gala ? l.L[2] / lerp(.35, 1, S.light) * lerp(.96, 1, S.light) : l.L[2]) * (S.lampE === undefined ? 1 : S.lampE), up1); flat(u, L.map((q, i) => q - up[i] * .52 * k), r.map(q => q * lamp[1]), up.map(q => q * k)); } }
      gl.disable(gl.SCISSOR_TEST); gl.bindFramebuffer(gl.FRAMEBUFFER, null); }
    if (SOFT) gl.bindFramebuffer(gl.FRAMEBUFFER, HB.tex[1].f); gl.viewport(0, 0, W, H); pass(0);
    if (top > 0 && !(sk & 32)) { const u = use(p.floor); unit(13, av && av.tex || T.blank); unit(10, ref.t); gl.uniform1i(u.uRef, 10); gl.uniform1f(u.uMy, 1); gl.uniform4f(u.uSo, 2, 0, 0, rs * sc); gl.disable(gl.BLEND); SOL.floor.draw(); } gl.disable(gl.DEPTH_TEST); gl.depthMask(false);
    if (SOFT) { gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.viewport(0, 0, S.w, S.h); gl.disable(gl.BLEND); const u = use(P.soft); gl.uniform2f(u.uPx, 1 / S.w, 1 / S.h); gl.uniform2f(u.uSc, W / S.w, H / S.h); bindTex(u.uTex, 0, HB.tex[1].t); Q.full.draw(); } gl.activeTexture(gl.TEXTURE0); gl.bindVertexArray(null); HB.front = -1; HB.k = 0;
  }
  function remember(mp) {
    if (BK.ok || C.capture || C.noLite) return;
    if (!BK.todo) {
      if (C.bake) return learn();
      if (C.bakeBig) { BK.w = 1792; BK.h = 2464; BK.dw = 1024; BK.dh = 2560; } else if (navigator.deviceMemory && navigator.deviceMemory < 3) { BK.w = 768; BK.h = 1056; BK.dw = 448; BK.dh = 1120; }
      const A = gl.TEXTURE_2D_ARRAY, x = gl.getExtension('EXT_texture_filter_anisotropic'), mk = (w, h) => { const t = gl.createTexture(); gl.bindTexture(A, t); gl.texStorage3D(A, 6, gl.RGBA8, w, h, 12); gl.texParameteri(A, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); gl.texParameteri(A, gl.TEXTURE_MAG_FILTER, gl.LINEAR); gl.texParameteri(A, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(A, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE); if (x) gl.texParameterf(A, x.TEXTURE_MAX_ANISOTROPY_EXT, 4); return t; };
      BK.prog = GLX.later(gl, SH.stageV, SH.bakeF, 'bake'); if (HB.solid) solids(); BK.lite = GLX.later(gl, SH.stageV, SH.liteF, 'lite'); BK.wall = mk(BK.w, BK.h); BK.dome = mk(BK.dw, BK.dh); BK.fbo = gl.createFramebuffer(); BK.todo = []; BK.y = 0;
      for (const k of [0, 1]) for (const i of [0, 1, 11, 2, 10, 3, 9, 4, 8, 5, 7, 6]) BK.todo.push([k, i]); BK.todo.push([2, 0], [3, 0]);
    }
    if (C.bake) { boil(); return hang(); } if (!BK.prog.ready()) return; const J = BK.todo[0], A = gl.TEXTURE_2D_ARRAY;
    if (J[0] > 1) { gl.activeTexture(gl.TEXTURE0); gl.bindTexture(A, J[0] === 2 ? BK.wall : BK.dome); gl.generateMipmap(A); BK.todo.shift(); if (!BK.todo.length) { BK.ok = 1; dirty(); if (cb.thin) cb.thin(HB.on); } return; }
    if (!(J[0] ? [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11] : [J[1]]).every(i => T.sto.ok && T.sto.ok[i % N] && T.ani.ok && T.ani.ok[i % N])) return;
    const [k, i] = J, w = k ? BK.dw : BK.w, h = k ? BK.dh : BK.h, rows = Math.max(16, Math.round(mp * 1e6 / w)), y0 = BK.y, y1 = Math.min(h, y0 + rows), was = {}, f = fwd(doors[i % N].th), lp = HB.lp, ji = HB.ji, rec = HB.rec;
    for (const q of ['yaw', 'pitch', 'x', 'y', 'z', 'hx', 'hz2', 'f', 'hz', 'hy', 'Q', 'fk', 'px', 'py', 'ad']) was[q] = S[q];
    S.yaw = i * SECT; S.pitch = 0; S.x = -f[0] * 9.6; S.z = -f[1] * 9.6; S.y = 2.64; S.hx = S.hz2 = 0; S.Q = [1, 1, 1, 0]; S.fk = 0; HB.ji = HB.rec = null;
    gl.bindFramebuffer(gl.FRAMEBUFFER, BK.fbo); gl.framebufferTextureLayer(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, k ? BK.dome : BK.wall, 0, i); gl.viewport(0, 0, w, h); gl.disable(gl.BLEND); gl.enable(gl.SCISSOR_TEST); gl.scissor(0, y0, w, y1 - y0);
    stage(h, BK.prog, u => { const z = new Float32Array(48), l = new Float32Array(48); for (let n = 0; n < 12; n++) l[n * 4 + 3] = 1; gl.uniform4f(u.uBk, k, w, 0, 0); gl.uniform1f(u.uMe, -9); gl.uniform4fv(u.uLit, l); gl.uniform4fv(u.uBr, z); gl.uniform1fv(u.uBl, z.subarray(0, 12)); gl.uniform4f(u.uAir, 0, 0, 0, 0); gl.uniform4f(u.uTc, 0, 0, 0, 0); gl.uniform1f(u.uMir, 1); gl.uniform2f(u.uSw, 0, 0); gl.uniform4f(u.uHer, 0, 0, 1, .45); gl.uniform1f(u.uOpen, 0); });
    gl.disable(gl.SCISSOR_TEST); gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.viewport(0, 0, S.w, S.h); Object.assign(S, was); HB.lp = lp; HB.ji = ji; HB.rec = rec; BK.y = y1; if (y1 >= h) { BK.y = 0; BK.todo.shift(); }
  }
  /* once, before anyone comes in: how long does a whole hall take here? a card that slept is given a moment to wake up */
  function weigh() {
    HB.sure = 1; const G = HB.gaps.slice(3).sort((a, b) => a - b); if (G.length > 8) { const g = G[G.length >> 1]; HB.T = clamp(g < 9.4 ? g * 2 : g, 10, 34); } if (HB.solid) { HB.on = 1; HB.warm = 0; if (cb.thin) cb.thin(1); return; } if (HB.phone || C.fixedQ) return;
    const px = new Uint8Array(4), q = Math.min(1, Math.sqrt(5e5 / (S.w * S.h))), w = Math.round(S.w * q), h = Math.round(S.h * q), t1 = performance.now(); let best = 1e9; HB.on = 1; room4hall(1);
    for (let i = 0; i < 18 && (i < 4 || performance.now() - t1 < 130); i++) { const t0 = performance.now(); band(0, 1, w, h, 1); gl.bindFramebuffer(gl.FRAMEBUFFER, HB.tex[2].f); gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, px); const ms = performance.now() - t0; if (i) best = Math.min(best, ms); }
    gl.bindFramebuffer(gl.FRAMEBUFFER, null); HB.cost = Math.max(.3, best - .4) / (w * h / 1e6); HB.ex = +(ls0('step8') || 0); HB.on = 0; HB.warm = clock.x ? 48 : 0; level(); if (HB.on && S.w * S.h > 2.15e6) { HB.cap = 2.1; size(); } if (cb.thin) cb.thin(HB.on);
  }
  const ls0 = (k, v) => { try { const n = (C.key || 'hall12') + '.' + k + (S.w * S.h > 1.3e6 ? 'L' : ''); if (v === undefined) return localStorage.getItem(n); localStorage.setItem(n, v); } catch (e) { return null; } };
  function size() {
    const r = cv.getBoundingClientRect(); S.cw = Math.max(1, r.width); S.ch = Math.max(1, r.height);
    const dpr = Math.min(window.devicePixelRatio || 1, C.maxDpr || 2, Math.max(1, Math.sqrt(HB.cap * 1e6 / (S.cw * S.ch)))), w = Math.round(S.cw * dpr), h = Math.round(S.ch * dpr);
    S.w = w; S.h = h; S.asp = w / h;
    if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; HB.k = 0; HB.front = -1; level(); }
    const a = S.asp, wd = clamp((a - .56) / .9, 0, 1); S.back = 9.6; S.f0 = lerp(.86, .79, wd); S.f1 = lerp(1.12, .98, wd); S.hz0 = lerp(.565, .593, wd); S.up0 = 2.64; place(0); if (S.room >= 0) widen(doors[S.room]);
  }

  /* where the eye is, and through which lens. looking up she stays below and the dome of mirrors opens; looking down the eye rises over the glass */
  /* a filmed frame covers the screen: the lens of the hall follows the same crop */
  const crop = () => Math.max(1, S.asp / FA), lensOf = p => ({ f: p.f * crop(), hz: .5 + (p.hz - .5) * crop() });
  function place(dt) {
    if (S.pose) {
      const p = S.pose, L = lensOf(p), f = fwd(S.yaw); S.hx = her.x; S.hz2 = her.z; S.x = her.x - f[0] * p.back; S.z = her.z - f[1] * p.back; S.pitch = p.pitch; S.f = L.f; S.hz = L.hz; S.up = p.y; walk.back = p.back;
      S.hfov = 2 * Math.atan(S.asp * .5 / S.f); S.fov = 2 * Math.atan(.5 / S.f); S.rest = 0; return;
    }
    const up = E.soft(clamp(S.pitch / 1.05, 0, 1)), dn = E.soft(clamp(-S.pitch / .62, 0, 1));
    if (onAxis()) {
      const d = walk.d, f = fwd(d.th), r = side(d.th), k = clamp(walk.k, 0, 1), k2 = E.soft(clamp((walk.s - near) / (R - .8 - near), 0, 1));
      S.x = f[0] * walk.s + r[0] * walk.lat; S.z = f[1] * walk.s + r[1] * walk.lat; S.hx = f[0] * her.s + r[0] * her.lat; S.hz2 = f[1] * her.s + r[1] * her.lat;
      S.f = lerp(walk.f0 || S.f0, S.f1, k); S.hz = lerp(lerp(walk.h0 || S.hz0, .60, k), .56, k2); S.up = lerp(lerp(walk.y, 1.78, k), 1.7, k2);
    } else {
      const f = fwd(S.yaw), rr = Math.hypot(her.x, her.z), b = her.x * f[0] + her.z * f[1], q = Math.sqrt(Math.max(0, b * b - rr * rr + (R - .75) * (R - .75)));
      let want = lerp(9.6, 6.4, E.soft(clamp(rr / 5, 0, 1))); want = lerp(lerp(want, 4.4, up), 8.2, dn); const room = Math.max(1.2, b + q);
      walk.back = dt ? lerp(walk.back, want, 1 - Math.pow(.02, dt)) : want; const t = Math.min(walk.back, room);
      S.hx = her.x; S.hz2 = her.z; S.x = her.x - f[0] * t; S.z = her.z - f[1] * t;
      S.f = lerp(S.f0, S.f0 * .88, up); S.hz = lerp(S.hz0, .5, Math.max(up, dn)); S.up = lerp(lerp(S.up0, 1.0, up), 6.2, dn);
      if (S.flo > .002) { const q = side(S.yaw), a = S.t * .33, k = S.flo * (1 - .6 * up), m = .12 * Math.sin(a) * k; S.x += q[0] * m; S.z += q[1] * m; S.up += .040 * Math.sin(a * 1.27 + 1.2) * k; }
      if (S.lk > .001) { const L = lensOf(POSE.rest); S.f = lerp(S.f, L.f, S.lk); S.hz = lerp(S.hz, L.hz, S.lk); }
    }
    S.hfov = 2 * Math.atan(S.asp * .5 / S.f); S.fov = 2 * Math.atan(.5 / S.f); S.rest = 0;
  }
  /* what the eye is turned to: the door its middle ray meets */
  function hit(x, z, dx, dz) { const b = x * dx + z * dz, t = -b + Math.sqrt(Math.max(0, b * b - x * x - z * z + R * R)); return { a: Math.atan2(x + dx * t, -(z + dz * t)), t }; }
  const idx = a => ((Math.round(a / SECT) % N) + N) % N;
  function aim() { const f = fwd(S.yaw), a = hit(S.x, S.z, f[0], f[1]).a, i = idx(a); return { i, off: Math.abs(wrap(a - doors[i].th)) }; }

  /* ---------- pictures, words, films ---------- */
  const imgs = new Map();
  function img(src) {
    src = window.HallFresh.at(src); if (!imgs.has(src)) imgs.set(src, new Promise((res, rej) => { const i = new Image(); i.decoding = 'async'; if (/\/bake\//.test(src)) i.fetchPriority = 'high'; else if (HB.solid && /\/(sto|roo|ani)\//.test(src)) i.fetchPriority = 'low'; i.onload = () => (i.decode ? i.decode().catch(() => { }) : Promise.resolve()).then(() => window.createImageBitmap ? createImageBitmap(i, { premultiplyAlpha: 'none' }).catch(() => i) : i).then(res); i.onerror = rej; i.src = src; }));
    return imgs.get(src);
  }
  /* a big picture is opened aside, by a helper, and laid into the card in strips, one with every picture of the screen. before, the whole hall stood still for a tenth of a second at every door */
  const aside1 = (() => {
    let W = null, n = 0; const Q = {}, off = () => { W = false; for (const k in Q) { Q[k][1](); delete Q[k]; } };
    return src => {
      if (W === null) try {
        W = new Worker(URL.createObjectURL(new Blob([`onmessage=async e=>{const{k,u,s}=e.data;try{const r=await fetch(u);if(!r.ok)throw 0;const o={premultiplyAlpha:'none'},b=await createImageBitmap(await r.blob(),o),L=[];for(let y=0;y<b.height;y+=s)L.push(await createImageBitmap(b,0,y,b.width,Math.min(s,b.height-y),o));const m={k,w:b.width,h:b.height,s,L};b.close();postMessage(m,L)}catch(x){postMessage({k,no:1})}}`], { type: 'text/javascript' })));
        W.onmessage = e => { const q = Q[e.data.k]; delete Q[e.data.k]; if (q) e.data.no ? q[1]() : q[0](e.data); }; W.onerror = off;
      } catch (e) { W = false; }
      return new Promise((ok, no) => { if (!W) return no(); const k = ++n; Q[k] = [ok, no]; setTimeout(() => { if (Q[k]) { delete Q[k]; no(); } }, 20000); W.postMessage({ k, u: new URL(window.HallFresh.at(src), D.baseURI).href, s: 192 }); });
    };
  })(), frame1 = () => new Promise(f => requestAnimationFrame(f));
  async function strips(src) {
    const p = await aside1(src), g = gl, t = g.createTexture(), on = () => { g.activeTexture(g.TEXTURE0); g.bindTexture(g.TEXTURE_2D, t); }; on(); g.texStorage2D(g.TEXTURE_2D, Math.floor(Math.log2(Math.max(p.w, p.h))) + 1, g.RGBA8, p.w, p.h);
    for (const [k, v] of [[g.TEXTURE_MIN_FILTER, g.LINEAR_MIPMAP_LINEAR], [g.TEXTURE_MAG_FILTER, g.LINEAR], [g.TEXTURE_WRAP_S, g.CLAMP_TO_EDGE], [g.TEXTURE_WRAP_T, g.CLAMP_TO_EDGE]]) g.texParameteri(g.TEXTURE_2D, k, v);
    for (let i = 0; i < p.L.length; i++) { await frame1(); if (g !== gl || lost) throw 0; on(); g.pixelStorei(g.UNPACK_FLIP_Y_WEBGL, false); g.pixelStorei(g.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false); g.texSubImage2D(g.TEXTURE_2D, 0, 0, i * p.s, g.RGBA, g.UNSIGNED_BYTE, p.L[i]); p.L[i].close(); }
    await frame1(); if (g !== gl || lost) throw 0; on(); g.generateMipmap(g.TEXTURE_2D); const an = g.getExtension('EXT_texture_filter_anisotropic'); if (an) g.texParameterf(g.TEXTURE_2D, an.TEXTURE_MAX_ANISOTROPY_EXT, 4); return t;
  }
  function put(d, key, src, now) {
    if (d.tx[key] !== undefined) return Promise.resolve();
    d.tx[key] = null;
    return strips(src).then(t => { if (d.tx[key] !== null) return gl.deleteTexture(t); d.tx[key] = t; d[key + 'In'] = now ? 1 : 0; dirty(); }, () => whole1(d, key, src, now));
  }
  function whole1(d, key, src, now) {
    return img(src).then(i => { const t = GLX.tex(gl); GLX.upload(gl, t, i); d.tx[key] = t; d[key + 'In'] = now ? 1 : 0; dirty(); }).catch(() => { d.tx[key] = undefined; });
  }
  /* what is in front of the viewer first, then the rest of the ring */
  function loadAround(i, all) {
    const order = [0, 1, -1, 2, -2, 3, -3, 4, -4, 5, -5, 6].slice(0, all ? N : 5).map(k => doors[(i + k + N * 2) % N]);
    /* every stone and every animal first, so no arch is ever empty; then the worlds under the floor */
    const stone = d => lay(T.sto, d.i, d.d.sto || d.d.calm), face = d => lay(T.ani, d.i, d.d.ani || d.d.awake), room = d => lay(T.roo, d.i, d.d.room.s || d.d.room.v);
    if (HB.solid) { if (!all) { order.forEach(room); return Promise.resolve(); } S.first3 = 1; dirty(); return ready(); }
    if (!all) { order.forEach(room); return Promise.all([...order.map(stone), ...order.map(face)]); }
    /* one group after the other, so the first picture does not share the line with what nobody sees yet */
    return Promise.all([...order.slice(0, 3).map(stone), ...order.slice(0, 5).map(face)]).then(() => { S.first3 = 1; dirty(); return Promise.all([...order.map(stone), ...order.map(face)]); }).then(() => ready());
  }

  const worlds = () => Promise.all(doors.map(d => lay(T.roo, d.i, d.d.room.s || d.d.room.v)));

  /* a film frame goes to the card once, when it is new, and never again */
  function isNew(p) {
    const v = p.v; if (v.readyState < 2 || v.seeking) return false; const c = v.currentTime;
    /* a small card gets one film frame at a time, and the worlds far under the glass wait for the others */
    if (HB.on && !p.top) { if (HB.k || HB.up > 1 || (p.slow && S.t - (p.at || 0) < .078)) return false; }
    if (p.rv) { if (!p.now && Math.abs(c - p.last) < .16) return false; } else if (!p.now && Math.floor(c * (p.fps || 24) + .01) === Math.floor(p.last * (p.fps || 24) + .01)) return false;
    p.now = 0; p.last = c; if (!p.top) HB.up++; p.at = S.t; return true;
  }
  const ready = () => new Promise(res => { const t0 = performance.now(), f = () => { let y = false; try { y = P.stage.ready() && S.plate >= 3; } catch (e) { console.warn(e); return res(false); } if (y || performance.now() - t0 > 25000) res(y); else setTimeout(f, 60); }; f(); });
  const pool = []; let unlocked = false;
  function mkVideo() {
    const v = D.createElement('video'); v.playsInline = true; v.setAttribute('playsinline', ''); v.preload = 'auto'; v.muted = true;
    v.className = 'hv'; v.setAttribute('aria-hidden', 'true'); v.tabIndex = -1; D.body.appendChild(v);
    const p = { v, d: null, tex: null, last: -1, now: 0 }, mark = () => { p.now = 1; }; v.addEventListener('loadeddata', mark); v.addEventListener('seeked', mark);
    if (v.requestVideoFrameCallback) { p.rv = 1; const f = () => { p.now = 1; v.requestVideoFrameCallback(f); }; v.requestVideoFrameCallback(f); }
    return p;
  }
  function unlock() {                              /* once, inside the first touch */
    if (unlocked) return; unlocked = true;
    /* the way down is on the screen first, so it comes first; then the worlds under the glass, the lamp, and her walk */
    let line = wait(80).then(() => floorP).then(() => { const d = doors[Math.max(0, S.room)].d; return d.film && film(d.film.src); });
    for (let i = 0; i < 2; i++) pool.push(mkVideo());
    wv = mkVideo(); wv.v.loop = true;
    /* the twelve worlds, all alive in one film, under the glass */
    if (C.under && !S.reduce) { av = mkVideo(); av.d = 1; av.slow = 1; av.v.loop = true; av.tex = GLX.tex(gl); line = line.then(() => film(C.under)); line.then(u => { av.v.muted = true; av.v.onloadeddata = () => { av.ok = 1; }; av.v.src = u; const r = av.v.play(); if (r) r.catch(() => { }); }); }
    if (C.lamp && !S.reduce) { lv = mkVideo(); lv.d = 1; lv.tex = GLX.tex(gl); lv.next = 1e9; AIR.W.on = () => { if (!lv.on) lv.next = S.t; }; line = line.then(() => film(C.lamp)); line.then(u => { lv.v.muted = true; lv.v.onloadeddata = () => { lv.ok = 1; }; lv.v.src = u; lv.v.load(); }); }
    if (C.her) { hv = mkVideo(); hv.d = 1; hv.top = 1; hv.v.loop = true; line.then(() => film(C.her.src)).then(u => { hv.v.muted = true; hv.v.src = u; hv.v.load(); hv.v.onloadeddata = () => { hv.ok = 1; hv.v.currentTime = C.her.still || 0; }; }); }
    [...pool, wv, hv, av, lv].filter(Boolean).forEach(p => { p.v.src = C.silent; const r = p.v.play(); if (r) r.then(() => { if (!p.d) p.v.pause(); }).catch(() => { }); });
  }
  /* the world behind the door she is at: starts to live before the door opens */
  let wv = null, hv = null, av = null, lv = null;
  /* the wide picture of a world: only on a wide screen, and only of the world she goes to */
  function widen(d) { if (!d.d.room.wide || S.asp < .6) return; doors.forEach(o => { if (o !== d && o.tx.wide) { HB.k = 0; gl.deleteTexture(o.tx.wide); o.tx.wide = undefined; o.wideIn = 0; } }); put(d, 'wide', d.d.room.wide); }
  function bring(d) {
    put(d, 'room', d.d.room.v, true); widen(d);
    const src = d.d.room.film; if (!src || !wv || S.reduce || wv.d === d) return;
    if (wv.d) wv.d.world = null; wv.v.pause(); wv.d = d; wv.last = -1; wv.now = 0; wv.ok = false; if (!wv.tex) wv.tex = GLX.tex(gl); d.world = { tex: wv.tex, ready: false };
    film(src).then(u => { if (wv.d !== d) return; wv.v.onloadeddata = () => { if (wv.d === d) wv.ok = true; }; wv.v.src = u; wv.v.muted = false; wv.g = window.HallSound.voice(wv.v, d.th); if (wv.g) wv.g.gain.value = 0; else wv.v.muted = true; const r = wv.v.play(); if (r) r.catch(() => { wv.v.muted = true; wv.v.play().catch(() => { }); }); });
  }
  /* the filmed shots of the hall itself: the ceiling in the wind, the way down over the glass */
  const reels = {};
  function reel(name, src) {
    if (reels[name]) return reels[name]; const r = reels[name] = mkVideo(); r.d = 1; r.top = 1; r.fps = 60; r.zone = name === 'ceil'; r.v.loop = false; r.tex = GLX.tex(gl); r.v.muted = true; r.v.setAttribute('muted', ''); r.v.onloadeddata = () => { r.ok = 1; dirty(); };
    film(src).then(u => { if (r.gone) return; r.v.src = u; r.v.load(); }); return r;
  }
  /* a standing phone sees only the middle of the way down, so it gets only the middle, point for point the same picture */
  let floorP = null;
  function floorReel() { if (reels.floor && reels.floor.cut && S.asp > .636) drop('floor'); if (reels.floor) return reels.floor; const n = C.floorS && S.asp <= .62 ? C.floorS : null, r = reel('floor', n ? n.src : C.floor); r.cut = n && n.cut; floorP = film(n ? n.src : C.floor); return r; }
  function drop(name) { const r = reels[name]; if (!r) return; r.gone = 1; delete reels[name]; if (S.plateR === r) { S.plateR = null; S.pa = 0; } r.v.pause(); r.v.removeAttribute('src'); r.v.load(); r.v.remove(); if (r.tex) { HB.k = 0; gl.deleteTexture(r.tex); } }
  function runReel(r, at, rate, loop) { if (!r || !r.ok) return Promise.resolve(false); r.v.loop = !!loop; r.v.playbackRate = rate || 1; if (at !== undefined) r.v.currentTime = at; const p = r.v.play(); return p ? p.then(() => true).catch(() => false) : Promise.resolve(true); }
  function glide(to1, ms, ease, done) { const a = Object.assign({}, S.pose), b = POSE[to1], q = { k: 0 }; S.pose = Object.assign({}, a); const step1 = () => { for (const n in b) S.pose[n] = lerp(a[n], b[n], q.k); }; S.glide = step1; to('pose', q, 'k', 1, ms, ease || E.inout, () => { step1(); S.glide = null; if (done) done(); }); }
  const blobs = new Map(), here = new Map();
  function film(src) {
    if (C.capture || self.__cap) return Promise.resolve(src);
    src = window.HallFresh.at(src); if (!blobs.has(src)) blobs.set(src, fetch(src, { priority: /\/film\/\d\d\./.test(src) ? 'high' : /lamp|her|show/.test(src) ? 'low' : 'auto' }).then(r => { if (!r.ok) throw 0; return r.blob(); }).then(b => { const u = URL.createObjectURL(b.type ? b : new Blob([b], { type: 'video/mp4' })); here.set(src, u); return u; }).catch(() => src));
    return blobs.get(src);
  }
  /* while she looks at one door, its world and the doors beside it are already on their way */
  let ahead0 = 0;
  function ahead(i) {
    const me = ++ahead0, L = [doors[i].d.film, doors[(i + 1) % N].d.film, doors[(i + N - 1) % N].d.film, doors[i].d.room.film].map(x => x && (x.src || x)).filter(Boolean);
    clearTimeout(ahead.t); if (!doors[i].d.mirror) ahead.t = setTimeout(() => { if (me === ahead0 && S.focus === i && S.mode === 'hall') { put(doors[i], 'room', doors[i].d.room.v, true); widen(doors[i]); if (cb.soon) (window.requestIdleCallback || setTimeout)(() => cb.soon(i)); } }, 900);   /* she rests before this door: its world is made ready behind it, so nothing has to be fetched while she walks */
    (async () => { for (const s of L) { if (me !== ahead0) return; await film(s); } if (navigator.connection && navigator.connection.saveData) return; for (let k = 2; k <= N / 2; k++) for (const j of [i + k, i - k]) { if (me !== ahead0) return; const f = doors[((j % N) + N) % N].d.film; if (f) await film(f.src); } })();
  }
  function takeFilm(d) {
    if (!d.d.film || !pool.length) return null;
    let p = pool.find(x => x.d === d);
    if (p) return p;
    p = pool.find(x => !x.d) || pool.find(x => x.d && x.d.want === 0 && x.d.wake < .02) || pool.find(x => x.d && x.d.i !== S.focus);
    if (!p) return null;
    if (p.d) { p.d.film = 0; p.d.slot = null; p.d.filmReady = false; }
    p.v.pause(); p.direct = null; p.d = d; d.slot = p; d.filmReady = false; p.last = -1; p.shown = 0;
    if (!p.tex) p.tex = GLX.tex(gl);
    film(d.d.film.src).then(u => { if (p.d !== d || p.direct === d) return; p.v.src = u; p.v.load(); p.v.onseeked = p.v.onloadeddata = () => { if (p.d === d) { d.filmReady = true; dirty(); } }; });
    return p;
  }

  /* ---------- the figure comes out, sinks back ---------- */
  function wake(d) {
    if (d.want === 1) return; d.want = 1;
    const F = d.d.film, p = F && takeFilm(d), dur = S.reduce ? 260 : 1500; cb.wake(d, !!d.first);
    d.birth = performance.now();
    if (p) {
      const go = () => {
        if (d.want !== 1 || p.d !== d) return;
        const loud = !!d.first, g = loud || p.v._g ? window.HallSound.voice(p.v, d.th) : null; p.v.muted = !loud || (!g && S.mute); p.v.playbackRate = 1; p.v.currentTime = d.first || d.out < .5 ? 0 : Math.max(0, (F.hold || F.from - .3) - .12); p.g = g; p.vol = loud ? 1.35 * (F.level || 1) : 0; if (g) g.gain.value = p.vol; d.film = 1; d.wake = 1; d.phase = 'birth';
        if (d.first) { p.shown = 0; d.filmK = 0; } else { if (d.out < .5) d.filmK = 1; d.out = 1; }
        const r = p.v.play(); if (r) r.catch(e => { if (d.want !== 1 || p.d !== d || d.phase !== 'birth') return; if (e && e.name === 'NotAllowedError') p.v.muted = true; p.v.play().catch(() => { d.film = 0; to('wk' + d.i, d, 'wake', 1, dur, E.soft); }); });
      };
      stop('wk' + d.i);
      if (S.reduce) { d.film = 0; to('wk' + d.i, d, 'wake', 1, dur, E.soft); return; }
      if (d.filmReady && p.v.readyState >= 2) go(); else {
        let n = 0; d.trying = 1; const w = setInterval(() => { if (d.want !== 1 || p.d !== d) { d.trying = 0; return clearInterval(w); } if (d.filmReady && p.v.readyState >= 2) { d.trying = 0; clearInterval(w); go(); } else if (++n > (d.rush ? 225 : 40)) { d.trying = 0; clearInterval(w); d.film = 0; if (d.first) { d.first = 0; to('ou' + d.i, d, 'out', 1, 500, E.soft); } to('wk' + d.i, d, 'wake', 1, dur, E.soft); } }, 60);
      }
    } else { d.film = 0; to('wk' + d.i, d, 'wake', 1, dur * (1 - d.wake * .6), E.soft); }
  }
  function sleep(d, fast) {
    if (d.first) { d.first = 0; d.out = 1; stop('ou' + d.i); } if (d.slot && d.slot.v.playbackRate !== 1) d.slot.v.playbackRate = 1;
    if (d.want === 0 && d.wake === 0) return; if (d.want === 1) cb.sleep(d); d.want = 0; d.phase = '';
    if (d.slot) d.slot.v.pause();
    if (d.film) { d.film = .001; }
    to('wk' + d.i, d, 'wake', 0, fast ? 200 : S.reduce ? 200 : 620, E.soft, () => { d.film = 0; });
  }
  /* the sentence. resolves when it has been said, or skipped */
  function speak(d) {
    return new Promise(res => {
      const F = d.d.film, p = d.slot; let done = false, tm;
      const end = () => { if (done) return; done = true; clearTimeout(tm); d.skip = null; if (p && p.d === d) p.v.pause(); res(); };
      d.skip = end;
      if (F && p && p.d === d && d.film === 1) {
        const v = p.v; d.phase = 'speak';
        if (v.currentTime < F.from - .4 || v.currentTime > F.to) v.currentTime = F.from;
        const r = v.play(); if (r) r.catch(e => { if (done) return; if (e && e.name === 'NotAllowedError') v.muted = true; v.play().catch(end); });
        const chk = () => { if (done) return; if (v.currentTime >= F.to || v.ended) end(); else setTimeout(chk, 40); }; chk();
        tm = setTimeout(end, (F.to - Math.min(F.from, v.currentTime) + 3) * 1000);
      } else tm = setTimeout(end, S.reduce ? 200 : 900);
    });
  }

  /* ---------- walking ---------- */
  function step() {
    const k = S.steps.length ? S.steps[S.steps.length - 1].side * -1 : 1, r = side(S.yaw);
    S.steps.push({ x: S.hx + r[0] * k * .13, z: S.hz2 + r[1] * k * .13, t: S.t, side: k }); if (S.steps.length > 5) S.steps.shift(); cb.step(k);
  }
  /* she walks to a place on the glass, or on and on, wherever the eye is turned */
  function goTo(x, z) { const r = Math.hypot(x, z); if (r > FAR) { x *= FAR / r; z *= FAR / r; } if (Math.hypot(x - her.x, z - her.z) < .35) return; S.goal = { x, z }; stop('yaw', 'pitch'); S.vy = 0; S.mag = null; to('pitch', S, 'pitch', 0, 900, E.soft); }
  const push = v => { if (S.mode !== 'hall') v = 0; S.push = v; if (v) { S.goal = null; S.mag = null; S.still = 0; S.auto = 0; } };
  function roam(dt) {
    let vx = 0, vz = 0; const sp = S.reduce ? 3.2 : 2.3;
    if (S.goal) {
      const dx = S.goal.x - her.x, dz = S.goal.z - her.z, l = Math.hypot(dx, dz);
      S.yaw += wrap(Math.atan2(dx, -dz) - S.yaw) * (1 - Math.pow(.06, dt));
      if (l < .12) S.goal = null; else { const face = Math.max(0, Math.cos(wrap(Math.atan2(dx, -dz) - S.yaw))), v = sp * Math.min(1, l / .9) * face * face; vx = dx / l * v; vz = dz / l * v; }
    } else if (S.push) { const f = fwd(S.yaw); vx = f[0] * sp * S.push; vz = f[1] * sp * S.push; }
    const k = 1 - Math.pow(.004, dt); her.vx = lerp(her.vx || 0, vx, k); her.vz = lerp(her.vz || 0, vz, k); if (!S.goal && !S.push && Math.hypot(her.vx, her.vz) < .02) her.vx = her.vz = 0;
    const ox = her.x, oz = her.z; her.x += her.vx * dt; her.z += her.vz * dt; const r = Math.hypot(her.x, her.z); if (r > FAR) { her.x *= FAR / r; her.z *= FAR / r; }
    her.len = (her.len || 0) + Math.hypot(her.x - ox, her.z - oz); her.v = Math.hypot(her.vx, her.vz); if (her.len > .78) { her.len = 0; S.hx = her.x; S.hz2 = her.z; step(); }
    /* walking right up to a door is asking to go in */
    if (S.push > 0 && r > FAR - .25) { const a = aim(); if (Math.abs(wrap(Math.atan2(her.x, -her.z) - doors[a.i].th)) < .2 && a.off < .2) { push(0); her.vx = her.vz = 0; knock(a.i, true); } }
  }
  function turnTo(d, ms, done) {
    const b = S.yaw + wrap(d.th - S.yaw); S.vy = 0; S.mag = null; S.gyro = 0;
    to('yaw', S, 'yaw', b, S.reduce ? 0 : ms, E.inout, () => { S.yaw = wrap(S.yaw); if (done) done(); });
    to('pitch', S, 'pitch', 0, S.reduce ? 0 : ms, E.inout);
  }
  function stride(d, from, target, ms, ease, done) { walk.d = d; walk.s = from; to('walk', walk, 's', target, ms, ease, done); }
  /* from wherever she stands to the axis of the door, in one line */
  function align(d, ms, ease) {
    const f = fwd(d.th), r = side(d.th), x = S.x, z = S.z; walk.y = S.up; walk.f0 = S.f; walk.h0 = S.hz; walk.s = x * f[0] + z * f[1]; walk.lat = x * r[0] + z * r[1]; her.s = her.x * f[0] + her.z * f[1]; her.lat = her.x * r[0] + her.z * r[1]; walk.k = 0; walk.d = d; S.mode = 'walk';
    to('lat', walk, 'lat', 0, ms, ease); to('hl', her, 'lat', 0, ms, ease); to('wk', walk, 'k', 1, ms, ease); to('yaw', S, 'yaw', S.yaw + wrap(d.th - S.yaw), ms, ease, () => { S.yaw = wrap(S.yaw); }); to('pitch', S, 'pitch', 0, Math.min(ms, 700), E.soft);
  }
  function herTo(target, ms, ease) { her.step = Math.floor(her.s / .78); to('her', her, 's', target, ms, ease || E.lin); }

  /* enter(i): one movement. the hall turns, she walks, it speaks, the stone breaks, the camera follows her through.
     every door, every time: the hall remembers nobody. the longest sentence in the house sets the pace, so she walks to every door the same walk in the same time,
     and a figure with a short sentence wakes a little later, that all of them end at the same moment, just before she arrives */
  const BORN = 260, PACE = BORN + Math.max(1900, ...C.doors.map(d => d.film ? Math.min(d.film.to * 1000, 6500) : 0)), ARRIVE = 400;
  /* whoever does not want to hear goes straight on */
  const hush = i => { const d = doors[i]; if (!d) return; d.hush = true; if (d.skip) d.skip(); };
  /* ---------- the walk that was filmed ----------
     a card that cannot draw the walk to a door whole, sixty times a second, does not draw it. it was filmed in this very hall, frame by frame, with every point (films/cine.py),
     and it is shown over the hall while the hall itself goes on underneath: the clock, the voices, the thunder, the hand. the film follows that clock, never the other way round */
  const cine = { v: null, i: -1, key: '', on: 0, z: 0, ok: 0, can: self.matchMedia && matchMedia('(pointer:coarse)').matches ? 1 : 0 };
  /* a touch screen always plays it. an old desktop card plays it only if it says that it can keep up; if not, the hall draws the walk itself, as before */
  if (!cine.can) try { navigator.mediaCapabilities.decodingInfo({ type: 'file', video: { contentType: 'video/mp4; codecs="avc1.64002a"', width: 1920, height: 1080, bitrate: 9e6, framerate: 60 } }).then(m => { cine.can = m.supported && m.smooth ? 1 : 0; }).catch(() => { }); } catch (e) { }
  const filmed = (i, way) => { const c = C.cine && C.cine[i]; return c && cine.can && HB.on && !HB.solid && !S.reduce && !C.capture && S.asp > 1.55 && S.asp < 2.02 ? c[way] : null; };
  function reelOf(i, way, now) {
    const c = filmed(i, way); if (!c) return Promise.resolve(null); const key = i + way; if (cine.key === key && !(now && !cine.got && !cine.live && !here.has(window.HallFresh.at(c.src)))) return cine.ok || Promise.resolve(null); if (cine.on) return Promise.resolve(null);
    if (!cine.v) { const v = cine.v = D.createElement('video'); v.className = 'cine'; v.muted = true; v.playsInline = true; v.setAttribute('muted', ''); v.setAttribute('playsinline', ''); v.preload = 'auto'; v.setAttribute('aria-hidden', 'true'); cv.after(v); }
    /* she was sent to this door before its film was here whole: it is not waited for, it plays while it comes */
    const at = window.HallFresh.at(c.src), me = cine.n = (cine.n || 0) + 1; cine.got = 0; cine.live = now && !here.has(at) ? 1 : 0;
    cine.key = key; const v = cine.v; return cine.ok = (now && !here.has(at) ? Promise.resolve(at) : film(c.src)).then(src => new Promise(ok => { if (cine.key !== key || cine.n !== me) return ok(null); v.oncanplay = () => { v.oncanplay = null; cine.got = 1; ok(cine.key === key ? c : null); }; v.onerror = () => ok(null); v.src = src; v.load(); }));
  }
  function roll(c) { const v = cine.v; cine.c = c; cine.z = performance.now(); cine.on = 1; cine.gone = cine.seen = cine.back = 0; cine.who = S.token; v.currentTime = 0; v.playbackRate = 1; const p = v.play(); return (p || Promise.resolve()).then(() => new Promise(r => { const f = () => { cine.seen = 1; if (!cine.gone) cine.z = performance.now() - v.currentTime * 1000; v.classList.add('on'); r(true); }; v.requestVideoFrameCallback ? v.requestVideoFrameCallback(f) : setTimeout(f, 60); })).catch(() => { cine.on = 0; return false; }); }
  /* the walk to the door she looks at stands ready. then the way back from it, and then the other doors, the near ones first, one after the other */
  let line0 = 0;
  function stand(i, way) {
    if (!filmed(i, way)) return; const me = ++line0; (S.mode === 'intro' ? film(filmed(i, way).src) : reelOf(i, way)).then(async () => { const L = [[i, way === 'in' ? 'out' : 'in']]; for (let k = 1; k <= N / 2; k++) for (const j of [i + k, i - k]) { const q = (j % N + N) % N; L.push([q, 'in'], [q, 'out']); } if (navigator.connection && navigator.connection.saveData) return; for (const [q, w] of L) { if (me !== line0 || cine.on) return; const c = filmed(q, w); if (c) await film(c.src); } });
  }
  /* the card is known to be weak only once it has drawn for a while: from that moment on the films come, also under the opening */
  if (C.cine) { const w = setInterval(() => { if (line0) return clearInterval(w); if ((S.mode === 'hall' || S.mode === 'intro') && !cine.on) stand(S.focus < 0 ? 0 : S.focus, 'in'); }, 600); }
  /* this moment of the hall is that moment of the film */
  const meet = t => { if (cine.on && t !== undefined) cine.z = performance.now() - t * 1000; };
  function follow() { const v = cine.v, d = (performance.now() - cine.z) / 1000 - v.currentTime; if (v.paused || v.seeking) return; if (d > 1.6 && d < 30) { v.currentTime += d; return; } const r = Math.abs(d) < .035 ? 1 : clamp(1 + d * 1.6, .7, cine.fast ? 4 : 1.5); if (Math.abs(r - v.playbackRate) > .02) v.playbackRate = r; }
  function cutOut(ms) { const v = cine.v; if (!cine.on) return; cine.on = 0; cine.fast = 0; if (v.getVideoPlaybackQuality) { const q = v.getVideoPlaybackQuality(); cine.last = `${cine.key} lost ${q.droppedVideoFrames} of ${q.totalVideoFrames}`; } if (!cine.back) HB.front = -1; cine.back = 0; v.classList.remove('on'); setTimeout(() => { if (!cine.on) v.pause(); }, ms || 420); }
  async function enter(i) {
    const d = doors[i], me = S.token = {}, FD = d.d.film, PD = FD ? BORN + Math.max(1900, Math.min(FD.to * 1000, 6500)) : PACE; d.hush = false;   /* every door takes as long as its own sentence, not as long as the longest one */
    const again = !!d.met, AR = again || (S.met || 0) > 1 ? 250 : ARRIVE, Q = again ? .56 : (S.met || 0) > 1 ? .64 : .82; d.met = 1; if (!again) S.met = (S.met || 0) + 1;   /* the first two doors are a ceremony. after them the hall knows one is at home, and a door that was already heard does not say it twice */
    S.mode = 'turn'; S.target = i; if (cine.on) cutOut(); stop('walk', 'yaw', 'pitch', 'her', 'lat', 'hl', 'wk'); S.vy = S.vp = 0; S.mag = null; S.auto = 0; S.goal = null; S.push = 0; her.vx = her.vz = her.v = 0; S.drag = null;
    const alive = () => S.token === me;
    if (S.reduce) {
      turnTo(d, 0); S.mode = 'walk'; walk.d = d; walk.k = 1; walk.lat = her.lat = 0; walk.s = near; her.s = close; d.want = 1; d.wake = 1; d.on = 1; d.front = R; focusOn(i); bring(d);
      await speak(d); await Promise.race([img(d.d.room.v).then(() => wait(40)), wait(1500)]).catch(() => { }); if (!alive()) return false;
      d.open = 1; S.roomK = 1; S.room = i; return true;
    }
    /* first the hall goes round her until she faces the door, then she walks */
    const hd = Math.atan2(fwd(d.th)[0] * R - her.x, -(fwd(d.th)[1] * R - her.z)), a = Math.abs(wrap(hd - S.yaw)), tm = clamp(240 + a * 460, 240, 1200) * (Q < .8 ? .76 : 1);
    cb.touch && cb.touch(d); to('yaw', S, 'yaw', S.yaw + wrap(hd - S.yaw), tm, E.inout, () => { S.yaw = wrap(S.yaw); }); to('pitch', S, 'pitch', 0, tm, E.inout); focusOn(i, true); d.rush = true; line0++; if (Math.hypot(her.x, her.z) < .4) reelOf(i, 'in', 1); bring(d); her.go = 1; her.back = 0; her.a = 1;
    /* the film of the figure is not here yet: do not wait for all of it, let it play while it comes */
    if (d.slot && !d.filmReady) { const p = d.slot; setTimeout(() => { if (alive() && p.d === d && !d.filmReady) { p.direct = d; p.v.src = d.d.film.src; p.v.onseeked = p.v.onloadeddata = () => { if (p.d === d) { d.filmReady = true; dirty(); } }; p.v.load(); } }, 700); }
    if (a > .10 || Math.abs(S.pitch) > .06) { await wait(tm * (Q < .8 ? .62 : .86)); if (!alive()) return false; }
    /* the walk of this door was filmed: it takes over here, from the same place, in the same step */
    const here0 = filmed(i, 'in') && Math.hypot(her.x, her.z) < .4 ? await Promise.race([reelOf(i, 'in', 1), wait(2200)]) : null; if (!alive()) return false; const cut = here0 && await Promise.race([roll(here0), wait(700).then(() => 1)]) ? here0 : null; cine.gone = 1; if (!alive()) { cutOut(); return false; }
    /* she sets out. from here on every door has the same clock */
    const t0 = performance.now(), ms = PD + AR, late = 0; let born = 0; if (again && FD) setTimeout(() => { if (alive()) hush(i); }, 90);
    align(d, ms, E.soft); stride(d, walk.s, near, ms, E.soft); herTo(Math.max(close, her.s), ms, t => t * t * (1.6 - .6 * t));
    /* the figure sinks into its stone and breaks out of it again, already on its way to the sentence */
    const wakes = () => { if (!alive() || d.hush) return; born = 1; cb.born && cb.born(d); wake(d); };
    if (FD) setTimeout(() => { if (!alive() || d.hush) return; stop('wk' + i); if (d.slot) d.slot.v.pause(); d.film = 0; d.want = 0; d.trying = 0; d.first = 1; d.wake = 0; to('ou' + i, d, 'out', 0, 240, E.soft); setTimeout(wakes, BORN); }, late);
    else { if (d.want === 1 && d.film !== 1 && !d.trying) d.want = 0; born = 1; wake(d); await wait(PD - 900); }
    while (alive() && !d.hush && FD && !(born && d.film === 1 && d.slot && d.slot.v.currentTime > (FD.hold || FD.from - .3) - .25) && performance.now() - t0 < 14000) await wait(40);
    if (!alive()) return false;
    if (!d.hush) { cb.say && cb.say(d); await speak(d); if (!alive()) return false; }
    if (d.first) { d.first = 0; stop('ou' + i); to('ou' + i, d, 'out', 1, 200, E.soft); }
    /* "skip": she hurries to the door, but she never flies through it */
    const left = (close - her.s) / close; if (d.hush && left > .06) { const q = (700 + 1100 * left) * (again ? .72 : 1), e = E.soft; if (cut) { cine.fast = 1; meet(Math.max(0, cut.crack - q / 1000 + ARRIVE / 1000)); } to('lat', walk, 'lat', 0, q, e); to('hl', her, 'lat', 0, q, e); to('wk', walk, 'k', 1, q, e); to('yaw', S, 'yaw', S.yaw + wrap(d.th - S.yaw), q, e); stride(d, walk.s, near, q, e); herTo(Math.max(close, her.s), q, e); await wait(Math.max(0, q - AR)); if (!alive()) return false; }
    /* the stone splits, from the floor up */
    if (cut) meet(cut.crack); cb.crack && cb.crack(d); d.crack = .02; S.shake = .3; to('ck' + i, d, 'crack', 1, AR + 20, t => t * t); to('sh', S, 'shake', .5, 420, E.lin);
    await wait(AR); if (!alive()) { d.crack = 0; return false; }
    /* boom. she goes on into the light at the pace she came with, and becomes a shape in it */
    d.haze = 1; S.dust = [{ d, t: S.t }]; S.shake = 1;
    to('sh', S, 'shake', 0, 760, E.out);
    to('op' + i, d, 'open', 1, 1250, E.out);
    to('ck' + i, d, 'crack', 0, 700, E.out);
    to('hz' + i, d, 'haze', .0, 2100, E.soft);
    to('hb', her, 'back', 1, 460, E.out); herTo(Math.max(close, her.s) + 3.4, 1420, E.lin);
    if (cut) { cine.fast = 0; meet(cut.boom); } cb.boom && cb.boom(d);
    await wait(300 * Q); if (!alive()) return false;
    /* the world stands whole behind her, nothing is laid over it. she is gone in one step, on the threshold itself */
    setTimeout(() => { if (alive()) to('ha', her, 'a', 0, 260, E.inout); }, 640);
    await wait(220 * Q); if (!alive()) return false;
    S.room = i; S.roomK = 0;
    stride(d, walk.s, R - .9, 1750 * Q, E.inout);
    await wait(430 * Q); if (!alive()) return false;
    to('rk', S, 'roomK', 1, 1350 * Q, E.inout);
    await wait(1360 * Q); if (!alive()) return false;
    her.go = 0; if (cut) setTimeout(() => cutOut(), 120); setTimeout(() => { if (S.room === i) stand(i, 'out'); }, 900);
    return true;
  }
  /* one step back: out of the world, through the doorway, to the middle of the hall */
  async function leave(quick) {
    const i = S.room; if (i < 0) return; const d = doors[i], me = S.token = {};
    S.mode = 'walk'; if (d.slot) d.slot.v.pause(); S.yaw = d.th; S.pitch = 0; d.open = 1; d.haze = 0; d.crack = 0; focusOn(i, true); d.front = R + .6; d.wake = 1; d.want = 1; walk.d = d; walk.s = R - .9; walk.lat = 0; walk.k = 1; walk.y = S.up0; walk.f0 = S.f0; walk.h0 = S.hz0; stop('lat', 'hl', 'wk', 'her', 'ha'); her.lat = 0; her.x = her.z = 0; walk.back = S.back; S.goal = null; S.push = 0; her.s = 0; her.back = 0; her.a = 1; her.go = 0;
    if (quick || S.reduce) { S.roomK = 0; d.open = 0; S.room = -1; S.mode = 'hall'; walk.s = rest(); if (quick) sleep(d, true); S.tx = S.ty = 0; if (wv) { wv.v.pause(); wv.d = null; d.world = null; } return; }
    /* the way back was filmed too: underneath the hall already stands, whole and sharp, when the film ends */
    { const c = filmed(i, 'out') && await Promise.race([reelOf(i, 'out', 1), wait(1200)]); if (S.token !== me) return; if (c && await roll(c)) { await wait(260); if (S.token !== me) return; d.film = 0; d.open = 0; S.roomK = 0; S.room = -1; walk.s = rest(); walk.k = 0; if (wv) { wv.v.pause(); wv.d = null; d.world = null; } sleep(d);
      await wait(Math.max(0, c.end * 1000 - (performance.now() - cine.z) - 40)); if (S.token !== me) return;
      /* its last picture is the hall at rest. it stays until the hall underneath has drawn itself whole, so nobody ever sees it getting sharp */
      S.mode = 'hall'; HB.front = -1; HB.hn = 0; cine.back = 1; const t1 = performance.now(), look = setInterval(() => {
        if (cine.on && cine.back && (lite() ? performance.now() - t1 < 160 : HB.hn < 26) && performance.now() - t1 < 1600 && !S.drag && S.mode === 'hall' && S.token === me && HB.on) return;
        clearInterval(look); if (cine.on && cine.back) cutOut(); setTimeout(() => { if (S.room < 0 && S.mode === 'hall') stand(S.focus < 0 ? i : S.focus, 'in'); }, 500); }, 40); return; } }
    d.film = 0;
    const Q = (S.met || 0) > 2 ? .62 : .82; to('rk', S, 'roomK', 0, 1050 * Q, E.inout);
    stride(d, R - .9, rest(), 2300 * Q, E.inout); setTimeout(() => { if (S.token === me) to('wk', walk, 'k', 0, 1500, E.soft); }, 800 * Q);
    await wait(900 * Q); if (S.token !== me) return;
    to('op' + i, d, 'open', 0, 1300 * Q, t => .5 - .5 * Math.cos(Math.PI * t));   /* a heavy door: it takes its time, and lands without a knock */
    await wait(1420 * Q); if (S.token !== me) return;
    S.room = -1; S.mode = 'hall'; walk.s = rest(); if (wv && wv.d === d) { wv.v.pause(); wv.d = null; d.world = null; } sleep(d);
  }
  const wait = ms => new Promise(r => setTimeout(r, ms));

  /* the evening comes out of the mirrors. first the hall holds its breath, and only the four mirrors are lit. then their light runs over the glass to her, from all sides at once,
     and when it reaches her it goes on, up the columns and into the dome, and the eye goes once round to see it. from then on the hall stays as it is: the evening is here */
  async function evening() {
    const me = S.token = {}, on = () => S.token === me; stop('walk', 'yaw', 'pitch', 'her', 'lat', 'hl', 'wk', 'fest', 'festR', 'light'); S.mag = null; S.goal = null; S.push = 0; S.vy = S.vp = 0; S.drag = null; S.auto = 0; her.x = her.z = her.vx = her.vz = her.v = 0; her.a = 1; focusOn(-1);
    const end = () => { stop('yaw', 'pitch', 'fest', 'festR', 'light', 'lampE'); S.lampE = 1; S.fest = 1; S.festR = 40; S.light = 1; S.yaw = wrap(S.yaw); S.pitch = 0; S.mode = 'hall'; S.still = 0; cb.feast(3); };
    if (S.reduce) { S.yaw = 0; return end(); }
    S.mode = 'turn'; let past = 0; const skip = () => { past = 1; }; const nap = async ms => { const t = performance.now(); while (on() && !past && performance.now() - t < ms) await wait(30); };
    const face = (S.asp > 1.15 ? 3 : GLASS[1] > 0 ? GLASS[1] : 0) * SECT, was = S.fest || 0; to('yaw', S, 'yaw', S.yaw + wrap(face - S.yaw), 1100, E.inout); to('pitch', S, 'pitch', 0, 900, E.soft); if (was < .5) { S.fest = 0; S.festR = 0; } else to('fest', S, 'fest', 0, 700, E.soft); to('light', S, 'light', .10, 1100, E.soft); S.lampE = S.lampE === undefined ? 1 : S.lampE; to('lampE', S, 'lampE', .15, 1100, E.soft); cb.feast(0);   /* the great lamp goes out too: only what stands in the mirrors is lit */
    await nap(1100); if (!on()) return; S.festR = .1; addEventListener('pointerdown', skip, true); try {
      to('fest', S, 'fest', .72, 1300, E.soft); to('festR', S, 'festR', 3.2, 1500, E.soft); cb.feast(1); await nap(1500); if (!on()) return;
      { const u = cb.swell && cb.swell(), ms = u > 900 && u < 2500 ? u : 1560; to('festR', S, 'festR', 11.4, ms + 140, t => t * t * (1.7 - .7 * t)); await nap(ms - 24); if (!on()) return; }   /* the light reaches her on the very beat on which the whole orchestra comes in */
      cb.feast(2); AIR.blow(1.2); for (const d of doors) d.hit = 1; to('fest', S, 'fest', 1, 900, E.out); to('light', S, 'light', 1, 1500, E.soft); to('lampE', S, 'lampE', 1, 420, E.out); to('festR', S, 'festR', 40, 2600, t => t * t); await nap(700); if (!on()) return; setTimeout(() => { if (on()) cb.feast(4); }, 700);   /* the light is here: the invitation comes now, and the eye goes round the hall behind it */
      to('yaw', S, 'yaw', S.yaw + TAU + wrap(-S.yaw), 9000, t => t < .5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2); to('pitch', S, 'pitch', .16, 3600, E.soft, () => to('pitch', S, 'pitch', 0, 4200, E.soft)); await nap(9100); if (!on()) return;
    } finally { removeEventListener('pointerdown', skip, true); }
    if (past) { to('lampE', S, 'lampE', 1, 300, E.out); to('fest', S, 'fest', 1, 300, E.out); S.festR = 40; to('light', S, 'light', 1, 420, E.out); stop('pitch'); to('pitch', S, 'pitch', 0, 420, E.out); to('yaw', S, 'yaw', S.yaw + wrap(-S.yaw), 620, E.inout); await wait(640); if (!on()) return; }
    end();
  }
  /* the menu: the hall goes dark behind the twelve stones */
  async function flip(up) {
    const me = S.token = {}; stop('walk', 'yaw', 'her'); S.mag = null; doors.forEach(d => sleep(d, true));
    to('dim', S, 'dim', up ? .30 : 1, S.reduce ? 0 : 420, E.out); S.mode = up ? 'star' : 'walk'; her.s = 0; her.a = 1; her.back = 0; S.goal = null; S.push = 0; if (S.room >= 0) { doors[S.room].open = 0; S.room = -1; S.roomK = 0; }
    await wait(up ? 160 : 260); if (S.token !== me) return; S.mode = up ? 'star' : 'hall'; S.still = 0;
  }
  /* from a stone in the menu straight into its world */
  function dive(i) { const d = doors[i]; S.token = {}; S.room = i; S.roomK = 1; bring(d); put(d, 'room', d.d.room.v, true); d.open = 1; S.dim = 1; walk.s = R - .9; walk.d = d; walk.k = 1; walk.lat = her.lat = 0; her.s = 0; her.x = her.z = 0; S.yaw = d.th; S.pitch = 0; S.mode = 'walk'; return Promise.resolve(true); }

  /* ---------- gaze ---------- */
  function focusOn(i, quiet) {
    if (S.focus === i) return;
    if (S.focus >= 0) { const o = doors[S.focus]; sleep(o); to('on' + o.i, o, 'on', 0, 420, E.out); }
    S.focus = i;
    clearTimeout(cine.t); if (i >= 0) cine.t = setTimeout(() => { if (S.focus === i && S.mode === 'hall') stand(i, 'in'); }, 500); if (i >= 0) { S.last = i; const d = doors[i]; d.front = .9; d.on = 1; to('fr' + i, d, 'front', R + .6, S.reduce ? 0 : 780, E.soft); loadAround(i); if (pool.length && d.d.film) takeFilm(d); ahead(i); }
    cb.focus(i, quiet);
  }
  const nearest = () => aim().i;
  const knock = (i, on) => { if (!glassy(i)) return cb.tap(i, on); const d = doors[i]; d.hit = 1; cb.glass(d); if (S.mode === 'hall' && S.focus !== i) turnTo(d, 620); };

  /* ---------- touch ---------- */
  /* a finger that slides turns the hall, all the way round, up to the mirrors and down through the glass. one finger does one thing:
     while it slides nobody walks, nobody wakes up and nobody speaks. a finger that truly rests makes her walk, until it moves or lets go */
  function bind(el) {
    let rest0 = 0; const awake = () => { S.still = 0; S.auto = 0; };
    el.addEventListener('pointerdown', e => {
      if (S.mode !== 'hall' || S.drag || (e.pointerType === 'mouse' && e.button)) return;
      try { el.setPointerCapture(e.pointerId); } catch (_) { }
      const g = S.drag = { id: e.pointerId, x: e.clientX, y: e.clientY, x0: e.clientX, y0: e.clientY, t: performance.now(), vx: 0, vy: 0, moved: false, far: e.pointerType === 'touch' ? 9 : 6 };
      stop('yaw', 'pitch'); S.mag = null; S.vy = S.vp = 0; awake(); clearTimeout(rest0); rest0 = setTimeout(() => { if (S.drag === g && !g.moved && S.mode === 'hall') { g.held = true; push(1); } }, 560);
    });
    el.addEventListener('pointermove', e => {
      const g = S.drag; if (!g || e.pointerId !== g.id) return; g.x = e.clientX; g.y = e.clientY; g.t = performance.now();
      if (!g.moved && Math.hypot(g.x - g.x0, g.y - g.y0) > g.far) { g.moved = true; clearTimeout(rest0); { const X = Math.abs(g.x - g.x0), Y = Math.abs(g.y - g.y0); g.ax = X > Y * 1.2 ? 1 : Y > X * 1.6 ? 2 : 0; } if (g.held) { g.held = false; push(0); } S.goal = null; g.sx = g.x; g.sy = g.y; if (S.dragged) S.dragged(); }
    });
    const up = e => {
      const g = S.drag; if (!g || e.pointerId !== g.id) return; S.drag = null; clearTimeout(rest0); awake(); if (g.held) push(0);
      if (!g.moved) { if (e.type === 'pointerup' && !g.held) pick(e.clientX, e.clientY); return; }
      const gone = S.reduce || performance.now() - g.t > 90; settle(gone ? 0 : g.vx, gone || S.pitch > HI || S.pitch < LO ? 0 : g.vy);
    };
    el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up);
    let wt = 0; el.addEventListener('wheel', e => { if (S.mode !== 'hall') return; e.preventDefault(); awake(); if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) { S.mag = null; S.vy = clamp(S.vy + e.deltaX * .00016, -.08, .08); return; } push(e.deltaY < 0 ? 1 : -1); clearTimeout(wt); wt = setTimeout(() => push(0), 170); }, { passive: false });
  }
  /* the hall follows the finger. the glass of a big screen trembles under a finger, so a slow finger is smoothed a little and a quick one hardly at all */
  function pull(dt) {
    const g = S.drag; if (!g || !g.moved || dt <= 0) return;
    /* a hand that goes sideways goes sideways: the horizon stays, and she stays in the middle. it looks up only when it clearly means it */
    if (g.ax) { const X = Math.abs(g.x - g.x0), Y = Math.abs(g.y - g.y0); if (g.ax === 1) { g.sy = g.y; if (Y > 48 + X * .35) g.ax = 0; } else { g.sx = g.x; if (X > 40 + Y * .35) g.ax = 0; } }
    const lx = g.x - g.sx, ly = g.y - g.sy, e = S.reduce ? 1 : 1 - Math.exp(-dt / lerp(.042, .010, clamp(Math.hypot(lx, ly) / 24, 0, 1))), dx = lx * e, dy = ly * e; g.sx += dx; g.sy += dy;
    const k = S.hfov / S.cw * 1.25, over = S.pitch > HI ? S.pitch - HI : S.pitch < LO ? LO - S.pitch : 0, py = dy * S.fov / S.ch * 1.15 / (1 + over * 26), u = 1 - Math.exp(-dt / .045);
    S.yaw -= dx * k; S.pitch += py; AIR.hand(dx * k * .55); g.vx = lerp(g.vx, -dx * k / dt, u); g.vy = lerp(g.vy, py / dt, u);
  }
  /* let go, the hall glides on as far as the hand sent it, and comes to rest with a door right before her and she in the very middle. v, vp: radians a second.
     home: nobody has touched for a while, so it comes back by itself, slowly */
  const bearing = d => Math.atan2(Math.sin(d.th) * R - her.x, Math.cos(d.th) * R + her.z);          /* where to look, from where she stands, to have this door in the middle */
  const LEVEL = .42;
  const spring = (x, v, w, dt) => { const b = v + w * x, q = Math.exp(-w * dt), y = x + b * dt; return [y * q, (b - w * y) * q]; };
  /* three places to rest: before the doors with her in the middle, up at the mirrors, down over the world under the glass. never in between, where she would be cut in half */
  function settle(v, vp, home) {
    v = clamp(v || 0, -6, 6); vp = clamp(vp || 0, -3, 3); if (S.reduce) return; const p1 = home ? 0 : S.pitch + vp / 3.4, pt = p1 > .56 ? clamp(p1, .74, HI) : p1 < -.34 ? clamp(p1, LO, -.46) : 0;
    let D0 = v / 3.4, w = 3.4; const fit = (v, d, w) => v * d > 0 ? clamp(Math.abs(v / d), 3.1, 8) : w;
    if (!pt) { const free = S.yaw + v / 2.9; let off = 9; for (const d of doors) { const o = wrap(bearing(d) - free); if (Math.abs(o) < Math.abs(off)) off = o; } D0 = free + off - S.yaw; w = fit(v, D0, 4.8); }
    S.vy = S.vp = 0; stop('pitch'); S.mag = { to: S.yaw + D0, pt, v, p: vp, w: home ? 1.3 : w, wp: home ? 1.3 : fit(vp, pt - S.pitch, 4.4), t: 0 };
  }
  const HI = 1.12, LO = -.66;
  /* what was touched: a door opens, the glass calls her to come */
  function ray(cx, cy) {
    const r = cv.getBoundingClientRect(), sx = ((cx - r.left) / r.width - .5) * S.asp / S.f, sy = (S.hz - (cy - r.top) / r.height) / S.f, cp = Math.cos(S.pitch), sp = Math.sin(S.pitch), w = cp - sy * sp, f = fwd(S.yaw), q = side(S.yaw);
    return [f[0] * w + q[0] * sx, sy * cp + sp, f[1] * w + q[1] * sx];
  }
  function pick(cx, cy) {
    const d = ray(cx, cy), l = Math.hypot(d[0], d[2]), h = hit(S.x, S.z, d[0] / l, d[2] / l), y = S.y + d[1] * h.t / l;
    if (y < 0) { const t = -S.y / d[1], x = S.x + d[0] * t, z = S.z + d[2] * t; if (Math.hypot(x, z) < R - 1.5) { if (Math.abs(wrap(Math.atan2(x - her.x, her.z - z) - S.yaw)) < 1.35) goTo(x, z); return; } }      /* she goes to what is before her. a touch on the glass behind her never spins the hall */
    else if (y > HT) return;
    const i = idx(h.a); knock(i, i === S.focus);
  }

  /* the light of the finger: where it meets the hall. it stays there for a moment after the finger is gone */
  function touch(x, y, on) { S.fx = x; S.fy = y; S.fon = on; }
  /* where every door stands on the screen now, for the lights that fly home */
  const homes = () => doors.map(d => { const o = [Math.sin(d.th) * R, -Math.cos(d.th) * R], p = S.mat ? screen(o[0], DH * .56, o[1]) : null, f = fwd(S.yaw), dx = o[0] - S.x, dz = o[1] - S.z, front = dx * f[0] + dz * f[1]; if (p && front > .6) { const q = screen(o[0], DH, o[1]), on = p.x > -20 && p.x < S.cw + 20 && p.y > -20 && p.y < S.ch + 20; return { x: p.x, y: p.y, on, r: clamp(Math.abs(p.y - q.y) * 1.1, 30, 150) }; } const side = dx * -f[1] + dz * f[0]; return { x: side > 0 ? S.cw + 120 : -120, y: S.ch * .5, on: false }; });
  const bless = i => { const d = doors[i]; if (d) d.hit = 1; };
  function lit(dt) {
    S.fk = lerp(S.fk, S.fon ? 1 : 0, 1 - Math.exp(-dt * (S.fon ? 9 : 2.4))); const look = S.lx || (S.lx = doors.map(() => [0, 0]));
    if (S.fon && S.fx !== undefined) {
      const d = ray(S.fx, S.fy), l = Math.hypot(d[0], d[2]), h = hit(S.x, S.z, d[0] / l, d[2] / l); let t = h.t / l, y = S.y + d[1] * t; if (y < 0) { t = -S.y / d[1]; y = 0; } else if (y > HT + 1.6) y = HT + 1.6;
      const P = [S.x + d[0] * t, y, S.z + d[2] * t], q = S.fp || (S.fp = P), e = 1 - Math.exp(-dt * 14); for (let i = 0; i < 3; i++) q[i] = lerp(q[i], P[i], e); S.fa = Math.atan2(q[0], -q[2]); S.fyy = Math.max(q[1], .8);
    } else if (!S.fon && S.fk < .02) S.fp = null;
    const e = 1 - Math.exp(-dt * (S.fon ? 5 : 1.6)); doors.forEach((d, i) => { const a = S.fp ? wrap(S.fa - d.th) : 0, k = S.fon && S.fp ? 1 : 0; look[i][0] = lerp(look[i][0], k * clamp(a * 1.1, -1, 1) * .0185, e); look[i][1] = lerp(look[i][1], k * -clamp((S.fyy - 2.9) * .24, -1, 1) * .0105, e); });
  }

  /* ---------- one frame ---------- */
  let last = 0, rafId = 0, need = true, bad = 0; const beat = [];
  const dirty = () => { need = true; };
  const stroll = () => HB.on && !lite() && !HB.fix && !cine.on && (S.mode === 'walk' || S.mode === 'turn') && !(S.room >= 0 && S.roomK >= 1);
  /* how many points the walk can have is not guessed, it is tried: up while every picture is on time, down when two of them are late */
  function steer(now) {
    const p = tick.q; tick.q = now; if (!p) { tick.g = []; return; } const g = tick.g; g.push(now - p); if (g.length < 7) return; const late = g.filter(x => x > HB.T * 2.6).length;
    if (late > 1) { HB.qw = Math.max(.40, HB.qw * .90); } else if (!late) HB.qw = Math.min(.72, HB.qw * 1.08); g.length = 0;
  }
  /* a remembered hall is always whole. if a screen still cannot keep the pace, it gives up what is seen least, one step at a time, and it remembers that for the next visit:
     first the reflections in the glass, then a few points of the picture */
  const gov = { L: [], bad: 0, wait: 0 };
  function govern(g) {
    if (!lite() || g > 250 || !(S.mode === 'hall' || S.mode === 'walk' || S.mode === 'turn') || S.room >= 0 && S.roomK >= 1 || C.fixedQ) { gov.L.length = 0; gov.bad = 0; return; } if (gov.wait > 0) { gov.wait--; return; }
    gov.L.push(g); if (gov.L.length < 50) return; { const q = gov.L.slice().sort((a, b) => a - b); if (q[44] - q[5] < 5) { gov.L.length = 0; gov.bad = 0; return; } }   /* every picture comes after the same time: a phone that saves its battery. that is an even walk, not a stumbling one */ const T = Math.min(...gov.L.slice().sort((a, b) => a - b).slice(4, 5).concat(HB.T), 17.5), late = gov.L.filter(x => x > T * 1.45).length; gov.L.length = 0; gov.bad = late > 16 ? gov.bad + 1 : 0;
    if (gov.bad > 1 && (HB.gov || 0) < 4) { gov.bad = 0; gov.wait = 40; HB.gov = (HB.gov || 0) + 1; ls0('gov', HB.gov); if (HB.gov > 1) lessen(); }
  }
  /* an old card. while the hall moves it is drawn on as many points as this card can bring in time, and the moment it stands every point is there. at rest thirty pictures a second are enough, and even */
  function pace(g, dt) {
    if (!SOFT || !HB.solid) return; const go = S.mode !== 'hall' ? !(S.room >= 0 && S.roomK >= 1) : (S.v || 0) > .40 || !!S.drag || tw.has('yaw') || !!S.mag;
    if (HB.mq === undefined) { const k = +(ls0('mq') || 0); HB.mq = k > .4 && k < 1 ? k : clamp(Math.sqrt(.80 / (S.w * S.h / 1e6)), .62, .88); }
    if (!go) { HB.quiet = (HB.quiet || 0) + dt; if (HB.quiet > .12) { HB.sc = 1; pace.L = []; } return; } HB.quiet = 0; HB.sc = HB.mq; if (g > 200) return; const L = pace.L = pace.L || []; L.push(g); if (L.length < 30) return;
    const late = L.slice(4).filter(x => x > HB.T * 1.5).length; pace.L = []; if (late > 5) HB.mq = Math.max(.56, HB.mq * .94); else if (!late) HB.mq = Math.min(.92, HB.mq * 1.02); else return; ls0('mq', HB.mq.toFixed(3));
  }
  /* a phone is asked once, while its owner still stands at the entrance: how long does one whole picture take here? it gets as many points as it can bring in time, and never has to change its mind later */
  function askHand() {
    const px = new Uint8Array(4); let best = 1e9; for (let i = 0; i < 7; i++) { const t0 = performance.now(); draw(); gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, px); if (i > 1) best = Math.min(best, performance.now() - t0); }
    HB.ms = +best.toFixed(1); if (best > 11) { HB.cap = Math.max(.72, HB.cap * Math.max(.45, 9 / (best - 2))); size(); }
  }
  const lessen = () => { HB.cap = 2.6 * [1, 1, .62, .50, .40][HB.gov || 0]; size(); };
  function tick(now) {
    rafId = requestAnimationFrame(tick); if (tick.gp) govern(now - tick.gp); tick.gp = now;
    if (lost || D.hidden) { last = now; return; }
    { const g = now - (tick.p || now); tick.p = now; if (g > 0 && g < 40) tick.r = lerp(tick.r || g, g, .05); if (!S.lit && g > 5 && g < 45 && HB.gaps.length < 120) HB.gaps.push(g); if (tick.r < 9.4 && (tick.n = !tick.n)) return; tick.g0 = g; }
    if (SOFT && HB.solid && S.lit && S.mode === 'hall' && HB.sc === 1 && HB.quiet > .5 && !S.drag && (tick.e = !tick.e)) return;
    /* the walk to a door and through it, on a small card: thirty whole pictures a second, like a film, and every one of them has twice the time and so far more points */
    if (stroll()) { if ((tick.w = !tick.w)) return; steer(now); } else tick.q = 0;
    if (now - (last || now) > 700) { beat.length = 0; bad = 0; tick.h = 60; clock.skip = 5; }     /* a window that is covered by another one is shown once a second. nothing is learned from that */
    const dt = Math.min(.05, (now - (last || now)) / 1000); last = now;
    HB.up = 0; update(now, dt); pace(tick.g0 || 0, dt); if (S.perf) S.perf(0); draw(); if (S.perf) S.perf(1); if (HAND && C.gala && !tick.a && !SOFT && S.mode === 'entry' && S.lit && lite() && solidOk()) { tick.a = 1; askHand(); } cb.frame(S);
    /* still not smooth, for seconds on end: a little lighter. it never goes up and down while someone is looking */
    if (!C.fixedQ && S.lit && !C.capture && HB.sure && (S.mode === 'hall' || S.mode === 'walk') && !(S.room >= 0 && S.roomK >= 1) && !stroll() && (tick.h = (tick.h || 0) + 1) > 180) {
      beat.push(dt * 1000); if (beat.length >= 90) { const late = beat.filter(x => x > HB.T * 1.5).length; beat.length = 0; bad = late > 21 ? bad + 1 : 0; if (!lite() && bad > (HB.phone ? 3 : 1)) { bad = 0; tick.h = 0; if (HB.phone) { if (HB.cap > .9 && S.cw * S.ch < 9e5) { HB.cap = Math.max(.9, Math.min(HB.cap, S.w * S.h / 1e6) * .8); size(); } } else if (HB.ex < 9) { HB.ex++; ls0('step8', HB.ex); level(); if (cb.thin) cb.thin(HB.on); } } }
    }
  }
  function update(now, dt) {
    S.t += dt; if (S.td === undefined) S.td = 5; if (!S.hold && !S.reduce && !HB.on) S.td += dt;      /* on a small card the mirrors of the dome hang still: what they show can only be sharp if it waits */
    runTweens(now); if (!S.reduce) { AIR.update(dt, { x: S.x, z: S.z }); if (S.hold) { const W = AIR.W; W.sx = W.sz = W.vx = W.vz = 0; } } S.flo = HB.on && !HB.solid ? S.flo > .004 ? S.flo * .9 : 0 : lerp(S.flo || 0, S.mode === 'hall' && !S.reduce && !S.drag ? 1 : S.mode === 'hall' && !S.reduce ? S.flo : 0, .02); if (S.mode === 'hall') pull(dt); else S.mag = null;
    if (S.mode === 'hall' && !S.drag) {
      if (Math.abs(S.vy) > .00008 || Math.abs(S.vp) > .00008) { S.yaw += S.vy * dt * 60; S.pitch += S.vp * dt * 60; const k = Math.pow(.945, dt * 60); S.vy *= k; S.vp *= k; } else S.vy = S.vp = 0;
      if (!S.mag && (S.pitch > HI || S.pitch < LO)) { S.vp = 0; S.pitch = lerp(S.pitch, clamp(S.pitch, LO, HI), 1 - Math.pow(.0008, dt)); if (Math.abs(S.pitch - clamp(S.pitch, LO, HI)) < 2e-4) S.pitch = clamp(S.pitch, LO, HI); }
      if (S.turnKey) { S.still = 0; S.auto = 0; S.mag = null; S.vy = lerp(S.vy, S.turnKey * .024, .16); }
      /* a spring without a bounce. it takes over the speed of the hand, and stops exactly in the middle of a door */
      const m = S.mag; if (m) { m.t += dt; const g = m.t * 2.4, a = spring(S.yaw - m.to, m.v, m.w + g, dt), b = spring(S.pitch - m.pt, m.p, m.wp + g, dt); S.yaw = m.to + a[0]; m.v = a[1]; S.pitch = m.pt + b[0]; m.p = b[1]; if (Math.abs(a[0]) < 2e-4 && Math.abs(a[1]) < 4e-3 && Math.abs(b[0]) < 2e-4 && Math.abs(b[1]) < 4e-3) { S.yaw = m.to; S.pitch = m.pt; S.mag = null; } }
      S.still += dt; if (S.goal || S.push) S.still = 0;
      const quiet = !m && !S.goal && !S.push && !S.turnKey && !S.reduce && !tw.has('yaw') && (her.v || 0) < .05 && Math.abs(S.vp) < .001, level = Math.abs(S.pitch) < LEVEL;
      if (quiet && level && Math.abs(S.vy) < .0045) { const a = aim(), o = wrap(bearing(doors[a.i]) - S.yaw); if (S.vy || Math.abs(o) > 5e-4 || Math.abs(S.pitch) > 5e-4) settle(S.vy * 60, 0); }
      /* up at the mirrors or down through the glass it waits as long as someone looks around, and a little more. then it comes home, and she is in the middle again */
      if (quiet && !level && S.still > 7 && !C.capture) { S.still = 3; S.auto = 1; settle(0, 0, true); }
      /* left alone, the hall presents its doors: it glides to the next one, and rests before it */
      if (quiet && level && S.still > 14 && !C.capture) { const d = doors[beside(aim().i, 1)]; S.still = 3; S.auto = 1; to('yaw', S, 'yaw', S.yaw + wrap(bearing(d) - S.yaw), 2600, E.inout); if (S.pitch) to('pitch', S, 'pitch', 0, 2600, E.inout); }
    }
    if (S.mode === 'entry' && !S.reduce && !S.pose) S.yaw += .035 * dt;
    if (S.mode === 'hall') roam(dt); else her.v = 0; if (S.mode !== 'hall') S.fon = 0; lit(dt); for (const d of doors) if (d.hit) d.hit = d.hit < .01 ? 0 : d.hit * Math.pow(.10, dt);
    if (Math.abs(S.yaw) > 40) S.yaw = wrap(S.yaw);
    place(dt);
    if (S.mode === 'hall') {
      const a = aim(), i = a.i, level = Math.abs(S.pitch) < LEVEL, m = S.mag, go = S.drag || S.goal || S.push || S.turnKey || tw.has('yaw') || (her.v || 0) > .12 || Math.abs(S.vy) > .0012 || Math.abs(S.vp) > .003 || m && (Math.abs(S.yaw - m.to) > .012 || Math.abs(m.v) > .07 || Math.abs(S.pitch - m.pt) > .03);
      S.calm = go ? 0 : (S.calm || 0) + dt;
      if (S.focus >= 0 && (a.off > SECT * .47 || S.focus !== i || Math.abs(S.pitch) > .5)) focusOn(-1);
      /* nobody wakes up in the hand. only when it has let go, and the hall stands still before a door, the light runs to it and the stone comes alive */
      if (S.focus < 0 && S.calm > .06 && level && a.off < SECT * .40) focusOn(i, !!S.auto);
      if (S.focus >= 0 && S.calm > .32) { const d = doors[S.focus]; if (d.front > R * .80 && d.want !== 1 && !d.d.mirror) wake(d); }
      /* the name of the door that passes by, without a sound */
      const sp = Math.abs(S.yaw - (S.yawN === undefined ? S.yaw : S.yawN)) / Math.max(dt, .001), nr = S.focus >= 0 ? S.focus : level && a.off < SECT * .42 && sp < 1.9 ? i : -1; S.yawN = S.yaw; if (nr !== S.nr) { S.nr = nr; cb.near(glassy(nr) ? -1 : nr); }
    } else { S.calm = 0; S.nr = undefined; }
    if (tw.has('her') && walk.d && S.room < 0) { const n = Math.floor(her.s / .78); if (n !== her.step) { her.step = n; if (her.s < R - .4) step(); } }
    /* the head moves a little with every step */
    S.bob = S.reduce || !(tw.has('walk') || her.v > .4) ? lerp(S.bob || 0, 0, .1) : lerp(S.bob || 0, Math.sin(S.t * 8.4) * .012, .3); S.y = S.up + S.bob;
    /* her film: still when she stands, walking when she walks or when the hall turns round her */
    if (hv) {
      const dy = Math.abs(wrap(S.yaw - (S.yaw0 === undefined ? S.yaw : S.yaw0))) / Math.max(dt, .001); S.yaw0 = S.yaw; const moving = !S.reduce && (tw.has('her') || her.v > .12 || dy > .22) && !(S.room >= 0 && S.roomK > .98), v = hv.v;
      if (moving && !hv.on && S.t > (hv.no || 0)) { hv.on = 1; const r = v.play(); if (r) r.catch(() => { hv.on = 0; hv.no = S.t + 1.2; }); } else if (!moving && hv.on) { hv.off = (hv.off || 0) + dt; if (hv.off > .22) { hv.on = 0; hv.off = 0; v.pause(); } } else hv.off = 0;
      if (hv.ok && isNew(hv)) { GLX.upload(gl, T.her, v, { live: true, mip: true }); S.herOn = 1; }
    }
    if (S.glide) S.glide();
    if (Math.abs(S.bob) < 2e-5) S.bob = 0; if (HB.on) { const e = eye(), o = S.eye0; S.v = o && dt > 0 ? apart(e, o) / (dt * 60) : 0; S.eye0 = e; }
    /* a breath of wind now and then: the lamp sways, and comes to rest */
    if (lv && lv.ok) {
      const see = !(S.room >= 0 && S.roomK > .9) && S.mode !== 'star' && !S.reduce;
      if (!lv.on && see && S.t > lv.next && !S.plateR) { lv.on = 1; lv.v.currentTime = 0; const r = lv.v.play(); if (r) r.catch(() => { lv.on = 0; lv.next = S.t + 3; }); }
      if (lv.on && isNew(lv)) { GLX.upload(gl, lv.tex, lv.v, { live: true, mip: true }); lv.seen = 1; }
/* the film of the lamp plays with every gust */
      if (lv.on && (lv.v.ended || !see)) { lv.on = 0; lv.v.pause(); lv.next = 1e9; }
    }
    if (S.plateR && S.pa > .002) { const r = S.plateR; if (isNew(r)) { GLX.upload(gl, r.tex, r.v, { live: true }); r.seen = 1; } }
    if (av && av.ok) {
      const see = !(S.room >= 0 && S.roomK > .98) && S.mode !== 'star' && !S.reduce && !(HB.on && S.mode === 'walk');
      if (see && !av.on && S.t > (av.no || 0)) { av.on = 1; const r = av.v.play(); if (r) r.catch(() => { av.on = 0; av.no = S.t + 1.5; }); } else if (!see && av.on) { av.on = 0; av.v.pause(); }
      if (see && !(HB.on && (lite() ? S.v > .6 || S.mode !== 'hall' || (av.k = (av.k || 0) + 1) % 2 : HB.kind === 'fast') && av.seen) && isNew(av)) { GLX.upload(gl, av.tex, av.v, { live: true, mip: true }); av.seen = 1; }
      S.alive = lerp(S.alive || 0, av.seen && !S.reduce ? 1 : 0, .03);
    }
    S.herA = lerp(S.herA || 0, S.herOn ? 1 : 0, .08);
    for (const d of doors) {
      const p = d.slot; if (d.want === 1 && p && d.film === 1) {
        const F = d.d.film; if (d.phase === 'birth' && p.v.currentTime >= (F.hold || F.from - .3)) { p.v.pause(); d.phase = 'hold'; }
        if (d.filmReady && isNew(p)) { p.shown = 1; GLX.upload(gl, p.tex, p.v, { live: true }); d.filmTex = p.tex; }
        if (d.first && p.shown) { d.filmK = 1; d.out = 1; stop('ou' + d.i); if (p.v.currentTime >= F.from - .14) d.first = 0; }
      }
      if (d.world && wv.d === d && wv.ok && S.mode !== 'star' && isNew(wv)) { GLX.upload(gl, wv.tex, wv.v, { live: true }); d.world.ready = true; }
      d.live = lerp(d.live || 0, d.world && d.world.ready ? 1 : 0, .07);
      if (d.world && wv.d === d && wv.g) wv.g.gain.value = lerp(wv.g.gain.value, d.open > .2 || S.room === d.i ? (d.d.room.level || .8) : 0, .06);
      d.filmK = lerp(d.filmK, d.film === 1 && d.filmTex && d.slot && d.slot.shown ? 1 : 0, d.film === 1 ? .16 : .12); if (d.film === 0 && d.filmK < .01) d.filmK = 0;
      const g = d.i === S.focus || S.room === d.i ? 1 : 0; d.glow = lerp(d.glow, g * clamp((d.front - R * .7) / (R * .3), 0, 1), .08);
      for (const k of ['calm', 'awake', 'room', 'wide']) if (d.tx[k] && d[k + 'In'] < 1) d[k + 'In'] = Math.min(1, d[k + 'In'] + dt * 1.6);
      d.far = lerp(d.far, 1, .1);
    }
  }
  function use(p, vp) { gl.useProgram(p.p); if (vp && p.u.uVP) gl.uniformMatrix4fv(p.u.uVP, false, vp); return p.u; }
  function bindTex(u, unit, t) { gl.activeTexture(gl.TEXTURE0 + unit); gl.bindTexture(gl.TEXTURE_2D, t || T.blank); if (HB.rec) HB.rec.push([unit, gl.TEXTURE_2D, t || T.blank]); if (u) gl.uniform1i(u, unit); }
  /* the same lens for whatever is not in the photograph: verticals stay vertical, looking up only slides the picture */
  const lens = () => { const k = 1 - 2 * S.hy, n = .05, f = 60; return new Float32Array([2 * S.f / S.asp, 0, 0, 0, 0, 2 * S.f, 0, 0, 0, -k, (f + n) / (n - f), -1, 0, 0, 2 * f * n / (n - f), 0]); };
  const project = () => { S.hy = S.hz; S.mat = M.mul(lens(), M.view([S.x, S.y, S.z], S.yaw, S.pitch, 0)); };
  /* every few seconds, each in its own time, a pair of eyes closes and opens */
  function blink(i) { const T0 = 3.6 + (i * 1.37 % 2.9), x = S.t / T0 + i * .37, u = (x - Math.floor(x)) * T0; return u < .09 ? u / .09 : u < .15 ? 1 : u < .33 ? 1 - (u - .15) / .18 : 0; }
  const doorPos = d => [Math.sin(d.th) * R, -Math.cos(d.th) * R];
  const live0 = d => d.world && d.world.ready ? d.live || 0 : 0;
  /* the hall itself, whole. h: how many rows of points it has */
  function stage(h, prog, last, abs) {
    const ci = abs ? 0 : idx(S.yaw), cd = doors[ci];
    S.hy = S.hz; if (stale.size) fresh();
    const yaw = S.yaw, ry = wrap(yaw - cd.th), c0 = Math.cos(cd.th), s0 = Math.sin(cd.th), fx = S.x * c0 + S.z * s0, fz = S.x * s0 - S.z * c0;
    /* the door that is awake, or was a moment ago */
    let ad = S.room >= 0 ? doors[S.room] : null; if (!ad) { ad = S.focus >= 0 && (doors[S.focus].wake > 0 || doors[S.focus].want) ? doors[S.focus] : null; if (!ad) ad = doors.reduce((a, d) => d.wake > (a ? a.wake : 0) ? d : a, null) || doors[idx(S.yaw)]; } S.ad = ad;
    const TA = gl.TEXTURE_2D_ARRAY, u = use(prog || P.stage), arr = (loc, unit, L) => { gl.activeTexture(gl.TEXTURE0 + unit); gl.bindTexture(TA, L.t); if (HB.rec) HB.rec.push([unit, TA, L.t]); gl.uniform1i(loc, unit); };
    gl.uniform3f(u.uCam, fx, S.y, fz); gl.uniform3f(u.uLens, S.f, S.hy, S.pitch); gl.uniform4f(u.uL, LAMP[0], LAMP[1] / .835, (S.room >= 0 ? 1 - S.roomK : 1) * lerp(.35, 1, S.light) * (S.lampK === undefined ? 1 : S.lampK), 0); gl.uniform1f(u.uTd, S.td === undefined ? 5 : S.td); gl.uniform1f(u.uMir, S.mir === undefined ? 1 : S.mir); gl.uniform4fv(u.uQ, S.Q || (S.Q = [1, 1, 1, 1])); { const W = AIR.W, x = S.reduce ? 0 : W.sx, z = S.reduce ? 0 : W.sz, X = x * c0 + z * s0, Z = x * s0 - z * c0; const air4 = [S.reduce ? 0 : clamp(W.g + Math.abs(W.hand) * .8, 0, 1.2), X, Z, S.hold || S.reduce ? 0 : W.g]; gl.uniform2f(u.uSw, HB.rec ? 0 : X, HB.rec ? 0 : Z); gl.uniform4fv(u.uAir, air4); HB.lp = { sw: [X, Z], air: air4, th: cd.th, w: [x, LAMP[0], z], L: [LAMP[0], LAMP[1] / .835, (S.room >= 0 ? 1 - S.roomK : 1) * lerp(.35, 1, S.light) * (S.lampK === undefined ? 1 : S.lampK)] }; { const b = []; for (let i = 0; i < 12; i++) { const t = S.reduce ? 0 : S.t, a = doors[i % N].th - cd.th; b.push(S.reduce ? 0 : .0125 * Math.sin(t * (1.02 + .10 * Math.sin(i * 7)) + i * 2.1), S.reduce ? 0 : (S.lx ? S.lx[i % N][0] : 0) + Math.sin(t * .37 + i * 1.9) * .0078 + Math.sin(t * .19 + i * 4.1) * .0062, S.reduce ? 0 : (S.lx ? S.lx[i % N][1] : 0) + Math.sin(t * .29 + i * 2.7) * .0046, .95 * Math.sin(t * .21 + i * 1.7) + (X * Math.cos(a) - Z * Math.sin(a)) * 2.4); } gl.uniform4fv(u.uBr, b.map(v => v || 0)); } { const q = S.fp, k = q ? S.fk : 0; gl.uniform4f(u.uTc, q ? q[0] * c0 + q[2] * s0 : 0, q ? q[1] : 0, q ? q[0] * s0 - q[2] * c0 : 0, k); const c = S.focus >= 0 ? doors[S.focus].col : [1, .8, .45]; gl.uniform3f(u.uTk, c[0] * .45 + .60, c[1] * .45 + .46, c[2] * .45 + .30); } } gl.uniform4f(u.uGeo, R, HT, DW / 2, DH); gl.uniform4fv(u.uTop, DOME); gl.uniform1f(u.uAsp, S.asp); gl.uniform1f(u.uYaw, ry); gl.uniform1f(u.uYaw0, cd.th); gl.uniform1f(u.uN0, ci); gl.uniform1f(u.uT, S.reduce ? 3 : S.t);
    gl.uniform1f(u.uLight, S.light * clamp(S.plate / 3, 0, 1)); gl.uniform1f(u.uPx, (HB.ji ? Math.max(h, S.h * HB.px) : h) * S.f); gl.uniform2f(u.uJi, HB.ji ? HB.ji[0] / HB.w : 0, HB.ji ? -HB.ji[1] / HB.h : 0); gl.uniform1f(u.uZo, HB.rec ? HB.still ? 2 : 1 : 0); gl.uniform1f(u.uDim, S.room >= 0 ? 1 : S.dim === undefined ? 1 : S.dim);
    if (!S.ca) { S.ca = []; for (let i = 0; i < 12; i++) S.ca.push(...doors[i % N].col); } const ls = []; for (let i = 0; i < 12; i++) { const d = doors[i % N]; ls.push(d.glow + (d.hit || 0) * 1.5, d.on, d.front, S.reduce ? 1 : d.out); }
    gl.uniform3fv(u.uCa, S.ca); gl.uniform4fv(u.uLit, ls); gl.uniform3fv(u.uC2, ad.col); gl.uniform1f(u.uLive, live0(ad));
    const live = ad.world && ad.world.ready, wt = live ? ad.world.tex : ad.tx.room, filmOn = ad.film === 1 && ad.filmTex, two = ad.film > 0 && ad.filmTex ? ad.filmTex : ad.tx.awake, K = S.room >= 0 ? E.soft(S.roomK) : 0, br = S.reduce ? 0 : 1;
    S.px = lerp(S.px, S.tx || 0, .05); S.py = lerp(S.py, S.ty || 0, .05); const cw = coverWin(1);
    gl.uniform1f(u.uMe, ad.i); gl.uniform1f(u.uFilm, ad.filmTex ? ad.filmK : 0); gl.uniform1f(u.uOpen, ad.open); gl.uniform1f(u.uCrack, ad.crack || 0); gl.uniform1f(u.uHaze, ad.haze || 0); gl.uniform1f(u.uHasW, wt ? 1 : 0); gl.uniform1f(u.uIdle, .86); gl.uniform1f(u.uK, K); gl.uniform2f(u.uPan, cw[1], cw[2]); gl.uniform1f(u.uHasWide, wideK(ad)); gl.uniform2fv(u.uWat, S.reduce ? [0, 0] : ad.d.room.water || [0, 0]); bindTex(u.uWide, 14, ad.tx.wide); bindTex(u.uCau, 15, T.light);
    if (!S.ey) { S.ey = []; for (let i = 0; i < 12; i++) { const e = doors[i % N].d.lids || doors[i % N].d.eyes || [0, 0, 0, 0]; S.ey.push(e[0], e[1], e[2], e[4] || clamp((e[2] - e[0]) / .24, .26, 1)); } } gl.uniform4fv(u.uEy, S.ey); { const b = []; for (let i = 0; i < 12; i++) { const d = doors[i % N]; b.push(S.reduce || d.film === 1 ? 0 : blink(i)); } gl.uniform1fv(u.uBl, b); }
    { /* the doorway on the screen, and the picture that fills it. how far she is from it is measured towards this door, not towards the north: else the world shrinks in its doorway while one walks out of it */
const dz = Math.max(.4, R + .13 - (abs ? S.x * Math.sin(ad.th) - S.z * Math.cos(ad.th) : fz)), tp = S.hy - S.f * (DH - S.y) / dz, bt = S.hy + S.f * S.y / dz, sm = (a, b, k) => .5 * (a + b + Math.sqrt((a - b) * (a - b) + k)), T0 = sm(tp, -.018, .004), B0 = -sm(-bt, -1.018, .004), H1 = fitOf(ad) * cw[0], hh = Math.max(B0 - T0, .02), k = K;
      gl.uniform3f(u.uWin, lerp((T0 + B0) / 2, .5, k), lerp(hh * 1.015, H1, k), bt);
    }
    gl.uniform4fv(u.uFace, ad.d.face || [.5, .46, .36, .7]); const la = clamp(wrap(Math.atan2(S.x, -S.z) + (Math.hypot(S.x, S.z) < .5 ? 0 : Math.PI) - ad.th), -.6, .6) * (onAxis() ? 0 : 1); gl.uniform2f(u.uLook, la * .030, br * Math.sin(S.t * 1.1) * .0012);
    const hs = her.s, ax = onAxis(), X = S.hx, Z = S.hz2, dist = Math.hypot(X - S.x, Z - S.z), ha = S.herA * her.a * (ax && walk.s > hs ? 0 : 1) * clamp((dist - 1.5) / 1.2, 0, 1) * (S.room >= 0 && S.roomK > .9 ? 0 : 1), fr = (x, z) => [x * c0 + z * s0, x * s0 - z * c0], hf = fr(X, Z);
    gl.uniform4f(u.uHer, hf[0], hf[1], ha, C.her ? C.her.asp || 432 / 964 : .45);
    const pa = []; for (let i = 0; i < 12; i++) { const o = doorPos(doors[i % N]), q = i < N ? fr(o[0], o[1]) : [0, 0], dx = q[0] - hf[0], dz = q[1] - hf[1], l = Math.max(.01, Math.hypot(dx, dz)); pa.push(dx / l, dz / l, i < N && !glassy(i) ? l : 0); } gl.uniform3fv(u.uPa, pa); if (HB.lp) Object.assign(HB.lp, { ls, pk: K }); const co = []; for (let i = 0; i < 12; i++) { const b = (i + .5) * SECT; co.push(Math.sin(b) * (R - .50), Math.cos(b) * (R - .50)); } gl.uniform2fv(u.uCo, co);
    const st = []; for (let i = 0; i < 5; i++) { const q = S.steps[i]; if (q && S.t - q.t < 2.4) { const w = fr(q.x, q.z); st.push(w[0], w[1], S.t - q.t, 1); } else st.push(0, 0, -1, 0); } gl.uniform4fv(u.uStep, st);
    bindTex(u.uWall, 0, T.wall); bindTex(u.uDome, 1, T.dome); bindTex(u.uOcu, 2, T.oculus); bindTex(u.uVein, 3, T.vein); bindTex(u.uSky, 4, T.sky); bindTex(u.uA, 5, ad.filmTex || T.blank); bindTex(u.uW, 6, wt); bindTex(u.uLamp, 10, lv && lv.seen ? lv.tex : T.lamp); bindTex(u.uLady, 11, T.her); bindTex(u.uCol, 12, T.col); bindTex(u.uAll, 13, av && av.tex); gl.uniform1f(u.uAlive, S.alive || 0); arr(u.uSto, 7, bare() ? T.slab : T.sto); arr(u.uAni, 8, T.ani); arr(u.uRoo, 9, T.roo); if (u.uBw || u.uBd) { arr(u.uBw, 1, { t: BK.wall }); arr(u.uBd, 11, { t: BK.dome }); gl.uniform1f(u.uDyn, ad.film > 0 || ad.filmK > .001 || ad.open > 0 || ad.crack > 0 || ad.out < .999 ? 1 : 0); } if (last && last(u)) return; gl.activeTexture(gl.TEXTURE0); Q.full.draw();
  }
  function draw() {
    if (!ok || lost) return; if (cine.on && cine.who !== S.token) cutOut();   /* someone else has the hall now: the menu, another door */
    if (cine.on) { follow(); if (cine.seen && !cine.back && !(S.roomK >= 1 && S.room >= 0)) return; } const ready = P.stage.ready() && S.plate >= 3;
    if (HB.solid && !BK.ok) { HB.on = 1; remember(.3); }
    if (!S.lit) { if (!(ready && (HB.solid || T.sto.on.length) && S.first3)) return; S.lit = 1; D.documentElement.classList.add('lit'); }
    if (ready && !HB.sure) weigh(); gl.viewport(0, 0, S.w, S.h); gl.disable(gl.DEPTH_TEST); gl.depthMask(false); gl.disable(gl.BLEND);
    if (HB.on && ready && HB.sure && !BK.ok) { const idle = S.roomK >= 1 && S.room >= 0 || S.plateR && S.plateR.seen && S.pa > .998; remember(idle ? .30 : .16); }
    if (S.roomK >= 1 && S.room >= 0) { HB.k = 0; HB.front = -1; cover(1); return veil(); }
    if (!ready) return; const pr = S.plateR && S.plateR.seen ? S.pa : 0; if (pr > .998 && !S.plateR.zone) { HB.k = 0; HB.front = -1; gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ZERO); plate(1); air(pr); return veil(); }
    S.hy = S.hz; if (stale.size && !HB.k) fresh(); if (clock.on) heard();
    if (!HB.on) { timed(HB, S.w * S.h / 1e6, () => stage(S.h)); return over(pr); }
    if (lite()) { HB.rec = []; HB.still = 0; HB.k = 0; HB.front = -1; timed(LITE, S.w * S.h / 1e6, () => solidOk() ? solid() : stage(S.h, BK.lite)); HB.rec = null; if (solidOk()) gl.enable(gl.BLEND); project(); pathsOn(); lampOn(); return over(pr); }
    const here = eye(), seen = aside(); if (!seen) return;             /* the next picture is on its way. the screen keeps the one it has */
    Object.assign(S, seen); timed(COMP, 1, () => { show(); project(); pathsOn(); lampOn(); over(pr); }); Object.assign(S, here);
  }
  /* what is drawn on top of the hall */
  function over(pr) {
    const ci = idx(S.yaw), K = S.room >= 0 ? E.soft(S.roomK) : 0;
    const yaw = S.yaw, ad = S.ad, X = S.hx, Z = S.hz2, dist = Math.hypot(X - S.x, Z - S.z), ha = S.herA * her.a * (onAxis() && walk.s > her.s ? 0 : 1) * clamp((dist - 1.5) / 1.2, 0, 1) * (S.room >= 0 && S.roomK > .9 ? 0 : 1);
    const vp = M.mul(lens(), M.view([S.x, S.y, S.z], yaw, S.pitch, 0)); S.mat = vp; gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    /* she */
    if (ha > .004 && T.her && S.herOn) {
      const hh = HH, hw = hh * (C.her.asp || 432 / 964), fd = doors[S.focus >= 0 ? S.focus : ci], lk = Math.max(fd.on * clamp((fd.front - .5) / 1.5, 0, 1), ad.open);
      const h = use(P.her, vp); gl.uniform3fv(h.uC, S.fest > .004 ? fd.col.map((v, k) => lerp(v, [1, .80, .46][k], S.fest * .8)) : fd.col); gl.uniform1f(h.uK, lk); gl.uniform1f(h.uBack, her.back); gl.uniform1f(h.uLight, S.light); gl.uniform1f(h.uT, S.t); gl.uniform1f(h.uYaw, yaw); gl.uniform2f(h.uWi, S.reduce ? 0 : clamp(AIR.W.g + Math.abs(AIR.W.hand), 0, 1.2), S.reduce ? 0 : clamp(AIR.W.om * 2.2, -.8, .8)); bindTex(h.uTex, 0, T.her); const dm = S.dim === undefined ? 1 : S.dim; gl.uniform1f(h.uDim, S.room >= 0 ? 1 : dm);
      gl.uniform4f(h.uB, X, Z, hw, hh); gl.uniform1f(h.uFl, C.gala ? -2 : -1); gl.uniform1f(h.uA, ha); Q.unit.draw(); gl.uniform1f(h.uFl, 1); Q.unit.draw();
    }
    for (const q of S.dust) { const age = S.t - q.t; if (age > 1.8 || K > .6) continue; const d = q.d, o = doorPos(d), g = use(P.dust, vp); gl.uniform4f(g.uO, o[0], 0, o[1], 0); gl.uniform3f(g.uX, Math.cos(d.th), 0, Math.sin(d.th)); gl.uniform3f(g.uZ, -Math.sin(d.th), 0, Math.cos(d.th)); gl.uniform1f(g.uAge, age); gl.uniform1f(g.uPx, S.h * S.f); gl.uniform1f(g.uW, DW / 2); gl.uniform1f(g.uH, DH); gl.uniform3f(g.uC, d.col[0] * .6 + .34, d.col[1] * .6 + .30, d.col[2] * .6 + .24); Q.dust.draw(gl.POINTS); }
    if (pr > .002) { gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); plate(pr); }
    air(pr, K); window.HallSpell.light(gl, S.cw, S.ch);
    veil();
  }
  function air(pr, K) {
    if (S.reduce) return; K = K || 0; const vp = M.mul(lens(), M.view([S.x, S.y, S.z], S.yaw, S.pitch, 0));
    AIR.draw(gl, { vp, eye: [S.x, S.y, S.z], t: S.t, px: S.h * S.f, h: Math.min(S.w, S.h), min: Math.max(1.5, S.h / S.ch * 1.15), a: clamp(1 - K * 1.7, 0, 1) * lerp(.55, 1, S.light) * (S.dim === undefined ? 1 : S.dim), glass: 1 - pr, her: [S.hx || 0, S.hz2 || 0, S.herA * her.a > .5 ? 1 : 0], doors: doors.map(doorPos), col: S.ca, lamp: [LAMP[0], LAMP[1] / .835], sw: [AIR.W.sx, AIR.W.sz], spark: S.hold ? 0 : 1 - pr, dome: 1 });
  }
  function plate(a) { const u = use(P.plate), k = crop(); gl.uniform1f(u.uA, a); gl.uniform2f(u.uS, S.asp / FA / k, 1 / k); gl.uniform1f(u.uDim, lerp(.34, 1, S.light) * (S.dim === undefined ? 1 : S.dim)); gl.uniform1f(u.uZone, S.plateR.zone ? 1 : 0); gl.uniform4fv(u.uCrop, S.plateR.zone ? [536 / 1920, 196 / 1080, 864 / 1920, 784 / 1080] : S.plateR.cut || [0, 0, 1, 1]); bindTex(u.uTex, 0, S.plateR.tex); Q.full.draw(); }
  /* a wide screen: the film keeps its full height, and the world goes on beside it. wider still, the whole picture grows until it covers */
  const WID = 3.1605, wideK = d => d.tx.wide ? E.soft(d.wideIn || 0) : 0, fitOf = d => { const w = S.asp / PA; return w > 1 && d.d.room.wide ? Math.max(1, w / WID) : 1; };
  /* on a very wide screen a part of the height is hidden: every world says which part of it is the heart */
  const panOf = d => { const k = fitOf(d); return k > 1 ? clamp(.5 - (d.d.room.eye || .5), -.5 + .5 / k, .5 - .5 / k) : 0; };
  /* how the world sits on the whole screen: a slow breath, a little of the hand */
  function coverWin() { S.fix = !!(C.rooms && S.room >= 0 && C.rooms[S.room] && C.rooms[S.room].fix); const br = S.reduce || S.fix ? 0 : 1; return [1.035 + br * .018 * Math.sin(S.t * .21), br * .008 * Math.sin(S.t * .13) + br * S.px * .010, br * .006 * Math.cos(S.t * .17) + br * S.py * .008 + (S.room >= 0 ? panOf(doors[S.room]) : 0)]; }
  function veil() {
    if (S.veil > .002 || S.edge > .002) { gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); gl.disable(gl.DEPTH_TEST); const u = use(P.veil), v = S.veilC || [.012, .016, .040]; gl.uniform3fv(u.uC, v); gl.uniform1f(u.uA, S.veil); gl.uniform1f(u.uEdge, S.edge); Q.full.draw(); }
    gl.disable(gl.BLEND);
  }
  /* inside a world: the film (or the picture, kept alive by a slow breath) fills the screen */
  function cover(a) {
    const d = doors[S.room], live = d.world && d.world.ready, t = live ? d.world.tex : d.tx.room; if (!t) { gl.clearColor(.02, .025, .05, 1); gl.clear(gl.COLOR_BUFFER_BIT); return; }
    S.px = lerp(S.px, S.tx || 0, .05); S.py = lerp(S.py, S.ty || 0, .05); const w = coverWin(), u = use(P.cover);
    gl.uniform1f(u.uA, a); gl.uniform1f(u.uZoom, w[0]); gl.uniform1f(u.uSAsp, S.asp); gl.uniform1f(u.uTAsp, PA); gl.uniform1f(u.uI, d.i); gl.uniform1f(u.uHasWide, wideK(d)); gl.uniform1f(u.uFit, fitOf(d)); gl.uniform1f(u.uT, S.reduce ? 3 : S.t); gl.uniform2fv(u.uWat, S.reduce ? [0, 0] : d.d.room.water || [0, 0]); bindTex(u.uWide, 14, d.tx.wide); gl.activeTexture(gl.TEXTURE9); gl.bindTexture(gl.TEXTURE_2D_ARRAY, T.roo.t); gl.uniform1i(u.uRoo, 9); gl.uniform1f(u.uDim, S.dim === undefined ? 1 : S.dim);
    gl.uniform2f(u.uPan, w[1], w[2]); gl.uniform3fv(u.uCol, d.col); bindTex(u.uTex, 0, t); Q.full.draw();
    if (!S.reduce) AIR.room(gl, { t: S.t, a: .55 * (S.dim === undefined ? 1 : S.dim), min: Math.max(1.5, S.h / S.ch), col: [d.col[0] * .5 + .5, d.col[1] * .5 + .46, d.col[2] * .5 + .40] });
  }
  const screen = (x, y, z) => { const p = M.project(S.mat, x, y, z); return { x: (p[0] * .5 + .5) * S.cw, y: (.5 - p[1] * .5) * S.ch, w: p[2] }; };

  return {
    S, doors, N, LIVE, SLOT, GLASS, glassy, evening, R, SECT, E, init, size, bind, enter, leave, flip, focusOn, turnTo, wake, sleep, unlock, loadAround, put, draw, update, to, stop, screen, fitOf: () => S.room >= 0 ? fitOf(doors[S.room]) : 1, panOf: () => S.room >= 0 ? panOf(doors[S.room]) : 0, wait, cb, wrap, step, takeFilm, her, walk,
    start() { if (!rafId) { last = 0; rafId = requestAnimationFrame(tick); } }, halt() { cancelAnimationFrame(rafId); rafId = 0; },
    next(k) { const i = beside(nearest(), k); turnTo(doors[i], 620); return i; }, nearest, gl: () => gl, goTo, push, touch, homes, bless, hush, place, aim, CV, slabs, bare, rise(i, ms) { if (i < 0) { doors.forEach(d => { if (d.rise !== undefined && d.rise < 1) to('ri' + d.i, d, 'rise', 1, ms || 520, E.out); }); } else to('ri' + i, doors[i], 'rise', 1, ms || 1900, E.soft); }, reel, floorReel, worlds, film, drop, runReel, glide, POSE, get reels() { return reels; }, DW, DH, HW, PL, pool, project, dive, bring, film, ahead, stand, cine, BK, SOL, lite, solidOk, whole, LITE, get last() { return S.last || 0; }, HB
  };
})();

/* הערב הגדול · day.js · v1
   One day, written the way an invitation writes it: the day of the week, the date, and the date of the Hebrew calendar. */
'use strict';
window.HallDay = (() => {
  const p2 = n => String(n).padStart(2, '0'), F = (l, o) => { try { return new Intl.DateTimeFormat(l, o); } catch (e) { return null; } };
  const MON = F('he-IL', { month: 'long' }), WD = F('he-IL', { weekday: 'long' }), HEB = F('he-IL-u-ca-hebrew', { day: 'numeric', month: 'long', year: 'numeric' });
  const key = d => `${d.getFullYear()}-${p2(d.getMonth() + 1)}-${p2(d.getDate())}`, from = k => { const m = /^(\d{4})-(\d\d)-(\d\d)$/.exec(k || ''); return m ? new Date(+m[1], m[2] - 1, +m[3]) : null; };
  /* a number in Hebrew letters. fifteen and sixteen are written in their own way */
  const GEM = [[400, 'ת'], [300, 'ש'], [200, 'ר'], [100, 'ק'], [90, 'צ'], [80, 'פ'], [70, 'ע'], [60, 'ס'], [50, 'נ'], [40, 'מ'], [30, 'ל'], [20, 'כ'], [10, 'י'], [9, 'ט'], [8, 'ח'], [7, 'ז'], [6, 'ו'], [5, 'ה'], [4, 'ד'], [3, 'ג'], [2, 'ב'], [1, 'א']];
  const letters = n => { let s = ''; while (n > 0) { if (n === 15 || n === 16) { s += n === 15 ? 'טו' : 'טז'; break; } const g = GEM.find(x => x[0] <= n); s += g[1]; n -= g[0]; } return s.length > 1 ? s.slice(0, -1) + '״' + s.slice(-1) : s + '׳'; };
  /* where the browser does not know the Hebrew calendar, that line simply is not there */
  const heb = d => { try { const P = HEB.formatToParts(d), g = t => (P.find(x => x.type === t) || {}).value || '', n = +g('day'), y = +g('year') % 1000, m = g('month').replace(/^ב(?=[א-ת]{3,})/, ''); return n > 0 && n < 31 && y > 700 && /[א-ת]/.test(m) ? `${letters(n)} ב${m} ${letters(y)}` : ''; } catch (e) { return ''; } };
  const month = d => MON.format(d), week = d => WD.format(d), full = d => `${d.getDate()} ב${month(d)} ${d.getFullYear()}`;
  /* a whole day for the calendar of the phone */
  const ics = (d, t) => { const f = x => key(x).replace(/-/g, ''), n = new Date(d.getFullYear(), d.getMonth(), d.getDate() + 1), e = s => String(s).replace(/[\\;,]/g, m => '\\' + m); return ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//hall//evening//HE', 'BEGIN:VEVENT', `UID:${f(d)}-${Math.random().toString(36).slice(2)}@evening`, `DTSTAMP:${new Date().toISOString().replace(/[-:]|\.\d+/g, '')}`, `DTSTART;VALUE=DATE:${f(d)}`, `DTEND;VALUE=DATE:${f(n)}`, `SUMMARY:${e(t)}`, 'END:VEVENT', 'END:VCALENDAR'].join('\r\n'); };
  return { key, from, heb, month, week, full, ics, letters };
})();

/* עולם המראות · hall12 · rooms.js · v1
   The rooms. Each one is the world itself, one large sentence, and one thing to touch. */
'use strict';
window.HallRooms = (() => {
  const C = window.HALL, H = window.Hall, T = C.rooms || [], $ = (s, r) => (r || document).querySelector(s), $$ = (s, r) => [...(r || document).querySelectorAll(s)];
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const snd = () => window.HallSound, p2 = n => String(n).padStart(2, '0');
  const say = (el, html) => { el.classList.remove('in'); void el.offsetWidth; el.innerHTML = html; el.classList.add('in'); };
  /* a wall text is broken where the sentence ends, not where the line does. one short word (yes.) stays with the next sentence */
  const sense = s => { let at = 0; return esc(s).replace(/([.?!]) (?=\S)/g, (m, p, k) => { if (k - at < 12) return m; at = k; return p + '<br>'; }); };
  /* the same, every sentence a line of its own, so that each of them is balanced and no word is left alone */
  const wall = s => sense(s).split('<br>').map(l => `<span>${l}</span>`).join('');
  const ping = (i, v) => snd().note(i, undefined, v || .14);
  const kinds = {};
  /* how many guests were poured for in the tower. 0: nobody touched it yet */
  let guestN = 0; const guests = n => { try { if (n) { guestN = n; localStorage.setItem('hall12.guests', n); } else if (!guestN) guestN = +localStorage.getItem('hall12.guests') || 0; } catch (e) { } return guestN; };

  /* a story, one line at a time */
  kinds.story = (r, el) => {
    el.innerHTML = `<h2>${esc(r.h)}</h2><button class="turn" type="button"><span class="say in" aria-live="polite">${wall(r.lines[0])}</span><span class="tick" aria-hidden="true">${r.lines.map((_, i) => `<i${i ? '' : ' class="on"'}></i>`).join('')}</span><span class="go">${esc(r.next)}</span></button>`;
    let i = 0; const b = $('.turn', el);
    b.onclick = () => { i = (i + 1) % r.lines.length; say($('.say', b), wall(r.lines[i])); $$('.tick i', b).forEach((x, k) => x.classList.toggle('on', k <= i)); $('.go', b).textContent = i === r.lines.length - 1 ? r.again : r.next; ping(i * 2 + 1); };
  };
  /* pictures, edge to edge */
  kinds.gallery = (r, el) => {
    /* standing: tall pictures. lying: every picture is the whole screen, one at a time; and four animals stand side by side like a wall */
    const pic = (src, alt, y) => `<img src="${src}" alt="${esc(alt)}" loading="lazy" draggable="false"${y === undefined ? '' : ` style="object-position:50% ${Math.round(Math.max(0, Math.min(1, (y - .41) / .18)) * 100)}%"`}>`;
    const strip = (k, inner) => `<div class="strip ${k}" tabindex="0" role="group" aria-label="${esc(r.label)}">${inner}</div>`;
    el.innerHTML = `<h2>${esc(r.h)}</h2>${strip('up', r.pics.map(p => `<figure>${pic(p[0], p[1])}</figure>`).join(''))}${strip('lie', (r.wide || []).map(w => Array.isArray(w[0]) ? `<figure class="wall">${w[0].map((n, i) => pic(C.doors[n].awake.replace('/awake/', '/gal/'), i ? '' : w[1])).join('')}</figure>` : typeof w[0] === 'string' ? `<figure>${pic(w[0], w[1])}</figure>` : `<figure>${pic(C.doors[w[0]].room.wide, w[1], C.doors[w[0]].room.eye)}</figure>`).join(''))}<button type="button" class="arr pv" aria-label="${esc(r.prev)}"><img src="${window.HallFresh.at('media/hud/back.webp')}" alt=""></button><button type="button" class="arr nx" aria-label="${esc(r.nextP)}"><img src="${window.HallFresh.at('media/hud/back.webp')}" alt=""></button><p class="foot"><span class="touch">${esc(r.foot)}</span><span class="mouse">${esc(r.footMouse || r.foot)}</span></p>`;
    const goes = {}; $('.arr.nx', el).onclick = () => { const s = matchMedia('(min-aspect-ratio:4/5)').matches ? 'lie' : 'up'; goes[s] && goes[s](1); }; $('.arr.pv', el).onclick = () => { const s = matchMedia('(min-aspect-ratio:4/5)').matches ? 'lie' : 'up'; goes[s] && goes[s](-1); };
    /* the screen stands still. a stroke to the side, a tap or an arrow melts the whole picture into the next one. two pictures are never side by side */
    $$('.strip', el).forEach(s => {
      const f = [...s.children], n = f.length; let now = 0, top = 1, d = null, turn = 0; f[0].classList.add('on');
      const ready = i => Promise.all($$('img', f[i]).map(m => { m.loading = 'eager'; return m.decode ? m.decode().catch(() => { }) : 0; })), near = () => { ready((now + 1) % n); ready((now - 1 + n) % n); };
      const go = k => {
        const i = (now + k + n) % n, me = ++turn; now = i; ping(i, .10); el.classList.toggle('moved', i > 0); s.setAttribute('aria-label', `${r.label}. ${$('img', f[i]).alt}`);
        Promise.race([ready(i), new Promise(ok => setTimeout(ok, 4000))]).then(() => {
          if (me !== turn) return; const x = f[i]; x.style.zIndex = ++top; x.classList.add('on');
          const a = x.animate([{ opacity: 0 }, { opacity: 1 }], { duration: H.S.reduce ? 160 : 620, easing: 'cubic-bezier(.45,.05,.35,1)' }); a.onfinish = () => { if (me === turn) f.forEach(q => q !== x && q.classList.remove('on')); }; near();
        });
      };
      goes[s.classList.contains('lie') ? 'lie' : 'up'] = go;
      /* the first picture is opened while one still stands before the door, so it never comes in late */
      if (s.classList.contains('lie') === matchMedia('(min-aspect-ratio:4/5)').matches) ready(0);
      s.addEventListener('pointerdown', e => { if (e.button || d) return; d = { id: e.pointerId, x: e.clientX, y: e.clientY, t: e.timeStamp, done: 0 }; near(); });
      s.addEventListener('pointermove', e => { if (!d || d.done || e.pointerId !== d.id) return; const x = e.clientX - d.x, y = e.clientY - d.y; if (Math.abs(x) > 26 && Math.abs(x) > Math.abs(y)) { d.done = 1; go(x > 0 ? 1 : -1); } });
      const up = e => { if (!d || e.pointerId !== d.id) return; const tap = e.type === 'pointerup' && !d.done && Math.hypot(e.clientX - d.x, e.clientY - d.y) < 10 && e.timeStamp - d.t < 400; d = null; if (tap) go(1); };
      addEventListener('pointerup', up); addEventListener('pointercancel', up);
      s.addEventListener('keydown', e => { const k = { ArrowLeft: 1, ArrowRight: -1 }[e.key]; if (!k) return; e.preventDefault(); e.stopPropagation(); if (!e.repeat) go(k); });
    });
  };
  /* the film plays on the screen that hangs in the world */
  kinds.film = (r, el) => {
    el.innerHTML = `<h2>${esc(r.h)}</h2><button class="screen" type="button" aria-label="${esc(r.open)}"><video playsinline muted loop preload="auto" poster="${window.HallFresh.at(r.poster)}" src="${r.small || r.src}"></video><svg viewBox="0 0 48 48" aria-hidden="true"><path d="M18 13.5v21L35 24z"/></svg></button>${r.poolFilm ? `<video class="pool stone" playsinline muted loop preload="metadata" src="${r.poolFilm}" aria-hidden="true" tabindex="-1"></video>` : '<canvas class="pool" width="320" height="120" aria-hidden="true"></canvas>'}<p class="foot">${esc(r.foot)}</p><div class="play" hidden><button type="button" class="xx" aria-label="${esc(r.close)}"><img src="${window.HallFresh.at('media/hud/menux.webp')}" alt=""></button><div class="bar"><button type="button" class="pp" aria-label="${esc(r.pause)}"><svg viewBox="0 0 24 24" aria-hidden="true"><path class="a" d="M8 5v14M16 5v14"/><path class="b" d="M8 5l11 7-11 7z"/></svg></button><span class="s0">0:00</span><input type="range" min="0" max="1000" value="0" step="1" aria-label="${esc(r.seek)}"><span class="s1">0:00</span></div></div>`;
    /* pf: the reflection was filmed beforehand, a small film that runs along with the big one. nothing is drawn while one looks */
    const b = $('.screen', el), v = $('video', b), pc = $('.pool', el), pf = r.poolFilm ? pc : null, g = pf ? null : pc.getContext('2d'), P = document.createElement('canvas'), q = P.getContext('2d', { alpha: false }); let raf = 0, last = -1, floor = null; if (pf) v.addEventListener('timeupdate', () => { if (!pf.paused && pf.readyState > 1 && Math.abs(pf.currentTime - v.currentTime) > .14) pf.currentTime = v.currentTime + .03; }); else if (r.floor) { const m = new Image(); m.onload = () => { floor = m; last = -1; }; m.src = window.HallFresh.at(r.floor); pc.classList.add('stone'); }
    /* the water under the seats gives back the film: upside down, dark, and cut by the ripples exactly where the picture has its reflection */
    const pool = t => {
      raf = requestAnimationFrame(pool); if (el.classList.contains('big') || v.readyState < 2) return; const W = pc.width, H1 = pc.height, T = H.S.reduce ? 0 : t * .001; if ((H.S.reduce || floor) && last === v.currentTime) return;
      /* a floor of polished stone: where the white screen lay in it the film lies now, in the colours and with the veins of the stone */
      if (r.floor) { if (!floor) return; last = v.currentTime; const p = r.pool, fw = floor.naturalWidth, fh = floor.naturalHeight; g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; g.setTransform(1, 0, 0, 1, 0, 0); g.drawImage(floor, p[0] * fw, p[1] * fh, (p[2] - p[0]) * fw, (p[3] - p[1]) * fh, 0, 0, W, H1); g.globalCompositeOperation = 'multiply'; g.setTransform(1, 0, 0, -1, 0, H1); g.drawImage(v, 0, 0, W, H1); g.setTransform(1, 0, 0, 1, 0, 0); g.globalCompositeOperation = 'source-over'; return; }
      if (last !== v.currentTime) { last = v.currentTime; q.setTransform(1, 0, 0, -1, 0, P.height); q.globalAlpha = 1; q.fillStyle = '#12070a'; q.fillRect(0, 0, P.width, P.height); q.globalAlpha = .56; q.drawImage(v, 0, 0, P.width, P.height); }
      g.clearRect(0, 0, W, H1); const m = W * .035, w = W - 2 * m, n = P.height, y0 = H1 * .06, h = H1 * .88, k = h / n;
      for (let i = 0; i < n; i++) { const d = i / n, e = Math.min(1, d / .07, (1 - d) / .10), dx = (Math.sin(i * .62 - T * 2.1) * (.18 + .82 * d) + Math.sin(i * .23 + T * 1.3) * .5) * m * .42; g.globalAlpha = Math.max(0, e) * (.985 - .03 * Math.sin(i * 1.7 + T * 2.4)); g.drawImage(P, 0, i, P.width, 1, m + dx, y0 + i * k + Math.sin(i * .9 - T * 1.7) * .5, w, k + .8); }
    };
    const fit = () => { if (el.classList.contains('big')) return; const m = map(r.screen); b.style.cssText = `left:${m.x}px;top:${m.y}px;width:${m.w}px;height:${m.h}px`; const q = map(r.pool || [.2395, .8640, .7605, .9645]), z = Math.min(2, devicePixelRatio || 1); pc.style.cssText = `left:${q.x}px;top:${q.y}px;width:${q.w}px;height:${q.h}px`; if (pf) return; pc.width = Math.min(760, Math.round(q.w * z)); pc.height = Math.round(pc.width * q.h / q.w); P.width = 320; P.height = Math.max(40, Math.min(110, Math.round(q.h * .9))); last = -1; };
    el._fit = fit; el._in = () => { fit(); cancelAnimationFrame(raf); if (pf) pf.play().catch(() => { }); else raf = requestAnimationFrame(pool); v.play().catch(() => { }); }; el._out = () => { cancelAnimationFrame(raf); if (pf) pf.pause(); v.pause(); v.muted = true; if (el.classList.contains('big')) { wide(false); v.pause(); } };
    /* the whole screen: a cross to go out, a line that shows where the film is and can be pulled, and a touch on the picture stops it and lets it go on. the controls melt away while one only looks */
    const C0 = $('.play', el), X = $('.xx', C0), L = $('input', C0), pp = $('.pp', C0), t0 = $('.s0', C0), t1 = $('.s1', C0), mm = s => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`; let idle = 0, hold = false;
    const seen = () => { el.classList.add('awake'); clearTimeout(idle); idle = setTimeout(() => { if (!v.paused && !hold && !C0.contains(document.activeElement && document.activeElement.matches(':focus-visible') ? document.activeElement : null)) el.classList.remove('awake'); }, 2600); };
    const line = () => { if (!el.classList.contains('big')) return; const D = v.duration || 0; if (!hold && D) L.value = Math.round(v.currentTime / D * 1000); L.style.setProperty('--p', L.value / 10 + '%'); L.setAttribute('aria-valuetext', `${mm(v.currentTime)} / ${mm(D)}`); t0.textContent = mm(v.currentTime); t1.textContent = D ? mm(D) : ''; el.classList.toggle('still', v.paused); pp.setAttribute('aria-label', v.paused ? r.resume : r.pause); };
    ['timeupdate', 'play', 'pause', 'loadedmetadata'].forEach(k => v.addEventListener(k, line)); L.oninput = () => { hold = true; seen(); if (v.duration) v.currentTime = L.value / 1000 * v.duration; line(); }; L.onchange = () => { hold = false; seen(); }; L.onkeydown = e => e.stopPropagation();
    const flip = () => { if (v.paused) v.play().catch(() => { }); else v.pause(); seen(); }; pp.onclick = flip; el.addEventListener('pointermove', () => { if (el.classList.contains('big')) seen(); }, { passive: true });
    const wide = on => {
      const big = el.classList.toggle('big', on); document.documentElement.classList.toggle('cinema', big); C0.hidden = !big; snd().level(big ? 0 : .4, .6); const up = big && r.tall && innerWidth / innerHeight < .8, at = window.HallFresh.at(big ? (up ? r.tall : r.src) : (r.small || r.src)); el.classList.toggle('up', !!up); if (pf) { if (big) pf.pause(); else pf.play().catch(() => { }); }
      if ((v.dataset.now || window.HallFresh.at(r.small || r.src)) !== at) { v.dataset.now = at; v.poster = big ? '' : window.HallFresh.at(r.poster); v.src = at; }
      if (big) { b.style.cssText = ''; v.loop = false; if (v.readyState) v.currentTime = 0; v.muted = !snd().on; v.play().catch(() => { v.muted = true; v.play().catch(() => { }); }); b.setAttribute('aria-label', r.pause); seen(); line(); } else { el.classList.remove('awake', 'still'); v.loop = true; v.muted = true; fit(); v.play().catch(() => { }); b.setAttribute('aria-label', r.open); b.focus({ preventScroll: true }); }
    };
    v.addEventListener('ended', () => { if (el.classList.contains('big')) wide(false); }); b.onclick = () => { if (el.classList.contains('big')) { if (el.classList.contains('awake') || matchMedia('(hover: hover)').matches) flip(); else seen(); } else wide(true); }; X.onclick = () => wide(false);
    el._back = () => { if (el.classList.contains('big')) { wide(false); return true; } };
  };
  /* four words, each one opens */
  kinds.forge = (r, el) => {
    el.innerHTML = `<h2>${esc(r.h)}</h2><ul class="forge">${r.items.map((x, i) => `<li><button type="button" aria-expanded="false" aria-controls="fg${i}"><span>${esc(x[0])}</span></button><div class="open" id="fg${i}"><p>${sense(x[1])}</p></div></li>`).join('')}</ul>`;
    const L = $$('li', el); L.forEach((li, i) => $('button', li).onclick = () => { const on = !li.classList.contains('on'); L.forEach(o => { o.classList.toggle('on', o === li && on); $('button', o).setAttribute('aria-expanded', o === li && on); }); if (on) ping(i + 2); });
  };
  /* before and after: the hand decides where one ends. before stands on the right and after on the left, the way Hebrew is read, so each word of the title stands over its own half */
  kinds.reveal = (r, el) => {
    el.innerHTML = `<h2>${esc(r.h)}</h2><div class="ba" role="slider" tabindex="0" aria-label="${esc(r.label)}" aria-valuemin="0" aria-valuemax="100" aria-valuenow="50"><img class="b" alt="" draggable="false"><img class="a" alt="" draggable="false"><i class="veil"></i><i class="cut"><svg viewBox="0 0 48 48" aria-hidden="true"><path d="M19 16l-8 8 8 8M29 16l8 8-8 8"/></svg></i><span class="t1">${esc(r.after)}</span><span class="t0">${esc(r.before)}</span></div><div class="pick opts" role="group" aria-label="${esc(r.pickLabel)}">${r.items.map((x, i) => `<button type="button" aria-pressed="${!i}">${esc(x.name)}</button>`).join('')}</div>`;
    const ba = $('.ba', el), a = $('.a', ba), b = $('.b', ba), cut = $('.cut', ba), knob = $('svg', cut), veil = $('.veil', ba); let v = .5, id = null, raf;
    const set = n => { v = Math.max(.02, Math.min(.98, n)); a.style.clipPath = `inset(0 ${100 - v * 100}% 0 0)`; b.style.clipPath = ba.classList.contains('live') ? `inset(0 0 0 ${v * 100}%)` : ''; const W = ba.clientWidth, x = v * W, k = Math.min(42, W / 2); cut.style.transform = `translate3d(${x}px,0,0)`; /* at both ends the line goes to the edge, and the handle stays whole */ knob.style.transform = `translate3d(${Math.max(k, Math.min(W - k, x)) - x}px,0,0)`; ba.setAttribute('aria-valuenow', Math.round(v * 100)); ba.setAttribute('aria-valuetext', `${r.after} ${Math.round(v * 100)}%`); $('.t1', ba).style.opacity = v > .20 ? 1 : 0; $('.t0', ba).style.opacity = v < .80 ? 1 : 0; };
    const from = e => { const q = ba.getBoundingClientRect(); return (e.clientX - q.left) / q.width; };
    ba.onpointerdown = e => { if (id !== null) return; id = e.pointerId; ba.setPointerCapture(id); cancelAnimationFrame(raf); set(from(e)); };
    ba.onpointermove = e => { if (e.pointerId === id) set(from(e)); }; ba.onpointerup = ba.onpointercancel = e => { if (e.pointerId === id) id = null; };
    ba.onkeydown = e => { const k = { ArrowLeft: -.05, ArrowRight: .05, Home: -1, End: 1 }[e.key]; if (k) { e.preventDefault(); e.stopPropagation(); set(v + k); } };
    /* from the moment the world is wider than its tall picture (a standing tablet too), before must lie exactly on after */
    const wide = matchMedia('(min-aspect-ratio:577/1000)'); let now = 0;
    const lie = () => { const on = !r.items[now].after && wide.matches, src = on ? window.HallFresh.at(r.items[now].before.replace(/\?.*$/, '').replace('/world/', '/wide/')) : r.items[now].before; ba.classList.toggle('full', on); if (b.getAttribute('src') !== src) b.src = src; if (on) { const m = map([.5 - 1.58025, 0, .5 + 1.58025, 1]); b.style.cssText += `;left:${m.x}px;top:${m.y}px;width:${m.w}px;height:${m.h}px`; } else ['left', 'top', 'width', 'height'].forEach(k => b.style.removeProperty(k)); set(v); };
    const show = i => { const x = r.items[i]; now = i; ba.classList.toggle('live', !x.after); if (x.after) a.src = x.after; a.hidden = !x.after; a.alt = x.alt; $$('.pick button', el).forEach((q, k) => q.setAttribute('aria-pressed', k === i)); lie(); };
    /* another place: the pictures are opened first, and the old one goes and the new one comes through one short breath of darkness */
    const have = i => { const x = r.items[i]; return Promise.all([x.before, x.after].filter(Boolean).map(u => { const m = new Image(); m.src = window.HallFresh.at(u); return m.decode ? m.decode().catch(() => { }) : 0; })); };
    let turn = 0; $$('.pick button', el).forEach((q, i) => q.onclick = async () => {
      if (i === now && !turn) return; const me = ++turn; $$('.pick button', el).forEach((b, k) => b.setAttribute('aria-pressed', k === i)); ping(i * 3 + 1); const got = Promise.race([have(i), new Promise(ok => setTimeout(ok, 3500))]);
      if (H.S.reduce) { await got; if (me === turn) { show(i); set(.5); turn = 0; } return; }
      veil.classList.add('on'); await Promise.all([got, new Promise(ok => setTimeout(ok, 190))]); if (me !== turn) return; show(i); sweep(); veil.classList.remove('on'); turn = 0;
    });
    const sweep = () => { cancelAnimationFrame(raf); if (H.S.reduce) return set(.5); const t0 = performance.now(), f = t => { const k = Math.min(1, (t - t0) / 1500), e = 1 - Math.pow(1 - k, 4); set(.02 + .48 * e); if (k < 1 && id === null) raf = requestAnimationFrame(f); }; raf = requestAnimationFrame(f); };
    show(0); el._in = () => { lie(); sweep(); r.items.forEach((_, i) => i && have(i)); }; el._fit = lie;
  };
  /* seats round the table */
  kinds.table = (r, el) => {
    el.innerHTML = `<h2>${esc(r.h)}</h2><div class="mid say in" aria-live="polite"></div><div class="ring" role="group" aria-label="${esc(r.label)}">${r.items.map((x, i) => `<button type="button" aria-pressed="${!i}" aria-label="${esc(x[0])}"></button>`).join('')}</div><p class="foot">${esc(r.foot)}</p>`;
    const B = $$('.ring button', el), m = $('.mid', el), go = i => { B.forEach((b, k) => b.setAttribute('aria-pressed', k === i)); say(m, `<b>${esc(r.items[i][0])}</b><span>${sense(r.items[i][1])}</span>`); };
    B.forEach((b, i) => b.onclick = () => { go(i); ping(i * 2); }); go(0); el._fit = () => pin(B, r.at); el._in = el._fit;
  };
  /* lanterns hold what people said */
  kinds.lanterns = (r, el) => {
    el.innerHTML = `<h2>${esc(r.h)}</h2><blockquote class="say in" aria-live="polite"></blockquote><div class="lamps" role="group" aria-label="${esc(r.label)}">${r.items.map((x, i) => `<button type="button" aria-pressed="${!i}" aria-label="${esc(x[1])}, ${i + 1}/${r.items.length}"><i></i></button>`).join('')}</div>`;
    const B = $$('.lamps button', el), q = $('blockquote', el), go = i => { B.forEach((b, k) => b.setAttribute('aria-pressed', k === i)); say(q, `<p>${esc(r.items[i][0])}</p><cite>${esc(r.items[i][1])}</cite>`); };
    B.forEach((b, i) => b.onclick = () => { go(i); ping(i * 3); }); go(0);
  };
  /* build your own price */
  kinds.vault = (r, el) => {
    const st = r.sets.map(s => s.on || 0);
    el.innerHTML = `<h2>${esc(r.h)}</h2><div class="vault"><output class="sum" aria-live="polite"><small>${esc(r.coin)}</small><span></span></output><a class="main gw">${window.HallBiz.GREEN(r.wa)}</a>${r.sets.map((s, a) => `<div class="seg" role="radiogroup" aria-label="${esc(s.name)}"><span>${esc(s.name)}</span><div class="opts">${s.items.map((x, b) => `<button type="button" role="radio" aria-checked="${b === st[a]}">${esc(x[0])}</button>`).join('')}</div></div>`).join('')}</div><p class="foot">${esc(r.foot)}</p>`;
    const out = $('.sum span', el); let cur = 0, raf; const sum = () => Math.round(r.base * r.sets.reduce((m, s, a) => m * s.items[st[a]][1], 1) / 100) * 100, put = v => { out.textContent = Math.round(v).toLocaleString('he-IL'); };
    /* the message is written anew with every choice: all of them, and the exact price. it never waits for the numbers to finish rolling */
    const letter = () => window.HallBiz.send($('.gw', el), [r.hello, ...r.sets.map((s, a) => `• ${s.name}: ${s.items[st[a]][0]}`), `${r.total}: ${sum().toLocaleString('he-IL')} ${r.coin}`, r.bye].join('\n'));
    const roll = () => { const a = cur, b = sum(), t0 = performance.now(); cancelAnimationFrame(raf); if (H.S.reduce) { cur = b; return put(b); } const f = t => { const k = Math.min(1, (t - t0) / 620), e = 1 - Math.pow(1 - k, 4); cur = a + (b - a) * e; put(cur); if (k < 1) raf = requestAnimationFrame(f); }; raf = requestAnimationFrame(f); };
    $$('.seg', el).forEach((s, a) => $$('button', s).forEach((b, k) => b.onclick = () => { st[a] = k; $$('button', s).forEach((x, i) => x.setAttribute('aria-checked', i === k)); letter(); roll(); ping(a * 3 + k); }));
    el._in = () => { cur = 0; roll(); }; put(sum()); letter();
  };
  /* the clock runs to midnight, for real */
  kinds.clock = (r, el) => {
    el.innerHTML = `<h2>${esc(r.h)}</h2><div class="clock"><time role="timer"></time><p>${sense(r.line)}</p><div class="acts"><button class="main keep" type="button">${esc(r.act)}</button><a class="main gw off">${window.HallBiz.GREEN(r.wa)}</a></div></div>`;
    const t = $('time', el), b = $('.keep', el), w = $('.gw', el); let iv, day = '';
    /* what was kept stays kept until midnight, also when the visitor comes back later today. only then there is something to redeem */
    const today = () => { const n = new Date(); return `${n.getDate()}.${n.getMonth() + 1}.${n.getFullYear()}`; }, kept = v => { try { if (v === undefined) return localStorage.getItem('hall12.deal'); localStorage.setItem('hall12.deal', v); } catch (e) { return kept.v; } }, paint = on => { b.textContent = on ? r.done : r.act; b.disabled = on; w.classList.toggle('off', !on); };
    const f = () => { if (day !== today()) { day = today(); window.HallBiz.send(w, r.hello.replace('%', day)); paint(kept() === day); } const n = new Date(), e = new Date(n); e.setHours(24, 0, 0, 0); const s = Math.max(0, Math.floor((e - n) / 1000)), v = [Math.floor(s / 3600), Math.floor(s / 60) % 60, s % 60].map(p2), k = v.join(''); if (t.dataset.v !== k) { t.dataset.v = k; t.innerHTML = v.map(q => `<b>${q}</b>`).join('<i>:</i>'); t.setAttribute('aria-label', `${+v[0]} שעות ו־${+v[1]} דקות`); } };
    b.onclick = e => { kept.v = day; kept(day); paint(true); ping(9, .2); snd().play('spark', { vol: .35 }); if (!e.detail && !w.hidden) w.focus({ preventScroll: true }); };
    el._in = () => { f(); clearInterval(iv); iv = setInterval(f, 250); }; el._out = () => clearInterval(iv);
  };
  /* questions are stars. the line between them is what was already asked */
  kinds.stars = (r, el) => {
    const P = r.items.map((x, i) => r.at[i]);
    el.innerHTML = `<h2>${esc(r.h)}</h2><div class="sky"><svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">${P.slice(1).map((p, i) => `<line x1="${P[i][0]}" y1="${P[i][1]}" x2="${p[0]}" y2="${p[1]}" vector-effect="non-scaling-stroke"/>`).join('')}</svg>${r.items.map((x, i) => `<button type="button" aria-pressed="${!i}" aria-label="${esc(x[0])}" style="left:${P[i][0]}%;top:${P[i][1]}%"></button>`).join('')}</div><div class="qa say in" aria-live="polite"></div>`;
    const B = $$('.sky button', el), L = $$('line', el), q = $('.qa', el), seen = new Set([0]);
    const go = i => { seen.add(i); B.forEach((b, k) => { b.setAttribute('aria-pressed', k === i); b.classList.toggle('seen', seen.has(k)); }); L.forEach((l, k) => l.classList.toggle('on', seen.has(k) && seen.has(k + 1))); say(q, `<b>${esc(r.items[i][0])}</b><p>${sense(r.items[i][1])}</p>`); };
    B.forEach((b, i) => b.onclick = () => { go(i); ping(i * 2 + 1); }); go(0);
  };
  /* stones on the water, one after another */
  kinds.path = (r, el) => {
    el.innerHTML = `<h2>${esc(r.h)}</h2><p class="now"></p><div class="qa say in" aria-live="polite"></div><div class="stones" role="group" aria-label="${esc(r.label)}">${r.items.map((x, i) => `<button type="button" aria-pressed="${!i}" aria-label="${esc(x[0])}"></button>`).join('')}</div><div class="two">${r.nav.map(n => `<a class="main" ${(r.address = r.address || (window.HALL_BIZ || {}).address) ? `href="${n[1] + encodeURIComponent(r.address)}" target="_blank" rel="noopener"` : 'href="#" role="button"'}>${esc(n[0])}</a>`).join('')}</div>`;
    const B = $$('.stones button', el), q = $('.qa', el), now = $('.now', el), go = i => { B.forEach((b, k) => { b.setAttribute('aria-pressed', k === i); b.classList.toggle('seen', k <= i); }); say(q, `<b>${esc(r.items[i][0])}</b><p>${sense(r.items[i][1])}</p>`); };
    B.forEach((b, i) => b.onclick = () => { go(i); snd().step(i % 2 ? 1 : -1); ping(i * 2); }); go(0);
    if (!r.address) $$('.two a', el).forEach(a => a.onclick = e => { e.preventDefault(); say(q, `<p>${sense(r.noAddress)}</p>`); });
    el._fit = () => pin(B, r.at);
    el._in = () => { el._fit(); const d = new Date(), h = d.getHours() + d.getMinutes() / 60, w = r.hours[d.getDay()], open = w && h >= w[0] && h < w[1]; now.textContent = open ? r.open.replace('%', p2(w[1]) + ':00') : r.closed; now.classList.toggle('yes', !!open); };
  };
  /* a letter that folds and flies */
  /* the end of the way: one touch to the business, or two words and the business calls back */
  kinds.letter = (r, el) => {
    const Z = window.HallBiz, B = Z.B;
    el.innerHTML = `<h2>${esc(r.h)}</h2><div class="court"><div class="now3"><a class="main gw">${esc(r.wa)}</a><a class="main gz">${esc(r.waze)}</a><a class="main gt">${esc(r.call)}</a></div>
      <form class="letter" novalidate><p class="lead">${esc(r.lead)}</p><label>${esc(r.name)}<input name="n" autocomplete="name" maxlength="60" enterkeyhint="next" required></label><label>${esc(r.phone)}<input name="p" type="tel" inputmode="tel" autocomplete="tel" maxlength="20" dir="ltr" enterkeyhint="send" required></label><p class="err" role="alert"></p><button class="main" type="submit">${esc(r.send)}</button><p class="fine">${esc(B.demo && Z.live() ? r.fineDemo : r.fine)} <button type="button" class="lnk">מדיניות הפרטיות</button></p></form></div><p class="sent" role="status" tabindex="-1"></p>`;
    const f = $('form', el), er = $('.err', el), ok = $('.sent', el), go = $('[type=submit]', f); Z.wire($('.gw', el), 'wa'); Z.wire($('.gz', el), 'waze'); Z.wire($('.gt', el), 'tel'); $('.lnk', el).onclick = () => window.HallDocs('privacy'); let on = 0;
    f.onsubmit = async e => {
      e.preventDefault(); if (on) return; const n = f.n.value.trim(), p = f.p.value.replace(/\D/g, ''), il = p.replace(/^972/, '0'), bad = !n ? [f.n, r.eName] : !/^0(5\d{8}|7\d{8}|[23489]\d{7})$/.test(il) ? [f.p, r.ePhone] : null;
      $$('[aria-invalid]', f).forEach(x => x.removeAttribute('aria-invalid'));
      if (bad) { er.textContent = bad[1]; bad[0].setAttribute('aria-invalid', 'true'); bad[0].focus(); return; }
      er.textContent = ''; document.activeElement.blur(); on = 1; go.textContent = r.wait; let a = await Z.lead(n, il); go.textContent = r.send; on = 0;
      if (a === 'none') { const u = Z.wa(`שלום, אני ${n}. אשמח שתחזרו אליי: ${il}`); if (u) { window.open(u, '_blank', 'noopener'); a = 'sent'; } else a = 'fail'; }
      if (a === 'fail') { er.textContent = r.eSend; return; }
      f.reset(); el.classList.add('fly'); snd().play('spark', { vol: .4 }); ping(11, .2);
      setTimeout(() => { el.classList.add('flown'); ok.textContent = (a === 'example' ? r.example : r.sent).replace('%', n); ok.focus(); }, H.S.reduce ? 50 : 1500);
    };
    el._out = () => el.classList.remove('fly', 'flown');
  };

  /* the date. the card is an invitation that lies open: a month is printed on one leaf, and the day that is touched writes itself on the other.
     and then there is one thing left to do, to light the evening */
  kinds.date = (r, el) => {
    const Z = window.HallBiz, Y = window.HallDay, n0 = new Date(), first = new Date(n0.getFullYear(), n0.getMonth(), n0.getDate() + 1), last = new Date(n0.getFullYear(), n0.getMonth() + (r.months || 24), 0), idx = d => d.getFullYear() * 12 + d.getMonth();
    const arrow = p => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${p}"/></svg>`;
    el.innerHTML = `<h2>${esc(r.h)}</h2><div class="invite"><div class="fold"><div class="mon"><button type="button" class="pv" aria-label="${esc(r.prev)}">${arrow('M9 5l7 7-7 7')}</button><p aria-live="polite"></p><button type="button" class="nx" aria-label="${esc(r.nextM)}">${arrow('M15 5l-7 7 7 7')}</button></div><div class="wk" aria-hidden="true">${['א', 'ב', 'ג', 'ד', 'ה', 'ו', 'ש'].map(x => `<span>${x}</span>`).join('')}</div><div class="days" role="group" aria-label="${esc(r.label)}"></div></div><div class="fold own"><div class="say in" aria-live="polite"></div><button type="button" class="main kindle">${esc(r.light)}</button><p class="fine">${esc(Z.B.demo ? r.fineDemo : r.fine)}</p></div></div>`;
    const G = $('.days', el), M = $('.mon p', el), pv = $('.pv', el), nx = $('.nx', el), own = $('.own .say', el), lit = $('.kindle', el), leaf = $('.own', el); let day = null, at = idx(new Date(first.getFullYear(), first.getMonth(), first.getDate() + 20));
    const tell = () => { if (!day) { own.innerHTML = `<p class="ask">${sense(r.ask)}</p>`; return; } const h = Y.heb(day); say(own, `<p class="wd">${esc(Y.week(day))}</p><p class="big">${day.getDate()} ב${esc(Y.month(day))} <span class="yr">${day.getFullYear()}</span></p>${h ? `<p class="heb">${esc(h)}</p>` : ''}`); };
    const mark = () => { const k = day && Y.key(day); let one = null; $$('button', G).forEach(b => { const on = b.dataset.k === k; b.setAttribute('aria-pressed', on); b.tabIndex = -1; if (on || (!one && !b.disabled)) one = b; if (on) one = b; }); const c = $('[aria-pressed=true]', G) || one; if (c) c.tabIndex = 0; };
    const pick = (d, quiet) => { day = d; mark(); leaf.classList.add('has'); tell(); if (!quiet) { ping(d.getDate() % 12, .16); try { localStorage.setItem('hall12.date', Y.key(d)); } catch (e) { } } };
    const draw = dir => {
      const y = Math.floor(at / 12), m = at % 12, f = new Date(y, m, 1), n = new Date(y, m + 1, 0).getDate(); M.innerHTML = `<b>${esc(Y.month(f))}</b> ${y}`; pv.disabled = at <= idx(first); nx.disabled = at >= idx(last);
      G.innerHTML = Array.from({ length: n }, (_, i) => { const d = new Date(y, m, i + 1), off = d < first || d > last; return `<button type="button" data-k="${Y.key(d)}" aria-pressed="false" aria-label="${esc(Y.week(d))}, ${esc(Y.full(d))}"${i ? '' : ` style="grid-column-start:${f.getDay() + 1}"`}${off ? ' disabled' : ''}>${i + 1}</button>`; }).join(''); mark();
      if (dir && !H.S.reduce) G.animate([{ opacity: 0, transform: `translateX(${dir * -22}px)` }, { opacity: 1, transform: 'none' }], { duration: 260, easing: 'cubic-bezier(.23,1,.32,1)' });
    };
    const turn = (k, still) => { const a = Math.max(idx(first), Math.min(idx(last), at + k)); if (a === at) return; at = a; draw(still ? 0 : k); if (!still) ping(6 + k, .08); };
    pv.onclick = () => turn(-1); nx.onclick = () => turn(1);
    G.onclick = e => { const b = e.target.closest('button'); if (b && !b.disabled && !G.swept) pick(Y.from(b.dataset.k)); };
    /* a stroke to the side turns the month, as a page is turned */
    let s = null; G.addEventListener('pointerdown', e => { if (e.button || s) return; G.swept = false; s = { id: e.pointerId, x: e.clientX, y: e.clientY }; });
    addEventListener('pointermove', e => { if (!s || s.done || e.pointerId !== s.id) return; const x = e.clientX - s.x, y = e.clientY - s.y; if (Math.abs(x) > 34 && Math.abs(x) > Math.abs(y) * 1.4) { s.done = 1; G.swept = true; turn(x > 0 ? 1 : -1); } }, { passive: true });
    const up = e => { if (s && e.pointerId === s.id) { s = null; setTimeout(() => { G.swept = false; }, 60); } }; addEventListener('pointerup', up); addEventListener('pointercancel', up);
    G.onkeydown = e => { const k = { ArrowRight: -1, ArrowLeft: 1, ArrowUp: -7, ArrowDown: 7 }[e.key], b = e.target.closest('button'); if (!k || !b) return; e.preventDefault(); e.stopPropagation(); let d = Y.from(b.dataset.k); d = new Date(d.getFullYear(), d.getMonth(), d.getDate() + k); if (d < first) d = first; if (d > last) d = last; if (idx(d) !== at) { at = idx(d); draw(0); } const g = $(`[data-k="${Y.key(d)}"]`, G); $$('button', G).forEach(x => { x.tabIndex = -1; }); g.tabIndex = 0; g.focus(); };
    lit.onclick = () => { if (day) window.HallApp.evening(Y.key(day)); };
    let was = null; try { was = Y.from(localStorage.getItem('hall12.date')); } catch (e) { } if (was && was >= first && was <= last) { at = idx(was); draw(0); pick(was, true); } else { draw(0); tell(); }
  };
  /* the price. the tower stands in a pool of golden wine, and it rises out of it: every guest is one more glass. the hand takes the tower by its top */
  kinds.tower = (r, el) => {
    const st = r.sets.map(s => s.on || 0), cnt = k => k * (k + 1) * (2 * k + 1) / 6, rows = n => { let a = 0, b = 60; for (let i = 0; i < 40; i++) { const m = (a + b) / 2; if (cnt(m) < n) a = m; else b = m; } return (a + b) / 2; };
    el.innerHTML = `<div class="tw" aria-hidden="true"><div class="rise"><img src="${r.pic}" alt="" draggable="false"></div><div class="fall"><img src="${r.pic}" alt="" draggable="false"></div></div><h2>${esc(r.h)}</h2><div class="hold" role="slider" tabindex="0" aria-orientation="vertical" aria-label="${esc(r.label)}" aria-valuemin="${r.min}" aria-valuemax="${r.max}"><span class="n"><b></b> ${esc(r.unit)}</span><i class="knob"><svg viewBox="0 0 48 48" aria-hidden="true"><path d="M16 20l8-8 8 8M16 28l8 8 8-8"/></svg></i></div><div class="vault"><div class="price"><p class="sum" aria-hidden="true"><small>${esc(r.coin)}</small><span></span></p><output class="vh" aria-live="polite"></output><a class="main gw">${window.HallBiz.GREEN(r.wa)}</a><p class="foot">${esc(r.foot)}</p></div><div class="sets">${r.sets.map(s => `<div class="seg" role="radiogroup" aria-label="${esc(s.name)}"><span>${esc(s.name)}</span><div class="opts">${s.items.map((x, b) => `<button type="button" role="radio" aria-checked="${b === (s.on || 0)}">${esc(x[0])}</button>`).join('')}</div></div>`).join('')}</div></div>`;
    const T = $('.tw', el), up = $('.rise', T), dn = $('.fall', T), I = $('img', up), J = $('img', dn), hold = $('.hold', el), N = $('.n b', hold), out = $('.sum span', el); let g = guests() || r.on, show = 0, cur = 0, raf = 0, box = { h: 1, w: 1, y: 0 }, drag = null; const heard = $('.price .vh', el);
    const sum = () => Math.round(g * r.sets.reduce((m, s, a) => m * s.items[st[a]][1], 1) / 100) * 100;
    const letter = () => { clearTimeout(letter.t); /* the numbers roll for the eye. for the ear the price is said once, when the hand has rested */ letter.t = setTimeout(() => { heard.textContent = `${r.total}: ${sum().toLocaleString('he-IL')} ${r.coin}`; }, 500); window.HallBiz.send($('.gw', el), [r.hello, `• ${g} ${r.unit}`, ...r.sets.map((s, a) => `• ${s.name}: ${s.items[st[a]][0]}`), `${r.total}: ${sum().toLocaleString('he-IL')} ${r.coin}`, r.bye].join('\n')); };
    const knobH = () => -parseFloat(getComputedStyle($('.knob', hold)).top) || 68;
    /* how much of the tower is out of the wine: whole rows of glasses, and between them every single glass */
    const part = n => Math.min(1, rows(n) / r.rows);
    const put = () => { const k = part(show), y = (1 - k) * 100; I.style.transform = `translate3d(0,${y}%,0)`; J.style.transform = `translate3d(0,${-y}%,0) scaleY(-1)`; hold.style.transform = `translate3d(${box.x}px,${box.y - box.h * k}px,0)`; N.textContent = Math.round(show); out.textContent = Math.round(cur).toLocaleString('he-IL'); };
    /* it settles by the clock and not by the picture count, so it lands just as softly, and just as soon, on a slow computer */
    let was = 0; const loop = t => { raf = 0; const b = sum(), dt = was ? Math.min(120, t - was) : 16.7, k = H.S.reduce ? 1 : 1 - Math.exp(-dt / (drag ? 24 : 120)); was = t; show += (g - show) * k; cur += (b - cur) * k; if (Math.abs(g - show) < .4) show = g; if (Math.abs(b - cur) < 60) cur = b; put(); if (show !== g || cur !== b) raf = requestAnimationFrame(loop); else was = 0; };
    const set = (n, soft, own) => { const q = Math.max(r.min, Math.min(r.max, Math.round(n / r.step) * r.step)); if (q === g && soft) return; if (q !== g) guests(q); g = q; hold.setAttribute('aria-valuenow', g); hold.setAttribute('aria-valuetext', `${g} ${r.unit}`); letter(); if (!raf) raf = requestAnimationFrame(loop); };
    /* the finger holds the top of the tower. the count that belongs to that height is found backwards, so the glass on top stays under the finger */
    const at = y => { const k = Math.max(.02, Math.min(1, (box.y - y) / box.h)); return cnt(k * r.rows); };
    hold.onpointerdown = e => { if (drag || e.button) return; e.preventDefault(); hold.setPointerCapture(e.pointerId); const b = $('.knob', hold).getBoundingClientRect(); drag = { id: e.pointerId, off: e.clientY - (box.y - box.h * part(g)), tick: g }; hold.classList.add('on'); };
    hold.onpointermove = e => { if (!drag || e.pointerId !== drag.id) return; set(at(e.clientY - drag.off - el.getBoundingClientRect().top), true); if (Math.abs(g - drag.tick) >= 30) { drag.tick = g; ping(Math.round(g / 30) % 12, .07); } };
    hold.onpointerup = hold.onpointercancel = e => { if (drag && e.pointerId === drag.id) { drag = null; hold.classList.remove('on'); } };
    hold.onkeydown = e => { const k = { ArrowUp: 1, ArrowRight: 1, ArrowDown: -1, ArrowLeft: -1, PageUp: 5, PageDown: -5 }[e.key]; if (k) { e.preventDefault(); e.stopPropagation(); set(g + k * r.step); } else if (e.key === 'Home' || e.key === 'End') { e.preventDefault(); set(e.key === 'Home' ? r.min : r.max); } };
    $$('.seg', el).forEach((s, a) => { const L = $$('button', s), mark = () => L.forEach((x, i) => { x.setAttribute('aria-checked', i === st[a]); x.tabIndex = i === st[a] ? 0 : -1; }), pick = k => { st[a] = k; mark(); set(g); ping(a * 3 + k); }; mark(); L.forEach((b, k) => b.onclick = () => pick(k)); s.onkeydown = e => { const k = { ArrowLeft: 1, ArrowDown: 1, ArrowRight: -1, ArrowUp: -1 }[e.key]; if (!k) return; e.preventDefault(); e.stopPropagation(); pick((st[a] + k + L.length) % L.length); L[st[a]].focus(); }; });
    /* the tower may grow only as high as the sentence above it leaves room for: the handle and its number never climb into the words */
    const fit = () => { const wide = innerWidth / innerHeight > .9, q = map(wide ? r.at.wide : r.at.tall), h2 = $('h2', el), room = q.y + q.h - (h2.offsetTop + h2.offsetHeight) - knobH() - 12, z = Math.min(1, Math.max(.4, room / (q.h * part(r.max)))); q.x += q.w * (1 - z) / 2; q.y += q.h * (1 - z); q.w *= z; q.h *= z; box = { x: q.x + q.w / 2, y: q.y + q.h, w: q.w, h: q.h }; T.style.cssText = `left:${q.x}px;top:${q.y}px;width:${q.w}px;height:${q.h}px`; put(); };
    el._fit = fit; el._in = () => { fit(); show = Math.min(show, r.min); cur = 0; set(g); }; hold.setAttribute('aria-valuenow', g); letter();
  };

  /* the menu: a black table, one plate, and a golden bell over it. the hand lifts the bell and a dish is there. for the next dish the bell comes down over the same plate and rises again */
  kinds.dishes = (r, el) => {
    const n = r.items.length, UP = 'cubic-bezier(.32,.72,0,1)', DOWN = 'cubic-bezier(.6,.05,.35,1)', wait = ms => new Promise(ok => setTimeout(ok, ms));
    el.innerHTML = `<div class="table">${r.items.map((x, i) => `<picture${i ? '' : ' class="on"'}><source media="(min-aspect-ratio:4/5)" srcset="${x[3]}"><img src="${x[2]}" alt="${esc(x[0])}. ${esc(x[1])}" draggable="false"${i > 1 ? ' loading="lazy"' : ''}></picture>`).join('')}<i class="shade"></i><div class="bell"><i></i><img src="${r.bell}" alt="" draggable="false"></div></div><h2>${esc(r.h)}</h2><div class="dish"><p class="say" aria-live="polite"></p><span class="tick" aria-hidden="true">${r.items.map((_, i) => `<i${i ? '' : ' class="on"'}></i>`).join('')}</span><button class="go" type="button">${esc(r.lift)}</button></div>`;
    const T = $('.table', el), P = $$('picture', T), B = $('.bell', T), D = $('.shade', T), tell = $('.say', el), go = $('.go', el), K = $$('.tick i', el); let now = 0, open = false, busy = false, near = false, y = 0, box = { x: 0, y: 0, w: 1, h: 1 }, d = null, alive = 0;
    const ready = i => { const m = $('img', P[i]); m.loading = 'eager'; return Promise.race([m.decode ? m.decode().catch(() => { }) : 0, wait(3500)]); };
    /* where the bell is, and with it the light on the plate */
    const lay = (v, ms, ease) => { y = v; const k = Math.min(1, Math.abs(Math.min(0, v)) / (box.h * 1.1)), t = ms && !H.S.reduce ? `${ms}ms ${ease}` : '1ms'; B.style.transition = ms ? `transform ${t}` : 'none'; D.style.transition = ms ? `opacity ${t}` : 'none'; B.style.transform = `translate3d(0,${v}px,0) scale(${1 + k * .06})`; D.style.opacity = 1 - k; };
    const top = () => -(box.y + box.h * 1.5);
    const lift = () => { open = true; lay(top(), 900, UP); say(tell, `<b>${esc(r.items[now][0])}</b><span>${sense(r.items[now][1])}</span>`); K.forEach((x, k) => x.classList.toggle('on', k <= now)); go.textContent = now === n - 1 ? r.again : r.next; el.classList.add('open'); ping(now * 2 + 3, .10); };
    const next = async k => {
      if (busy) return; if (!near) { near = true; busy = true; const me = alive; el.classList.add('near'); ping(1, .12); await Promise.all([ready(now), wait(H.S.reduce ? 200 : 620)]); if (me !== alive) return; busy = false; return lift(); } if (!open) return lift(); busy = true; const me = alive, i = (now + k + n) % n, got = ready(i); open = false; tell.classList.remove('in'); tell.innerHTML = ''; lay(0, 430, DOWN); await wait(H.S.reduce ? 60 : 400); if (me !== alive) return; ping(now + 1, .17);
      await got; await wait(H.S.reduce ? 0 : 110); if (me !== alive) return; P[now].classList.remove('on'); P[i].classList.add('on'); now = i; lift(); busy = false; ready((now + 1) % n);
    };
    T.onpointerdown = e => { if (d || e.button) return; d = { id: e.pointerId, x: e.clientX, y: e.clientY, t: e.timeStamp, done: 0, v: 0, ly: e.clientY, lt: e.timeStamp }; T.setPointerCapture(e.pointerId); };
    T.onpointermove = e => {
      if (!d || e.pointerId !== d.id || d.done) return; const X = e.clientX - d.x, Y = e.clientY - d.y; d.v = (e.clientY - d.ly) / Math.max(1, e.timeStamp - d.lt); d.ly = e.clientY; d.lt = e.timeStamp;
      if (open || busy) { if (Math.abs(X) > 26 && Math.abs(X) > Math.abs(Y)) { d.done = 1; next(X > 0 ? 1 : -1); } } else if (near) lay(Y < 0 ? Y : Y * .12, 0);
    };
    T.onpointerup = T.onpointercancel = e => { if (!d || e.pointerId !== d.id) return; const q = d, tap = e.type === 'pointerup' && !q.done && Math.hypot(e.clientX - q.x, e.clientY - q.y) < 10; d = null; if (q.done) return; if (tap) next(1); else if (near && !open && !busy) { if (y < -box.h * .30 || q.v < -.45) lift(); else lay(0, 260, UP); } };
    go.onclick = () => next(1); el.addEventListener('keydown', e => { const k = { ArrowLeft: 1, ArrowRight: -1 }[e.key]; if (!k) return; e.preventDefault(); e.stopPropagation(); if (!e.repeat) next(k); });
    const fit = () => { const wide = innerWidth / innerHeight > .8, q = map([0, 0, 1, 1]), w = wide ? q.h * 16 / 9 : q.w, x = q.x + (q.w - w) / 2, a = wide ? r.at.wide : r.at.tall; T.style.cssText = `left:${x}px;top:${q.y}px;width:${w}px;height:${q.h}px`; box = { x: a[0] * w, y: q.y + a[1] * q.h, w: (a[2] - a[0]) * w, h: (a[3] - a[1]) * q.h }; B.style.left = box.x + 'px'; B.style.top = a[1] * q.h + 'px'; B.style.width = box.w + 'px'; B.style.height = box.h + 'px'; lay(open ? top() : 0, 0); };
    el._fit = fit; el._in = () => { alive++; busy = false; fit(); ready(1); }; el._out = () => { alive++; busy = false; }; const home = () => { alive++; busy = near = open = false; el.classList.remove('near', 'open'); tell.innerHTML = ''; go.textContent = r.lift; setTimeout(() => { if (!near) lay(0, 0); }, 500); }; el._back = () => { if (!near) return false; home(); return true; }; fit();
  };

  /* where a point of the picture lands on the glass. the same arithmetic as the cover shader */
  /* without 3D the picture is laid by the page itself (plain). it stands exactly where the shader would have put it, so everything that lies on it lies right */
  const FLAT = () => document.documentElement.classList.contains('flat'); let here = -1;
  function geo() {
    const g = document.getElementById('hall'), w = g && g.clientWidth || innerWidth, h = g && g.clientHeight || innerHeight; if (!FLAT()) return { w, h, k: H.fitOf(), up: H.panOf() };
    const r = here >= 0 && C.doors[here].room || {}, a = w / h * 16 / 9, k = Math.max(1, r.wide ? a / 3.1605 : a), up = k > 1 ? Math.max(-.5 + .5 / k, Math.min(.5 - .5 / k, .5 - (r.eye || .5))) : 0; return { w, h, k, up, r, wide: a > 1 && !!r.wide };
  }
  function plain(i, dim) {
    if (i !== undefined) here = i; if (!FLAT() || here < 0) return; const g = geo(), ph = g.h * g.k * 1.035, pw = ph * (g.wide ? 16 / 9 : 9 / 16), b = document.body.style;
    b.setProperty('--w', `url("${new URL(window.HallFresh.at(g.wide ? g.r.wide : g.r.v), document.baseURI).href}")`); b.setProperty('--ws', `${pw}px ${ph}px`); b.setProperty('--wp', `${(g.w - pw) / 2}px ${(g.h - ph) / 2 + g.up * ph}px`); if (dim !== undefined) b.setProperty('--wd', 1 - dim);
  }
  function map(q) {
    const g = geo(), ph = g.h * g.k * 1.035, pw = ph * 9 / 16;
    return { x: g.w / 2 + (q[0] - .5) * pw, y: g.h / 2 + (q[1] - .5 + g.up) * ph, w: (q[2] - q[0]) * pw, h: (q[3] - q[1]) * ph };
  }
  /* lights that sit on things in the picture */
  function pin(B, at) { B.forEach((b, i) => { const m = map([at[i][0], at[i][1], at[i][0], at[i][1]]), pad = 30; b.style.left = Math.max(pad, Math.min(innerWidth - pad, m.x)) + 'px'; b.style.top = m.y + 'px'; }); }
  const made = [];
  /* built while she still stands before the door, so that nothing has to be built when she comes in */
  function make(i, box) {
    if (!made[i]) { const r = T[i], el = document.createElement('section'); el.className = 'room k-' + r.kind; el.id = 'room' + i; el.tabIndex = -1; el.setAttribute('aria-label', C.doors[i].name); el.style.setProperty('--c', C.doors[i].color); kinds[r.kind](r, el); box.appendChild(el); made[i] = el; el.hidden = true; }
    return made[i];
  }
  function open(i, box) {
    make(i, box); plain(i);
    made.forEach((e, k) => { if (e && k !== i) { e.classList.remove('on'); e.hidden = true; } });
    const el = made[i]; el.hidden = false; void el.offsetWidth; el.classList.add('on'); if (el._in) el._in(); return el;
  }
  function close(i) { const el = made[i]; if (!el) return; el.classList.remove('on'); if (el._out) el._out(); setTimeout(() => { if (!el.classList.contains('on')) el.hidden = true; }, 320); }
  addEventListener('resize', () => { H.size(); plain(); made.forEach(e => e && e.classList.contains('on') && e._fit && e._fit()); });
  /* and whenever the picture itself changes its size, for any reason: what lies on it goes with it */
  { const g = document.getElementById('hall'); if (g && window.ResizeObserver) new ResizeObserver(() => { H.size(); made.forEach(e => e && e.classList.contains('on') && e._fit && e._fit()); }).observe(g); }
  return { open, make, close, map, plain, guests, get: i => made[i] };
})();

/* עולם המראות · hall12 · spell.js · v4
   The finger is a wand. A touch throws sparks and wakes five small lights that circle the finger. A stroke leaves two threads of light
   that wind around each other, and star dust that the wind takes. When a finger that rested lets go, twelve lights leave it, and every
   one flies home, to its own door. (Ziv, 24.12.2026: no magic circle. Too childish.) It is drawn above everything, and only while something of it is alive. */
'use strict';
window.HallSpell = (() => {
  const C = window.HALL, D = document, TAU = Math.PI * 2, rnd = (a, b) => a + (b - a) * Math.random(), clamp = (v, a, b) => v < a ? a : v > b ? b : v, out = t => 1 - Math.pow(1 - t, 3), soft = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  const GOLD = '#FFC95E', WARM = '#FFE9BE', DOORS = C.doors.map(d => d.color), N = DOORS.length, LIFE = 900, REST = .5, MAX = 540;
  let cv, g, W = 1, H = 1, R = 1, raf = 0, last = 0, calm = () => false, tone = () => GOLD, wind = () => 0, feel = () => { }, homes = () => null, home = () => { }, few = () => false, stage = () => false, G = false; const lean = () => few() && !stage();
  const dust = [], rings = [], fly = [], fingers = new Map();

  /* ---------- the pictures of light, painted once: a grain, a glow and a star in every colour, and the shade that lets them shine on white marble ---------- */
  const rgb = c => [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16)), sprites = {};
  const mix = (c, k) => rgb(c).map(v => Math.round(v + (255 - v) * k)).join(','), deep = c => (c === WARM ? [250, 186, 84] : rgb(c).map(v => Math.round(v * v / 255 * .42 + v * .55))).join(',');
  function paint(kind, c) {
    const key = kind + c; if (sprites[key]) return sprites[key]; const s = D.createElement('canvas'), Z = kind === 'star' ? 128 : kind === 'bit' ? 32 : 96, q = Z / 2; s.width = s.height = Z; const x = s.getContext('2d'); let r = x.createRadialGradient(q, q, 0, q, q, q); const st = (p, col, a) => r.addColorStop(p, `rgba(${col},${a})`);
    if (kind === 'shade') { st(0, '14,8,34', 1); st(.35, '14,8,34', .62); st(.7, '14,8,34', .16); st(1, '14,8,34', 0); x.fillStyle = r; x.fillRect(0, 0, Z, Z); }
    else if (kind === 'bit') { st(0, '255,255,255', 1); st(.24, mix(c, .86), 1); st(.40, mix(c, .20), 1); st(.60, deep(c), .72); st(.82, deep(c), .18); st(1, deep(c), 0); x.fillStyle = r; x.fillRect(0, 0, Z, Z); }
    else if (kind === 'glow') { st(0, mix(c, .92), 1); st(.10, mix(c, .60), .92); st(.24, mix(c, .06), .58); st(.46, deep(c), .24); st(.74, deep(c), .06); st(1, deep(c), 0); x.fillStyle = r; x.fillRect(0, 0, Z, Z); }
    else {
      st(0, mix(c, .95), 1); st(.07, mix(c, .55), .75); st(.18, deep(c), .34); st(.42, deep(c), .08); st(1, deep(c), 0); x.fillStyle = r; x.fillRect(0, 0, Z, Z); x.translate(q, q);
      for (let k = 0; k < 2; k++) { r = x.createLinearGradient(-q, 0, q, 0); st(0, deep(c), 0); st(.22, deep(c), .75); st(.40, mix(c, .45), 1); st(.5, '255,255,255', 1); st(.60, mix(c, .45), 1); st(.78, deep(c), .75); st(1, deep(c), 0); x.fillStyle = r; x.beginPath(); x.moveTo(-q, 0); x.quadraticCurveTo(0, -.8, 0, -4.2); x.quadraticCurveTo(0, -.8, q, 0); x.quadraticCurveTo(0, .8, 0, 4.2); x.quadraticCurveTo(0, .8, -q, 0); x.fill(); x.rotate(Math.PI / 2); }
    }
    return sprites[key] = s;
  }
  const put = (kind, c, x, y, z, a, rot) => {
    if (a < .01) return; if (a > 1) a = 1;
    if (G) { if (Q.n >= Q.max) return; const o = Q.n++ * 7, B = Q.b; B[o] = x; B[o + 1] = y; B[o + 2] = z; B[o + 3] = rot || 0; B[o + 4] = kind === 'shade' ? ALL.length : ALL.indexOf(c); B[o + 5] = kind === 'star' ? 1 : kind === 'bit' ? 2 : 0; B[o + 6] = a; return; }
    g.globalAlpha = a; if (rot) { g.save(); g.translate(x, y); g.rotate(rot); g.drawImage(paint(kind, c), -z / 2, -z / 2, z, z); g.restore(); } else g.drawImage(paint(kind, c), x - z / 2, y - z / 2, z, z);
  };

  /* ---------- in the hall itself the light of the finger is drawn by the card, in the same picture as the hall: a thousand sparks weigh nothing there.
     above the menu and inside the worlds, where there are words over the picture, it is drawn on a sheet of its own ---------- */
  const ALL = [GOLD, WARM, ...DOORS], CELL = 96, Q = { n: 0, max: 900, b: new Float32Array(900 * 7) }, L3 = { n: 0, max: 9000, b: new Float32Array(9000 * 8), parts: [] }; let card = null;
  const QV = `in vec2 aP;in vec4 aI;in vec3 aJ;uniform vec2 uS,uC;out vec2 vT;out vec2 vA;void main(){vec2 q=aP*aI.z;float s=sin(aI.w),c=cos(aI.w);q=vec2(q.x*c-q.y*s,q.x*s+q.y*c);vec2 p=(aI.xy+q)/uS*2.-1.;gl_Position=vec4(p.x,-p.y,0.,1.);vT=(aJ.xy+aP+.5)*uC;vA=vec2(aJ.z,aJ.x>13.5?1.:aJ.y<.5?.42:aJ.y<1.5?.66:.90);}`;
  const QF = `in vec2 vT;in vec2 vA;out vec4 o;uniform sampler2D uT;void main(){vec4 t=texture(uT,vT);o=vec4(t.rgb*vA.x,t.a*vA.x*vA.y);}`;
  const WV = `in vec4 aP;in vec4 aC;uniform vec2 uS;out vec2 vD;out vec4 vC;void main(){vec2 p=aP.xy/uS*2.-1.;gl_Position=vec4(p.x,-p.y,0.,1.);vD=aP.zw;vC=aC;}`;
  const WF = `in vec2 vD;in vec4 vC;out vec4 o;void main(){float d=abs(vD.x)*vD.y,a=vC.a;vec3 dp=vC.rgb*(vC.rgb*.42+.55);if(vD.y>10.){float h=exp(-d*d*.026)*a*a*.95;o=vec4(dp*h,h*.72);return;}float k=smoothstep(1.8,.3,d)*min(1.,a*1.3),h=exp(-d*d*.10)*a*(.35+.60*a);o=vec4(mix(vC.rgb,vec3(1.),.72)*k+dp*h,min(1.,k*.85+h*.70));}`;
  function light(gl, w, h) {
    if (!G || !(Q.n || L3.n)) return;
    if (!card || card.gl !== gl) {
      const c = D.createElement('canvas'); c.width = CELL * (ALL.length + 1); c.height = CELL * 3; const x = c.getContext('2d'); ALL.forEach((k, i) => ['glow', 'star', 'bit'].forEach((q, r) => x.drawImage(paint(q, k), i * CELL, r * CELL, CELL, CELL))); x.drawImage(paint('shade', GOLD), ALL.length * CELL, 0, CELL, CELL);
      const t = gl.createTexture(); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, t); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, c); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false); gl.generateMipmap(gl.TEXTURE_2D); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
      const q = GLX.prog(gl, QV, QF, 'sparks'), r = GLX.prog(gl, WV, WF, 'threads'), at = (p, n, size, stride, off, div) => { const k = gl.getAttribLocation(p.p, n); gl.enableVertexAttribArray(k); gl.vertexAttribPointer(k, size, gl.FLOAT, false, stride, off); if (div) gl.vertexAttribDivisor(k, 1); }, buf = d => { const b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, d, typeof d === 'number' ? gl.DYNAMIC_DRAW : gl.STATIC_DRAW); return b; };
      const va = gl.createVertexArray(); gl.bindVertexArray(va); buf(new Float32Array([-.5, -.5, .5, -.5, -.5, .5, .5, .5])); at(q, 'aP', 2, 8, 0); const vb = buf(Q.b.byteLength); at(q, 'aI', 4, 28, 0, 1); at(q, 'aJ', 3, 28, 16, 1);
      const wa = gl.createVertexArray(); gl.bindVertexArray(wa); const wb = buf(L3.b.byteLength); at(r, 'aP', 4, 32, 0); at(r, 'aC', 4, 32, 16); gl.bindVertexArray(null); card = { gl, t, q, r, va, vb, wa, wb };
    }
    gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, card.t);
    const sparks = (a, n) => { if (n <= 0) return; gl.useProgram(card.q.p); gl.uniform2f(card.q.u.uS, w, h); gl.uniform2f(card.q.u.uC, 1 / (ALL.length + 1), 1 / 3); gl.uniform1i(card.q.u.uT, 0); gl.bindVertexArray(card.va); gl.bindBuffer(gl.ARRAY_BUFFER, card.vb); gl.bufferSubData(gl.ARRAY_BUFFER, 0, Q.b, a * 7, n * 7); gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, n); };
    sparks(0, Q.dark); if (L3.n) { gl.useProgram(card.r.p); gl.uniform2f(card.r.u.uS, w, h); gl.bindVertexArray(card.wa); gl.bindBuffer(gl.ARRAY_BUFFER, card.wb); gl.bufferSubData(gl.ARRAY_BUFFER, 0, L3.b, 0, L3.n * 8); for (const [a, n] of L3.parts) gl.drawArrays(gl.TRIANGLE_STRIP, a, n); } sparks(Q.dark, Q.n - Q.dark); gl.bindVertexArray(null);
  }
  /* a thread of light: a ribbon that follows the way of the finger, round in its bends */
  function ribbon(S, m, c, wide) {
    const n = S.length, a = L3.n, col = rgb(c).map(v => v / 255), P = i => [S[i][0] + S[i][2] * m, S[i][1] + S[i][3] * m, S[i][4]]; if (n < 3) return; let px = 0, py = 0, has = 0;
    const dot = (x, y, k, dx, dy) => { if (L3.n + 2 > L3.max) return; const l = Math.hypot(dx, dy) || 1, nx = -dy / l, ny = dx / l, w = wide / 2; for (const q of [-1, 1]) { const o = L3.n++ * 8, B = L3.b; B[o] = x + nx * w * q; B[o + 1] = y + ny * w * q; B[o + 2] = q; B[o + 3] = w; B[o + 4] = col[0]; B[o + 5] = col[1]; B[o + 6] = col[2]; B[o + 7] = Math.max(0, k); } };
    for (let i = 1; i < n - 1; i++) { const p = P(i - 1), q = P(i), r = P(i + 1), ax = (p[0] + q[0]) / 2, ay = (p[1] + q[1]) / 2, bx = (q[0] + r[0]) / 2, by = (q[1] + r[1]) / 2, len = Math.hypot(bx - ax, by - ay), N1 = Math.max(1, Math.min(7, Math.ceil(len / 7))); for (let j = 0; j < N1; j++) { const t = j / N1, u = 1 - t; dot(u * u * ax + 2 * u * t * q[0] + t * t * bx, u * u * ay + 2 * u * t * q[1] + t * t * by, p[2] * u * .5 + q[2] * .5 + r[2] * t * .5, 2 * (u * (q[0] - ax) + t * (bx - q[0])), 2 * (u * (q[1] - ay) + t * (by - q[1]))); } }
    if (L3.n - a > 3) L3.parts.push([a, L3.n - a]);
  }
  const pick = () => { const r = Math.random(); return r < .42 ? GOLD : r < .60 ? WARM : r < .84 ? tone() : DOORS[Math.floor(Math.random() * N)]; };

  function spark(x, y, vx, vy, o) {
    if (dust.length >= MAX) dust.shift(); o = o || {}; const r = Math.random(), k = o.k || (r < .66 ? 'bit' : r < .84 ? 'glow' : 'star');
    dust.push({ x, y, vx, vy, k, t: 0, l: o.l || (k === 'bit' ? rnd(1.1, 2.8) : rnd(.8, 1.7)), s: (k === 'bit' ? rnd(6, 12.5) : k === 'glow' ? rnd(18, 38) : rnd(26, 62)) * (o.s || 1), c: o.c || pick(), a: rnd(-.5, .5), w: rnd(-.7, .7), f: rnd(7, 18), p: rnd(0, TAU), g: o.g === undefined ? rnd(24, 90) : o.g });
  }
  function burst(x, y, n, v, o) { for (let i = 0; i < n; i++) { const a = rnd(0, TAU), s = v * (.2 + .8 * Math.random()); spark(x + Math.cos(a) * 6, y + Math.sin(a) * 6, Math.cos(a) * s, Math.sin(a) * s - 30, o); } }

  /* ---------- the finger ---------- */
  function down(id, x, y) {
    const now = performance.now(); fingers.set(id, { x, y, vx: 0, vy: 0, tm: now, way: [{ x, y, t: now, s: 0 }], in: 0, a: rnd(0, TAU), rest: 0, on: 1, em: 0 }); feel(x, y, 1);
    if (calm()) return wake();
    burst(x, y, lean() ? 9 : 34, lean() ? 220 : 380); for (let i = 0; i < (lean() ? 1 : 4); i++) { const a = i * TAU / 4 + .5; spark(x + Math.cos(a) * 30, y + Math.sin(a) * 30, Math.cos(a) * 120, Math.sin(a) * 120 - 20, { k: 'star', l: rnd(.5, .9), s: 1.2 }); } wake();
  }
  function move(id, x, y) {
    const f = fingers.get(id); if (!f || !f.on) return; const now = performance.now(), dt = Math.max(4, now - f.tm) / 1000, dx = x - f.x, dy = y - f.y, l = Math.hypot(dx, dy); if (l < .5) return;
    f.vx += (dx / dt - f.vx) * .35; f.vy += (dy / dt - f.vy) * .35; f.tm = now; if (l > 2.2) f.rest = 0; feel(x, y, 1);
    if (!calm()) {
      f.em += l / (lean() ? 9 : 3.4); const n = Math.min(18, Math.floor(f.em)); f.em = Math.min(1, f.em - n); for (let i = 0; i < n; i++) { const u = (i + Math.random()) / n, a = rnd(0, TAU), s = rnd(6, 74); spark(f.x + dx * u + rnd(-5, 5), f.y + dy * u + rnd(-5, 5), f.vx * .10 + Math.cos(a) * s, f.vy * .10 + Math.sin(a) * s - 14); }
      const p = f.way[f.way.length - 1]; if (!p || Math.hypot(x - p.x, y - p.y) > 5) { f.way.push({ x, y, t: now, s: p ? p.s + Math.hypot(x - p.x, y - p.y) : 0 }); if (f.way.length > 110) f.way.shift(); }
    }
    f.x = x; f.y = y; wake();
  }
  function up(id) {
    const f = fingers.get(id); if (!f || !f.on) return; f.on = 0; feel(f.x, f.y, 0); if (calm()) { fingers.delete(id); return; }
    if (f.rest > REST) {                                    /* twelve lights leave the finger and fly home */
      const at = homes(); for (let i = 0; i < N; i++) { const a = f.a + i / N * TAU, c = Math.cos(a), s = Math.sin(a), x = f.x + c * 10, y = f.y + s * 10; fly.push({ i, x0: x, y0: y, x, y, x1: x + (c - s * .9) * 210, y1: y + (s + c * .9) * 210, x2: x + (c - s * .5) * W * .5, y2: y + (s + c * .5) * W * .5, go: !!at, t: -i * .024, l: rnd(.9, 1.2), e: 0 }); }
      burst(f.x, f.y, 30, 300);
    } else burst(f.x, f.y, 10, 170);
    wake();
  }

  /* ---------- one frame ---------- */
  function wake() { if (raf || !g) return; G = !calm() && !!stage(); if (!G) cv.style.display = 'block'; last = performance.now(); raf = requestAnimationFrame(frame); }
  function circle(x, y, r) { g.beginPath(); g.arc(x, y, Math.max(0, r), 0, TAU); g.stroke(); }
  /* two threads that wind around the way of the finger, and open as they grow old */
  function threads(f, now) {
    const p = f.way, n = p.length; if (n < 3) return; if (!G) { g.lineCap = g.lineJoin = 'round'; g.globalAlpha = 1; } const col = tone(), S = [];
    for (let i = 0; i < n; i++) { const a = p[Math.max(0, i - 1)], b = p[Math.min(n - 1, i + 1)], dx = b.x - a.x, dy = b.y - a.y, l = Math.hypot(dx, dy) || 1, u = clamp((now - p[i].t) / LIFE, 0, 1), w = Math.sin(p[i].s * .048 - now * .005) * (2 + 15 * Math.sqrt(u)); S.push([p[i].x, p[i].y, -dy / l * w, dx / l * w, 1 - u]); }
    if (G) { ribbon(S, 0, col, 44); ribbon(S, 1, GOLD, 19); ribbon(S, -1, col === GOLD ? WARM : col, 19); return; }
    const strand = (m, c, wide, core) => { if (!core && lean()) return; for (let i = 1; i < n - 1; i++) { const q = S[i - 1], o = S[i], z = S[i + 1], k = o[4]; if (k <= .02) continue; const x = o[0] + o[2] * m, y = o[1] + o[3] * m; g.strokeStyle = core ? `rgba(${mix(c, .72)},${Math.min(1, k * 1.25)})` : `rgba(${deep(c)},${k * .34})`; g.lineWidth = wide * (core ? .35 + .65 * k : k); g.beginPath(); g.moveTo((q[0] + q[2] * m + x) / 2, (q[1] + q[3] * m + y) / 2); g.quadraticCurveTo(x, y, (z[0] + z[2] * m + x) / 2, (z[1] + z[3] * m + y) / 2); g.stroke(); } };
    strand(0, col, 22, 0); strand(1, GOLD, 9, 0); strand(-1, col, 9, 0); strand(1, GOLD, 2.4, 1); strand(-1, col === GOLD ? WARM : col, 2.4, 1);
  }
  function frame(now) {
    raf = 0; const dt = Math.min(.04, (now - last) / 1000); last = now; const w = wind(), quiet = calm(), was = G; G = !quiet && !!stage(); Q.n = L3.n = 0; L3.parts.length = 0; if (!G || !was) { if (G) { g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, cv.width, cv.height); cv.style.display = 'none'; } else { if (was) cv.style.display = 'block'; g.setTransform(R, 0, 0, R, 0, 0); g.globalCompositeOperation = 'source-over'; g.globalAlpha = 1; g.clearRect(0, 0, W, H); } }
    /* a little shade under the light, so that it shines on white marble too */
    if (!quiet) for (const f of fingers.values()) { f.in = clamp(f.in + (f.on ? dt / .16 : -dt / .30), 0, 1); put('shade', GOLD, f.x, f.y, 250, .34 * f.in); let s = -99; for (const p of f.way) if (p.s - s > 26) { s = p.s; put('shade', GOLD, p.x, p.y, 96, .20 * (1 - (now - p.t) / LIFE)); } }
    Q.dark = Q.n; if (!G) g.globalCompositeOperation = 'lighter';
    for (const [id, f] of fingers) {
      while (f.way.length && now - f.way[0].t > LIFE) f.way.shift(); if (!quiet) threads(f, now);
      if (f.on) {
        f.rest += dt; f.vx *= .86; f.vy *= .86; f.a += dt * .55;
        put('glow', tone(), f.x, f.y, 164 + 12 * Math.sin(now * .007), quiet ? .5 : 1); if (!quiet) { put('glow', WARM, f.x, f.y, 74, 1); put('star', tone(), f.x, f.y, 96 + 22 * Math.sin(now * .011), .9); }
        /* five small lights circle the finger */
        if (!quiet) for (let i = 0; i < 5; i++) { const e = out(f.in), a = now * .0052 + i / 5 * TAU, r = 50 + 6 * Math.sin(now * .004 + i * 2.4), c = i % 2 ? GOLD : i ? tone() : WARM; for (let q = 5; q >= 0; q--) { const b = a - q * .13; put('glow', c, f.x + Math.cos(b) * r, f.y + Math.sin(b) * r * .92, 26 * (1 - q * .13), e * (1 - q * .165)); } if (Math.random() < dt * 9) spark(f.x + Math.cos(a) * r, f.y + Math.sin(a) * r, -Math.sin(a) * 60, Math.cos(a) * 60, { k: 'bit', l: rnd(.4, 1) }); }
      } else if (!f.way.length && f.in <= 0) fingers.delete(id);
    }
    for (let i = rings.length - 1; i >= 0; i--) {
      const q = rings[i]; q.t += dt; if (q.t < 0) continue; const u = q.t / q.l; if (u >= 1) { rings.splice(i, 1); continue; } const e = out(u), r = 6 + (q.r - 6) * e, a = (1 - u) * (1 - u); g.globalAlpha = 1;
      g.strokeStyle = `rgba(${deep(q.c)},${.60 * a})`; g.lineWidth = 18 * (1 - u) + .4; circle(q.x, q.y, r); g.strokeStyle = `rgba(${mix(q.c, .75)},${Math.min(1, 1.4 * a)})`; g.lineWidth = 2.6; circle(q.x, q.y, r);
    }
    /* the lights that fly home */
    if (fly.length) {
      const at = homes(); for (let i = fly.length - 1; i >= 0; i--) {
        const q = fly[i]; q.t += dt; if (q.t < 0) continue; const u = q.t / q.l, h = q.go && at && at[q.i]; if (h) { q.x2 = h.x; q.y2 = h.y; }
        if (u >= 1) { if (h && h.on) { burst(q.x2, q.y2, 20, 230, { c: DOORS[q.i] }); home(q.i); } fly.splice(i, 1); continue; }
        const e = soft(u) * .55 + u * .45, k = 1 - e; q.x = k * k * q.x0 + 2 * k * e * q.x1 + e * e * q.x2; q.y = k * k * q.y0 + 2 * k * e * q.y1 + e * e * q.y2; const fade = h ? 1 : Math.min(1, (1 - u) * 2.4);
        q.e += dt; while (q.e > .011) { q.e -= .011; spark(q.x + rnd(-4, 4), q.y + rnd(-4, 4), rnd(-26, 26), rnd(-26, 26), { c: DOORS[q.i], l: rnd(.25, .75), g: 40, k: Math.random() < .7 ? 'bit' : 'glow', s: .9 }); }
        put('glow', DOORS[q.i], q.x, q.y, 58, fade); put('star', DOORS[q.i], q.x, q.y, 58, fade);
      }
    }
    for (let i = dust.length - 1; i >= 0; i--) {
      const p = dust[i]; p.t += dt; const u = p.t / p.l; if (u >= 1) { dust.splice(i, 1); continue; } const dr = Math.pow(.075, dt); p.vx *= dr; p.vy *= dr; p.vy += p.g * dt;
      p.vx += (Math.sin(p.y * .021 + now * .0021 + p.p) * 95 + w * 520) * dt; p.vy += Math.cos(p.x * .019 - now * .0017 + p.p) * 70 * dt; p.x += p.vx * dt; p.y += p.vy * dt;
      const fade = Math.min(1, u * 9) * Math.pow(1 - u, .6);
      if (p.k === 'star') { const z = p.s * (.25 + .75 * Math.sin(Math.min(1, u * 1.1) * Math.PI)); p.a += p.w * dt; put('star', p.c, p.x, p.y, z, fade * 1.2, p.a); }
      else put(p.k, p.c, p.x, p.y, p.s * (.55 + .45 * (1 - u)), fade * (p.k === 'bit' ? .55 + .45 * Math.sin(p.t * p.f + p.p) : .7));
    }
    g.globalAlpha = 1; if (fingers.size || dust.length || rings.length || fly.length) raf = requestAnimationFrame(frame); else { Q.n = Q.dark = L3.n = 0; L3.parts.length = 0; g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, cv.width, cv.height); cv.style.display = 'none'; }
  }
  function size() { W = innerWidth; H = innerHeight; R = few() ? Math.min(.75, 960 / W) : Math.min(1.6, window.devicePixelRatio || 1); cv.width = Math.round(W * R); cv.height = Math.round(H * R); }

  function init(o) {
    cv = D.createElement('canvas'); cv.id = 'spell'; cv.setAttribute('aria-hidden', 'true'); D.body.appendChild(cv); g = cv.getContext('2d'); if (!g) return; calm = o.calm; tone = o.tone; wind = o.wind; feel = o.feel; homes = o.homes || homes; home = o.home || home; few = o.few || few; stage = o.stage || stage; size(); addEventListener('resize', size);
    const all = [GOLD, WARM, ...DOORS], ks = ['bit', 'glow', 'star']; let n = 0; const next = () => { for (let i = 0; i < 6 && n < all.length * 3; i++, n++) paint(ks[n % 3], all[Math.floor(n / 3)]); if (n < all.length * 3) setTimeout(next, 30); }; paint('shade', GOLD); next();
    const q = { passive: true, capture: true }, each = f => e => { for (const t of e.changedTouches) f(t.identifier, t.clientX, t.clientY); };
    addEventListener('touchstart', each(down), q); addEventListener('touchmove', each(move), q); addEventListener('touchend', each(up), q); addEventListener('touchcancel', each(up), q);
    addEventListener('pointerdown', e => { if (e.pointerType !== 'touch' && !e.button) down('m', e.clientX, e.clientY); }, q); addEventListener('pointermove', e => { if (e.pointerType !== 'touch' && fingers.has('m')) (e.getCoalescedEvents ? e.getCoalescedEvents() : [e]).forEach(k => move('m', k.clientX, k.clientY)); }, q);
    const end = e => { if (e.pointerType !== 'touch') up('m'); }; addEventListener('pointerup', end, q); addEventListener('pointercancel', end, q); addEventListener('blur', () => [...fingers.keys()].forEach(up));
  }
  return { init, down, move, up, size, light, fingers, dust, fly };
})();

/* עולם המראות · hall12 · hud.js · v1
   What floats over the hall, as the things of a museum: enamel medallions in gold, engraved signs, and a menu that is the façade of the palace itself.
   The jewel of the menu is the hall in small: twelve stones on a ring, each cut from the stone of its door. it turns with whoever stands inside, and the door in front is on top.
   (films/jewels.py sculpts them, films/hud.py packs them, films/arches.py cuts the façade) */
'use strict';
window.HallHud = (() => {
  const C = window.HALL, H = window.Hall, S = H.S, D = document, N = H.N, LIVE = H.LIVE, TAU = Math.PI * 2, SECT = H.SECT, V = window.HALL_V || {}, K = C.hud || {}, $ = s => D.querySelector(s), two = i => String(i).padStart(2, '0');
  const path = k => `media/hud/${k}.webp`, has = k => !!V[path(k)], at = k => window.HallFresh.at(path(k)), wrap = a => { a %= TAU; return a > Math.PI ? a - TAU : a < -Math.PI ? a + TAU : a; }, soft = t => t * t * (3 - 2 * t);
  const W = { title: 3.7, menu: 2.6, close: 2.6, back: 2.6, skip: 2.6, enter: 3 }, TEXT = { menu: C.ui.menu, close: C.ui.close, back: C.ui.back, skip: C.ui.skip };
  /* a sign: the sculpted one when it was cut for this very name, and otherwise the same sign set in type */
  const sign = (k, text, w, now) => has('p_' + k) ? `<span class="pl" style="--w:${w}"><img ${now ? 'src="' + at('p_' + k) + '"' : 'data-m="p_' + k + '"'} alt="" decoding="async"></span>` : `<span class="pl set" style="--w:${w}"><b>${text}</b></span>`;
  /* a line of the hint breaks between two sentences, never inside one */
  ['hint', 'hintMouse'].forEach(k => { if (C.ui[k]) C.ui[k] = C.ui[k].replace(/([^.!?]) (?=\S)/g, '$1\u00a0'); });
  const door = i => sign((K.doors || [])[i] === C.doors[i].name ? 'n' + two(i) : '-', C.doors[i].name, 4.4, true);

  /* ---------- what waits in the page gets its picture ---------- */
  D.querySelectorAll('#hud [data-p]').forEach(e => { const k = e.dataset.p; e.innerHTML = sign(k, TEXT[k], W[k]) + (k === 'menu' ? sign('close', TEXT.close, W.close) : ''); });
  const hang = r => r.querySelectorAll('img[data-m]').forEach(m => { m.src = at(m.dataset.m); m.removeAttribute('data-m'); });
  /* the interface comes after the hall itself has arrived, and the façade after the interface: nobody waits for a button at the entrance */
  const get = k => new Promise(r => { const m = new Image(); m.onload = m.onerror = () => r(m); m.decoding = 'async'; if ('fetchPriority' in m) m.fetchPriority = 'low'; m.src = at(k); });
  let got = null, all = null;
  const load = () => got || (got = Promise.all([jewels(), ...D.querySelectorAll('#hud img[data-m]')].map(m => m instanceof Element ? get(m.dataset.m) : m)).then(() => { hang($('#hud')); return Promise.all(LIVE.map(i => has('p_n' + two(i)) && get('p_n' + two(i)))); }));
  const rest = () => all || (all = (got || Promise.resolve()).then(() => { hang($('#star')); return get('col'); }));

  /* ---------- the jewel of the menu ---------- */
  const b = $('#bMenu'), cv = b.querySelector('canvas'), g = cv.getContext('2d'), M = {}, OUT = 1.24, RING = .665, GEM = .318;
  let px = 0, was = 99, wasK = -1, k = 0, k1 = 0, t0 = 0, k0 = 0, raf = 0;                 /* k: 0 the ring is full and the door is lit, 1 the stones are away and the cross stands in the middle */
  const jewels = () => Promise.all(['menu', 'menux', ...LIVE.map(i => 'g' + two(i))].map(n => get(n).then(m => { M[n] = m; }))).then(() => { M.ok = 1; size(); });
  function size() { const w = b.clientWidth; if (!w) return; const p = Math.min(Math.round(w * OUT * Math.min(devicePixelRatio || 1, 3)), 340); if (p !== px) { px = p; cv.width = cv.height = p; } was = 99; frame(); }
  /* the ring has as many seats as there are doors. it turns with the hall: the door in front is on top, and between two doors the ring goes on just as smoothly, also where a mirror stands between them */
  const STEP = TAU / LIVE.length, ringAt = y => { const p = ((y % TAU) + TAU) % TAU / SECT, n = LIVE.length; let k = n - 1; for (let j = 0; j < n; j++) if (LIVE[j] <= p + 1e-9) k = j; const a = LIVE[k], b = k === n - 1 ? LIVE[0] + N : LIVE[k + 1]; return k + ((p < a ? p + N : p) - a) / (b - a); }, seat = (i, y) => wrap((H.SLOT[i] - ringAt(y)) * STEP);
  function draw(y) {
    const c = px / 2, r = px / OUT / 2, q = r * RING, z = r * GEM * OUT, put = (n, a) => { const m = M[n]; if (a > .004 && m && m.naturalWidth) { g.globalAlpha = a; g.drawImage(m, 0, 0, px, px); } };
    g.clearRect(0, 0, px, px); g.imageSmoothingQuality = 'high'; put('menu', 1); put('menux', k); const a0 = 1 - k; if (a0 < .01) return;
    const L = []; for (const i of LIVE) { const a = seat(i, y); L.push([Math.cos(a), i, a]); } L.sort((a, b) => a[0] - b[0]);
    for (const [, i, a] of L) {
      const f = soft(Math.max(0, 1 - Math.abs(a) / (STEP * .8))), x = c + q * Math.sin(a), h = c - q * Math.cos(a), s = z * (1 + .30 * f), m = M['g' + two(i)]; if (!m || !m.naturalWidth) continue;
      if (f > .02) { const w = s * 1.15, l = g.createRadialGradient(x, h, 0, x, h, w), t = C.doors[i].color; l.addColorStop(0, t + 'b0'); l.addColorStop(.5, t + '4a'); l.addColorStop(1, t + '00'); g.globalAlpha = f * a0 * .8; g.fillStyle = l; g.fillRect(x - w, h - w, w * 2, w * 2); }
      g.globalAlpha = a0 * (.84 + .16 * f); g.drawImage(m, x - s / 2, h - s / 2, s, s);
    }
    g.globalAlpha = 1;
  }
  /* it is drawn anew only when the hall has turned */
  function frame() { if (!M.ok || !px) return; const y = S.yaw || 0; if (Math.abs(wrap(y - was)) < .0025 && k === wasK) return; was = y; wasK = k; draw(y); }
  function turn(to) { k1 = to; k0 = k; t0 = performance.now(); cancelAnimationFrame(raf); const run = n => { const p = S.reduce ? 1 : Math.min(1, (n - t0) / 260); k = k0 + (k1 - k0) * soft(p); frame(); if (p < 1) raf = requestAnimationFrame(run); }; raf = requestAnimationFrame(run); }

  /* ---------- the façade: twelve bays, and in the keystone of every arch the stone of its door ---------- */
  const bay = i => `<span class="pic">${has('a' + two(i % 12)) ? `<img data-m="a${two(i % 12)}" alt="" decoding="async">` : `<img class="old" src="${C.doors[i].awake}" alt="" decoding="async" loading="lazy">`}</span><i class="lamp"></i><i class="base"></i><img class="gem" data-m="g${two(i % 12)}" alt="" decoding="async">${door(i).replace(' src=', ' data-s=')}`;
  const spot = i => { const r = cv.getBoundingClientRect(), a = seat(i, S.yaw || 0), q = r.width / OUT / 2 * RING; return [r.left + r.width / 2 + q * Math.sin(a), r.top + r.height / 2 - q * Math.cos(a), r.width / OUT * GEM / 2]; };
  let fly = null; const land = () => { if (fly) { fly.remove(); fly = null; } D.querySelectorAll('#star .gem').forEach(m => m.classList.remove('away')); };
  function open(tiles) {
    load(); rest(); D.querySelectorAll('#star img[data-s]').forEach(m => { m.src = m.dataset.s; m.removeAttribute('data-s'); }); land(); b.setAttribute('aria-label', `סגירת ה${C.ui.menu}`); const from = LIVE.map(spot); turn(1);
    if (S.reduce || !cv.animate || !M.ok || b.hidden) return;
    /* the twelve stones leave the ring, and each of them flies to its own door */
    fly = D.createElement('div'); fly.className = 'fly'; fly.setAttribute('aria-hidden', 'true'); D.body.appendChild(fly); const mine = fly; let last = null;
    tiles.forEach((t, i) => {
      const e = t.querySelector('.gem'), r = e.getBoundingClientRect(); if (!r.width) return; e.classList.add('away'); const m = D.createElement('img'), [x, y, d] = from[i], dx = x - (r.left + r.width / 2), dy = y - (r.top + r.height / 2), s = d * OUT / r.width, o = { duration: 700, delay: 26 * i, fill: 'backwards' };
      m.src = M['g' + two(LIVE[i])].src; m.alt = ''; m.style.cssText = `left:${r.left}px;top:${r.top}px;width:${r.width}px`; mine.appendChild(m);
      m.animate([{ translate: `${dx}px 0` }, { translate: '0 0' }], Object.assign({ easing: 'cubic-bezier(.77,0,.175,1)' }, o)); last = m.animate([{ transform: `translateY(${dy}px) scale(${s})` }, { transform: 'none' }], Object.assign({ easing: 'cubic-bezier(.32,.72,0,1)' }, o));
    });
    if (last) last.finished.then(() => { if (fly === mine) land(); }).catch(() => { }); else land();
  }
  function shut() { land(); b.setAttribute('aria-label', C.ui.menu); turn(0); }
  /* the chosen arch comes a little closer, with its light on, and then one walks to it */
  const choose = (tiles, i) => { tiles.forEach((t, n) => t.classList.toggle('me', n === i)); return H.wait(S.reduce ? 0 : 170); }, clear = tiles => tiles.forEach(t => t.classList.remove('me'));

  addEventListener('resize', () => requestAnimationFrame(size));
  return { sign, door, bay, load, rest, size, frame, open, shut, choose, clear, title: t => sign(K.title === t ? 'title' : '-', t, W.title), get px() { return px; } };
})();

/* עולם המראות · hall12 · main.js · v2
   The ritual at the entrance, the four small corners, the way in and the way back. */
'use strict';
(() => {
  const C = window.HALL, H = window.Hall, A = window.HallSound, R = window.HallRooms, U = C.ui, D = document, S = H.S, N = H.N;
  const $ = s => D.querySelector(s), root = D.documentElement, store = { get(k) { try { return localStorage.getItem('hall12.' + k); } catch (e) { return null; } }, set(k, v) { try { localStorage.setItem('hall12.' + k, v); } catch (e) { } } };
  const cv = $('#hall'), entry = $('#entry'), hud = $('#hud'), rooms = $('#rooms'), star = $('#star'), cap = $('#cap'), hint = $('#hint'), live = $('#live'), bMenu = $('#bMenu'), bBack = $('#bBack'), bSnd = $('#bSnd'), bAcc = $('#bAcc'), sheet = $('#sheet');
  const pref = { motion: store.get('motion') === '1' || (store.get('motion') === null && matchMedia('(prefers-reduced-motion: reduce)').matches), captions: store.get('captions') === '1', text: store.get('text') === '1', contrast: store.get('contrast') === '1' };
  let state = 'entry', room = -1, busy = false, roomN = 0;
  const wait = H.wait, Z = window.HallBiz, HUD = window.HallHud;

  /* ---------- preferences ---------- */
  function applyPref() {
    S.reduce = pref.motion; root.classList.toggle('calm', pref.motion); root.classList.toggle('big', pref.text); root.classList.toggle('deep', pref.contrast);
    if (room >= 0) S.dim = dimOf(room);
  }
  const dimOf = i => (C.rooms[i].dim || .6) * (pref.contrast ? .6 : 1);

  /* ---------- no 3D: the same twelve rooms, straight from a list ---------- */
  function flat() {
    root.classList.add('flat'); entry.hidden = true; hud.hidden = false; state = 'star'; star.hidden = false; star.classList.add('on'); hud.classList.add('on'); show(); HUD.open(tiles); R.plain(0, .6);
    H.dive = async i => { R.plain(i, dimOf(i)); return true; };
  }

  /* ---------- the menu: the twelve stones, awake, each with its name ---------- */
  /* a touch while something is still moving is kept, and answered the moment it has arrived */
  let kept = null; const soon = f => { const first = !kept; kept = f; if (!first) return; const t0 = performance.now(), go = () => { if (busy && performance.now() - t0 < 2500) return setTimeout(go, 30); const g = kept; kept = null; if (!busy && g) g(); }; go(); };
  const tiles = H.LIVE.map((i, n) => { const d = C.doors[i], b = D.createElement('button'); b.type = 'button'; b.setAttribute('aria-label', d.name); b.innerHTML = HUD.bay(i); b.style.setProperty('--c', d.color); b.style.setProperty('--i', n); b.onclick = () => busy ? soon(() => fromStar(i)) : fromStar(i); b.onpointerenter = e => { if (e.pointerType === 'mouse') A.note(i, 0, .10); }; star.appendChild(b); return b; });

  /* ---------- history: back is always one step ---------- */
  const hash = () => { const s = location.hash.replace(/^#\/?/, ''); return s === 'menu' ? { k: 'star' } : C.slugs.includes(s) ? { k: 'room', i: C.slugs.indexOf(s) } : { k: 'hall' }; };
  function mark(h, rep) { try { history[rep ? 'replaceState' : 'pushState']({ h }, '', '#' + (h || 'hall')); } catch (e) { } }
  let depth = 0;
  const goBack = () => { if (state === 'star' && root.classList.contains('flat')) return; if (depth > 0 && history.state && history.state.h) { depth--; history.back(); } else { mark('', true); sync(); } };
  addEventListener('popstate', () => sync());
  async function sync() {
    if (state === 'entry') return; const w = hash();
    if (w.k === 'hall') { if (state === 'room') return outRoom(); if (state === 'star') return outStar(); }
    if (w.k === 'star' && state !== 'star') { if (state === 'room') await outRoom(true); return inStar(true); }
    if (w.k === 'room' && (state !== 'room' || room !== w.i)) { if (state === 'star') return fromStar(w.i, true); if (state === 'room') await outRoom(true); return inRoom(w.i); }
  }
  let fitS = null;
  function show() {
    root.dataset.state = state; bBack.hidden = state === 'hall' || state === 'entry'; bMenu.setAttribute('aria-expanded', state === 'star'); bMenu.classList.toggle('here', state === 'star'); root.toggleAttribute('data-last', state === 'room' && /^(letter|date)$/.test(HALL.rooms[room].kind)); if (state !== 'hall') shutFeast(); if (fitS && state === 'hall') requestAnimationFrame(fitS);
  }

  /* ---------- the entrance ---------- */
  /* full screen: at the first touch, and by itself whenever the phone is laid on its side */
  let wantFull = false;
  function goFull() {
    const e = D.documentElement, f = e.requestFullscreen || e.webkitRequestFullscreen; if (!f || D.fullscreenElement || D.webkitFullscreenElement || matchMedia('(display-mode: standalone)').matches) return;
    try { const p = f.call(e, { navigationUI: 'hide' }); wantFull = false; if (p && p.catch) p.catch(() => { wantFull = true; }); } catch (_) { wantFull = true; }
  }
  const lying = () => screen.orientation && screen.orientation.type ? /landscape/.test(screen.orientation.type) : innerWidth > innerHeight, coarse = matchMedia('(pointer: coarse)');
  const laid = () => { if (coarse.matches && state !== 'entry' && lying()) { wantFull = true; goFull(); } };
  if (screen.orientation && screen.orientation.addEventListener) screen.orientation.addEventListener('change', laid); addEventListener('orientationchange', laid);
  addEventListener('pointerup', () => { if (wantFull && state !== 'entry') goFull(); }, true);
  /* full screen by hand: the button in the corner. it stays away where the browser cannot (an iPhone) */
  const bFull = $('#bFull'), isFull = () => !!(D.fullscreenElement || D.webkitFullscreenElement), canFull = !!(D.fullscreenEnabled || D.webkitFullscreenEnabled); let wasFull = false;
  const paintFull = () => { const on = isFull(); bFull.classList.toggle('on', on); bFull.setAttribute('aria-label', on ? 'יציאה ממסך מלא' : 'מסך מלא'); };
  bFull.hidden = !canFull; hud.classList.toggle('fs', canFull); paintFull(); ['fullscreenchange', 'webkitfullscreenchange'].forEach(n => D.addEventListener(n, () => { paintFull(); H.size(); }));
  bFull.addEventListener('pointerdown', () => { wasFull = isFull(); }); bFull.onclick = e => { const was = e.detail ? wasFull : isFull(); if (was) { wantFull = false; if (isFull()) { const p = (D.exitFullscreen || D.webkitExitFullscreen).call(D); if (p && p.catch) p.catch(() => { }); } } else goFull(); };
  async function begin() {
    if (state !== 'entry') return; state = 'intro'; goFull(); H.unlock(); A.init(); A.mute(S.mute);
    entry.classList.add('go'); show();   /* the opening belongs to the song alone: no crystal, no wind and no notes on top of it */ setTimeout(() => { entry.hidden = true; }, 900);
    const w = hash(), quick = S.reduce || w.k !== 'hall';
    H.to('light', S, 'light', 1, quick ? 500 : 1100, H.E.soft); if (quick) { S.pose = null; H.drop('ceil'); H.drop('floor'); S.pa = 0; }
    /* a touch while the last pictures arrive also means: go on */
    const T1 = performance.now(), hurry = () => { if (performance.now() - T1 > 900) S.hurry = 1; }; addEventListener('pointerdown', hurry, true);
    await (loaded.catch ? loaded.catch(() => { }) : loaded); removeEventListener('pointerdown', hurry, true);
    setTimeout(() => A.begin(), 60);
    if (!quick) await ceremony();
    S.light = 1; H.stop('light'); H.rise(-1, 10); H.doors.forEach(d => { d.on = 0; d.front = 0; d.out = 1; H.stop('fr' + d.i, 'gl' + d.i, 'on' + d.i, 'ou' + d.i); }); S.pitch = 0; S.still = 0; S.focus = -1; S.pose = null; S.mode = 'hall'; state = 'hall'; hud.hidden = false; HUD.size(); requestAnimationFrame(() => hud.classList.add('on')); show(); setTimeout(HUD.rest, 1500);
    if (w.k !== 'hall') { mark('', true); state = 'hall'; if (w.k === 'room') { depth++; mark(C.slugs[w.i]); inRoom(w.i); } else { depth++; mark('menu'); inStar(true); } }
    else setTimeout(() => { if (state === 'hall' && !store.get('hint')) { hint.textContent = matchMedia('(pointer: fine)').matches ? U.hintMouse : U.hint; hint.classList.add('on'); } }, 5200);
  }
  /* the opening, in one movement. the filmed ceiling: a gust passes and the lamp sways. the eye comes down past the doors, each with its note.
     then the filmed floor: over the clear glass, down behind her. and from there the hall is yours */
  const RING = [[0], [1, 11], [2, 10], [3, 9], [4, 8], [5, 7], [6]];
  function ceremony() {
    return new Promise(done => {
      S.mode = 'intro'; const c = H.reels.ceil, f = H.HB.solid ? null : H.floorReel(), T0 = performance.now(); let over = false, part = 0, t1 = 0, k = 0, rang = 0, puff = 0; S.yaw = 0;
      if (!S.pose) S.pose = Object.assign({}, H.POSE.ceil);
      const now = () => performance.now(), listen = on => { const g = on ? addEventListener : removeEventListener; g('pointerdown', skip, true); g('keydown', skip, true); };
      const end = () => { if (over) return; over = true; S.tick = null; H.rise(-1); setTimeout(() => H.slabs(0), 2600); listen(false); H.stop('pose', 'pa'); S.glide = null; S.pose = null; S.yaw = S.pitch = 0; S.lk = 1; S.hold = 0; S.lampK = 1; setTimeout(() => H.to('lk', S, 'lk', 0, 1700, H.E.soft), 480); H.to('pa', S, 'pa', 0, 520, H.E.soft, () => { H.drop('ceil'); H.drop('floor'); }); done(); };
      S.bail = end; const skip = () => { if (over || part === 9) return; part = 9; S.hold = 0; H.stop('lampK'); S.lampK = 1; H.to('pa', S, 'pa', 0, 300, H.E.out); H.glide('rest', 760, H.E.inout, () => { S.pa = 0; end(); }); };
      setTimeout(() => { if (!over) { listen(true); if (S.hurry) skip(); } S.hurry = 0; }, S.hurry ? 120 : 700);
      const live = r => r && r.ok && r.v.readyState >= 2;
      if (live(c)) { S.plateR = c; S.hold = 1; H.to('pa', S, 'pa', 0, 300, H.E.soft, () => { H.runReel(c, .5, 1); H.to('pa', S, 'pa', 1, 300, H.E.soft); }); }
      S.tick = () => {
        const t = now() - T0; if (f && f.cut && S.asp > .636 && part < 3 && part !== 9) { S.plateR = S.plateR === f ? null : S.plateR; f.ok = 0; if (part === 2) return end(); }   /* turned on its side in the middle */
        if (part === 0) {                                              /* the wind */
          if (!puff && t > 220 && H.HB.solid) { puff = 1; window.HallAir.blow(1.15); }                    /* it comes a moment before it is heard, and the lamp swings on its long cables */
          if (!rang && t > 1300) { rang = 1;  }
          const up = live(c) && c.on !== 0 && t < 7000 ? c.v.currentTime > 5.2 && t > 3300 : t > (C.gala ? 600 : 2600);       /* here the filmed lamp passes its own resting place */
          if (up) { part = 1; t1 = now(); if (!H.bare()) H.slabs(0);                /* the bare stones did not arrive in time: then everything simply stands there */ S.hold = 0; H.stop('lampK'); S.lampK = 1; H.to('pa', S, 'pa', 0, 420, H.E.soft); H.glide('high', C.gala ? 4000 : 2700, C.gala ? H.E.soft : H.E.inout);   /* one long breath from the ceiling to the floor */ }
        } else if (part === 1) {                                       /* down past the doors */
          const u = now() - t1; while (k < RING.length && u > (C.gala ? 2000 : 1250) + k * 330) { RING[k].forEach(i => { H.rise(i); }); k++; }       /* the stones are bare. the animals come out of them, the one in the middle first, and then on both sides at once */
          if (u > 1300 && S.plateR !== f && live(f)) { S.plateR = f; S.pa = .003; }
          if (u >= (C.gala ? 4000 : 2700)) { part = 2; t1 = now(); if (f && S.plateR === f && f.seen) { H.runReel(f, undefined, 1); H.to('pa', S, 'pa', 1, 320, H.E.soft); } else { part = 3; H.glide('rest', C.gala ? 3000 : 3600, C.gala ? H.E.soft : H.E.inout, end); } }
        } else if (part === 2) {                                       /* over the glass */
          const u = now() - t1; if (!S.atRest) { S.atRest = 1; H.glide('rest', 5300, H.E.soft); }
          if (f.v.currentTime > (f.v.duration > 1 && f.v.duration < 99 ? f.v.duration : 6.3) - .58 || f.v.ended || u > 11000) end();
        }
      };
    });
  }

  /* ---------- in the hall ---------- */
  const door = $('#door'), nm = door.firstElementChild; let nmT = 0;   /* the engraved sign under the piece one stands before */
  function name(i) { if (+door.dataset.i === i && nm.firstChild) return door.classList.add('on'); door.classList.remove('on'); clearTimeout(nmT); nmT = setTimeout(() => { nm.innerHTML = HUD.door(i); door.setAttribute('aria-label', C.doors[i].name); door.dataset.i = i; if (state === 'hall') door.classList.add('on'); }, nm.firstChild ? 150 : 0); }
  /* the name goes with the door that passes by, without a sound. the note is heard only when the hall has come to rest before a door */
  H.cb.near = i => { if (state !== 'hall') return; if (i < 0) { clearTimeout(nmT); door.classList.remove('on'); } else name(i); };
  let calm1 = 1;   /* the first door after the opening greets without a sound of its own */
  H.cb.focus = (i, quiet) => { if (state !== 'hall' || i < 0 || quiet) return; if (H.glassy(i)) { live.textContent = U.mirror || ''; return; } live.textContent = C.doors[i].name; if (calm1) { calm1 = 0; return; } A.note(i, i * H.SECT, .20); A.play('spark', { vol: .10, th: i * H.SECT, r: 5, gap: .9 }); };
  H.cb.thin = () => window.HallSpell.size();
  H.cb.tap = i => { if (state !== 'hall' || busy) return; go(i); };
  S.dragged = () => { hint.classList.remove('on'); store.set('hint', '1'); };
  H.cb.wake = (d, loud) => { if (loud) A.level(.34, .5); if (!d.d.film) A.play('crumble', { vol: .5, th: d.th, r: 6 }); };
  H.cb.sleep = () => { if (state === 'hall') A.level(.62, 1.4); };
  H.cb.step = side => A.step(side);
  H.cb.say = d => { A.level(.20, .3); if (pref.captions || S.mute) { cap.textContent = C.says[d.i]; cap.classList.add('on'); } };
  const buzz = p => { if (navigator.vibrate) try { navigator.vibrate(p); } catch (e) { } };
  H.cb.born = d => { A.play('crumble', { vol: .55, th: d.th, r: 5, rate: 1.15 }); A.play('spark', { vol: .16, th: d.th, r: 5 }); buzz([20, 30, 35, 25, 50]); A.level(.22, .25); };
  H.cb.crack = d => { talk(false); buzz([45, 30, 55, 25, 70, 18, 90, 12, 60]); cap.classList.remove('on'); A.play('crumble', { vol: .7, th: d.th, r: 4, rate: .82 }); A.level(.10, .3); };
  H.cb.boom = d => { cap.classList.remove('on'); A.play('boom', { vol: .85, th: d.th, r: 3 }); A.play('crumble', { vol: .75, th: d.th, r: 3, rate: 1.05 }); buzz([900, 40, 260, 40, 160, 50, 90]); A.level(.06, .1); setTimeout(() => A.level(.40, 2.6), 700); };
  H.cb.frame = () => { HUD.frame(); A.look(S.yaw, 0, (S.hx || 0) * .5, (S.hz2 || 0) * .5); if (S.tick) try { S.tick(); } catch (e) { console.warn(e); S.tick = null; if (S.bail) S.bail(); } };
  const go = i => { if (state !== 'hall' || H.glassy(i)) return; depth++; mark(C.slugs[i]); inRoom(i); };
  door.onclick = () => go(+door.dataset.i || 0);

  /* the touch is answered at once: the note of that door, and a small tap in the hand */
  H.cb.touch = d => { A.note(d.i, d.th, .22); buzz(14); };
  /* "skip" stands where the name of the door stood. it wakes up only after a while, so a second touch on the name is never taken for a wish to skip */
  let talkT = 0; const talk = on => { clearTimeout(talkT); root.classList.remove('talk', 'can'); if (on) { root.classList.add('talk'); talkT = setTimeout(() => root.classList.add('can'), (S.met || 0) > 1 ? 450 : 1000); } };
  async function inRoom(i) {
    if (busy) return; busy = true; hint.classList.remove('on'); store.set('hint', '1'); room = i; state = 'walk'; show(); if (!S.reduce) talk(true); S.dim = 1; live.textContent = C.doors[i].name;
    const ok = await H.enter(i); busy = false; talk(false); if (!ok) return;
    arrive(i);
  }
  function arrive(i) {
    room = i; state = 'room'; roomN++; show(); if (S.reduce) S.dim = dimOf(i); else H.to('dim', S, 'dim', dimOf(i), 700, H.E.soft);
    if (root.classList.contains('flat')) { S.yaw = H.doors[i] ? H.doors[i].th : 0; HUD.rest && HUD.rest(); [0, 300, 1500].forEach(t => setTimeout(() => HUD.size(), t)); } const el = R.open(i, rooms); A.level(.40, 1); setTimeout(() => { if (state === 'room') el.focus({ preventScroll: true }); }, 60);
  }
  async function outRoom(quick) {
    const i = room; if (i < 0) return; busy = true; R.close(i); state = 'walk'; room = -1; show(); H.to('dim', S, 'dim', 1, 300, H.E.out); A.play('fall', { vol: .16, rate: 1.3 });
    if (root.classList.contains('flat')) { busy = false; state = 'star'; star.classList.add('on'); star.hidden = false; show(); return; }
    await H.leave(quick); busy = false; state = 'hall'; A.level(.62, 1.6); show(); if (S.focus >= 0) name(S.focus); cv.focus({ preventScroll: true });
  }
  /* ---------- the evening ----------
     a date was chosen. the lights of its world go out, and she stands again in the hall, and it is dark and quiet. then the evening comes out of the four mirrors.
     when it has filled the hall, the invitation is there, with the day written in it. the hall stays lit for as long as one is here */
  const feast = $('#feast'), Y = window.HallDay, X = U.feast || {}; let ico = '';
  const lit = () => feast.classList.contains('on'), shutFeast = () => { if (!lit()) return; feast.classList.remove('on'); root.classList.remove('dated'); setTimeout(() => { if (!lit()) feast.hidden = true; }, 260); };
  function invite(d) {
    const h = Y.heb(d), full = `${Y.week(d)}, ${Y.full(d)}`; feast.innerHTML = `<div class="d"><b><i>ה־${d.getDate()} ב${Y.month(d)} ${d.getFullYear()}</i> <i>${X.waits}</i></b><span>${Y.week(d)}${h ? ', ' + h : ''}</span></div><div class="many" role="group" aria-label="${X.many}"><button type="button" class="less" aria-label="${X.less}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 12h12"/></svg></button><p aria-live="polite"><b class="gn"></b> ${X.guests}</p><button type="button" class="more" aria-label="${X.more}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 12h12M12 6v12"/></svg></button></div><div class="now3"><a class="main gw">${Z.GREEN(X.send)}</a><a class="main gc" download="evening.ics">${X.cal}</a><a class="main gz">${X.nav}</a></div><button type="button" class="x" aria-label="${U.close}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button>`;
    /* the number of guests comes from the tower of glasses, if a hand was there. it can be changed here too, and it goes into the message */
    const T = C.rooms.find(r => r && r.kind === 'tower') || { min: 50, max: 600, on: 250 }, many = $('.many', feast); let g = R.guests() || T.on;
    const count = n => { g = Math.max(T.min, Math.min(T.max, n)); $('.gn', many).textContent = g; $('.less', many).disabled = g <= T.min; $('.more', many).disabled = g >= T.max; Z.send($('.gw', feast), X.hello.replace('%', full + (h ? ` (${h})` : '')).replace('#', g)).setAttribute('aria-label', `${X.send}: ${full}, ${g} ${X.guests}`); }; count(g);
    $('.less', many).onclick = () => { count(g - (g > 200 ? 50 : 10)); R.guests(g); A.note(2, 0, .10); }; $('.more', many).onclick = () => { count(g + (g >= 200 ? 50 : 10)); R.guests(g); A.note(5, 0, .10); };
    Z.wire($('.gz', feast), 'waze'); if (ico) URL.revokeObjectURL(ico); ico = URL.createObjectURL(new Blob([Y.ics(d, X.title || Z.B.name)], { type: 'text/calendar;charset=utf-8' })); $('.gc', feast).href = ico; $('.x', feast).onclick = () => { shutFeast(); cv.focus({ preventScroll: true }); };
    feast.hidden = false; void feast.offsetWidth; feast.classList.add('on'); root.classList.add('dated'); feast.focus({ preventScroll: true });
  }
  let shone = null;
  async function evening(k) {
    const d = Y.from(k); if (busy || !d || state !== 'room') return; const i = room, plain = root.classList.contains('flat'); if (plain) { invite(d); return; }
    busy = true; R.close(i); state = 'walk'; room = -1; show(); if (depth > 0 && history.state && history.state.h) { depth--; history.back(); } else mark('', true); A.play('fall', { vol: .22, rate: .6 }); A.level(.04, 1.5);
    /* the world goes out, light after light, and what is lit next is not the hall but only what stands in its mirrors */
    if (!S.reduce) { H.to('dim', S, 'dim', 0, 760, H.E.soft); await wait(800); S.fest = 0; S.festR = 0; } await H.leave(true); H.stop('dim', 'light'); S.dim = S.reduce ? 1 : 0; S.light = S.reduce ? 1 : .10; S.lampE = S.reduce ? 1 : .15; if (!S.reduce) H.to('dim', S, 'dim', 1, 1500, H.E.soft);
    const lit = new Promise(ok => { shone = ok; }); await Promise.race([lit, H.evening()]); S.dim = 1; busy = false; if (state !== 'walk') return; state = 'hall'; show(); invite(d);
  }
  H.cb.soon = i => { if (state === 'hall' && !H.glassy(i)) R.make(i, rooms); };
  H.cb.swell = () => { const w = C.sound && C.sound.swell, u = w ? A.until(w.hit) : null; return u === null ? 0 : u * 1000; };
  H.cb.feast = n => {
    if (n === 0 && C.sound && C.sound.swell) A.song(C.sound.swell.from, .4);        /* four quiet bars, and then everybody */
    if (n === 1) { [0, 260, 610, 1040].forEach((t, k) => setTimeout(() => A.play('spark', { vol: .16, th: H.GLASS[k] * H.SECT, r: 7, rate: .8 + k * .06 }), t)); A.level(.30, 1.6); }
    if (n === 2) { A.play('fall', { vol: .5, rate: .7 }); A.level(.95, 1.1); buzz([30, 40, 60, 40, 160]); H.LIVE.forEach((i, k) => A.note(i, i * H.SECT, .12, k * .07)); }
    if (n === 3) A.level(.62, 5);
    if (n === 4 && shone) { shone(); shone = null; }
  };
  async function inStar() {
    if (busy) return; busy = true; hint.classList.remove('on'); state = 'star'; show(); H.focusOn(-1); A.play('fall', { vol: .4 }); A.level(.5, 1); star.hidden = false; HUD.clear(tiles); void star.offsetWidth; star.classList.add('on'); HUD.open(tiles); H.LIVE.forEach((i, k) => A.note(i, i * H.SECT, .08, k * .035));
    await H.flip(true); busy = false; const f = tiles[Math.max(0, H.SLOT[Math.max(0, H.last)])]; if (f && D.activeElement === bMenu && matchMedia('(pointer: fine)').matches) f.focus({ preventScroll: true });
  }
  async function outStar() { if (busy) return; busy = true; HUD.shut(); star.classList.remove('on'); setTimeout(() => { star.hidden = true; }, 240); A.play('fall', { vol: .24, rate: 1.25 }); state = 'walk'; show(); await H.flip(false); state = 'hall'; busy = false; A.level(.62, 1.4); show(); }
  /* the chosen stone opens until its world is the whole screen */
  async function fromStar(i, silent) {
    if (busy || state !== 'star') return; busy = true; if (!silent) mark(C.slugs[i], true); await HUD.choose(tiles, H.SLOT[i]); HUD.shut();
    /* from the menu too the figure speaks first: the hall comes back already facing its door */
    if (!S.reduce && !root.classList.contains('flat')) { if (C.doors[i].film) H.film(C.doors[i].film.src).catch(() => { }); state = 'walk'; show(); star.classList.remove('on'); setTimeout(() => { star.hidden = true; }, 240); A.play('fall', { vol: .24, rate: 1.25 }); S.yaw = H.doors[i].th; S.pitch = 0; await H.flip(false); state = 'hall'; busy = false; return inRoom(i); } state = 'walk'; show(); A.note(i, 0, .3); A.play('boom', { vol: .34, rate: 1.15 }); if (!silent) buzz([600, 40, 180, 40, 90]); const r = tiles[H.SLOT[i]].firstElementChild.getBoundingClientRect();
    await H.dive(i);
    if (!root.classList.contains('flat') && !S.reduce && cv.animate) { cv.classList.add('up'); try { await cv.animate([{ clipPath: `inset(${r.top}px ${innerWidth - r.right}px ${innerHeight - r.bottom}px ${r.left}px round 6px)` }, { clipPath: 'inset(0 0 0 0 round 0)' }], { duration: 640, easing: 'cubic-bezier(.77,0,.175,1)' }).finished; } catch (e) { } }
    star.classList.remove('on'); star.hidden = true; cv.classList.remove('up'); busy = false; arrive(i);
  }

  /* ---------- corners ---------- */
  bMenu.onclick = () => { if (busy) return soon(() => bMenu.onclick()); if (state === 'star') return goBack(); if (state === 'room') { mark('menu', true); return sync(); } if (state === 'hall') { depth++; mark('menu'); inStar(); } };
  bBack.onclick = () => { if (busy) return soon(() => bBack.onclick()); const el = R.get(room); if (state === 'room' && el && el._back && el._back()) return; goBack(); };
  const paintSnd = () => { bSnd.setAttribute('aria-pressed', !S.mute); bSnd.classList.toggle('off', S.mute); };
  bSnd.onclick = () => { S.mute = !S.mute; A.mute(S.mute); store.set('mute', S.mute ? '1' : '0'); paintSnd(); if (!S.mute) { A.begin(); A.note(H.last || 0, undefined, .2); } };
  S.mute = store.get('mute') === '1'; paintSnd();
  const sw = (id, k) => { const b = $('#' + id); b.setAttribute('aria-checked', pref[k]); b.onclick = () => { pref[k] = !pref[k]; store.set(k, pref[k] ? '1' : '0'); b.setAttribute('aria-checked', pref[k]); applyPref(); }; };
  sw('aMotion', 'motion'); sw('aCap', 'captions'); sw('aText', 'text'); sw('aDeep', 'contrast');
  const openSheet = () => { sheet.showModal ? sheet.showModal() : sheet.setAttribute('open', ''); }, closeSheet = () => { sheet.close ? sheet.close() : sheet.removeAttribute('open'); };
  $('#bSkip').onclick = () => { if (!root.classList.contains('can')) return; talk(false); H.hush(room); };
  /* a finger on a big screen is never quite still, and the browser drops such a tap. here it counts: down and up on the same button is a tap */
  let tp = null; addEventListener('pointerdown', e => { const b = e.target.closest && e.target.closest('button,a'); tp = b && e.pointerType === 'touch' && e.isPrimary ? { b, id: e.pointerId, x: e.clientX, y: e.clientY, t: e.timeStamp } : null; }, true);
  addEventListener('click', () => { tp = null; }, true); addEventListener('pointercancel', () => { tp = null; }, true);
  addEventListener('pointerup', e => { const q = tp; if (!q || q.id !== e.pointerId) return; const u = D.elementFromPoint(e.clientX, e.clientY); if (e.timeStamp - q.t > 1200 || Math.hypot(e.clientX - q.x, e.clientY - q.y) > 48 || !u || u.closest('button,a') !== q.b) { tp = null; return; } setTimeout(() => { if (tp === q) { tp = null; q.b.click(); } }, 80); }, true);
  /* the business */
  const sg = $('#sign'); fitS = () => { const t = sg.querySelector('.set b'); sg.classList.remove('two'); if (t && t.scrollWidth > t.clientWidth + 1) sg.classList.add('two'); }; { const t = Z.B.short || Z.B.name || ''; sg.innerHTML = t && HUD.title(t); sg.hidden = !t; } document.fonts.ready.then(fitS); addEventListener('resize', fitS); const bWa = $('#bWa'); Z.wire(bWa, Z.B.whatsapp || !Z.B.phone ? 'wa' : 'tel'); if (!Z.B.whatsapp && Z.B.phone) bWa.setAttribute('aria-label', 'התקשרו אלינו');
  $('#dAcc div').innerHTML = Z.access(); $('#dPri div').innerHTML = Z.privacy();
  window.HallDocs = w => { openSheet(); const d = $(w === 'privacy' ? '#dPri' : '#dAcc'); d.open = true; d.scrollIntoView({ block: 'start' }); };
  /* the frame round the hall is for whoever walks with the keyboard, and only for them */
  addEventListener('keydown', e => { if (/^(Tab|Arrow)/.test(e.key)) root.classList.add('keys'); }, true); addEventListener('pointerdown', () => root.classList.remove('keys'), true);
  bAcc.onclick = openSheet; $('#eAcc').onclick = openSheet; $('#shClose').onclick = closeSheet; sheet.addEventListener('click', e => { if (e.target === sheet) closeSheet(); });

  /* ---------- keys ---------- */
  addEventListener('keydown', e => {
    if (sheet.open || e.altKey || e.ctrlKey || e.metaKey) return; const typing = /INPUT|TEXTAREA/.test(D.activeElement.tagName);
    if (e.key === 'Escape') { if (lit()) { e.preventDefault(); $('.x', feast).click(); } else if (state === 'room' || state === 'star') { e.preventDefault(); bBack.click(); } return; }
    if (state !== 'hall' || typing) return;
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { e.preventDefault(); if (S.reduce) { if (!e.repeat) H.next(e.key === 'ArrowRight' ? 1 : -1); } else S.turnKey = e.key === 'ArrowRight' ? 1 : -1; }
    else if (e.key === 'ArrowUp' || e.key === 'ArrowDown') { e.preventDefault(); H.push(e.key === 'ArrowUp' ? 1 : -1); }
    else if ((e.key === 'Enter' || e.key === ' ') && (D.activeElement === cv || D.activeElement === D.body)) { e.preventDefault(); go(H.nearest()); }
  });

  addEventListener('keyup', e => { if (/^Arrow(Left|Right)$/.test(e.key)) S.turnKey = 0; if (/^Arrow(Up|Down)$/.test(e.key)) H.push(0); });
  addEventListener('blur', () => { S.turnKey = 0; H.push(0); });

  /* the eye wanders a little with the hand or the phone, inside a world */
  addEventListener('pointermove', e => { if (state === 'room' && e.pointerType === 'mouse' && !S.reduce) { S.tx = (e.clientX / innerWidth - .5) * -2; S.ty = (e.clientY / innerHeight - .5) * 2; } }, { passive: true });

  addEventListener('resize', () => H.size());

  /* ---------- the finger is a wand, everywhere ---------- */
  window.HallSpell.init({
    calm: () => S.reduce, wind: () => window.HallAir.W.om, tone: () => room >= 0 ? C.doors[room].color : S.focus >= 0 ? C.doors[S.focus].color : '#FFC95E',
    feel: (x, y, on) => { if (state === 'hall') H.touch(x, y, on); },
    homes: () => state === 'hall' ? H.homes().map((h, i) => H.glassy(i) ? Object.assign(h, { on: false }) : h) : state === 'star' ? C.doors.map((_, i) => { const b = tiles[H.SLOT[i]]; if (!b) return { x: innerWidth / 2, y: -140, r: 40, on: false }; const r = b.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height * .42, r: r.width * .55, on: r.bottom > 0 && r.top < innerHeight && r.right > 0 && r.left < innerWidth }; }) : null,
    home: i => { if (state === 'hall') H.bless(i); }, few: () => !!H.HB.on, stage: () => (state === 'hall' || state === 'walk') && !root.classList.contains('flat')
  });

  /* ---------- light the first lamp ---------- */
  applyPref(); show();
  let good = false; try { good = H.init(cv); } catch (e) { console.warn(e); }
  let loaded = Promise.resolve(), start = null;
  if (!good) flat();
  else { S.veil = 0; S.light = .52; S.herA = 0; S.mode = 'entry'; H.doors.forEach(d => { d.out = 1; }); H.bind(cv);
    /* before the first touch: the ceiling already breathes behind the name */
    if (!S.reduce && hash().k === 'hall' && H.HB.solid) { S.pose = Object.assign({}, H.POSE.ceil); H.doors.forEach(d => { d.rise = 0; }); H.slabs(1); }
    else if (!S.reduce && hash().k === 'hall') { S.pose = Object.assign({}, H.POSE.ceil); let c, tries = 0; start = () => { if (state === 'entry') c = H.reel('ceil', C.ceil); return H.film(C.ceil); }; const go = setInterval(() => { if (state !== 'entry' || ++tries > 700) return clearInterval(go); if (c && c.ok) { clearInterval(go); S.plateR = c; S.hold = 1; S.lampK = 1; S.pa = .003; H.runReel(c, 0, 1, true).then(() => { if (state === 'entry') { H.to('pa', S, 'pa', 1, 700, H.E.soft, () => { S.lampK = 0; }); } }); } }, 80); } loaded = Promise.race([Promise.all([H.loadAround(0, true), H.whole()]), wait(H.HB.solid ? 40000 : 22000)]); H.start(); loaded.then(() => HUD.load()).catch(() => { });
    /* then what comes next, in the order in which it is seen: the ceiling in the wind, the worlds under the glass, the way down, the first door */
    loaded.then(() => start && start()).then(() => H.worlds()).then(() => { if (H.HB.solid || !start || state !== 'entry') return; const f = H.floorReel(); return H.film(f.cut ? C.floorS.src : C.floor); }).then(() => { if (state === 'entry') H.ahead(0); }).catch(() => { }); }
  $('#enter').onclick = begin; entry.addEventListener('click', e => { if (!e.target.closest('#eAcc')) begin(); });
  /* a new version may arrive while someone is writing: the letter keeps its words */
  const hot = self.claude && self.claude.hot; if (hot) { try { hot.snapshot(() => ({ f: [...D.querySelectorAll('.letter input,.letter textarea')].map(x => x.value) })); hot.ready(d => { self.__letter = d && d.f; }); } catch (e) { } }
  /* a look behind the curtain, only for whoever keeps the hall: with ?m in the address it writes how it works on this very screen */
  if (/[?&]m\b/.test(location.search) && good) {
    const p = D.createElement('pre'); p.id = 'meter'; p.dir = 'ltr'; D.body.appendChild(p); const g = H.gl(), x = g.getExtension('WEBGL_debug_renderer_info'), card = g.getParameter(x ? x.UNMASKED_RENDERER_WEBGL : g.RENDERER), all = { n: 0, late: 0 }; let n = 0, late = 0, bad = 0, t0 = 0, last = 0;
    const f = t => { requestAnimationFrame(f); const B = H.HB; if (last) { const d = t - last; n++; all.n++; if (d > B.T * 1.5) { late++; all.late++; } bad = Math.max(bad, d); } last = t; if (t - t0 < 1000) return; t0 = t;
      p.textContent = `${card}\nscreen ${window.screen.width}x${window.screen.height} x${devicePixelRatio}   window ${innerWidth}x${innerHeight}   picture ${S.w}x${S.h}\n${B.phone ? 'phone, whole' : B.on ? `v13 ${H.lite() ? "remembered " + (H.LITE.val || 0).toFixed(1) + " gov " + (B.gov || 0) : H.BK.todo ? "learning " + H.BK.todo.length : ""} ${B.kind} ${B.hn}   fast ${Math.round(B.qf * 100)}% of ${Math.round(B.os * 100)}%   slow ${Math.round(B.qs * 100)}%   still ${Math.round(B.qh * 100)}%   walk ${Math.round(B.qw * 100)}%   ${B.mv ? 'mv' : 'no mv'}` : 'whole'}\nhall ${B.cost.toFixed(1)} ms/MP   rest ${B.comp.toFixed(1)} ms   frame ${B.T.toFixed(1)} ms   step ${B.ex}${B.on ? `\nfilm ${H.cine.can ? 'yes' : 'no'}   ${H.cine.key || '-'}   last ${H.cine.last || '-'}` : ''}\n${n} frames, late ${late}, longest ${Math.round(bad)} ms   (all: ${all.late}/${all.n})   ${navigator.hardwareConcurrency || '?'} cores`; n = late = bad = 0; }; requestAnimationFrame(f);
  }
  window.HallApp = { begin, go, inStar, outRoom, evening, get state() { return state; }, get busy() { return busy; }, arrive, sync };
})();

