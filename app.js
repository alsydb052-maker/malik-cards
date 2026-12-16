/**
 * Malik Cards - Main Application Controller
 * Manages 500 flashcards, 10 worlds, audio/confetti celebrations,
 * interactive gift boxes every 5 cards, 50 collectible stickers, and PWA install.
 */
(function () {
  const STORAGE_KEY = 'malik_cards_state_v1';

  const ALL_CARDS = [
    ...(window.MALIK_CARDS_PART1 || []),
    ...(window.MALIK_CARDS_PART2 || [])
  ];
  const WORLDS = window.MALIK_WORLDS || [];

  const STICKERS = [
    { emoji: '🚀', name: 'صاروخ الفضاء السريع' },
    { emoji: '🦖', name: 'ديناصور لطيف' },
    { emoji: '👑', name: 'تاج البطل مالك' },
    { emoji: '🦄', name: 'حصان الأحلام' },
    { emoji: '🚂', name: 'القطار السعيد' },
    { emoji: '🦁', name: 'شبل الغابة الشجاع' },
    { emoji: '🎈', name: 'مهرجان البالونات' },
    { emoji: '🏆', name: 'كأس الذكاء الذهبي' },
    { emoji: '🚁', name: 'طائرة هليكوبتر' },
    { emoji: '🐼', name: 'دب الباندا اللطيف' },
    { emoji: '🌈', name: 'قوس قزح الملون' },
    { emoji: '🍦', name: 'مثلجات الصيف' },
    { emoji: '🚓', name: 'سيارة الشرطة السريعة' },
    { emoji: '🚒', name: 'سيارة الإطفاء البطلة' },
    { emoji: '🐳', name: 'الحوت الأزرق الضخم' },
    { emoji: '🦋', name: 'الفراشة الذهبية' },
    { emoji: '⚽', name: 'كرة القدم المرحة' },
    { emoji: '🎨', name: 'لوحة الرسام الصغير' },
    { emoji: '🎸', name: 'جيتار الموسيقى' },
    { emoji: '🛸', name: 'طبق فضائي مضحك' },
    { emoji: '🐢', name: 'سلحفاة البحر' },
    { emoji: '🎂', name: 'كعكة الاحتفال' },
    { emoji: '🧸', name: 'دبدوب مالك المفضل' },
    { emoji: '🚲', name: 'دراجة الأبطال' },
    { emoji: '🐘', name: 'فيل السيرك اللطيف' },
    { emoji: '🍓', name: 'فراولة لذيذة' },
    { emoji: '🌞', name: 'شمس الصباح المشرقة' },
    { emoji: '🌙', name: 'قمر الليل الهادئ' },
    { emoji: '🐙', name: 'أخطبوط البحر المرح' },
    { emoji: '🚒', name: 'شاحنة الإنقاذ' },
    { emoji: '🦒', name: 'زرافة طويلة الرقبة' },
    { emoji: '🐝', name: 'نحلة العسل النشيطة' },
    { emoji: '🎁', name: 'صندوق المفاجآت' },
    { emoji: '💎', name: 'جوهرة العبقرية' },
    { emoji: '🛸', name: 'رحلة إلى النجوم' },
    { emoji: '🥁', name: 'طبلة الإيقاع' },
    { emoji: '🦊', name: 'ثعلب الغابة الذكي' },
    { emoji: '🐧', name: 'بطريق القطب اللطيف' },
    { emoji: '🍉', name: 'بطيخ صيفي منعش' },
    { emoji: '🏎️', name: 'سيارة السباق الحمراء' },
    { emoji: '🎠', name: 'حصان الملاهي' },
    { emoji: '🦜', name: 'ببغاء ملون' },
    { emoji: '🧁', name: 'كب كيك بالفراولة' },
    { emoji: '🪁', name: 'طائرة ورقية طائرة' },
    { emoji: '🌟', name: 'نجمة التميز الكبرى' },
    { emoji: '🐬', name: 'دولفين القفز المائي' },
    { emoji: '🦉', name: 'بومة الحكمة' },
    { emoji: '🧩', name: 'لغز العباقرة' },
    { emoji: '🏅', name: 'ميدالية التفوق' },
    { emoji: '🎉', name: 'احتفال الـ ٥٠٠ كارت!' }
  ];

  const PRAISE_PHRASES = [
    (name) => `أحسنت يا ${name}!`,
    (name) => `ممتاز يا بطل ${name}!`,
    (name) => `شاطر يا ${name}!`,
    (name) => `رائع جداً يا ${name}!`,
    (name) => `يا سلام عليك يا ${name}!`,
    (name) => `عبقري صغير يا ${name}!`
  ];

  const defaultState = () => ({
    childName: 'مالك',
    stars: 0,
    solvedIds: [],
    unlockedGifts: [],
    roundProgress: 0, // 0..4 (at 5 -> gift!)
    lastCardIndex: 0,
    autoSpeak: true,
    sfx: true,
    vibrate: true
  });

  let state = loadState();
  let activeDeck = ALL_CARDS;
  let activeIndex = 0;
  let activeWorldTitle = 'كل الكروت';
  let cardLocked = false;
  let giftTapsRemaining = 3;
  let deferredInstallPrompt = null;

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultState();
      return { ...defaultState(), ...JSON.parse(raw) };
    } catch (_) {
      return defaultState();
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (_) {}
  }

  function toArabicDigits(num) {
    const digits = ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩'];
    return String(num).replace(/\d/g, (d) => digits[Number(d)]);
  }

  function vibrate(pattern) {
    if (state.vibrate && navigator.vibrate) {
      try { navigator.vibrate(pattern); } catch (_) {}
    }
  }

  // DOM refs
  const screens = {
    home: document.getElementById('screen-home'),
    game: document.getElementById('screen-game'),
    gifts: document.getElementById('screen-gifts')
  };
  const btnHome = document.getElementById('btn-home');
  const btnGifts = document.getElementById('btn-gifts');
  const btnSound = document.getElementById('btn-sound');
  const soundIcon = document.getElementById('sound-icon');
  const btnSettings = document.getElementById('btn-settings');
  const worldsGrid = document.getElementById('worlds-grid');
  const optionsGrid = document.getElementById('options-grid');
  const feedbackBanner = document.getElementById('feedback-banner');

  function showScreen(name) {
    Object.entries(screens).forEach(([k, el]) => {
      el.classList.toggle('active', k === name);
    });
    btnHome.classList.toggle('hidden', name === 'home');
    if (name === 'home') renderHome();
    if (name === 'gifts') renderGiftsRoom();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function syncHeaderAndNames() {
    const name = state.childName || 'مالك';
    document.getElementById('child-name-display').textContent = `بطلنا ${name}`;
    document.querySelectorAll('.hero-child-name, .footer-child-name, .gifts-child-name, .celeb-child-name').forEach((el) => {
      el.textContent = name;
    });
    document.getElementById('stars-count').textContent = toArabicDigits(state.stars);
    document.getElementById('gifts-count').textContent = toArabicDigits(state.unlockedGifts.length);
    document.getElementById('cards-solved-display').textContent = `${toArabicDigits(state.solvedIds.length)} / ${toArabicDigits(ALL_CARDS.length)} كارت`;
    soundIcon.textContent = state.sfx ? '🔊' : '🔇';
    window.MalikSound.setEnabled(state.sfx);
  }

  function renderHome() {
    syncHeaderAndNames();
    const heroCloud = document.getElementById('hero-cloud-container');
    if (heroCloud && !heroCloud.innerHTML) {
      heroCloud.innerHTML = window.MalikIllustrations.get('cloud');
    }

    const solvedSet = new Set(state.solvedIds);
    worldsGrid.innerHTML = '';
    WORLDS.forEach((w) => {
      const worldCards = ALL_CARDS.filter((c) => c.world === w.id);
      const solvedInWorld = worldCards.filter((c) => solvedSet.has(c.id)).length;
      const pct = worldCards.length ? Math.round((solvedInWorld / worldCards.length) * 100) : 0;

      const btn = document.createElement('button');
      btn.className = 'world-card';
      btn.style.borderColor = w.color + '55';
      btn.innerHTML = `
        <div class="world-emoji-box" style="background:${w.bg};">${w.emoji}</div>
        <div class="world-meta">
          <div class="world-title">${w.title}</div>
          <div class="world-desc">${w.desc}</div>
          <div class="world-prog-row">
            <div class="world-prog-bar">
              <div class="world-prog-fill" style="width:${pct}%;background:${w.color};"></div>
            </div>
            <span class="world-prog-num">${toArabicDigits(solvedInWorld)}/${toArabicDigits(worldCards.length)}</span>
          </div>
        </div>
      `;
      btn.addEventListener('click', () => {
        window.MalikSound.unlock();
        window.MalikSound.tap();
        startWorld(w);
      });
      worldsGrid.appendChild(btn);
    });
  }

  function startWorld(world) {
    activeDeck = ALL_CARDS.filter((c) => c.world === world.id);
    activeWorldTitle = `${world.emoji} ${world.title}`;
    const solvedSet = new Set(state.solvedIds);
    const firstUnsolved = activeDeck.findIndex((c) => !solvedSet.has(c.id));
    activeIndex = firstUnsolved >= 0 ? firstUnsolved : 0;
    showScreen('game');
    renderCard();
  }

  function startQuickPlay() {
    window.MalikSound.unlock();
    window.MalikSound.tap();
    activeDeck = ALL_CARDS;
    activeWorldTitle = '🌟 رحلة الـ ٥٠٠ كارت';
    const solvedSet = new Set(state.solvedIds);
    const nextIdx = activeDeck.findIndex((c) => !solvedSet.has(c.id));
    activeIndex = nextIdx >= 0 ? nextIdx : (state.lastCardIndex % activeDeck.length);
    showScreen('game');
    renderCard();
  }

  function startRandomPlay() {
    window.MalikSound.unlock();
    window.MalikSound.tap();
    const shuffled = ALL_CARDS.slice();
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    activeDeck = shuffled;
    activeIndex = 0;
    activeWorldTitle = '🎲 تحدي عشوائي ممتع';
    showScreen('game');
    renderCard();
  }

  function updateRoundDots() {
    const dots = document.querySelectorAll('#round-dots .r-dot');
    dots.forEach((d, idx) => {
      d.classList.toggle('done', idx < state.roundProgress);
    });
    const left = Math.max(1, 5 - state.roundProgress);
    document.getElementById('next-gift-in').textContent = toArabicDigits(left);
  }

  function getQuestionPlainText(c) {
    return `${c.before} ${c.highlight} ${c.after}`.replace(/\s+/g, ' ').trim();
  }

  function renderCard() {
    cardLocked = false;
    feedbackBanner.classList.add('hidden');
    feedbackBanner.classList.remove('try-again');

    const c = activeDeck[activeIndex];
    if (!c) return;

    if (activeDeck === ALL_CARDS) {
      state.lastCardIndex = activeIndex;
      saveState();
    }

    document.getElementById('world-title-pill').textContent = activeWorldTitle;
    document.getElementById('card-number-pill').textContent = `كرت ${toArabicDigits(c.id)}`;
    document.getElementById('card-question').innerHTML =
      `${c.before} <span class="q-highlight">${c.highlight}</span> ${c.after}`;

    const mascot = document.getElementById('card-mascot');
    mascot.innerHTML = window.MalikIllustrations.get('cloud');
    mascot.classList.remove('happy');

    updateRoundDots();

    optionsGrid.innerHTML = '';
    c.options.forEach((opt, idx) => {
      const btn = document.createElement('button');
      btn.className = 'option-btn';
      btn.type = 'button';
      btn.innerHTML = `
        <div class="option-svg-wrap">${window.MalikIllustrations.get(opt.icon)}</div>
        <span class="option-label-pill">${opt.label}</span>
        <span class="option-circle" aria-hidden="true">✓</span>
      `;
      btn.addEventListener('click', (e) => handleOptionClick(idx, btn, e));
      optionsGrid.appendChild(btn);
    });

    if (state.autoSpeak) {
      setTimeout(() => {
        window.MalikSound.speak(getQuestionPlainText(c));
      }, 220);
    }
  }

  function handleOptionClick(idx, btn, event) {
    if (cardLocked) return;
    window.MalikSound.unlock();
    const c = activeDeck[activeIndex];
    const chosen = c.options[idx];

    if (idx === c.correctIndex) {
      cardLocked = true;
      btn.classList.add('is-correct');
      document.getElementById('card-mascot').classList.add('happy');
      vibrate([30, 40, 60]);

      // Confetti burst from tapped button!
      const rect = btn.getBoundingClientRect();
      window.MalikConfetti.burstAt(rect.left + rect.width / 2, rect.top + rect.height / 2, 75);
      window.MalikSound.correct();

      const name = state.childName || 'مالك';
      const praise = PRAISE_PHRASES[Math.floor(Math.random() * PRAISE_PHRASES.length)](name);
      document.getElementById('feedback-emoji').textContent = ['🎉', '🌟', '🏆', '🥳', '✨'][Math.floor(Math.random() * 5)];
      document.getElementById('feedback-text').textContent = `${praise} (${chosen.label})`;
      feedbackBanner.classList.remove('hidden', 'try-again');

      let advanced = false;
      const advanceAfterPraise = () => {
        if (advanced) return;
        advanced = true;
        if (state.roundProgress >= 5) {
          state.roundProgress = 0;
          saveState();
          openGiftCelebration();
        } else {
          goToNextCard();
        }
      };

      setTimeout(() => {
        const praiseClip = window.MALIK_AUDIO_MAP && window.MALIK_AUDIO_MAP[praise]
          ? praise
          : 'أحسنت يا مالك!';
        if (state.sfx) {
          window.MalikSound.speakSequence([praiseClip, chosen.label], () => {
            setTimeout(advanceAfterPraise, 350);
          });
        } else {
          setTimeout(advanceAfterPraise, 1200);
        }
      }, 180);

      // Update stats
      state.stars += 1;
      if (!state.solvedIds.includes(c.id)) {
        state.solvedIds.push(c.id);
      }
      state.roundProgress += 1;
      saveState();
      syncHeaderAndNames();
      updateRoundDots();

      // Safety fallback in case audio playback stalls
      setTimeout(advanceAfterPraise, 4800);
    } else {
      // Gentle try-again feedback
      btn.classList.remove('is-wrong');
      void btn.offsetWidth; // trigger reflow for animation replay
      btn.classList.add('is-wrong');
      vibrate(35);
      window.MalikSound.wrong();

      const name = state.childName || 'مالك';
      document.getElementById('feedback-emoji').textContent = '💡';
      document.getElementById('feedback-text').textContent = `هذه ${chosen.label}.. جرّب صورة أخرى يا ${name}!`;
      feedbackBanner.classList.remove('hidden');
      feedbackBanner.classList.add('try-again');
      const retryClip = name === 'مالك' ? 'جرّب صورة أخرى يا مالك!' : 'حاول مرة أخرى يا بطل!';
      window.MalikSound.speakSequence([chosen.label, retryClip]);
    }
  }

  function goToNextCard() {
    if (activeIndex < activeDeck.length - 1) {
      activeIndex += 1;
    } else {
      activeIndex = 0;
    }
    renderCard();
  }

  function goToPrevCard() {
    window.MalikSound.unlock();
    window.MalikSound.tap();
    activeIndex = activeIndex > 0 ? activeIndex - 1 : activeDeck.length - 1;
    renderCard();
  }

  // --- GIFT CELEBRATION MODAL ---
  const celebModal = document.getElementById('celebration-modal');
  const stageBox = document.getElementById('celeb-stage-box');
  const stageReward = document.getElementById('celeb-stage-reward');
  const btnGiftBox = document.getElementById('btn-gift-box');
  const giftTapsLabel = document.getElementById('gift-taps-left');

  function openGiftCelebration() {
    giftTapsRemaining = 3;
    giftTapsLabel.textContent = `اضغط (${toArabicDigits(3)})`;
    stageBox.classList.remove('hidden');
    stageReward.classList.add('hidden');
    document.querySelectorAll('.pop-balloon').forEach((b) => b.classList.remove('popped'));
    celebModal.classList.remove('hidden');
    window.MalikConfetti.fireworks();
    const openClip = (state.childName || 'مالك') === 'مالك' ? 'رائع يا مالك! افتح هديتك!' : 'رائع يا مالك! افتح هديتك!';
    window.MalikSound.speak(openClip);
  }

  btnGiftBox.addEventListener('click', () => {
    window.MalikSound.unlock();
    if (giftTapsRemaining <= 0) return;
    giftTapsRemaining -= 1;
    btnGiftBox.classList.remove('shake');
    void btnGiftBox.offsetWidth;
    btnGiftBox.classList.add('shake');
    vibrate(40);

    if (giftTapsRemaining > 0) {
      window.MalikSound.giftTap(giftTapsRemaining);
      giftTapsLabel.textContent = `اضغط (${toArabicDigits(giftTapsRemaining)})`;
    } else {
      // UNLOCK REWARD!
      const nextIdx = state.unlockedGifts.length % STICKERS.length;
      if (!state.unlockedGifts.includes(nextIdx)) {
        state.unlockedGifts.push(nextIdx);
      }
      saveState();
      syncHeaderAndNames();

      const sticker = STICKERS[nextIdx];
      document.getElementById('reward-sticker-emoji').textContent = sticker.emoji;
      document.getElementById('reward-sticker-name').textContent = sticker.name;

      stageBox.classList.add('hidden');
      stageReward.classList.remove('hidden');
      window.MalikSound.giftOpen();
      window.MalikConfetti.fireworks();
      vibrate([50, 50, 100]);
      setTimeout(() => {
        window.MalikSound.speakSequence(['مبروك يا مالك!', sticker.name]);
      }, 550);
    }
  });

  document.querySelectorAll('.pop-balloon').forEach((b) => {
    b.addEventListener('click', (e) => {
      if (b.classList.contains('popped')) return;
      b.classList.add('popped');
      window.MalikSound.pop();
      vibrate(25);
      const r = b.getBoundingClientRect();
      window.MalikConfetti.burstAt(r.left + r.width / 2, r.top + r.height / 2, 30);
      e.stopPropagation();
    });
  });

  document.getElementById('btn-continue-after-gift').addEventListener('click', () => {
    window.MalikSound.tap();
    celebModal.classList.add('hidden');
    goToNextCard();
  });

  // --- GIFTS / STICKERS ROOM ---
  function renderGiftsRoom() {
    syncHeaderAndNames();
    const grid = document.getElementById('gifts-grid');
    document.getElementById('collected-gifts-num').textContent = toArabicDigits(state.unlockedGifts.length);
    document.getElementById('total-gifts-num').textContent = toArabicDigits(STICKERS.length);
    grid.innerHTML = '';
    const unlockedSet = new Set(state.unlockedGifts);

    STICKERS.forEach((st, idx) => {
      const isOpen = unlockedSet.has(idx);
      const tile = document.createElement('button');
      tile.className = `gift-tile ${isOpen ? '' : 'locked'}`;
      tile.innerHTML = `
        <span class="gift-tile-emoji">${isOpen ? st.emoji : '🎁'}</span>
        <span class="gift-tile-name">${isOpen ? st.name : `هدية ${toArabicDigits(idx + 1)}`}</span>
      `;
      if (isOpen) {
        tile.addEventListener('click', (e) => {
          window.MalikSound.unlock();
          window.MalikSound.pop();
          const r = tile.getBoundingClientRect();
          window.MalikConfetti.burstAt(r.left + r.width / 2, r.top + r.height / 2, 28);
          window.MalikSound.speak(st.name);
        });
      }
      grid.appendChild(tile);
    });
  }

  // --- PARENT SETTINGS MODAL ---
  const settingsModal = document.getElementById('settings-modal');
  const inputName = document.getElementById('input-child-name');
  const toggleAutoSpeak = document.getElementById('toggle-auto-speak');
  const toggleSfx = document.getElementById('toggle-sfx');
  const toggleVibrate = document.getElementById('toggle-vibrate');

  function openSettings() {
    inputName.value = state.childName || 'مالك';
    toggleAutoSpeak.checked = !!state.autoSpeak;
    toggleSfx.checked = !!state.sfx;
    toggleVibrate.checked = !!state.vibrate;
    settingsModal.classList.remove('hidden');
  }

  btnSettings.addEventListener('click', openSettings);
  document.getElementById('btn-close-settings').addEventListener('click', () => {
    settingsModal.classList.add('hidden');
  });

  inputName.addEventListener('input', () => {
    state.childName = inputName.value.trim() || 'مالك';
    saveState();
    syncHeaderAndNames();
  });
  toggleAutoSpeak.addEventListener('change', () => {
    state.autoSpeak = toggleAutoSpeak.checked;
    saveState();
  });
  toggleSfx.addEventListener('change', () => {
    state.sfx = toggleSfx.checked;
    saveState();
    syncHeaderAndNames();
  });
  toggleVibrate.addEventListener('change', () => {
    state.vibrate = toggleVibrate.checked;
    saveState();
  });

  document.getElementById('btn-jump-card').addEventListener('click', () => {
    const val = parseInt(document.getElementById('input-jump-card').value, 10);
    if (!isNaN(val) && val >= 1 && val <= ALL_CARDS.length) {
      settingsModal.classList.add('hidden');
      activeDeck = ALL_CARDS;
      activeIndex = val - 1;
      activeWorldTitle = '🌟 رحلة الـ ٥٠٠ كارت';
      showScreen('game');
      renderCard();
    }
  });

  document.getElementById('btn-reset-progress').addEventListener('click', () => {
    if (confirm('هل أنت متأكد من إعادة تصفير جميع النجوم والهدايا؟')) {
      const keepName = state.childName;
      state = defaultState();
      state.childName = keepName;
      saveState();
      settingsModal.classList.add('hidden');
      showScreen('home');
    }
  });

  // --- GLOBAL CONTROLS ---
  btnHome.addEventListener('click', () => {
    window.MalikSound.tap();
    showScreen('home');
  });

  btnGifts.addEventListener('click', () => {
    window.MalikSound.unlock();
    window.MalikSound.tap();
    showScreen('gifts');
  });

  btnSound.addEventListener('click', () => {
    state.sfx = !state.sfx;
    saveState();
    syncHeaderAndNames();
    if (state.sfx) {
      window.MalikSound.unlock();
      window.MalikSound.tap();
    }
  });

  document.getElementById('btn-quick-play').addEventListener('click', startQuickPlay);
  document.getElementById('btn-random-play').addEventListener('click', startRandomPlay);
  document.getElementById('hero-mascot-tap').addEventListener('click', () => {
    window.MalikSound.unlock();
    window.MalikSound.pop();
    const r = document.getElementById('hero-cloud-container').getBoundingClientRect();
    window.MalikConfetti.burstAt(r.left + r.width / 2, r.top + r.height / 2, 35);
    window.MalikSound.speak('أهلاً يا مالك! هيا نلعب!');
  });

  document.getElementById('btn-speak-question').addEventListener('click', () => {
    window.MalikSound.unlock();
    const c = activeDeck[activeIndex];
    if (c) window.MalikSound.speak(getQuestionPlainText(c));
  });

  document.getElementById('btn-prev-card').addEventListener('click', goToPrevCard);
  document.getElementById('btn-skip-card').addEventListener('click', () => {
    window.MalikSound.unlock();
    window.MalikSound.tap();
    goToNextCard();
  });

  // --- PWA INSTALL & SERVICE WORKER ---
  const installBanner = document.getElementById('install-banner');
  const btnInstallPwa = document.getElementById('btn-install-pwa');

  const isStandalone = window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone;
  const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent) && !window.MSStream;

  if (!isStandalone && isIOS) {
    installBanner.classList.remove('hidden');
    document.getElementById('install-hint-text').textContent = 'في سفاري: اضغط زر المشاركة ⬆️ ثم اختر «إضافة إلى الصفحة الرئيسية»';
    btnInstallPwa.textContent = 'طريقة التثبيت';
    btnInstallPwa.addEventListener('click', openSettings);
  }

  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredInstallPrompt = e;
    if (!isStandalone) {
      installBanner.classList.remove('hidden');
    }
  });

  btnInstallPwa.addEventListener('click', async () => {
    if (!deferredInstallPrompt) return;
    deferredInstallPrompt.prompt();
    const res = await deferredInstallPrompt.userChoice;
    if (res && res.outcome === 'accepted') {
      installBanner.classList.add('hidden');
    }
    deferredInstallPrompt = null;
  });

  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    });
  }

  // Initial render
  renderHome();
})();
