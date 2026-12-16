/**
 * Malik Cards - Cards Part 2 (Cards 251 - 500)
 * Worlds 6 to 10 (50 cards each = 250 cards) -> Total 500 Cards!
 */
(function (global) {
  const ITEMS = global._MALIK_ITEMS;
  const buildChoiceCard = global._buildChoiceCard;
  const card = global._card;

  const cards = [];

  // =========================================================================
  // WORLD 6: الألوان والأشكال الهندسية (Cards 251 - 300)
  // =========================================================================
  const colorItems = [
    { icon: 'color_red', label: 'أحمر', key: 'red' },
    { icon: 'color_blue', label: 'أزرق', key: 'blue' },
    { icon: 'color_yellow', label: 'أصفر', key: 'yellow' },
    { icon: 'color_green', label: 'أخضر', key: 'green' },
    { icon: 'color_orange', label: 'برتقالي', key: 'orange' },
    { icon: 'color_purple', label: 'بنفسجي', key: 'purple' },
    { icon: 'color_pink', label: 'وردي', key: 'pink' },
    { icon: 'color_brown', label: 'بني', key: 'brown' },
    { icon: 'color_black', label: 'أسود', key: 'black' },
    { icon: 'color_white', label: 'أبيض', key: 'white' }
  ];

  // 20 Pure Color Recognition Cards (2 variants per color)
  for (let i = 0; i < 20; i++) {
    const c = colorItems[i % colorItems.length];
    const prompt = i < 10 ? ['اضغط على اللون', c.label, '!'] : ['أي هذه الألوان هو اللون', c.label, '؟'];
    cards.push(buildChoiceCard(251 + i, 'colors', prompt[0], prompt[1], prompt[2], c, colorItems, 1100 + i));
  }

  // 14 Real-World Color Matching Cards
  const colorObjects = [
    { obj: { icon: 'apple', label: 'تفاحة' }, colorName: 'الأحمر', colorKey: 'red' },
    { obj: { icon: 'strawberry', label: 'فراولة' }, colorName: 'الأحمر', colorKey: 'red' },
    { obj: { icon: 'banana', label: 'موزة' }, colorName: 'الأصفر', colorKey: 'yellow' },
    { obj: { icon: 'sun', label: 'الشمس' }, colorName: 'الأصفر', colorKey: 'yellow' },
    { obj: { icon: 'tree', label: 'الشجرة' }, colorName: 'الأخضر', colorKey: 'green' },
    { obj: { icon: 'frog', label: 'ضفدع' }, colorName: 'الأخضر', colorKey: 'green' },
    { obj: { icon: 'water_drop', label: 'ماء' }, colorName: 'الأزرق', colorKey: 'blue' },
    { obj: { icon: 'whale', label: 'حوت' }, colorName: 'الأزرق', colorKey: 'blue' },
    { obj: 'carrot', label: 'جزر', colorName: 'البرتقالي', colorKey: 'orange' },
    { obj: { icon: 'orange_fruit', label: 'برتقالة' }, colorName: 'البرتقالي', colorKey: 'orange' },
    { obj: { icon: 'grapes', label: 'عنب' }, colorName: 'البنفسجي', colorKey: 'purple' },
    { obj: { icon: 'eggplant', label: 'باذنجان' }, colorName: 'البنفسجي', colorKey: 'purple' },
    { obj: { icon: 'soap', label: 'صابون' }, colorName: 'الوردي', colorKey: 'pink' },
    { obj: { icon: 'potato', label: 'بطاطس' }, colorName: 'البني', colorKey: 'brown' }
  ];
  const colorObjPool = [
    { icon: 'apple', label: 'تفاحة', colorKey: 'red' },
    { icon: 'banana', label: 'موزة', colorKey: 'yellow' },
    { icon: 'frog', label: 'ضفدع', colorKey: 'green' },
    { icon: 'whale', label: 'حوت', colorKey: 'blue' },
    { icon: 'carrot', label: 'جزر', colorKey: 'orange' },
    { icon: 'grapes', label: 'عنب', colorKey: 'purple' },
    { icon: 'soap', label: 'صابون', colorKey: 'pink' },
    { icon: 'potato', label: 'بطاطس', colorKey: 'brown' }
  ];
  colorObjects.forEach((entry, idx) => {
    const item = typeof entry.obj === 'string' ? { icon: entry.obj, label: entry.label } : entry.obj;
    const pool = colorObjPool.filter((x) => x.colorKey !== entry.colorKey);
    cards.push(buildChoiceCard(271 + idx, 'colors', 'أي من هذه الأشياء لونه', entry.colorName, '؟', item, pool, 1200 + idx));
  });

  // 16 Shape Recognition & Shape-in-Life Cards
  const shapeItems = [
    { icon: 'shape_circle', label: 'دائرة' },
    { icon: 'shape_square', label: 'مربع' },
    { icon: 'shape_triangle', label: 'مثلث' },
    { icon: 'shape_star', label: 'نجمة' },
    { icon: 'shape_heart', label: 'قلب' },
    { icon: 'shape_rectangle', label: 'مستطيل' },
    { icon: 'shape_diamond', label: 'معيّن' },
    { icon: 'shape_oval', label: 'بيضاوي' }
  ];
  for (let i = 0; i < 16; i++) {
    const s = shapeItems[i % shapeItems.length];
    const prompt = i < 8 ? ['أين شكل', s.label, '؟'] : ['اضغط على شكل', s.label, '!'];
    cards.push(buildChoiceCard(285 + i, 'colors', prompt[0], prompt[1], prompt[2], s, shapeItems, 1300 + i));
  }

  // =========================================================================
  // WORLD 7: المواصلات والسيارات (Cards 301 - 350)
  // =========================================================================
  const allVehicles = ITEMS.vehicles;
  const helperTools = [
    { icon: 'stethoscope', label: 'سماعة الطبيب' },
    { icon: 'helmet', label: 'خوذة البناء' },
    { icon: 'camera', label: 'كاميرا المصور' },
    { icon: 'crown', label: 'تاج الملك' },
    { icon: 'broom', label: 'مكنسة النظافة' },
    { icon: 'book', label: 'كتاب المعلم' }
  ];
  const vehiclePool = [...allVehicles, ...helperTools];

  const transportQuestions = [
    ['أي من هذه المواصلات يطير في', 'السماء', '؟', allVehicles[3], allVehicles.filter(v => v.where !== 'sky' && v.where !== 'space')],
    ['أي من هذه المواصلات يبحر في', 'البحر', '؟', allVehicles[4], allVehicles.filter(v => v.where !== 'sea')],
    ['أي من هذه المواصلات يسير على', 'السكة الحديدية', '؟', allVehicles[2], allVehicles.filter(v => v.where !== 'rail')],
    ['أي من هذه المواصلات ينطلق إلى', 'الفضاء', '؟', allVehicles[6], allVehicles.filter(v => v.where !== 'space')],
    ['أي من هذه المركبات له', 'عجلتان فقط', 'ونقوده بقدمينا؟', allVehicles[5], allVehicles.filter(v => v.icon !== 'bicycle')],
    ['أي من هذه السيارات ينقل', 'المرضى للمستشفى', '؟', allVehicles[7], allVehicles.filter(v => v.icon !== 'ambulance')],
    ['أي من هذه السيارات يطفئ', 'الحريق', '؟', allVehicles[8], allVehicles.filter(v => v.icon !== 'firetruck')],
    ['أي من هذه السيارات يركبه', 'الشرطي', 'لحفظ الأمان؟', allVehicles[9], allVehicles.filter(v => v.icon !== 'police_car')],
    ['أي من هذه المركبات كبيرة وتأخذ', 'الأطفال للمدرسة', '؟', allVehicles[1], allVehicles.filter(v => v.icon !== 'bus')],
    ['أي من هذه المركبات تركبها', 'العائلة على الطريق', '؟', allVehicles[0], allVehicles.filter(v => v.icon !== 'car')],
    ['أي من هذه الأدوات يستخدمه', 'الطبيب', 'لفحص قلبنا؟', helperTools[0], vehiclePool.filter(x => x.icon !== 'stethoscope')],
    ['أي من هذه الأشياء يلبسها', 'المهندس والبناء', 'لحماية رأسه؟', helperTools[1], vehiclePool.filter(x => x.icon !== 'helmet')],
    ['أي من هذه الأدوات يستخدمها', 'المصور', '؟', helperTools[2], vehiclePool.filter(x => x.icon !== 'camera')],
    ['أي من هذه الأشياء يضعها', 'الملك', 'على رأسه؟', helperTools[3], vehiclePool.filter(x => x.icon !== 'crown')],
    ['أي من هذه الأدوات نجدها في', 'مدرسة مالك', 'مع المعلمة؟', helperTools[5], allVehicles]
  ];
  transportQuestions.forEach((q, i) => {
    cards.push(buildChoiceCard(301 + i, 'transport', q[0], q[1], q[2], q[3], q[4], 1400 + i));
  });
  for (let i = 0; i < 35; i++) {
    const v = vehiclePool[i % vehiclePool.length];
    const mode = i < 16 ? ['أين صورة', v.label, '؟'] : (i < 26 ? ['اختر', v.label, 'من الصور!'] : ['اضغط على', v.label, 'بسرعة!']);
    cards.push(buildChoiceCard(316 + i, 'transport', mode[0], mode[1], mode[2], v, vehiclePool, 1500 + i));
  }

  // =========================================================================
  // WORLD 8: الأرقام والعد والمقارنات (Cards 351 - 400)
  // =========================================================================
  const nums = [
    { icon: 'num_1', label: 'واحد (١)' },
    { icon: 'num_2', label: 'اثنان (٢)' },
    { icon: 'num_3', label: 'ثلاثة (٣)' },
    { icon: 'num_4', label: 'أربعة (٤)' },
    { icon: 'num_5', label: 'خمسة (٥)' }
  ];
  const dots = [
    { icon: 'dots_1', label: 'نقطة واحدة' },
    { icon: 'dots_2', label: 'نقطتان' },
    { icon: 'dots_3', label: 'ثلاث نقاط' },
    { icon: 'dots_4', label: 'أربع نقاط' },
    { icon: 'dots_5', label: 'خمس نقاط' }
  ];

  // 15 Number recognition cards
  for (let i = 0; i < 15; i++) {
    const n = nums[i % nums.length];
    cards.push(buildChoiceCard(351 + i, 'numbers', 'أين الرقم', n.label, '؟', n, nums, 1600 + i));
  }
  // 15 Counting Dots cards
  for (let i = 0; i < 15; i++) {
    const d = dots[i % dots.length];
    const qText = ['دائرة واحدة', 'دائرتين', '٣ دوائر', '٤ دوائر', '٥ دوائر'][i % 5];
    cards.push(buildChoiceCard(366 + i, 'numbers', 'أي بطاقة تحتوي على', qText, '؟', d, dots, 1700 + i));
  }
  // 20 Size, Weight, Length, Count Logic cards
  const compCards = [
    ['أي من هذه الحيوانات هو', 'الأكبر حجماً', '؟', { icon: 'elephant', label: 'فيل' }, [{ icon: 'ant', label: 'نملة' }, { icon: 'cat', label: 'قطة' }, { icon: 'bird', label: 'عصفور' }]],
    ['أي من هذه المخلوقات هو', 'الأصغر حجماً', '؟', { icon: 'ant', label: 'نملة' }, [{ icon: 'elephant', label: 'فيل' }, { icon: 'lion', label: 'أسد' }, { icon: 'cow', label: 'بقرة' }]],
    ['أي من هذه الكائنات البحرية', 'الأكبر حجماً', '؟', { icon: 'whale', label: 'حوت' }, [{ icon: 'fish', label: 'سمكة' }, { icon: 'crab', label: 'سلطعون' }, { icon: 'duck', label: 'بطة' }]],
    ['أي من هذه الفواكه', 'الأكبر حجماً', '؟', { icon: 'watermelon', label: 'بطيخ' }, [{ icon: 'cherry', label: 'كرز' }, { icon: 'strawberry', label: 'فراولة' }, { icon: 'grapes', label: 'عنب' }]],
    ['أي من هذه الفواكه', 'الأصغر حجماً', '؟', { icon: 'cherry', label: 'كرز' }, [{ icon: 'watermelon', label: 'بطيخ' }, { icon: 'pineapple', label: 'أناناس' }, { icon: 'apple', label: 'تفاحة' }]],
    ['أي من هذه الحيوانات', 'الأطول رقبة', '؟', { icon: 'giraffe', label: 'زرافة' }, [{ icon: 'turtle', label: 'سلحفاة' }, { icon: 'frog', label: 'ضفدع' }, { icon: 'duck', label: 'بطة' }]],
    ['أي من هذه الحيوانات', 'الأسرع في الجري', '؟', { icon: 'horse', label: 'حصان' }, [{ icon: 'turtle', label: 'سلحفاة' }, { icon: 'worm', label: 'دودة' }, { icon: 'crab', label: 'سلطعون' }]],
    ['أي من هذه الحيوانات', 'الأبطأ في المشي', '؟', { icon: 'turtle', label: 'سلحفاة' }, [{ icon: 'horse', label: 'حصان' }, { icon: 'lion', label: 'أسد' }, { icon: 'dog', label: 'كلب' }]],
    ['أي من هذه الأشياء', 'الأطول', '؟', { icon: 'train', label: 'قطار' }, [{ icon: 'bicycle', label: 'دراجة' }, { icon: 'car', label: 'سيارة' }, { icon: 'shoe', label: 'حذاء' }]],
    ['أي من هذه الأشياء', 'الأثقل', '؟', { icon: 'stone', label: 'حجر' }, [{ icon: 'feather', label: 'ريشة' }, { icon: 'leaf', label: 'ورقة شجر' }, { icon: 'balloon', label: 'بالون' }]],
    ['كم عجلة للدراجة؟ اختر الرقم', 'الصحيح', '!', nums[1], [nums[0], nums[2], nums[3], nums[4]]],
    ['كم رجلاً للقطة؟ اختر الرقم', 'الصحيح', '!', nums[3], [nums[0], nums[1], nums[2], nums[4]]],
    ['كم أذناً للأرنب؟ اختر الرقم', 'الصحيح', '!', nums[1], [nums[0], nums[2], nums[3], nums[4]]],
    ['كم إصبعاً في يدك الواحدة؟', 'عدّهم يا بطل', '!', nums[4], [nums[0], nums[1], nums[2], nums[3]]],
    ['كم أنفاً في وجهك؟', 'اختر الرقم الصحيح', '!', nums[0], [nums[1], nums[2], nums[3], nums[4]]],
    ['كم عيْناً في وجهك؟', 'اختر الرقم الصحيح', '!', nums[1], [nums[0], nums[2], nums[3], nums[4]]],
    ['كم عجلة للسيارة؟', 'اختر الرقم الصحيح', '!', nums[3], [nums[0], nums[1], nums[2], nums[4]]],
    ['كم يوماً في الأسبوع؟ لا، كم زاوية للمثلث؟', 'عدّ الزوايا', '!', nums[2], [nums[0], nums[1], nums[3], nums[4]]],
    ['أي من هذه الحيوانات له', 'أذرع أكثر (٨ أذرع)', '؟', { icon: 'octopus', label: 'أخطبوط' }, [{ icon: 'fish', label: 'سمكة' }, { icon: 'bird', label: 'عصفور' }, { icon: 'cat', label: 'قطة' }]],
    ['أي من هذه الطيور والحيوانات ليس له', 'أرجل أبداً', '؟', { icon: 'fish', label: 'سمكة' }, [{ icon: 'cat', label: 'قطة' }, { icon: 'bird', label: 'عصفور' }, { icon: 'lion', label: 'أسد' }]]
  ];
  compCards.forEach((c, i) => {
    cards.push(buildChoiceCard(381 + i, 'numbers', c[0], c[1], c[2], c[3], c[4], 1800 + i));
  });

  // =========================================================================
  // WORLD 9: جسمي وحواسي ومشاعري (Cards 401 - 450)
  // =========================================================================
  const bodyItems = [
    { icon: 'eye', label: 'عين' },
    { icon: 'ear', label: 'أذن' },
    { icon: 'nose', label: 'أنف' },
    { icon: 'mouth', label: 'فم' },
    { icon: 'hand', label: 'يد' },
    { icon: 'foot', label: 'قدم' },
    { icon: 'tooth', label: 'أسنان' }
  ];
  const emotionItems = [
    { icon: 'face_happy', label: 'وجه سعيد' },
    { icon: 'face_sad', label: 'وجه حزين' },
    { icon: 'face_angry', label: 'وجه غاضب' },
    { icon: 'face_sleepy', label: 'وجه نعسان' }
  ];
  const bodyPool = [...bodyItems, ...emotionItems];

  const bodyQuestions = [
    ['بأي عضو من جسمنا', 'نرى الأشياء', 'والألوان؟', bodyItems[0], bodyItems],
    ['بأي عضو من جسمنا', 'نسمع الأصوات', 'والموسيقى؟', bodyItems[1], bodyItems],
    ['بأي عضو من جسمنا', 'نشم رائحة الزهور', 'الجميلة؟', bodyItems[2], bodyItems],
    ['بأي عضو من جسمنا', 'نتذوق الطعام ونتكلم', '؟', bodyItems[3], bodyItems],
    ['بأي عضو من جسمنا', 'نمسك الألعاب', 'ونصافح الآخرين؟', bodyItems[4], bodyItems],
    ['بأي عضو من جسمنا', 'نمشي ونركض', 'ونركل الكرة؟', bodyItems[5], bodyItems],
    ['بماذا', 'نمضغ الطعام', 'في فمنا؟', bodyItems[6], bodyItems],
    ['أي من هذه الوجوه يبدو', 'سعيداً ومبتسماً', '؟', emotionItems[0], emotionItems],
    ['أي من هذه الوجوه يبدو', 'حزيناً ويبكي', '؟', emotionItems[1], emotionItems],
    ['أي من هذه الوجوه يبدو', 'غاضباً', '؟', emotionItems[2], emotionItems],
    ['أي من هذه الوجوه يشعر', 'بالنعاس ويريد النوم', '؟', emotionItems[3], emotionItems],
    ['أين نلبس', 'النظارة', '؟', bodyItems[0], bodyItems],
    ['أين نلبس', 'الحذاء والجورب', '؟', bodyItems[5], bodyItems],
    ['أين نلبس', 'القفازات', 'في البرد؟', bodyItems[4], bodyItems],
    ['بماذا نغسل', 'أسناننا', 'كل يوم؟', { icon: 'toothbrush', label: 'فرشاة أسنان' }, [{ icon: 'comb', label: 'مشط' }, { icon: 'shoe', label: 'حذاء' }, { icon: 'spoon', label: 'ملعقة' }]],
    ['بماذا نغسل', 'يدينا', 'قبل الأكل؟', { icon: 'soap', label: 'صابون' }, [{ icon: 'pencil', label: 'قلم' }, { icon: 'ball', label: 'كرة' }, { icon: 'book', label: 'كتاب' }]],
    ['عندما نشعر بالنعاس نذهب إلى', 'السرير', '، أين هو؟', { icon: 'bed', label: 'سرير' }, [{ icon: 'car', label: 'سيارة' }, { icon: 'bathtub', label: 'حوض استحمام' }, { icon: 'ball', label: 'كرة' }]],
    ['ما الذي ننظفه', 'بالمشط', '؟ لا، أين المشط؟', { icon: 'comb', label: 'مشط' }, [{ icon: 'toothbrush', label: 'فرشاة أسنان' }, { icon: 'soap', label: 'صابون' }, { icon: 'towel', label: 'منشفة' }]],
    ['أي عضو نستخدمه', 'للرسم بالقلم', '؟', bodyItems[4], bodyItems],
    ['أي عضو نستخدمه', 'لتذوق المثلجات', 'اللذيذة؟', bodyItems[3], bodyItems]
  ];
  bodyQuestions.forEach((q, i) => {
    cards.push(buildChoiceCard(401 + i, 'body', q[0], q[1], q[2], q[3], q[4], 1900 + i));
  });
  for (let i = 0; i < 30; i++) {
    const b = bodyPool[i % bodyPool.length];
    const prompt = i < 15 ? ['اضغط على صورة', b.label, '!'] : ['أين صورة', b.label, '؟'];
    cards.push(buildChoiceCard(421 + i, 'body', prompt[0], prompt[1], prompt[2], b, bodyPool, 2000 + i));
  }

  // =========================================================================
  // WORLD 10: الذكاء والمختلف والمتضادات (Cards 451 - 500)
  // =========================================================================
  // 25 Odd-One-Out ("أي صورة مختلفة عن الباقي؟") + 25 Associations & Opposites
  const oddOneOut = [
    // 3 fruits + 1 vehicle
    [{ icon: 'car', label: 'سيارة' }, [ITEMS.fruits[0], ITEMS.fruits[1], ITEMS.fruits[2]]],
    // 3 animals + 1 cup
    [{ icon: 'cup', label: 'كوب' }, [ITEMS.animals[0], ITEMS.animals[3], ITEMS.animals[4]]],
    // 3 vehicles + 1 flower
    [{ icon: 'flower', label: 'زهرة' }, [ITEMS.vehicles[0], ITEMS.vehicles[1], ITEMS.vehicles[2]]],
    // 3 clothes + 1 apple
    [{ icon: 'apple', label: 'تفاحة' }, [ITEMS.clothes[0], ITEMS.clothes[1], ITEMS.clothes[4]]],
    // 3 sea creatures + 1 lion
    [{ icon: 'lion', label: 'أسد' }, [ITEMS.animals[16], ITEMS.animals[17], ITEMS.animals[18]]],
    // 3 insects + 1 elephant
    [{ icon: 'elephant', label: 'فيل' }, [ITEMS.animals[22], ITEMS.animals[23], ITEMS.animals[24]]],
    // 3 kitchen items + 1 ball
    [{ icon: 'ball', label: 'كرة' }, [ITEMS.kitchen[0], ITEMS.kitchen[1], ITEMS.kitchen[2]]],
    // 3 shapes + 1 banana
    [{ icon: 'banana', label: 'موزة' }, [shapeItems[0], shapeItems[1], shapeItems[2]]],
    // 3 colors + 1 book
    [{ icon: 'book', label: 'كتاب' }, [colorItems[0], colorItems[1], colorItems[2]]],
    // 3 veggies + 1 shoe
    [{ icon: 'shoe', label: 'حذاء' }, [ITEMS.veggies[0], ITEMS.veggies[1], ITEMS.veggies[4]]],
    // 3 flying things + 1 turtle
    [{ icon: 'turtle', label: 'سلحفاة' }, [ITEMS.animals[13], ITEMS.animals[22], ITEMS.vehicles[3]]],
    // 3 cold things + 1 fire
    [{ icon: 'fire', label: 'نار' }, [ITEMS.nature[14], ITEMS.foods[6], ITEMS.nature[12]]],
    // 3 night sky things + 1 sun
    [{ icon: 'sun', label: 'الشمس' }, [ITEMS.nature[1], ITEMS.nature[2], ITEMS.animals[14]]],
    // 3 toys + 1 onion
    [{ icon: 'onion', label: 'بصل' }, [ITEMS.school_toys[5], ITEMS.school_toys[6], ITEMS.school_toys[7]]],
    // 3 bathroom items + 1 train
    [{ icon: 'train', label: 'قطار' }, [ITEMS.bathroom[0], ITEMS.bathroom[1], ITEMS.bathroom[2]]],
    // 3 numbers + 1 cat
    [{ icon: 'cat', label: 'قطة' }, [nums[0], nums[1], nums[2]]],
    // 3 body parts + 1 clock
    [{ icon: 'clock', label: 'ساعة' }, [bodyItems[0], bodyItems[1], bodyItems[2]]],
    // 3 farm animals + 1 rocket
    [{ icon: 'rocket', label: 'صاروخ' }, [ITEMS.animals[5], ITEMS.animals[6], ITEMS.animals[12]]],
    // 3 plants + 1 chair
    [{ icon: 'chair', label: 'كرسي' }, [ITEMS.nature[6], ITEMS.nature[7], ITEMS.nature[8]]],
    // 3 desserts/sweets + 1 soap
    [{ icon: 'soap', label: 'صابون' }, [ITEMS.foods[4], ITEMS.foods[5], ITEMS.foods[6]]],
    // 3 school items + 1 fish
    [{ icon: 'fish', label: 'سمكة' }, [ITEMS.school_toys[0], ITEMS.school_toys[1], ITEMS.school_toys[3]]],
    // 3 furniture + 1 strawberry
    [{ icon: 'strawberry', label: 'فراولة' }, [ITEMS.home_furniture[0], ITEMS.home_furniture[2], ITEMS.home_furniture[3]]],
    // 3 emotions + 1 pizza
    [{ icon: 'pizza', label: 'بيتزا' }, [emotionItems[0], emotionItems[1], emotionItems[2]]],
    // 3 red things + 1 frog (green)
    [{ icon: 'frog', label: 'ضفدع' }, [{ icon: 'apple', label: 'تفاحة' }, { icon: 'strawberry', label: 'فراولة' }, { icon: 'tomato', label: 'طماطم' }]],
    // 3 yellow things + 1 grapes (purple)
    [{ icon: 'grapes', label: 'عنب' }, [{ icon: 'banana', label: 'موزة' }, { icon: 'sun', label: 'الشمس' }, { icon: 'corn', label: 'ذرة' }]]
  ];

  oddOneOut.forEach((o, i) => {
    cards.push(buildChoiceCard(451 + i, 'logic', 'أي صورة', 'مختلفة عن الباقي', '؟', o[0], o[1], 2100 + i));
  });

  // 25 Associations & Opposites
  const logicPairs = [
    ['المفتاح يفتح', 'القفل', '، أين القفل؟', { icon: 'lock', label: 'قفل' }, [{ icon: 'cup', label: 'كوب' }, { icon: 'ball', label: 'كرة' }, { icon: 'apple', label: 'تفاحة' }]],
    ['القفل يفتحه', 'المفتاح', '، أين المفتاح؟', { icon: 'key', label: 'مفتاح' }, [{ icon: 'spoon', label: 'ملعقة' }, { icon: 'pencil', label: 'قلم' }, { icon: 'hat', label: 'قبعة' }]],
    ['النحلة تصنع', 'العسل', '، أين العسل؟', { icon: 'honey', label: 'عسل' }, [{ icon: 'milk', label: 'حليب' }, { icon: 'egg', label: 'بيضة' }, { icon: 'bread', label: 'خبز' }]],
    ['البقرة تعطينا', 'الحليب', '، أين الحليب؟', { icon: 'milk', label: 'حليب' }, [{ icon: 'honey', label: 'عسل' }, { icon: 'pizza', label: 'بيتزا' }, { icon: 'carrot', label: 'جزر' }]],
    ['الدجاجة تعطينا', 'البيض', '، أين البيضة؟', { icon: 'egg', label: 'بيضة' }, [{ icon: 'cheese', label: 'جبن' }, { icon: 'apple', label: 'تفاحة' }, { icon: 'bread', label: 'خبز' }]],
    ['الأرنب يحب أكل', 'الجزر', '، أين الجزر؟', { icon: 'carrot', label: 'جزر' }, [{ icon: 'fish', label: 'سمكة' }, { icon: 'cheese', label: 'جبن' }, { icon: 'cake', label: 'كعكة' }]],
    ['القرد يحب أكل', 'الموز', '، أين الموزة؟', { icon: 'banana', label: 'موزة' }, [{ icon: 'onion', label: 'بصل' }, { icon: 'potato', label: 'بطاطس' }, { icon: 'tomato', label: 'طماطم' }]],
    ['القطة تحب شرب', 'الحليب', '، أين الحليب؟', { icon: 'milk', label: 'حليب' }, [{ icon: 'soap', label: 'صابون' }, { icon: 'candle', label: 'شمعة' }, { icon: 'stone', label: 'حجر' }]],
    ['السمكة تعيش في', 'الماء', '، أين قطرة الماء؟', { icon: 'water_drop', label: 'ماء' }, [{ icon: 'fire', label: 'نار' }, { icon: 'snow', label: 'ثلج' }, { icon: 'mountain', label: 'جبل' }]],
    ['عند المطر نفتح', 'الشمسية', '، أين الشمسية؟', { icon: 'umbrella', label: 'شمسية' }, [{ icon: 'sandal', label: 'صندل' }, { icon: 'kite', label: 'طائرة ورقية' }, { icon: 'ball', label: 'كرة' }]],
    ['عكس السعيد هو', 'الحزين', '، أين الوجه الحزين؟', emotionItems[1], [emotionItems[0], ITEMS.nature[0], ITEMS.school_toys[10]]],
    ['عكس الحزين هو', 'السعيد', '، أين الوجه السعيد؟', emotionItems[0], [emotionItems[1], emotionItems[2], emotionItems[3]]],
    ['عكس النار الحارة هو', 'الثلج البارد', '، أين الثلج؟', ITEMS.nature[14], [ITEMS.nature[11], ITEMS.nature[0], { icon: 'candle', label: 'شمعة' }]],
    ['عكس الليل المظلم هو', 'الشمس نهاراً', '، أين الشمس؟', ITEMS.nature[0], [ITEMS.nature[1], ITEMS.nature[2], emotionItems[3]]],
    ['فرشاة الأسنان تنظف', 'الأسنان', '، أين الأسنان؟', bodyItems[6], [bodyItems[0], bodyItems[1], bodyItems[5]]],
    ['الوسادة نضع عليها رأسنا على', 'السرير', '، أين السرير؟', ITEMS.home_furniture[0], [ITEMS.home_furniture[2], ITEMS.home_furniture[6], ITEMS.vehicles[0]]],
    ['نكتب بالقلم على', 'الكتاب والدفتر', '، أين الكتاب؟', ITEMS.school_toys[0], [ITEMS.kitchen[1], ITEMS.clothes[4], ITEMS.bathroom[0]]],
    ['نلبس القفاز في', 'اليد', '، أين اليد؟', bodyItems[4], [bodyItems[5], bodyItems[0], bodyItems[1]]],
    ['نلبس القبعة على', 'الرأس', '— وما الذي يحمي البناء أيضاً؟', { icon: 'helmet', label: 'خوذة' }, [ITEMS.clothes[4], ITEMS.clothes[5], ITEMS.clothes[9]]],
    ['نقص الورق بـ', 'المقص', '، أين المقص؟', ITEMS.school_toys[2], [ITEMS.school_toys[1], ITEMS.school_toys[3], ITEMS.kitchen[2]]],
    ['إذا انقطع النور نستخدم', 'الكشاف', '، أين الكشاف؟', ITEMS.school_toys[13], [ITEMS.school_toys[5], ITEMS.clothes[4], ITEMS.kitchen[0]]],
    ['الماء والصابون لتنظيف', 'اليدين', '، أين الصابون؟', ITEMS.bathroom[0], [ITEMS.kitchen[8], ITEMS.kitchen[9], ITEMS.fruits[0]]],
    ['عندما نريد السفر لمكان بعيد جداً نركب', 'الطائرة', '، أين الطائرة؟', ITEMS.vehicles[3], [ITEMS.vehicles[5], ITEMS.home_furniture[2], ITEMS.clothes[6]]],
    ['في عيد الميلاد نضيء الشمعة على', 'الكعكة', '، أين الكعكة؟', ITEMS.foods[5], [ITEMS.veggies[2], ITEMS.veggies[3], ITEMS.kitchen[5]]],
    ['النجوم والقمر تزين', 'السماء ليلاً', '، أين النجمة؟', ITEMS.nature[2], [ITEMS.nature[0], ITEMS.nature[5], ITEMS.nature[6]]]
  ];

  logicPairs.forEach((p, i) => {
    cards.push(buildChoiceCard(476 + i, 'logic', p[0], p[1], p[2], p[3], p[4], 2200 + i));
  });

  global.MALIK_CARDS_PART2 = cards;
})(window);
