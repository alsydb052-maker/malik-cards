/**
 * Malik Cards - Worlds Metadata & Cards Part 1 (Cards 1 - 250)
 * Worlds 1 to 5 (50 cards each = 250 cards)
 */
(function (global) {
  const WORLDS = [
    { id: 'skills', title: 'كروت المهارات المتنوعة', emoji: '🌟', color: '#EC4899', bg: '#FDF2F8', desc: 'أول ٥٠ كارت ذكاء (تشمل كروتك المفضلة!)' },
    { id: 'animals', title: 'عالم الحيوانات والطيور', emoji: '🦁', color: '#F59E0B', bg: '#FFFBEB', desc: 'الحيوانات، الحشرات، الطيور وأصواتها' },
    { id: 'food', title: 'الفواكه والطعام اللذيذ', emoji: '🍓', color: '#EF4444', bg: '#FEF2F2', desc: 'فواكه، خضروات، وأطعمة صحية' },
    { id: 'home', title: 'بيتي والأدوات اليومية', emoji: '🏠', color: '#3B82F6', bg: '#EFF6FF', desc: 'أدوات المطبخ والحمام والملابس' },
    { id: 'nature', title: 'الطبيعة والفضاء والطقس', emoji: '☀️', color: '#0EA5E9', bg: '#F0F9FF', desc: 'السماء، الفصول، النباتات والطبيعة' },
    { id: 'colors', title: 'الألوان والأشكال الهندسية', emoji: '🎨', color: '#8B5CF6', bg: '#F5F3FF', desc: 'الألوان الجميلة والدائرة والمربع والمثلث' },
    { id: 'transport', title: 'المواصلات والسيارات', emoji: '🚗', color: '#10B981', bg: '#ECFDF5', desc: 'السيارة، القطار، الطائرة والسفينة' },
    { id: 'numbers', title: 'الأرقام والعد والمقارنات', emoji: '🔢', color: '#F97316', bg: '#FFF7ED', desc: 'الأرقام ١-٥، الكبير والصغير والثقيل' },
    { id: 'body', title: 'جسمي وحواسي ومشاعري', emoji: '👀', color: '#E11D48', bg: '#FFF1F2', desc: 'الحواس الخمس، النظافة والمشاعر' },
    { id: 'logic', title: 'الذكاء والمختلف والمتضادات', emoji: '🧩', color: '#6366F1', bg: '#EEF2FF', desc: 'اكتشف الصورة المختلفة والألغاز السهلة' }
  ];

  function card(id, world, before, highlight, after, options, correctIndex) {
    return { id, world, before, highlight, after, options, correctIndex };
  }

  // Deterministic pseudo-random helper so cards are always stable & reproducible
  function seededPick(list, count, seed, excludeSet) {
    const pool = list.filter((x) => !excludeSet.has(x.icon));
    const copy = pool.slice();
    let s = seed * 9301 + 49297;
    for (let i = copy.length - 1; i > 0; i--) {
      s = (s * 1664525 + 1013904223) >>> 0;
      const j = s % (i + 1);
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy.slice(0, count);
  }

  function buildChoiceCard(id, world, before, highlight, after, correctItem, distractorPool, seed) {
    const ex = new Set([correctItem.icon]);
    const distractors = seededPick(distractorPool, 3, seed, ex);
    const pos = (seed * 7 + id) % 4;
    const opts = distractors.slice();
    opts.splice(pos, 0, correctItem);
    return card(id, world, before, highlight, after, opts, pos);
  }

  // Shared rich item catalog with verified properties
  const ITEMS = {
    animals: [
      { icon: 'lion', label: 'أسد', legs: 4, habitat: 'forest', pet: false, sound: 'زئير', food: 'meat' },
      { icon: 'elephant', label: 'فيل', legs: 4, habitat: 'forest', pet: false, big: true },
      { icon: 'giraffe', label: 'زرافة', legs: 4, habitat: 'forest', pet: false, tall: true },
      { icon: 'cat', label: 'قطة', legs: 4, habitat: 'home', pet: true, sound: 'مياو' },
      { icon: 'dog', label: 'كلب', legs: 4, habitat: 'home', pet: true, sound: 'هو هو' },
      { icon: 'cow', label: 'بقرة', legs: 4, habitat: 'farm', pet: false, sound: 'مووو', gives: 'milk' },
      { icon: 'sheep', label: 'خروف', legs: 4, habitat: 'farm', pet: false, sound: 'ماء ماء', gives: 'wool' },
      { icon: 'horse', label: 'حصان', legs: 4, habitat: 'farm', pet: false, fast: true },
      { icon: 'rabbit', label: 'أرنب', legs: 4, habitat: 'farm', pet: true, loves: 'carrot' },
      { icon: 'monkey', label: 'قرد', legs: 2, habitat: 'forest', pet: false, loves: 'banana' },
      { icon: 'bear', label: 'دب', legs: 4, habitat: 'forest', pet: false, loves: 'honey' },
      { icon: 'duck', label: 'بطة', legs: 2, habitat: 'farm', swims: true, sound: 'كواك كواك' },
      { icon: 'chicken', label: 'دجاجة', legs: 2, habitat: 'farm', gives: 'egg', sound: 'بق بق' },
      { icon: 'bird', label: 'عصفور', legs: 2, flies: true, habitat: 'sky', sound: 'صوصو' },
      { icon: 'owl', label: 'بومة', legs: 2, flies: true, night: true },
      { icon: 'penguin', label: 'بطريق', legs: 2, habitat: 'cold', swims: true },
      { icon: 'fish', label: 'سمكة', legs: 0, habitat: 'sea', swims: true },
      { icon: 'whale', label: 'حوت', legs: 0, habitat: 'sea', swims: true, big: true },
      { icon: 'octopus', label: 'أخطبوط', legs: 8, habitat: 'sea', swims: true },
      { icon: 'crab', label: 'سلطعون', legs: 8, habitat: 'sea', swims: true },
      { icon: 'turtle', label: 'سلحفاة', legs: 4, slow: true, shell: true },
      { icon: 'frog', label: 'ضفدع', legs: 4, jumps: true, color: 'green' },
      { icon: 'bee', label: 'نحلة', legs: 6, insect: true, flies: true, makes: 'honey' },
      { icon: 'butterfly', label: 'فراشة', legs: 6, insect: true, flies: true },
      { icon: 'ant', label: 'نملة', legs: 6, insect: true, flies: false, tiny: true },
      { icon: 'worm', label: 'دودة', legs: 0, insect: true, flies: false },
      { icon: 'spider', label: 'عنكبوت', legs: 8, insect: true, flies: false },
      { icon: 'ladybug', label: 'دعسوقة', legs: 6, insect: true, flies: true, color: 'red' }
    ],
    fruits: [
      { icon: 'apple', label: 'تفاحة', color: 'red' },
      { icon: 'banana', label: 'موزة', color: 'yellow' },
      { icon: 'grapes', label: 'عنب', color: 'purple' },
      { icon: 'strawberry', label: 'فراولة', color: 'red' },
      { icon: 'watermelon', label: 'بطيخ', color: 'green' },
      { icon: 'orange_fruit', label: 'برتقالة', color: 'orange' },
      { icon: 'pear', label: 'كمثرى', color: 'green' },
      { icon: 'pineapple', label: 'أناناس', color: 'yellow' },
      { icon: 'cherry', label: 'كرز', color: 'red' }
    ],
    veggies: [
      { icon: 'carrot', label: 'جزر', color: 'orange' },
      { icon: 'tomato', label: 'طماطم', color: 'red' },
      { icon: 'potato', label: 'بطاطس', color: 'brown' },
      { icon: 'onion', label: 'بصل', color: 'purple' },
      { icon: 'cucumber', label: 'خيار', color: 'green' },
      { icon: 'corn', label: 'ذرة', color: 'yellow' },
      { icon: 'eggplant', label: 'باذنجان', color: 'purple' }
    ],
    foods: [
      { icon: 'bread', label: 'خبز' },
      { icon: 'cheese', label: 'جبن', color: 'yellow' },
      { icon: 'milk', label: 'حليب', color: 'white' },
      { icon: 'egg', label: 'بيضة', color: 'white' },
      { icon: 'honey', label: 'عسل', color: 'yellow' },
      { icon: 'cake', label: 'كعكة' },
      { icon: 'ice_cream', label: 'مثلجات', cold: true },
      { icon: 'pizza', label: 'بيتزا' }
    ],
    kitchen: [
      { icon: 'cup', label: 'كوب' },
      { icon: 'plate', label: 'طبق' },
      { icon: 'spoon', label: 'ملعقة' },
      { icon: 'fork', label: 'شوكة' },
      { icon: 'knife', label: 'سكين' },
      { icon: 'pot', label: 'قِدر الطبخ' },
      { icon: 'kettle', label: 'إبريق شاي' },
      { icon: 'fridge', label: 'ثلاجة' },
      { icon: 'sugar', label: 'مكعب سكر' },
      { icon: 'salt', label: 'ملح' }
    ],
    bathroom: [
      { icon: 'soap', label: 'صابون' },
      { icon: 'toothbrush', label: 'فرشاة أسنان' },
      { icon: 'towel', label: 'منشفة' },
      { icon: 'comb', label: 'مشط' },
      { icon: 'bathtub', label: 'حوض استحمام' }
    ],
    home_furniture: [
      { icon: 'bed', label: 'سرير' },
      { icon: 'pillow', label: 'وسادة' },
      { icon: 'chair', label: 'كرسي' },
      { icon: 'table', label: 'طاولة' },
      { icon: 'sofa', label: 'أريكة' },
      { icon: 'lamp', label: 'مصباح' },
      { icon: 'tv', label: 'تلفاز' },
      { icon: 'clock', label: 'ساعة' },
      { icon: 'key', label: 'مفتاح' },
      { icon: 'lock', label: 'قفل' },
      { icon: 'broom', label: 'مكنسة' },
      { icon: 'trash', label: 'سلة مهملات' }
    ],
    clothes: [
      { icon: 'shirt', label: 'قميص' },
      { icon: 'pants', label: 'بنطال' },
      { icon: 'jacket', label: 'جاكيت', season: 'winter' },
      { icon: 'dress', label: 'فستان' },
      { icon: 'shoe', label: 'حذاء', body: 'foot' },
      { icon: 'sock', label: 'جورب', body: 'foot' },
      { icon: 'sandal', label: 'صندل', season: 'summer' },
      { icon: 'hat', label: 'قبعة', body: 'head' },
      { icon: 'glasses', label: 'نظارة', body: 'eye' },
      { icon: 'glove', label: 'قفاز', body: 'hand' },
      { icon: 'umbrella', label: 'شمسية', season: 'rain' }
    ],
    school_toys: [
      { icon: 'book', label: 'كتاب' },
      { icon: 'pencil', label: 'قلم' },
      { icon: 'scissors', label: 'مقص' },
      { icon: 'ruler', label: 'مسطرة' },
      { icon: 'bag', label: 'حقيبة' },
      { icon: 'ball', label: 'كرة' },
      { icon: 'teddy', label: 'دبدوب' },
      { icon: 'blocks', label: 'مكعبات' },
      { icon: 'kite', label: 'طائرة ورقية' },
      { icon: 'balloon', label: 'بالون' },
      { icon: 'gift', label: 'هدية' },
      { icon: 'drum', label: 'طبلة' },
      { icon: 'scale', label: 'ميزان' },
      { icon: 'flashlight', label: 'كشاف' }
    ],
    nature: [
      { icon: 'sun', label: 'الشمس', sky: 'day', hot: true },
      { icon: 'moon', label: 'القمر', sky: 'night' },
      { icon: 'star', label: 'النجمة', sky: 'night' },
      { icon: 'cloud', label: 'الغيمة', sky: 'day' },
      { icon: 'rain', label: 'المطر', sky: 'rain' },
      { icon: 'rainbow', label: 'قوس قزح', sky: 'day' },
      { icon: 'tree', label: 'الشجرة', plant: true },
      { icon: 'flower', label: 'الزهرة', plant: true },
      { icon: 'palm', label: 'النخلة', plant: true },
      { icon: 'cactus', label: 'الصبار', plant: true },
      { icon: 'mountain', label: 'الجبل' },
      { icon: 'fire', label: 'النار', hot: true },
      { icon: 'water_drop', label: 'قطرة الماء' },
      { icon: 'leaf', label: 'ورقة شجر', plant: true },
      { icon: 'snow', label: 'الثلج', cold: true },
      { icon: 'lightning', label: 'البرق', sky: 'rain' }
    ],
    vehicles: [
      { icon: 'car', label: 'سيارة', where: 'road' },
      { icon: 'bus', label: 'حافلة', where: 'road' },
      { icon: 'train', label: 'قطار', where: 'rail' },
      { icon: 'airplane', label: 'طائرة', where: 'sky' },
      { icon: 'ship', label: 'سفينة', where: 'sea' },
      { icon: 'bicycle', label: 'دراجة', where: 'road' },
      { icon: 'rocket', label: 'صاروخ', where: 'space' },
      { icon: 'ambulance', label: 'إسعاف', where: 'road' },
      { icon: 'firetruck', label: 'إطفاء', where: 'road' },
      { icon: 'police_car', label: 'شرطة', where: 'road' }
    ]
  };

  // Expose catalog for Part 2
  global._MALIK_ITEMS = ITEMS;
  global._buildChoiceCard = buildChoiceCard;
  global._card = card;

  const cards = [];

  // =========================================================================
  // WORLD 1: كروت المهارات المتنوعة (Cards 1 - 50)
  // Cards 1 - 14 are the EXACT 14 cards from the user's uploaded images!
  // =========================================================================
  cards.push(
    card(1, 'skills', 'أي من هذه الأشياء نراه في', 'السماء ليلاً', '؟',
      [{ icon: 'sun', label: 'الشمس' }, { icon: 'tree', label: 'الشجرة' }, { icon: 'moon', label: 'القمر' }, { icon: 'car', label: 'السيارة' }], 2),
    card(2, 'skills', 'أي من هذه الحشرات', 'يصنع العسل', '؟',
      [{ icon: 'butterfly', label: 'فراشة' }, { icon: 'spider', label: 'عنكبوت' }, { icon: 'worm', label: 'دودة' }, { icon: 'bee', label: 'نحلة' }], 3),
    card(3, 'skills', 'أي من هذه الأشياء نستخدمه', 'لقياس الوقت', '؟',
      [{ icon: 'ruler', label: 'مسطرة' }, { icon: 'clock', label: 'ساعة' }, { icon: 'key', label: 'مفتاح' }, { icon: 'scale', label: 'ميزان' }], 1),
    card(4, 'skills', 'أي من هذه الحيوانات له', 'أربع أرجل', '؟',
      [{ icon: 'bird', label: 'عصفور' }, { icon: 'fish', label: 'سمكة' }, { icon: 'lion', label: 'أسد' }, { icon: 'bee', label: 'نحلة' }], 2),
    card(5, 'skills', 'أي من هذه الأشياء', 'يذوب في الماء', '؟',
      [{ icon: 'stone', label: 'حجر' }, { icon: 'wood', label: 'خشب' }, { icon: 'sugar', label: 'مكعب سكر' }, { icon: 'ball', label: 'كرة' }], 2),
    card(6, 'skills', 'أي من هذه الحشرات', 'يطير', '؟',
      [{ icon: 'turtle', label: 'سلحفاة' }, { icon: 'frog', label: 'ضفدع' }, { icon: 'ant', label: 'نملة' }, { icon: 'butterfly', label: 'فراشة' }], 3),
    card(7, 'skills', 'أي من هذه الأشياء نجده في', 'الحمام', '؟',
      [{ icon: 'clock', label: 'ساعة' }, { icon: 'toothbrush', label: 'فرشاة أسنان' }, { icon: 'book', label: 'كتاب' }, { icon: 'spoon', label: 'ملعقة' }], 1),
    card(8, 'skills', 'أي من هذه الأشياء', 'يجعلنا دافئين', 'في الشتاء؟',
      [{ icon: 'sandal', label: 'صندل' }, { icon: 'jacket', label: 'جاكيت' }, { icon: 'cup', label: 'كوب' }, { icon: 'ice_cream', label: 'مثلجات' }], 1),
    card(9, 'skills', 'أي من هذه الأشياء نستخدمه عند', 'نزول المطر', '؟',
      [{ icon: 'ball', label: 'كرة' }, { icon: 'glasses', label: 'نظارة' }, { icon: 'umbrella', label: 'شمسية' }, { icon: 'ice_cream', label: 'مثلجات' }], 2),
    card(10, 'skills', 'أي من هذه الأشياء', 'نلبسه', 'في قدمنا؟',
      [{ icon: 'hat', label: 'قبعة' }, { icon: 'glasses', label: 'نظارة' }, { icon: 'glove', label: 'قفاز' }, { icon: 'shoe', label: 'حذاء' }], 3),
    card(11, 'skills', 'أي من هذه الأشياء نستخدمه', 'لشرب الماء', '؟',
      [{ icon: 'plate', label: 'طبق' }, { icon: 'cup', label: 'كوب' }, { icon: 'book', label: 'كتاب' }, { icon: 'knife', label: 'سكين' }], 1),
    card(12, 'skills', 'أي من هذه الأشياء نستخدمه', 'لتنظيف أيدينا', '؟',
      [{ icon: 'spoon', label: 'ملعقة' }, { icon: 'soap', label: 'صابون' }, { icon: 'pencil', label: 'قلم' }, { icon: 'ball', label: 'كرة' }], 1),
    card(13, 'skills', 'أي من هذه الأشياء من', 'الفواكه', '؟',
      [{ icon: 'carrot', label: 'جزر' }, { icon: 'grapes', label: 'عنب' }, { icon: 'onion', label: 'بصل' }, { icon: 'potato', label: 'بطاطس' }], 1),
    card(14, 'skills', 'أي من هذه الحيوانات يعيش', 'معنا في البيت', '؟',
      [{ icon: 'lion', label: 'أسد' }, { icon: 'giraffe', label: 'زرافة' }, { icon: 'cat', label: 'قطة' }, { icon: 'elephant', label: 'فيل' }], 2)
  );

  // Cards 15 - 50 in 'skills': Rich everyday life skills & science for 3-year-olds
  const skillDefs = [
    ['أي من هذه الأشياء نستخدمه', 'لقياس الطول', '؟', { icon: 'ruler', label: 'مسطرة' }, [ITEMS.kitchen[0], ITEMS.home_furniture[8], ITEMS.school_toys[12], ITEMS.bathroom[0]]],
    ['أي من هذه الأشياء نستخدمه', 'لوزن الفواكه', '؟', { icon: 'scale', label: 'ميزان' }, [ITEMS.school_toys[3], ITEMS.school_toys[1], ITEMS.home_furniture[7], ITEMS.kitchen[2]]],
    ['أي من هذه الأشياء نستخدمه', 'للقص', '؟', { icon: 'scissors', label: 'مقص' }, [ITEMS.school_toys[1], ITEMS.kitchen[2], ITEMS.bathroom[3], ITEMS.home_furniture[8]]],
    ['أي من هذه الأشياء نستخدمه', 'للكتابة والرسم', '؟', { icon: 'pencil', label: 'قلم' }, [ITEMS.kitchen[2], ITEMS.bathroom[1], ITEMS.home_furniture[10], ITEMS.school_toys[5]]],
    ['أي من هذه الأشياء نستخدمه', 'للقراءة والتعلم', '؟', { icon: 'book', label: 'كتاب' }, [ITEMS.kitchen[1], ITEMS.clothes[4], ITEMS.school_toys[5], ITEMS.bathroom[0]]],
    ['أي من هذه الأشياء نفتح به', 'الباب والقفل', '؟', { icon: 'key', label: 'مفتاح' }, [ITEMS.kitchen[2], ITEMS.school_toys[1], ITEMS.clothes[8], ITEMS.home_furniture[5]]],
    ['أي من هذه الأشياء يضيء في', 'الظلام', '؟', { icon: 'flashlight', label: 'كشاف' }, [ITEMS.school_toys[0], ITEMS.kitchen[1], ITEMS.clothes[4], ITEMS.home_furniture[2]]],
    ['أي من هذه الأشياء نأكل به', 'الشوربة', '؟', { icon: 'spoon', label: 'ملعقة' }, [ITEMS.school_toys[1], ITEMS.bathroom[1], ITEMS.home_furniture[8], ITEMS.clothes[7]]],
    ['أي من هذه الأشياء يجعلك', 'ترى بوضوح', '؟', { icon: 'glasses', label: 'نظارة' }, [ITEMS.clothes[7], ITEMS.clothes[4], ITEMS.clothes[9], ITEMS.clothes[10]]],
    ['أي من هذه الأشياء نضعه على', 'الرأس', '؟', { icon: 'hat', label: 'قبعة' }, [ITEMS.clothes[4], ITEMS.clothes[5], ITEMS.clothes[9], ITEMS.clothes[1]]],
    ['أي من هذه الأشياء نلبسه في', 'أيدينا في البرد', '؟', { icon: 'glove', label: 'قفاز' }, [ITEMS.clothes[4], ITEMS.clothes[7], ITEMS.clothes[8], ITEMS.clothes[6]]],
    ['أي من هذه الأشياء نجده في', 'المطبخ', '؟', { icon: 'pot', label: 'قِدر الطبخ' }, [ITEMS.bathroom[4], ITEMS.home_furniture[0], ITEMS.school_toys[5], ITEMS.clothes[4]]],
    ['أي من هذه الأشياء نضع فيه', 'الكتب للمدرسة', '؟', { icon: 'bag', label: 'حقيبة' }, [ITEMS.kitchen[5], ITEMS.bathroom[2], ITEMS.home_furniture[11], ITEMS.clothes[6]]],
    ['أي من هذه الأشياء ننظف به', 'أسناننا', '؟', { icon: 'toothbrush', label: 'فرشاة أسنان' }, [ITEMS.bathroom[3], ITEMS.kitchen[2], ITEMS.school_toys[1], ITEMS.home_furniture[10]]],
    ['أي من هذه الأشياء نرتب به', 'شعرنا', '؟', { icon: 'comb', label: 'مشط' }, [ITEMS.bathroom[1], ITEMS.kitchen[3], ITEMS.school_toys[2], ITEMS.home_furniture[8]]],
    ['أي من هذه الأشياء يجفف', 'الماء عن أيدينا', '؟', { icon: 'towel', label: 'منشفة' }, [ITEMS.kitchen[1], ITEMS.school_toys[0], ITEMS.home_furniture[8], ITEMS.clothes[8]]],
    ['أي من هذه الأشياء ننام', 'فوقه بالليل', '؟', { icon: 'bed', label: 'سرير' }, [ITEMS.kitchen[7], ITEMS.bathroom[4], ITEMS.home_furniture[3], ITEMS.vehicles[0]]],
    ['أي من هذه الأشياء نضع عليها', 'رأسنا عند النوم', '؟', { icon: 'pillow', label: 'وسادة' }, [ITEMS.kitchen[5], ITEMS.school_toys[3], ITEMS.home_furniture[8], ITEMS.clothes[4]]],
    ['أي من هذه الأشياء يحفظ الطعام', 'بارداً وطازجاً', '؟', { icon: 'fridge', label: 'ثلاجة' }, [ITEMS.home_furniture[0], ITEMS.home_furniture[4], ITEMS.bathroom[4], ITEMS.school_toys[4]]],
    ['أي من هذه الأشياء نكنس به', 'الأرضية', '؟', { icon: 'broom', label: 'مكنسة' }, [ITEMS.kitchen[2], ITEMS.bathroom[1], ITEMS.school_toys[1], ITEMS.clothes[10]]],
    ['أي من هذه الأشياء نلقي فيه', 'القمامة', '؟', { icon: 'trash', label: 'سلة مهملات' }, [ITEMS.kitchen[5], ITEMS.home_furniture[1], ITEMS.school_toys[4], ITEMS.bathroom[2]]],
    ['أي من هذه الأشياء يجذب', 'الحديد والمفاتيح', '؟', { icon: 'magnet', label: 'مغناطيس' }, [ITEMS.school_toys[5], ITEMS.kitchen[8], ITEMS.food ? ITEMS.foods[0] : ITEMS.fruits[0], ITEMS.clothes[5]]],
    ['أي من هذه الأشياء', 'يطفو فوق الماء', '؟', { icon: 'wood', label: 'خشب' }, [{ icon: 'stone', label: 'حجر' }, { icon: 'key', label: 'مفتاح' }, { icon: 'coin', label: 'عملة' }, { icon: 'lock', label: 'قفل' }]],
    ['أي من هذه الأشياء', 'أثقل وزناً', '؟', { icon: 'stone', label: 'حجر' }, [{ icon: 'feather', label: 'ريشة' }, { icon: 'balloon', label: 'بالون' }, { icon: 'leaf', label: 'ورقة شجر' }, { icon: 'soap', label: 'فقاعة' }]],
    ['أي من هذه الأشياء', 'أخف وزناً', '؟', { icon: 'feather', label: 'ريشة' }, [{ icon: 'stone', label: 'حجر' }, { icon: 'fridge', label: 'ثلاجة' }, { icon: 'car', label: 'سيارة' }, { icon: 'elephant', label: 'فيل' }]],
    ['أي من هذه الأشياء', 'حار وساخن', '؟', { icon: 'fire', label: 'نار' }, [ITEMS.foods[6], ITEMS.nature[14], ITEMS.kitchen[0], ITEMS.fruits[4]]],
    ['أي من هذه الأشياء', 'بارد جداً', '؟', { icon: 'snow', label: 'ثلج' }, [ITEMS.nature[11], ITEMS.nature[0], ITEMS.kitchen[6], { icon: 'candle', label: 'شمعة' }]],
    ['أي من هذه الأشياء نصنع به', 'الموسيقى والإيقاع', '؟', { icon: 'drum', label: 'طبلة' }, [ITEMS.school_toys[0], ITEMS.kitchen[1], ITEMS.bathroom[0], ITEMS.home_furniture[9]]],
    ['أي من هذه الأشياء نلتقط به', 'الصور الجميلة', '؟', { icon: 'camera', label: 'كاميرا' }, [ITEMS.kitchen[2], ITEMS.clothes[4], ITEMS.school_toys[3], ITEMS.home_furniture[10]]],
    ['أي من هذه الأشياء نتحدث به مع', 'العائلة', '؟', { icon: 'phone', label: 'هاتف' }, [ITEMS.kitchen[1], ITEMS.bathroom[2], ITEMS.school_toys[2], ITEMS.clothes[7]]],
    ['أي من هذه الأشياء', 'حاذر أن تلمسه لأنه حاد', '؟', { icon: 'knife', label: 'سكين' }, [ITEMS.school_toys[6], ITEMS.home_furniture[1], ITEMS.school_toys[5], ITEMS.clothes[5]]],
    ['أي من هذه الأشياء نهديه في', 'الأعياد والمناسبات', '؟', { icon: 'gift', label: 'هدية' }, [ITEMS.home_furniture[11], ITEMS.home_furniture[10], ITEMS.kitchen[5], ITEMS.bathroom[3]]],
    ['أي من هذه الأشياء يطير في الهواء', 'بخيط طويل', '؟', { icon: 'kite', label: 'طائرة ورقية' }, [ITEMS.school_toys[7], ITEMS.kitchen[5], ITEMS.home_furniture[2], ITEMS.clothes[4]]],
    ['أي من هذه الأشياء يرتفع عالياً', 'في الحفلات', '؟', { icon: 'balloon', label: 'بالون' }, [ITEMS.nature[10], ITEMS.home_furniture[3], ITEMS.kitchen[7], { icon: 'stone', label: 'حجر' }]],
    ['أي من هذه الأشياء نشتري به', 'من المتجر', '؟', { icon: 'coin', label: 'عملة نقدية' }, [ITEMS.nature[13], ITEMS.school_toys[5], ITEMS.bathroom[0], ITEMS.kitchen[2]]],
    ['أي من هذه الأشياء يوضع على', 'رأس الملك', '؟', { icon: 'crown', label: 'تاج' }, [ITEMS.clothes[4], ITEMS.clothes[5], ITEMS.kitchen[1], ITEMS.school_toys[3]]]
  ];

  skillDefs.forEach((d, idx) => {
    cards.push(buildChoiceCard(15 + idx, 'skills', d[0], d[1], d[2], d[3], d[4], 100 + idx));
  });

  // =========================================================================
  // WORLD 2: عالم الحيوانات والطيور (Cards 51 - 100)
  // =========================================================================
  const allAnimals = ITEMS.animals;
  const animalQuestions = [
    ['أي من هذه الحيوانات يقول', '«مياو»', '؟', allAnimals.find(a => a.icon === 'cat'), allAnimals],
    ['أي من هذه الحيوانات يقول', '«هو هو»', '؟', allAnimals.find(a => a.icon === 'dog'), allAnimals],
    ['أي من هذه الحيوانات يقول', '«مووو» ويعطينا الحليب', '؟', allAnimals.find(a => a.icon === 'cow'), allAnimals],
    ['أي من هذه الحيوانات يقول', '«ماء ماء» ويعطينا الصوف', '؟', allAnimals.find(a => a.icon === 'sheep'), allAnimals],
    ['أي من هذه الطيور يقول', '«كواك كواك»', '؟', allAnimals.find(a => a.icon === 'duck'), allAnimals],
    ['أي من هذه الطيور يعطينا', 'البيض', '؟', allAnimals.find(a => a.icon === 'chicken'), allAnimals],
    ['أي من هذه الحيوانات هو', 'ملك الغابة', '؟', allAnimals.find(a => a.icon === 'lion'), allAnimals],
    ['أي من هذه الحيوانات له', 'خرطوم طويل', '؟', allAnimals.find(a => a.icon === 'elephant'), allAnimals],
    ['أي من هذه الحيوانات له', 'رقبة طويلة جداً', '؟', allAnimals.find(a => a.icon === 'giraffe'), allAnimals],
    ['أي من هذه الحيوانات يحب أكل', 'الجزر ويقفز', '؟', allAnimals.find(a => a.icon === 'rabbit'), allAnimals],
    ['أي من هذه الحيوانات يحب أكل', 'الموز ويتسلق الأشجار', '؟', allAnimals.find(a => a.icon === 'monkey'), allAnimals],
    ['أي من هذه الحيوانات يحب أكل', 'العسل', '؟', allAnimals.find(a => a.icon === 'bear'), allAnimals],
    ['أي من هذه الحيوانات يركب عليه الناس', 'ويجري بسرعة', '؟', allAnimals.find(a => a.icon === 'horse'), allAnimals],
    ['أي من هذه الحيوانات يحمل', 'بيته على ظهره ويمشي ببطء', '؟', allAnimals.find(a => a.icon === 'turtle'), allAnimals],
    ['أي من هذه الحيوانات لونه أخضر', 'ويقفز في الماء', '؟', allAnimals.find(a => a.icon === 'frog'), allAnimals],
    ['أي من هذه الحيوانات يعيش في', 'البحر', '؟', allAnimals.find(a => a.icon === 'fish'), allAnimals.filter(a => a.habitat !== 'sea')],
    ['أي من هذه الحيوانات هو', 'أكبر حيوان في البحر', '؟', allAnimals.find(a => a.icon === 'whale'), allAnimals.filter(a => a.icon !== 'whale')],
    ['أي من هذه الكائنات البحرية له', 'ثماني أذرع', '؟', allAnimals.find(a => a.icon === 'octopus'), allAnimals.filter(a => a.icon !== 'octopus')],
    ['أي من هذه الكائنات البحرية له', 'مقصات ويمشي جانبياً', '؟', allAnimals.find(a => a.icon === 'crab'), allAnimals.filter(a => a.icon !== 'crab')],
    ['أي من هذه الطيور يعيش في', 'البلاد الثلجية الباردة', '؟', allAnimals.find(a => a.icon === 'penguin'), allAnimals.filter(a => a.habitat !== 'cold')],
    ['أي من هذه الطيور يصحو في', 'الليل', 'ولها عينان كبيرتان؟', allAnimals.find(a => a.icon === 'owl'), allAnimals.filter(a => !a.night)],
    ['أي من هذه الحشرات تنسج', 'الشبكة', '؟', allAnimals.find(a => a.icon === 'spider'), allAnimals.filter(a => a.icon !== 'spider')],
    ['أي من هذه الحشرات صغيرة جداً', 'وتعمل بجد', '؟', allAnimals.find(a => a.icon === 'ant'), allAnimals.filter(a => a.icon !== 'ant')],
    ['أي من هذه الحشرات حمراء', 'وبها نقط سوداء', '؟', allAnimals.find(a => a.icon === 'ladybug'), allAnimals.filter(a => a.icon !== 'ladybug')],
    ['أي من هذه الكائنات يطير', 'وله أجنحة ملونة جميلة', '؟', allAnimals.find(a => a.icon === 'butterfly'), allAnimals.filter(a => !a.flies)]
  ];

  // Add 25 specific "أين الـ..." recognition cards for toddlers to complete 50 cards in World 2
  const recognitionAnimals = allAnimals.slice(0, 25);
  animalQuestions.forEach((q, i) => {
    cards.push(buildChoiceCard(51 + i, 'animals', q[0], q[1], q[2], q[3], q[4], 200 + i));
  });
  recognitionAnimals.forEach((a, i) => {
    cards.push(buildChoiceCard(76 + i, 'animals', 'اضغط على صورة', a.label, '!', a, allAnimals, 300 + i));
  });

  // =========================================================================
  // WORLD 3: الفواكه والطعام اللذيذ (Cards 101 - 150)
  // =========================================================================
  const allFoods = [...ITEMS.fruits, ...ITEMS.veggies, ...ITEMS.foods];
  const foodQuestions = [
    ['أي من هذه الفواكه لونه', 'أصفر ومنحني الشكل', '؟', ITEMS.fruits[1], allFoods.filter(f => f.color !== 'yellow')],
    ['أي من هذه الفواكه لونه', 'أحمر ومستدير', '؟', ITEMS.fruits[0], allFoods.filter(f => f.color !== 'red')],
    ['أي من هذه الفواكه كبير وأخضر', 'وأحمر من الداخل', '؟', ITEMS.fruits[4], allFoods.filter(f => f.icon !== 'watermelon')],
    ['أي من هذه الفواكه صغير', 'وأحمر وعليه نقط صفراء', '؟', ITEMS.fruits[3], allFoods.filter(f => f.icon !== 'strawberry')],
    ['أي من هذه الفواكه لونه', 'برتقالي وعصيره لذيذ', '؟', ITEMS.fruits[5], allFoods.filter(f => f.color !== 'orange')],
    ['أي من هذه الفواكه لونه أصفر', 'وله تاج أخضر', '؟', ITEMS.fruits[7], allFoods.filter(f => f.icon !== 'pineapple')],
    ['أي من هذه الفواكه حبتان', 'متصلتان معاً', '؟', ITEMS.fruits[8], allFoods.filter(f => f.icon !== 'cherry')],
    ['أي من هذه الفواكه لونه', 'أخضر وطري', '؟', ITEMS.fruits[6], allFoods.filter(f => f.color !== 'green')],
    ['أي من هذه الخضروات يحبه', 'الأرنب', '؟', ITEMS.veggies[0], allFoods.filter(f => f.icon !== 'carrot')],
    ['أي من هذه الخضروات لونه', 'أحمر', 'ونضعه في السلطة؟', ITEMS.veggies[1], allFoods.filter(f => f.color !== 'red')],
    ['أي من هذه الخضروات لونه', 'أخضر وطويل', '؟', ITEMS.veggies[4], allFoods.filter(f => f.color !== 'green')],
    ['أي من هذه الخضروات لونه', 'أصفر وله حبوب صغيرة', '؟', ITEMS.veggies[5], allFoods.filter(f => f.color !== 'yellow')],
    ['أي من هذه الخضروات لونه', 'بنفسجي', '؟', ITEMS.veggies[6], allFoods.filter(f => f.color !== 'purple')],
    ['أي من هذه الخضروات لونه', 'بني وينمو تحت الأرض', '؟', ITEMS.veggies[2], allFoods.filter(f => f.icon !== 'potato')],
    ['أي من هذه الأطعمة يصنعه', 'النحل', 'وهو حلو جداً؟', ITEMS.foods[4], allFoods.filter(f => f.icon !== 'honey')],
    ['أي من هذه المشروبات لونه أبيض', 'ويقوي عظامنا', '؟', ITEMS.foods[2], allFoods.filter(f => f.icon !== 'milk')],
    ['أي من هذه الأطعمة تعطيه لنا', 'الدجاجة', '؟', ITEMS.foods[3], allFoods.filter(f => f.icon !== 'egg')],
    ['أي من هذه الأطعمة نحتفل به في', 'عيد الميلاد', 'وعليه شمعة؟', ITEMS.foods[5], allFoods.filter(f => f.icon !== 'cake')],
    ['أي من هذه الأطعمة', 'بارد وحلو', 'نأكله في الصيف؟', ITEMS.foods[6], allFoods.filter(f => f.icon !== 'ice_cream')],
    ['أي من هذه الأطعمة لونه أصفر', 'وبها ثقوب ويحبها الفأر', '؟', ITEMS.foods[1], allFoods.filter(f => f.icon !== 'cheese')],
    ['أي من هذه الأشياء من', 'الخضروات', '؟', ITEMS.veggies[0], ITEMS.fruits],
    ['أي من هذه الأشياء من', 'الخضروات', '؟', ITEMS.veggies[4], ITEMS.fruits],
    ['أي من هذه الأشياء من', 'الفواكه', '؟', ITEMS.fruits[0], ITEMS.veggies],
    ['أي من هذه الأشياء من', 'الفواكه', '؟', ITEMS.fruits[3], ITEMS.veggies],
    ['أي من هذه الأشياء من', 'الفواكه', '؟', ITEMS.fruits[5], ITEMS.veggies],
    ['أي من هذه الأشياء', 'يؤكل في الفطور', 'مع الجبن؟', ITEMS.foods[0], ITEMS.veggies]
  ];
  foodQuestions.forEach((q, i) => {
    cards.push(buildChoiceCard(101 + i, 'food', q[0], q[1], q[2], q[3], q[4], 400 + i));
  });
  // 24 direct recognition cards across all foods
  allFoods.slice(0, 24).forEach((f, i) => {
    cards.push(buildChoiceCard(127 + i, 'food', 'أين صورة', f.label, '؟', f, allFoods, 500 + i));
  });

  // =========================================================================
  // WORLD 4: بيتي والأدوات اليومية (Cards 151 - 200)
  // =========================================================================
  const allHome = [...ITEMS.kitchen, ...ITEMS.bathroom, ...ITEMS.home_furniture, ...ITEMS.clothes];
  const homeQuestions = [
    ['أي من هذه الأشياء نضع فيه', 'الطعام لنأكل منه', '؟', ITEMS.kitchen[1], allHome.filter(x => x.icon !== 'plate')],
    ['أي من هذه الأشياء نغرف به', 'الأرز والحساء', '؟', ITEMS.kitchen[2], allHome.filter(x => x.icon !== 'spoon')],
    ['أي من هذه الأشياء نستخدمه', 'لتناول المعكرونة', '؟', ITEMS.kitchen[3], allHome.filter(x => x.icon !== 'fork')],
    ['أي من هذه الأشياء نغلي فيه', 'الماء والشاي', '؟', ITEMS.kitchen[6], allHome.filter(x => x.icon !== 'kettle')],
    ['أي من هذه الأشياء نجده في', 'الحمام', 'للاستحمام؟', ITEMS.bathroom[4], [...ITEMS.kitchen, ...ITEMS.home_furniture]],
    ['أي من هذه الأشياء نجلس عليه', 'في الغرفة', '؟', ITEMS.home_furniture[2], [...ITEMS.kitchen, ...ITEMS.bathroom]],
    ['أي من هذه الأشياء نضع عليه', 'الطعام والكتب', '؟', ITEMS.home_furniture[3], [...ITEMS.kitchen, ...ITEMS.bathroom]],
    ['أي من هذه الأشياء تجلس عليه العائلة', 'في الصالة', '؟', ITEMS.home_furniture[4], [...ITEMS.kitchen, ...ITEMS.bathroom]],
    ['أي من هذه الأشياء نشاهد فيه', 'برامج الأطفال', '؟', ITEMS.home_furniture[6], [...ITEMS.kitchen, ...ITEMS.bathroom]],
    ['أي من هذه الأشياء نغلق به', 'الباب والصندوق', '؟', ITEMS.home_furniture[9], allHome.filter(x => x.icon !== 'lock')],
    ['أي من هذه الأشياء يضفي', 'النور', 'في الغرفة؟', ITEMS.home_furniture[5], [...ITEMS.kitchen, ...ITEMS.clothes]],
    ['أي من هذه الأشياء نلبسه في', 'أرجلنا تحت الحذاء', '؟', ITEMS.clothes[5], allHome.filter(x => x.icon !== 'sock')],
    ['أي من هذه الأشياء تلبسه الفتاة', 'في الحفلات', '؟', ITEMS.clothes[3], allHome.filter(x => x.icon !== 'dress')],
    ['أي من هذه الأشياء نلبسه في', 'الجزء العلوي من الجسم', '؟', ITEMS.clothes[0], [ITEMS.clothes[1], ITEMS.clothes[4], ITEMS.clothes[5], ITEMS.clothes[7]]],
    ['أي من هذه الأشياء نلبسه في', 'أرجلنا في الصيف', 'على الشاطئ؟', ITEMS.clothes[6], [ITEMS.clothes[2], ITEMS.clothes[9], ITEMS.clothes[0], ITEMS.clothes[7]]],
    ['أي من هذه الأشياء نضيفه للطعام', 'ليكون حلواً', '؟', ITEMS.kitchen[8], allHome.filter(x => x.icon !== 'sugar')],
    ['أي من هذه الأشياء نضيفه للطعام', 'ليكون مالحاً', '؟', ITEMS.kitchen[9], allHome.filter(x => x.icon !== 'salt')]
  ];
  homeQuestions.forEach((q, i) => {
    cards.push(buildChoiceCard(151 + i, 'home', q[0], q[1], q[2], q[3], q[4], 600 + i));
  });
  // 33 recognition cards for home & clothes
  allHome.slice(0, 33).forEach((h, i) => {
    cards.push(buildChoiceCard(168 + i, 'home', 'اضغط على صورة', h.label, '!', h, allHome, 700 + i));
  });

  // =========================================================================
  // WORLD 5: الطبيعة والفضاء والطقس (Cards 201 - 250)
  // =========================================================================
  const allNature = ITEMS.nature;
  const natureQuestions = [
    ['أي من هذه الأشياء ينير السماء', 'في النهار', 'ويدفئ الأرض؟', allNature[0], allNature.filter(n => n.sky !== 'day')],
    ['أي من هذه الأشياء يلمع في', 'السماء ليلاً', 'بجانب القمر؟', allNature[2], allNature.filter(n => n.sky !== 'night')],
    ['أي من هذه الأشياء تسبح في', 'السماء', 'وينزل منها المطر؟', allNature[3], allNature.filter(n => n.icon !== 'cloud' && n.icon !== 'rain')],
    ['أي من هذه الأشياء ينزل من الغيوم', 'ليسقي النباتات', '؟', allNature[4], allNature.filter(n => n.icon !== 'rain')],
    ['أي من هذه الأشياء يظهر بألوانه السبعة', 'بعد المطر', '؟', allNature[5], allNature.filter(n => n.icon !== 'rainbow')],
    ['أي من هذه الأشياء نراه عند', 'العاصفة والرعد', 'في السماء؟', allNature[15], allNature.filter(n => n.icon !== 'lightning')],
    ['أي من هذه النباتات يعطينا', 'الظل والخشب', '؟', allNature[6], allNature.filter(n => !n.plant && n.icon !== 'sun')],
    ['أي من هذه النباتات رائحته', 'جميلة وملون', '؟', allNature[7], allNature.filter(n => n.icon !== 'flower')],
    ['أي من هذه الأشجار يعطينا', 'التمر اللذيذ', '؟', allNature[8], allNature.filter(n => n.icon !== 'palm')],
    ['أي من هذه النباتات يعيش في', 'الصحراء', 'وله أشواك؟', allNature[9], allNature.filter(n => n.icon !== 'cactus')],
    ['أي من هذه الأشياء مرتفع جداً', 'وعلى قمته ثلج', '؟', allNature[10], allNature.filter(n => n.icon !== 'mountain')],
    ['أي من هذه الأشياء', 'نشربه لنحيا', 'وتعيش فيه الأسماك؟', allNature[12], allNature.filter(n => n.icon !== 'water_drop')],
    ['أي من هذه الأشياء', 'يسقط من الشجرة في الخريف', '؟', allNature[13], allNature.filter(n => n.icon !== 'leaf')],
    ['أي من هذه الأشياء يدفئنا لكن يجب', 'ألا نقترب منه', '؟', allNature[11], allNature.filter(n => n.icon !== 'fire')],
    ['أي من هذه الأشياء يتساقط في', 'الشتاء البارد', 'ولونه أبيض؟', allNature[14], allNature.filter(n => n.icon !== 'snow')],
    ['أي من هذه الكائنات يسبح في', 'الماء', '؟', ITEMS.animals.find(a => a.icon === 'fish'), [allNature[0], allNature[1], allNature[10], allNature[11]]],
    ['أي من هذه الأشياء ينير الأرض', 'نهاراً', '؟', allNature[0], [allNature[1], allNature[2], allNature[14], allNature[15]]],
    ['أي من هذه الأشياء نراه', 'في الليل', '؟', allNature[1], [allNature[0], allNature[5], allNature[6], allNature[7]]]
  ];
  natureQuestions.forEach((q, i) => {
    cards.push(buildChoiceCard(201 + i, 'nature', q[0], q[1], q[2], q[3], q[4], 800 + i));
  });
  // 32 recognition & nature pairing cards
  for (let i = 0; i < 32; i++) {
    const target = allNature[i % allNature.length];
    const promptType = i < 16 ? ['أين صورة', target.label, '؟'] : ['اختر الشكل الذي يدل على', target.label, '!'];
    cards.push(buildChoiceCard(219 + i, 'nature', promptType[0], promptType[1], promptType[2], target, allNature, 900 + i));
  }

  global.MALIK_WORLDS = WORLDS;
  global.MALIK_CARDS_PART1 = cards;
})(window);
