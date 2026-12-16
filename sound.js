/**
 * Malik Cards - Joyful Web Audio API Sound Engine + Offline Arabic Voice Player
 * Plays pre-generated Arabic MP3 clips via AudioContext.decodeAudioData()
 * (same audio pipeline as SFX -> zero autoplay or HTTP Range issues!)
 */
(function (global) {
  let ctx = null;
  let sfxEnabled = true;
  let activeSource = null;
  let activeHtmlAudio = null;
  let sequenceToken = 0;
  const decodedCache = new Map();
  const packCache = new Map();
  const packInFlight = new Map();

  function ensureCtx() {
    if (!ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) ctx = new AudioCtx();
    }
    if (ctx && ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }
    return ctx;
  }

  function playTone(freq, duration, type = 'sine', volume = 0.18, delay = 0, slideTo = null) {
    if (!sfxEnabled) return;
    const c = ensureCtx();
    if (!c) return;
    const t = c.currentTime + delay;
    const osc = c.createOscillator();
    const gain = c.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, t);
    if (slideTo) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(20, slideTo), t + duration);
    }
    gain.gain.setValueAtTime(0.001, t);
    gain.gain.linearRampToValueAtTime(volume, t + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.001, t + duration);
    osc.connect(gain);
    gain.connect(c.destination);
    osc.start(t);
    osc.stop(t + duration + 0.02);
  }

  function playNoiseBurst(duration = 0.14, volume = 0.12, delay = 0, highpass = 900) {
    if (!sfxEnabled) return;
    const c = ensureCtx();
    if (!c) return;
    const bufferSize = Math.floor(c.sampleRate * duration);
    const buffer = c.createBuffer(1, bufferSize, c.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufferSize * 0.35));
    }
    const noise = c.createBufferSource();
    noise.buffer = buffer;
    const filter = c.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.value = highpass;
    const gain = c.createGain();
    gain.gain.value = volume;
    noise.connect(filter);
    filter.connect(gain);
    gain.connect(c.destination);
    noise.start(c.currentTime + delay);
  }

  function stopSpeech() {
    sequenceToken += 1;
    if (activeSource) {
      try { activeSource.stop(); } catch (_) {}
      activeSource = null;
    }
    if (activeHtmlAudio) {
      try {
        activeHtmlAudio.pause();
        activeHtmlAudio.currentTime = 0;
      } catch (_) {}
      activeHtmlAudio = null;
    }
    if ('speechSynthesis' in window) {
      try { window.speechSynthesis.cancel(); } catch (_) {}
    }
  }

  function normalizeText(text) {
    return String(text || '').replace(/\s+/g, ' ').trim();
  }

  function base64ToArrayBuffer(b64) {
    const bin = atob(b64);
    const len = bin.length;
    const bytes = new Uint8Array(len);
    for (let i = 0; i < len; i++) {
      bytes[i] = bin.charCodeAt(i);
    }
    return bytes.buffer;
  }

  async function loadPack(packUrl) {
    if (packCache.has(packUrl)) return packCache.get(packUrl);
    if (packInFlight.has(packUrl)) return packInFlight.get(packUrl);
    const p = fetch(packUrl)
      .then((r) => {
        if (!r.ok) throw new Error('HTTP ' + r.status);
        return r.json();
      })
      .then((data) => {
        packCache.set(packUrl, data);
        packInFlight.delete(packUrl);
        return data;
      })
      .catch((err) => {
        packInFlight.delete(packUrl);
        throw err;
      });
    packInFlight.set(packUrl, p);
    return p;
  }

  async function loadDecodedBuffer(entry, audioCtx) {
    const cacheKey = Array.isArray(entry) ? entry[1] : entry;
    if (decodedCache.has(cacheKey)) return decodedCache.get(cacheKey);
    let arr;
    if (Array.isArray(entry)) {
      const [packRel, clipKey] = entry;
      const pack = await loadPack('./' + packRel);
      const b64 = pack[clipKey];
      if (!b64) throw new Error('Missing clip ' + clipKey);
      arr = base64ToArrayBuffer(b64);
    } else {
      const resp = await fetch('./' + entry);
      if (!resp.ok) throw new Error('HTTP ' + resp.status);
      arr = await resp.arrayBuffer();
    }
    const audioBuf = await audioCtx.decodeAudioData(arr);
    if (decodedCache.size > 100) {
      const firstKey = decodedCache.keys().next().value;
      decodedCache.delete(firstKey);
    }
    decodedCache.set(cacheKey, audioBuf);
    return audioBuf;
  }

  function playSingleClip(text, token, onDone) {
    const clean = normalizeText(text);
    const map = global.MALIK_AUDIO_MAP || {};
    const entry = map[clean];

    if (!entry) {
      fallbackSpeechSynthesis(clean, onDone);
      return;
    }

    const c = ensureCtx();

    if (c && typeof fetch === 'function') {
      loadDecodedBuffer(entry, c)
        .then((buffer) => {
          if (token !== sequenceToken || !sfxEnabled) {
            if (onDone) onDone();
            return;
          }
          if (c.state === 'suspended') {
            c.resume().catch(() => {});
          }
          const srcNode = c.createBufferSource();
          srcNode.buffer = buffer;
          const gainNode = c.createGain();
          gainNode.gain.value = 1.15;
          srcNode.connect(gainNode);
          gainNode.connect(c.destination);
          activeSource = srcNode;
          srcNode.onended = () => {
            if (activeSource === srcNode) activeSource = null;
            if (onDone) onDone();
          };
          srcNode.start(0);
        })
        .catch(() => {
          if (token !== sequenceToken || !sfxEnabled) {
            if (onDone) onDone();
            return;
          }
          fallbackSpeechSynthesis(clean, onDone);
        });
      return;
    }

    fallbackSpeechSynthesis(clean, onDone);
  }

  function fallbackSpeechSynthesis(text, onDone) {
    if (!('speechSynthesis' in window) || !text) {
      if (onDone) onDone();
      return;
    }
    try {
      const voices = window.speechSynthesis.getVoices();
      const arVoice = voices.find((v) => v.lang && v.lang.toLowerCase().startsWith('ar'));
      if (!arVoice) {
        if (onDone) onDone();
        return;
      }
      const utter = new SpeechSynthesisUtterance(text);
      utter.lang = 'ar-SA';
      utter.rate = 0.95;
      utter.pitch = 1.1;
      utter.voice = arVoice;
      utter.onend = () => { if (onDone) onDone(); };
      utter.onerror = () => { if (onDone) onDone(); };
      window.speechSynthesis.speak(utter);
    } catch (_) {
      if (onDone) onDone();
    }
  }

  const Sound = {
    unlock() {
      const c = ensureCtx();
      if (c && c.state === 'suspended') {
        c.resume().catch(() => {});
      }
    },

    setEnabled(enabled) {
      sfxEnabled = !!enabled;
      if (!sfxEnabled) stopSpeech();
    },

    isEnabled() {
      return sfxEnabled;
    },

    tap() {
      playTone(520, 0.08, 'sine', 0.14, 0, 760);
    },

    pop() {
      playTone(300, 0.09, 'sine', 0.22, 0, 920);
      playNoiseBurst(0.06, 0.16, 0.01, 1200);
    },

    correct() {
      const notes = [523.25, 659.25, 783.99, 1046.5];
      notes.forEach((n, idx) => {
        playTone(n, 0.22, 'triangle', 0.18, idx * 0.075);
      });
      playTone(1318.5, 0.3, 'sine', 0.12, 0.32);
      playTone(1567.98, 0.35, 'sine', 0.12, 0.39);
      playNoiseBurst(0.12, 0.12, 0.05, 1600);
      playNoiseBurst(0.12, 0.10, 0.22, 2200);
      [0.18, 0.28, 0.38, 0.48, 0.58].forEach((d) => {
        playNoiseBurst(0.07, 0.08, d, 1400);
      });
    },

    wrong() {
      playTone(320, 0.14, 'sine', 0.14, 0, 220);
      playTone(250, 0.18, 'sine', 0.13, 0.11, 180);
    },

    giftTap(step) {
      const base = 420 + (3 - step) * 140;
      playTone(base, 0.12, 'triangle', 0.20, 0, base * 1.35);
      playNoiseBurst(0.05, 0.09, 0, 1100);
    },

    giftOpen() {
      const melody = [
        [523.25, 0.14, 0],
        [659.25, 0.14, 0.1],
        [783.99, 0.14, 0.2],
        [1046.5, 0.45, 0.32],
        [987.77, 0.14, 0.48],
        [1046.5, 0.55, 0.62]
      ];
      melody.forEach(([f, dur, d]) => playTone(f, dur, 'triangle', 0.20, d));
      [0.05, 0.18, 0.32, 0.48, 0.64].forEach((d, idx) => {
        playNoiseBurst(0.14, 0.12, d, 1400 + idx * 300);
      });
    },

    speak(text) {
      if (!sfxEnabled || !text) return;
      stopSpeech();
      const token = sequenceToken;
      playSingleClip(text, token);
    },

    speakSequence(items, onDone) {
      if (!sfxEnabled || !items || !items.length) {
        if (onDone) onDone();
        return;
      }
      stopSpeech();
      const token = sequenceToken;
      let idx = 0;
      const next = () => {
        if (token !== sequenceToken || !sfxEnabled) return;
        if (idx >= items.length) {
          if (onDone) onDone();
          return;
        }
        const item = items[idx++];
        playSingleClip(item, token, () => {
          setTimeout(next, 90);
        });
      };
      next();
    }
  };

  global.MalikSound = Sound;
})(window);
