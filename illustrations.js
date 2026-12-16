/**
 * Malik Cards - Custom Cute Flat-Outline Cartoon SVG Library
 * Style matches the uploaded flashcard worksheets:
 * thick rounded dark-slate outlines (#2D3748), cheerful pastel/vibrant fills,
 * cute friendly faces, and a soft oval shadow underneath.
 */
(function (global) {
  const S = '#2D3748';
  const shadow = '<ellipse cx="60" cy="109" rx="34" ry="5.5" fill="#E2E8F0" opacity="0.8"/>';
  const eyes = (cx1, cy, cx2, r = 3.2) =>
    `<circle cx="${cx1}" cy="${cy}" r="${r}" fill="#fff" stroke="${S}" stroke-width="2"/><circle cx="${cx1}" cy="${cy}" r="${r * 0.45}" fill="${S}"/><circle cx="${cx2}" cy="${cy}" r="${r}" fill="#fff" stroke="${S}" stroke-width="2"/><circle cx="${cx2}" cy="${cy}" r="${r * 0.45}" fill="${S}"/>`;
  const dotEyes = (cx1, cy, cx2, r = 2.6) =>
    `<circle cx="${cx1}" cy="${cy}" r="${r}" fill="${S}"/><circle cx="${cx2}" cy="${cy}" r="${r}" fill="${S}"/>`;
  const smile = (cx, cy, w = 8, h = 5) =>
    `<path d="M${cx - w / 2} ${cy} Q${cx} ${cy + h} ${cx + w / 2} ${cy}" fill="none" stroke="${S}" stroke-width="2.4" stroke-linecap="round"/>`;
  const blush = (cx1, cy, cx2) =>
    `<ellipse cx="${cx1}" cy="${cy}" rx="4" ry="2.2" fill="#FDA4AF" opacity="0.8"/><ellipse cx="${cx2}" cy="${cy}" rx="4" ry="2.2" fill="#FDA4AF" opacity="0.8"/>`;

  const wrap = (inner) =>
    `<svg viewBox="0 0 120 120" class="card-svg" xmlns="http://www.w3.org/2000/svg">${shadow}${inner}</svg>`;

  function makeColorSplash(fill, strokeColor = S) {
    return wrap(`
      <path d="M60 18 C78 18 96 28 98 46 C100 62 90 68 95 80 C99 90 85 99 68 97 C54 95 45 102 32 95 C18 88 20 72 25 60 C28 48 18 36 30 26 C40 18 48 18 60 18 Z"
            fill="${fill}" stroke="${strokeColor}" stroke-width="3.2" stroke-linejoin="round"/>
      <ellipse cx="44" cy="36" rx="7" ry="3.5" transform="rotate(-25 44 36)" fill="#fff" opacity="0.45"/>
      ${dotEyes(49, 57, 71, 3)}
      ${smile(60, 66, 12, 7)}
    `);
  }

  function makeNumberBubble(numStr, fill) {
    return wrap(`
      <circle cx="60" cy="57" r="38" fill="${fill}" stroke="${S}" stroke-width="3.2"/>
      <circle cx="60" cy="57" r="31" fill="none" stroke="#fff" stroke-width="2.5" stroke-dasharray="6 4" opacity="0.7"/>
      <text x="60" y="71" text-anchor="middle" font-size="44" font-weight="900" fill="#fff" stroke="${S}" stroke-width="2" font-family="Tajawal, Arial, sans-serif">${numStr}</text>
    `);
  }

  function makeDots(count, fill) {
    const coords = {
      1: [[60, 57]],
      2: [[42, 57], [78, 57]],
      3: [[60, 38], [41, 72], [79, 72]],
      4: [[42, 42], [78, 42], [42, 74], [78, 74]],
      5: [[40, 40], [80, 40], [60, 58], [40, 76], [80, 76]]
    }[count] || [[60, 57]];
    const dotsSvg = coords
      .map(([x, y]) => `<circle cx="${x}" cy="${y}" r="11" fill="${fill}" stroke="${S}" stroke-width="3"/><circle cx="${x - 3}" cy="${y - 3}" r="2.5" fill="#fff" opacity="0.7"/>`)
      .join('');
    return wrap(`<rect x="18" y="18" width="84" height="80" rx="18" fill="#FFFDF7" stroke="#CBD5E1" stroke-width="2.5" stroke-dasharray="6 4"/>${dotsSvg}`);
  }

  const ICONS = {
    // --- SKY & NATURE ---
    sun: wrap(`
      ${[0,30,60,90,120,150,180,210,240,270,300,330].map(a =>
        `<line x1="60" y1="57" x2="${60 + 44 * Math.cos(a * Math.PI / 180)}" y2="${57 + 44 * Math.sin(a * Math.PI / 180)}" stroke="#FBBF24" stroke-width="5" stroke-linecap="round"/>`
      ).join('')}
      <circle cx="60" cy="57" r="27" fill="#FCD34D" stroke="${S}" stroke-width="3.2"/>
      ${eyes(50, 54, 70, 4)}
      ${blush(44, 62, 76)}
      ${smile(60, 62, 10, 6)}
    `),

    moon: wrap(`
      <path d="M76 22 C46 22 28 45 30 68 C32 90 54 102 78 96 C57 93 48 77 48 60 C48 41 59 27 76 22 Z"
            fill="#FDE047" stroke="${S}" stroke-width="3.2" stroke-linejoin="round"/>
      <circle cx="57" cy="48" r="3" fill="#F59E0B" opacity="0.6"/>
      <circle cx="63" cy="70" r="2.2" fill="#F59E0B" opacity="0.6"/>
      <circle cx="80" cy="40" r="2.8" fill="#FBBF24"/>
      <circle cx="88" cy="58" r="2" fill="#FBBF24"/>
    `),

    star: wrap(`
      <polygon points="60,16 72,41 99,45 79,64 84,91 60,78 36,91 41,64 21,45 48,41"
               fill="#FBBF24" stroke="${S}" stroke-width="3.2" stroke-linejoin="round"/>
      ${dotEyes(52, 54, 68, 2.8)}
      ${blush(47, 61, 73)}
      ${smile(60, 61, 10, 6)}
    `),

    cloud: wrap(`
      <path d="M32 78 C20 78 14 69 16 58 C18 48 27 44 34 46 C38 33 52 27 65 32 C74 35 79 42 81 48 C91 48 99 55 98 65 C97 74 89 78 78 78 Z"
            fill="#E0F2FE" stroke="${S}" stroke-width="3.2" stroke-linejoin="round"/>
      ${dotEyes(50, 58, 68, 2.8)}
      ${blush(43, 64, 75)}
      ${smile(59, 63, 10, 5)}
    `),

    rain: wrap(`
      <path d="M32 62 C21 62 16 54 18 45 C20 37 28 34 34 36 C38 24 51 19 63 24 C71 27 75 33 77 38 C86 38 93 44 92 52 C91 59 84 62 74 62 Z"
            fill="#CBD5E1" stroke="${S}" stroke-width="3"/>
      <path d="M38 72 Q33 82 38 86 Q43 82 38 72 Z" fill="#38BDF8" stroke="${S}" stroke-width="2.2"/>
      <path d="M58 75 Q53 85 58 89 Q63 85 58 75 Z" fill="#38BDF8" stroke="${S}" stroke-width="2.2"/>
      <path d="M77 71 Q72 81 77 85 Q82 81 77 71 Z" fill="#38BDF8" stroke="${S}" stroke-width="2.2"/>
    `),

    rainbow: wrap(`
      <path d="M20 82 A40 40 0 0 1 100 82" fill="none" stroke="#EF4444" stroke-width="8" stroke-linecap="round"/>
      <path d="M27 82 A33 33 0 0 1 93 82" fill="none" stroke="#F59E0B" stroke-width="8" stroke-linecap="round"/>
      <path d="M34 82 A26 26 0 0 1 86 82" fill="none" stroke="#FACC15" stroke-width="8" stroke-linecap="round"/>
      <path d="M41 82 A19 19 0 0 1 79 82" fill="none" stroke="#22C55E" stroke-width="8" stroke-linecap="round"/>
      <path d="M48 82 A12 12 0 0 1 72 82" fill="none" stroke="#38BDF8" stroke-width="8" stroke-linecap="round"/>
      <circle cx="24" cy="84" r="10" fill="#fff" stroke="${S}" stroke-width="2.5"/>
      <circle cx="96" cy="84" r="10" fill="#fff" stroke="${S}" stroke-width="2.5"/>
    `),

    tree: wrap(`
      <rect x="53" y="68" width="14" height="34" rx="4" fill="#92400E" stroke="${S}" stroke-width="3"/>
      <circle cx="60" cy="40" r="22" fill="#22C55E" stroke="${S}" stroke-width="3"/>
      <circle cx="42" cy="56" r="18" fill="#4ADE80" stroke="${S}" stroke-width="3"/>
      <circle cx="78" cy="56" r="18" fill="#16A34A" stroke="${S}" stroke-width="3"/>
      <circle cx="60" cy="52" r="17" fill="#4ADE80"/>
    `),

    flower: wrap(`
      <path d="M60 60 L60 100" stroke="#16A34A" stroke-width="5" stroke-linecap="round"/>
      <path d="M60 84 Q75 76 76 86 Q68 92 60 84 Z" fill="#4ADE80" stroke="${S}" stroke-width="2.5"/>
      ${[0,60,120,180,240,300].map(a =>
        `<circle cx="${60 + 18 * Math.cos(a * Math.PI / 180)}" cy="${44 + 18 * Math.sin(a * Math.PI / 180)}" r="12" fill="#F472B6" stroke="${S}" stroke-width="2.8"/>`
      ).join('')}
      <circle cx="60" cy="44" r="13" fill="#FDE047" stroke="${S}" stroke-width="2.8"/>
      ${dotEyes(55, 42, 65, 2)}
      ${smile(60, 47, 7, 4)}
    `),

    palm: wrap(`
      <path d="M56 102 Q58 72 64 46 L72 48 Q66 74 66 102 Z" fill="#B45309" stroke="${S}" stroke-width="3"/>
      <path d="M66 44 Q42 26 24 44 Q44 46 66 44 Z" fill="#22C55E" stroke="${S}" stroke-width="2.8"/>
      <path d="M66 44 Q88 24 104 44 Q85 46 66 44 Z" fill="#22C55E" stroke="${S}" stroke-width="2.8"/>
      <path d="M66 44 Q48 16 32 20 Q50 32 66 44 Z" fill="#4ADE80" stroke="${S}" stroke-width="2.8"/>
      <path d="M66 44 Q84 16 98 22 Q82 34 66 44 Z" fill="#4ADE80" stroke="${S}" stroke-width="2.8"/>
      <circle cx="61" cy="50" r="5" fill="#78350F" stroke="${S}" stroke-width="2"/>
      <circle cx="71" cy="51" r="5" fill="#78350F" stroke="${S}" stroke-width="2"/>
    `),

    cactus: wrap(`
      <rect x="49" y="26" width="22" height="74" rx="11" fill="#22C55E" stroke="${S}" stroke-width="3"/>
      <path d="M49 58 L36 58 Q28 58 28 48 L28 40" fill="none" stroke="#22C55E" stroke-width="14" stroke-linecap="round"/>
      <path d="M49 58 L36 58 Q28 58 28 48 L28 40" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round"/>
      <path d="M71 50 L84 50 Q92 50 92 40 L92 34" fill="none" stroke="#22C55E" stroke-width="14" stroke-linecap="round"/>
      <path d="M71 50 L84 50 Q92 50 92 40 L92 34" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round"/>
      <circle cx="60" cy="23" r="6" fill="#F43F5E" stroke="${S}" stroke-width="2.5"/>
    `),

    mountain: wrap(`
      <polygon points="14,96 48,34 82,96" fill="#94A3B8" stroke="${S}" stroke-width="3.2" stroke-linejoin="round"/>
      <polygon points="48,96 76,42 106,96" fill="#64748B" stroke="${S}" stroke-width="3.2" stroke-linejoin="round"/>
      <polygon points="48,34 38,52 46,48 53,54 58,52" fill="#fff" stroke="${S}" stroke-width="2"/>
      <polygon points="76,42 68,58 75,54 81,59 84,57" fill="#fff" stroke="${S}" stroke-width="2"/>
    `),

    fire: wrap(`
      <path d="M60 16 C75 34 90 48 88 70 C86 88 74 98 60 98 C45 98 32 86 32 68 C32 50 46 38 48 26 C53 32 58 34 60 16 Z"
            fill="#F97316" stroke="${S}" stroke-width="3.2" stroke-linejoin="round"/>
      <path d="M60 44 C70 56 76 66 74 78 C72 88 66 94 60 94 C52 94 46 86 46 76 C46 64 54 56 60 44 Z"
            fill="#FACC15" stroke="${S}" stroke-width="2.2"/>
    `),

    water_drop: wrap(`
      <path d="M60 18 C60 18 88 54 88 72 C88 88 75 98 60 98 C45 98 32 88 32 72 C32 54 60 18 60 18 Z"
            fill="#38BDF8" stroke="${S}" stroke-width="3.2"/>
      <path d="M46 65 C44 74 47 82 52 86" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity="0.8"/>
      ${dotEyes(53, 68, 67, 2.5)}
      ${smile(60, 74, 8, 5)}
    `),

    leaf: wrap(`
      <path d="M26 88 C26 48 52 24 94 24 C94 66 70 92 26 88 Z" fill="#4ADE80" stroke="${S}" stroke-width="3.2" stroke-linejoin="round"/>
      <path d="M22 92 L78 40" stroke="${S}" stroke-width="3" stroke-linecap="round"/>
      <path d="M46 68 L46 50 M62 54 L62 39 M54 62 L72 62" stroke="${S}" stroke-width="2.4" stroke-linecap="round"/>
    `),

    snow: wrap(`
      ${[0, 60, 120].map(a =>
        `<line x1="${60 - 36 * Math.cos(a * Math.PI / 180)}" y1="${58 - 36 * Math.sin(a * Math.PI / 180)}" x2="${60 + 36 * Math.cos(a * Math.PI / 180)}" y2="${58 + 36 * Math.sin(a * Math.PI / 180)}" stroke="#38BDF8" stroke-width="5" stroke-linecap="round"/>`
      ).join('')}
      <circle cx="60" cy="58" r="10" fill="#BAE6FD" stroke="${S}" stroke-width="2.8"/>
      <circle cx="60" cy="22" r="4" fill="#0284C7"/>
      <circle cx="60" cy="94" r="4" fill="#0284C7"/>
      <circle cx="29" cy="40" r="4" fill="#0284C7"/>
      <circle cx="91" cy="76" r="4" fill="#0284C7"/>
      <circle cx="29" cy="76" r="4" fill="#0284C7"/>
      <circle cx="91" cy="40" r="4" fill="#0284C7"/>
    `),

    lightning: wrap(`
      <polygon points="68,16 34,62 56,62 46,102 86,52 64,52"
               fill="#FACC15" stroke="${S}" stroke-width="3.2" stroke-linejoin="round"/>
    `),

    // --- ANIMALS, BIRDS, SEA & INSECTS ---
    lion: wrap(`
      ${[0,30,60,90,120,150,180,210,240,270,300,330].map(a =>
        `<circle cx="${60 + 25 * Math.cos(a * Math.PI / 180)}" cy="${47 + 25 * Math.sin(a * Math.PI / 180)}" r="10" fill="#D97706" stroke="${S}" stroke-width="2.5"/>`
      ).join('')}
      <path d="M80 86 Q98 84 96 64" fill="none" stroke="#F59E0B" stroke-width="5" stroke-linecap="round"/>
      <ellipse cx="60" cy="82" rx="18" ry="18" fill="#FBBF24" stroke="${S}" stroke-width="3"/>
      <circle cx="60" cy="47" r="19" fill="#FDE68A" stroke="${S}" stroke-width="3"/>
      ${eyes(53, 45, 67, 3.2)}
      <polygon points="57,51 63,51 60,55" fill="#B45309"/>
      ${smile(60, 56, 8, 4)}
      <ellipse cx="50" cy="97" rx="7" ry="4.5" fill="#FDE68A" stroke="${S}" stroke-width="2.5"/>
      <ellipse cx="70" cy="97" rx="7" ry="4.5" fill="#FDE68A" stroke="${S}" stroke-width="2.5"/>
    `),

    elephant: wrap(`
      <ellipse cx="26" cy="54" rx="15" ry="22" fill="#94A3B8" stroke="${S}" stroke-width="3"/>
      <ellipse cx="94" cy="54" rx="15" ry="22" fill="#94A3B8" stroke="${S}" stroke-width="3"/>
      <circle cx="60" cy="64" r="27" fill="#CBD5E1" stroke="${S}" stroke-width="3"/>
      <ellipse cx="45" cy="92" rx="8" ry="6" fill="#94A3B8" stroke="${S}" stroke-width="2.8"/>
      <ellipse cx="75" cy="92" rx="8" ry="6" fill="#94A3B8" stroke="${S}" stroke-width="2.8"/>
      <path d="M55 58 Q55 82 68 78" fill="none" stroke="#CBD5E1" stroke-width="9" stroke-linecap="round"/>
      <path d="M55 58 Q55 82 68 78" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round"/>
      <path d="M47 64 Q44 72 49 74" fill="none" stroke="#fff" stroke-width="3.5" stroke-linecap="round"/>
      <path d="M73 64 Q76 72 71 74" fill="none" stroke="#fff" stroke-width="3.5" stroke-linecap="round"/>
      ${eyes(50, 48, 70, 3.2)}
    `),

    giraffe: wrap(`
      <rect x="52" y="42" width="16" height="44" rx="6" fill="#FDE047" stroke="${S}" stroke-width="3"/>
      <ellipse cx="60" cy="84" rx="22" ry="12" fill="#FACC15" stroke="${S}" stroke-width="3"/>
      <rect x="44" y="88" width="6" height="14" rx="3" fill="#FDE047" stroke="${S}" stroke-width="2.5"/>
      <rect x="70" y="88" width="6" height="14" rx="3" fill="#FDE047" stroke="${S}" stroke-width="2.5"/>
      <circle cx="53" cy="24" r="3" fill="#92400E" stroke="${S}" stroke-width="2"/>
      <circle cx="67" cy="24" r="3" fill="#92400E" stroke="${S}" stroke-width="2"/>
      <ellipse cx="60" cy="36" rx="14" ry="11" fill="#FDE047" stroke="${S}" stroke-width="3"/>
      <ellipse cx="44" cy="33" rx="5" ry="3" fill="#FACC15" stroke="${S}" stroke-width="2.5"/>
      <ellipse cx="76" cy="33" rx="5" ry="3" fill="#FACC15" stroke="${S}" stroke-width="2.5"/>
      <circle cx="58" cy="56" r="3.5" fill="#D97706"/>
      <circle cx="62" cy="70" r="4" fill="#D97706"/>
      ${dotEyes(54, 34, 66, 2.3)}
      <ellipse cx="60" cy="42" rx="6" ry="4" fill="#FEF3C7" stroke="${S}" stroke-width="2"/>
    `),

    cat: wrap(`
      <path d="M80 86 Q98 84 95 62" fill="none" stroke="#FB923C" stroke-width="6" stroke-linecap="round"/>
      <ellipse cx="60" cy="80" rx="20" ry="20" fill="#FDBA74" stroke="${S}" stroke-width="3"/>
      <polygon points="38,24 44,44 54,36" fill="#FB923C" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>
      <polygon points="82,24 76,44 66,36" fill="#FB923C" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>
      <circle cx="60" cy="48" r="20" fill="#FDBA74" stroke="${S}" stroke-width="3"/>
      ${eyes(51, 45, 69, 3.2)}
      <polygon points="57,51 63,51 60,55" fill="#F43F5E"/>
      <line x1="34" y1="48" x2="46" y2="50" stroke="${S}" stroke-width="2" stroke-linecap="round"/>
      <line x1="34" y1="54" x2="46" y2="54" stroke="${S}" stroke-width="2" stroke-linecap="round"/>
      <line x1="86" y1="48" x2="74" y2="50" stroke="${S}" stroke-width="2" stroke-linecap="round"/>
      <line x1="86" y1="54" x2="74" y2="54" stroke="${S}" stroke-width="2" stroke-linecap="round"/>
      ${smile(60, 56, 8, 4)}
    `),

    dog: wrap(`
      <ellipse cx="36" cy="48" rx="8" ry="17" transform="rotate(14 36 48)" fill="#92400E" stroke="${S}" stroke-width="3"/>
      <ellipse cx="84" cy="48" rx="8" ry="17" transform="rotate(-14 84 48)" fill="#92400E" stroke="${S}" stroke-width="3"/>
      <ellipse cx="60" cy="82" rx="19" ry="18" fill="#D97706" stroke="${S}" stroke-width="3"/>
      <circle cx="60" cy="48" r="21" fill="#F59E0B" stroke="${S}" stroke-width="3"/>
      <ellipse cx="60" cy="54" rx="11" ry="8" fill="#FEF3C7"/>
      ${dotEyes(51, 43, 69, 2.8)}
      <ellipse cx="60" cy="51" rx="5" ry="3.5" fill="${S}"/>
      <path d="M57 59 Q60 66 63 59" fill="#F43F5E" stroke="${S}" stroke-width="2"/>
    `),

    cow: wrap(`
      <ellipse cx="60" cy="78" rx="24" ry="20" fill="#fff" stroke="${S}" stroke-width="3"/>
      <circle cx="48" cy="78" r="6" fill="#334155"/><circle cx="72" cy="72" r="5" fill="#334155"/>
      <path d="M42 26 Q36 18 44 20" fill="none" stroke="#FBBF24" stroke-width="5" stroke-linecap="round"/>
      <path d="M78 26 Q84 18 76 20" fill="none" stroke="#FBBF24" stroke-width="5" stroke-linecap="round"/>
      <ellipse cx="36" cy="36" rx="7" ry="4" fill="#334155" stroke="${S}" stroke-width="2.5"/>
      <ellipse cx="84" cy="36" rx="7" ry="4" fill="#334155" stroke="${S}" stroke-width="2.5"/>
      <circle cx="60" cy="45" r="20" fill="#fff" stroke="${S}" stroke-width="3"/>
      <circle cx="49" cy="36" r="5" fill="#334155"/>
      ${dotEyes(52, 41, 68, 2.6)}
      <ellipse cx="60" cy="54" rx="14" ry="9" fill="#FDA4AF" stroke="${S}" stroke-width="2.5"/>
      <circle cx="55" cy="53" r="2" fill="${S}"/><circle cx="65" cy="53" r="2" fill="${S}"/>
    `),

    sheep: wrap(`
      <rect x="46" y="80" width="6" height="20" rx="3" fill="${S}"/><rect x="68" y="80" width="6" height="20" rx="3" fill="${S}"/>
      ${[0,45,90,135,180,225,270,315].map(a =>
        `<circle cx="${60 + 20 * Math.cos(a * Math.PI / 180)}" cy="${62 + 18 * Math.sin(a * Math.PI / 180)}" r="13" fill="#F8FAFC" stroke="${S}" stroke-width="2.8"/>`
      ).join('')}
      <circle cx="60" cy="60" r="20" fill="#F8FAFC"/>
      <ellipse cx="60" cy="54" rx="14" ry="15" fill="#334155" stroke="${S}" stroke-width="2.8"/>
      <ellipse cx="42" cy="50" rx="6" ry="3.5" fill="#334155" stroke="${S}" stroke-width="2"/>
      <ellipse cx="78" cy="50" rx="6" ry="3.5" fill="#334155" stroke="${S}" stroke-width="2"/>
      ${eyes(54, 51, 66, 3)}
      ${smile(60, 58, 7, 4)}
    `),

    horse: wrap(`
      <path d="M38 42 Q26 55 34 74" fill="none" stroke="#78350F" stroke-width="8" stroke-linecap="round"/>
      <rect x="42" y="64" width="38" height="24" rx="12" fill="#B45309" stroke="${S}" stroke-width="3"/>
      <rect x="44" y="84" width="7" height="18" rx="3" fill="#B45309" stroke="${S}" stroke-width="2.5"/>
      <rect x="70" y="84" width="7" height="18" rx="3" fill="#B45309" stroke="${S}" stroke-width="2.5"/>
      <path d="M52 68 L62 32 L80 42 L72 68 Z" fill="#B45309" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>
      <polygon points="62,22 68,34 58,34" fill="#B45309" stroke="${S}" stroke-width="2.5"/>
      <circle cx="67" cy="39" r="2.6" fill="${S}"/>
    `),

    rabbit: wrap(`
      <ellipse cx="49" cy="28" rx="7" ry="18" fill="#F8FAFC" stroke="${S}" stroke-width="3"/>
      <ellipse cx="49" cy="28" rx="3.5" ry="12" fill="#FDA4AF"/>
      <ellipse cx="71" cy="28" rx="7" ry="18" fill="#F8FAFC" stroke="${S}" stroke-width="3"/>
      <ellipse cx="71" cy="28" rx="3.5" ry="12" fill="#FDA4AF"/>
      <ellipse cx="60" cy="82" rx="18" ry="17" fill="#F8FAFC" stroke="${S}" stroke-width="3"/>
      <circle cx="60" cy="52" r="19" fill="#F8FAFC" stroke="${S}" stroke-width="3"/>
      ${dotEyes(52, 49, 68, 2.8)}
      ${blush(45, 56, 75)}
      <polygon points="57,55 63,55 60,59" fill="#F43F5E"/>
      ${smile(60, 60, 8, 4)}
    `),

    monkey: wrap(`
      <circle cx="37" cy="48" r="9" fill="#B45309" stroke="${S}" stroke-width="3"/>
      <circle cx="83" cy="48" r="9" fill="#B45309" stroke="${S}" stroke-width="3"/>
      <ellipse cx="60" cy="82" rx="18" ry="17" fill="#92400E" stroke="${S}" stroke-width="3"/>
      <circle cx="60" cy="49" r="20" fill="#92400E" stroke="${S}" stroke-width="3"/>
      <ellipse cx="60" cy="54" rx="15" ry="12" fill="#FDE68A"/>
      <circle cx="53" cy="45" r="5" fill="#FDE68A"/><circle cx="67" cy="45" r="5" fill="#FDE68A"/>
      ${dotEyes(53, 45, 67, 2.6)}
      ${smile(60, 56, 12, 6)}
    `),

    bear: wrap(`
      <circle cx="40" cy="33" r="9" fill="#92400E" stroke="${S}" stroke-width="3"/>
      <circle cx="80" cy="33" r="9" fill="#92400E" stroke="${S}" stroke-width="3"/>
      <ellipse cx="60" cy="81" rx="22" ry="19" fill="#B45309" stroke="${S}" stroke-width="3"/>
      <circle cx="60" cy="49" r="21" fill="#B45309" stroke="${S}" stroke-width="3"/>
      <ellipse cx="60" cy="56" rx="10" ry="8" fill="#FDE68A"/>
      ${dotEyes(51, 45, 69, 2.8)}
      <ellipse cx="60" cy="53" rx="4.5" ry="3" fill="${S}"/>
      ${smile(60, 57, 8, 4)}
    `),

    duck: wrap(`
      <ellipse cx="60" cy="76" rx="24" ry="18" fill="#FACC15" stroke="${S}" stroke-width="3"/>
      <circle cx="52" cy="44" r="17" fill="#FDE047" stroke="${S}" stroke-width="3"/>
      <path d="M35 45 L22 48 Q30 55 37 51 Z" fill="#F97316" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/>
      <circle cx="48" cy="41" r="2.8" fill="${S}"/>
      <path d="M55 72 Q72 68 78 78 Q65 84 55 72 Z" fill="#EAB308" stroke="${S}" stroke-width="2.5"/>
    `),

    chicken: wrap(`
      <path d="M52 24 C50 15 58 15 58 23 C62 15 68 17 65 25" fill="#EF4444" stroke="${S}" stroke-width="2.5"/>
      <ellipse cx="60" cy="75" rx="22" ry="20" fill="#FFFDF7" stroke="${S}" stroke-width="3"/>
      <circle cx="56" cy="42" r="16" fill="#FFFDF7" stroke="${S}" stroke-width="3"/>
      <polygon points="40,42 30,45 41,49" fill="#F97316" stroke="${S}" stroke-width="2.5"/>
      <circle cx="51" cy="39" r="2.6" fill="${S}"/>
      <path d="M54 95 L54 103 M66 95 L66 103" stroke="#F97316" stroke-width="3.5" stroke-linecap="round"/>
    `),

    bird: wrap(`
      <path d="M84 58 L98 52 L92 64 Z" fill="#2563EB" stroke="${S}" stroke-width="2.8" stroke-linejoin="round"/>
      <ellipse cx="58" cy="56" rx="24" ry="20" fill="#60A5FA" stroke="${S}" stroke-width="3"/>
      <path d="M34 50 L22 54 L35 58 Z" fill="#FBBF24" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/>
      <path d="M52 54 Q70 50 76 62 Q62 68 52 54 Z" fill="#3B82F6" stroke="${S}" stroke-width="2.5"/>
      <circle cx="46" cy="48" r="3.8" fill="#fff" stroke="${S}" stroke-width="2"/>
      <circle cx="46" cy="48" r="1.8" fill="${S}"/>
      <line x1="54" y1="76" x2="52" y2="90" stroke="#F59E0B" stroke-width="3" stroke-linecap="round"/>
      <line x1="64" y1="76" x2="66" y2="90" stroke="#F59E0B" stroke-width="3" stroke-linecap="round"/>
    `),

    owl: wrap(`
      <polygon points="39,26 46,38 35,40" fill="#7C3AED" stroke="${S}" stroke-width="2.5"/>
      <polygon points="81,26 74,38 85,40" fill="#7C3AED" stroke="${S}" stroke-width="2.5"/>
      <ellipse cx="60" cy="64" rx="26" ry="30" fill="#8B5CF6" stroke="${S}" stroke-width="3"/>
      <ellipse cx="60" cy="74" rx="15" ry="16" fill="#EDE9FE"/>
      <circle cx="49" cy="48" r="10" fill="#fff" stroke="${S}" stroke-width="2.8"/>
      <circle cx="71" cy="48" r="10" fill="#fff" stroke="${S}" stroke-width="2.8"/>
      <circle cx="49" cy="48" r="4" fill="${S}"/><circle cx="71" cy="48" r="4" fill="${S}"/>
      <polygon points="56,55 64,55 60,63" fill="#FBBF24" stroke="${S}" stroke-width="2"/>
    `),

    penguin: wrap(`
      <ellipse cx="60" cy="62" rx="25" ry="34" fill="#1E293B" stroke="${S}" stroke-width="3"/>
      <ellipse cx="60" cy="68" rx="17" ry="24" fill="#fff"/>
      ${dotEyes(51, 44, 69, 2.8)}
      <polygon points="55,50 65,50 60,57" fill="#F97316" stroke="${S}" stroke-width="2"/>
      <ellipse cx="48" cy="96" rx="8" ry="4" fill="#F97316" stroke="${S}" stroke-width="2.5"/>
      <ellipse cx="72" cy="96" rx="8" ry="4" fill="#F97316" stroke="${S}" stroke-width="2.5"/>
    `),

    fish: wrap(`
      <polygon points="32,56 14,38 18,74" fill="#F97316" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>
      <path d="M52 34 Q64 20 74 36 Z" fill="#F97316" stroke="${S}" stroke-width="2.8"/>
      <ellipse cx="62" cy="56" rx="27" ry="20" fill="#FB923C" stroke="${S}" stroke-width="3"/>
      <circle cx="75" cy="50" r="4" fill="#fff" stroke="${S}" stroke-width="2"/>
      <circle cx="76" cy="50" r="1.8" fill="${S}"/>
      <path d="M77 62 Q82 64 78 67" fill="none" stroke="${S}" stroke-width="2.4" stroke-linecap="round"/>
    `),

    whale: wrap(`
      <path d="M54 32 Q48 20 40 24 M58 32 Q64 20 72 24" fill="none" stroke="#38BDF8" stroke-width="3.5" stroke-linecap="round"/>
      <path d="M22 64 C22 42 44 34 66 36 C86 38 92 52 92 64 C92 78 76 84 56 84 C34 84 22 76 22 64 Z" fill="#0EA5E9" stroke="${S}" stroke-width="3"/>
      <path d="M90 64 L104 52 L100 66 L104 78 Z" fill="#0284C7" stroke="${S}" stroke-width="2.8" stroke-linejoin="round"/>
      <path d="M30 74 Q54 78 76 74" fill="none" stroke="#BAE6FD" stroke-width="6" stroke-linecap="round"/>
      <circle cx="38" cy="56" r="3" fill="${S}"/>
    `),

    octopus: wrap(`
      ${[-26,-13,0,13,26].map((dx,i) =>
        `<path d="M${60 + dx * 0.6} 72 Q${60 + dx * 1.1} 92 ${60 + dx * 0.9} 96" fill="none" stroke="#EC4899" stroke-width="8" stroke-linecap="round"/>
         <path d="M${60 + dx * 0.6} 72 Q${60 + dx * 1.1} 92 ${60 + dx * 0.9} 96" fill="none" stroke="${S}" stroke-width="2.5" stroke-linecap="round"/>`
      ).join('')}
      <circle cx="60" cy="48" r="24" fill="#F472B6" stroke="${S}" stroke-width="3"/>
      ${eyes(51, 46, 69, 3.5)}
      ${smile(60, 55, 10, 5)}
    `),

    crab: wrap(`
      <path d="M30 48 Q22 30 34 26 Q38 36 33 40" fill="#EF4444" stroke="${S}" stroke-width="2.8"/>
      <path d="M90 48 Q98 30 86 26 Q82 36 87 40" fill="#EF4444" stroke="${S}" stroke-width="2.8"/>
      <path d="M34 68 L22 76 M34 74 L24 84 M86 68 L98 76 M86 74 L96 84" stroke="${S}" stroke-width="3" stroke-linecap="round"/>
      <ellipse cx="60" cy="64" rx="26" ry="18" fill="#EF4444" stroke="${S}" stroke-width="3"/>
      ${eyes(50, 52, 70, 3.2)}
      ${smile(60, 66, 12, 6)}
    `),

    turtle: wrap(`
      <path d="M24 64 C24 38 44 28 60 28 C76 28 96 38 96 64 Z" fill="#15803D" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>
      <circle cx="88" cy="68" r="11" fill="#4ADE80" stroke="${S}" stroke-width="3"/>
      <ellipse cx="42" cy="76" rx="10" ry="6" fill="#4ADE80" stroke="${S}" stroke-width="2.8"/>
      <ellipse cx="70" cy="76" rx="10" ry="6" fill="#4ADE80" stroke="${S}" stroke-width="2.8"/>
      ${dotEyes(86, 65, 92, 2)}
      ${smile(89, 71, 6, 3)}
    `),

    frog: wrap(`
      <circle cx="44" cy="36" r="11" fill="#84CC16" stroke="${S}" stroke-width="3"/>
      <circle cx="76" cy="36" r="11" fill="#84CC16" stroke="${S}" stroke-width="3"/>
      <ellipse cx="60" cy="66" rx="25" ry="22" fill="#84CC16" stroke="${S}" stroke-width="3"/>
      <circle cx="44" cy="36" r="6" fill="#fff"/><circle cx="76" cy="36" r="6" fill="#fff"/>
      <circle cx="44" cy="36" r="2.8" fill="${S}"/><circle cx="76" cy="36" r="2.8" fill="${S}"/>
      ${blush(41, 56, 79)}
      ${smile(60, 56, 22, 10)}
      <ellipse cx="42" cy="86" rx="9" ry="5" fill="#65A30D" stroke="${S}" stroke-width="2.5"/>
      <ellipse cx="78" cy="86" rx="9" ry="5" fill="#65A30D" stroke="${S}" stroke-width="2.5"/>
    `),

    bee: wrap(`
      <ellipse cx="38" cy="44" rx="12" ry="8" transform="rotate(-20 38 44)" fill="#E0F2FE" stroke="${S}" stroke-width="2.8"/>
      <ellipse cx="82" cy="44" rx="12" ry="8" transform="rotate(20 82 44)" fill="#E0F2FE" stroke="${S}" stroke-width="2.8"/>
      <line x1="52" y1="28" x2="46" y2="18" stroke="${S}" stroke-width="2.8" stroke-linecap="round"/>
      <circle cx="46" cy="18" r="3.5" fill="${S}"/>
      <line x1="68" y1="28" x2="74" y2="18" stroke="${S}" stroke-width="2.8" stroke-linecap="round"/>
      <circle cx="74" cy="18" r="3.5" fill="${S}"/>
      <ellipse cx="60" cy="66" rx="22" ry="20" fill="#FACC15" stroke="${S}" stroke-width="3"/>
      <path d="M40 62 L80 62 M41 72 L79 72" stroke="${S}" stroke-width="6"/>
      <polygon points="56,86 64,86 60,96" fill="${S}"/>
      <circle cx="60" cy="40" r="14" fill="#FDE047" stroke="${S}" stroke-width="3"/>
      ${eyes(54, 38, 66, 2.8)}
      ${smile(60, 44, 7, 4)}
    `),

    butterfly: wrap(`
      <ellipse cx="38" cy="42" rx="18" ry="14" transform="rotate(-15 38 42)" fill="#F472B6" stroke="${S}" stroke-width="3"/>
      <ellipse cx="82" cy="42" rx="18" ry="14" transform="rotate(15 82 42)" fill="#F472B6" stroke="${S}" stroke-width="3"/>
      <ellipse cx="42" cy="68" rx="14" ry="12" transform="rotate(15 42 68)" fill="#C084FC" stroke="${S}" stroke-width="3"/>
      <ellipse cx="78" cy="68" rx="14" ry="12" transform="rotate(-15 78 68)" fill="#C084FC" stroke="${S}" stroke-width="3"/>
      <circle cx="36" cy="42" r="5" fill="#FDE047"/><circle cx="84" cy="42" r="5" fill="#FDE047"/>
      <ellipse cx="60" cy="58" rx="6" ry="20" fill="#334155" stroke="${S}" stroke-width="2.5"/>
      <circle cx="60" cy="36" r="7" fill="#334155" stroke="${S}" stroke-width="2.5"/>
      <path d="M57 30 L49 20 M63 30 L71 20" stroke="${S}" stroke-width="2.5" stroke-linecap="round"/>
      <circle cx="49" cy="20" r="2.8" fill="${S}"/><circle cx="71" cy="20" r="2.8" fill="${S}"/>
      <circle cx="58" cy="35" r="1.5" fill="#fff"/><circle cx="62" cy="35" r="1.5" fill="#fff"/>
    `),

    ant: wrap(`
      <path d="M36 68 L28 84 M48 64 L44 82 M60 56 L58 74 M68 56 L72 74" stroke="${S}" stroke-width="2.8" stroke-linecap="round"/>
      <circle cx="36" cy="66" r="10" fill="#334155" stroke="${S}" stroke-width="2.8"/>
      <circle cx="52" cy="56" r="9" fill="#334155" stroke="${S}" stroke-width="2.8"/>
      <circle cx="69" cy="45" r="11" fill="#334155" stroke="${S}" stroke-width="2.8"/>
      <path d="M72 35 L78 24 M66 35 L62 24" stroke="${S}" stroke-width="2.5" stroke-linecap="round"/>
      <circle cx="66" cy="44" r="2" fill="#fff"/><circle cx="73" cy="44" r="2" fill="#fff"/>
    `),

    worm: wrap(`
      <path d="M24 72 C24 44 46 44 52 62 C58 80 80 80 82 58" fill="none" stroke="#F9A8D4" stroke-width="18" stroke-linecap="round"/>
      <path d="M24 72 C24 44 46 44 52 62 C58 80 80 80 82 58" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round" opacity="0.25"/>
      <circle cx="84" cy="56" r="11" fill="#F472B6" stroke="${S}" stroke-width="2.8"/>
      ${dotEyes(81, 54, 87, 2)}
      ${smile(84, 59, 6, 3)}
    `),

    spider: wrap(`
      <path d="M38 50 Q22 44 20 62 M38 58 Q20 58 20 76 M38 66 Q24 72 24 86" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round"/>
      <path d="M82 50 Q98 44 100 62 M82 58 Q100 58 100 76 M82 66 Q96 72 96 86" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round"/>
      <circle cx="60" cy="58" r="22" fill="#334155" stroke="${S}" stroke-width="3"/>
      ${eyes(52, 54, 68, 4)}
      <path d="M53 66 Q60 72 67 66" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/>
    `),

    ladybug: wrap(`
      <circle cx="60" cy="60" r="24" fill="#EF4444" stroke="${S}" stroke-width="3"/>
      <path d="M40 46 Q60 36 80 46 Q74 28 60 28 Q46 28 40 46 Z" fill="#1E293B" stroke="${S}" stroke-width="3"/>
      <line x1="60" y1="42" x2="60" y2="84" stroke="${S}" stroke-width="3"/>
      <circle cx="48" cy="58" r="4" fill="${S}"/><circle cx="72" cy="58" r="4" fill="${S}"/>
      <circle cx="50" cy="72" r="3.5" fill="${S}"/><circle cx="70" cy="72" r="3.5" fill="${S}"/>
      <circle cx="54" cy="36" r="2" fill="#fff"/><circle cx="66" cy="36" r="2" fill="#fff"/>
    `),

    // --- FRUITS, VEGETABLES & FOOD ---
    apple: wrap(`
      <path d="M60 34 Q60 20 68 18" fill="none" stroke="#78350F" stroke-width="4" stroke-linecap="round"/>
      <path d="M62 27 Q76 18 78 30 Q68 35 62 27 Z" fill="#22C55E" stroke="${S}" stroke-width="2.5"/>
      <path d="M60 36 C44 28 24 40 28 66 C32 90 48 96 60 92 C72 96 88 90 92 66 C96 40 76 28 60 36 Z"
            fill="#EF4444" stroke="${S}" stroke-width="3.2"/>
      <ellipse cx="42" cy="50" rx="4" ry="8" transform="rotate(20 42 50)" fill="#fff" opacity="0.45"/>
    `),

    banana: wrap(`
      <path d="M26 74 C40 94 78 90 94 52 C98 42 94 30 88 26 C84 36 74 68 34 68 Z"
            fill="#FDE047" stroke="${S}" stroke-width="3.2" stroke-linejoin="round"/>
      <rect x="86" y="21" width="6" height="8" rx="2" transform="rotate(20 89 25)" fill="#78350F" stroke="${S}" stroke-width="2"/>
    `),

    grapes: wrap(`
      <path d="M60 24 L60 34" stroke="#78350F" stroke-width="4" stroke-linecap="round"/>
      <path d="M60 30 Q74 20 78 30 Q68 38 60 30 Z" fill="#4ADE80" stroke="${S}" stroke-width="2.5"/>
      ${[[46,42],[60,42],[74,42],[52,55],[66,55],[46,68],[60,68],[74,68],[54,80],[66,80],[60,91]].map(([x,y]) =>
        `<circle cx="${x}" cy="${y}" r="8.5" fill="#7E22CE" stroke="${S}" stroke-width="2.5"/>`
      ).join('')}
    `),

    strawberry: wrap(`
      <path d="M44 34 Q60 20 76 34 L60 40 Z" fill="#22C55E" stroke="${S}" stroke-width="2.8"/>
      <path d="M36 42 C34 32 86 32 84 42 C84 68 70 94 60 94 C50 94 36 68 36 42 Z"
            fill="#F43F5E" stroke="${S}" stroke-width="3.2"/>
      <circle cx="50" cy="52" r="2" fill="#FDE047"/><circle cx="70" cy="52" r="2" fill="#FDE047"/>
      <circle cx="60" cy="64" r="2" fill="#FDE047"/><circle cx="52" cy="74" r="2" fill="#FDE047"/>
      <circle cx="68" cy="74" r="2" fill="#FDE047"/>
    `),

    watermelon: wrap(`
      <path d="M20 50 A40 40 0 0 0 100 50 Z" fill="#16A34A" stroke="${S}" stroke-width="3.2"/>
      <path d="M27 50 A33 33 0 0 0 93 50 Z" fill="#F43F5E" stroke="${S}" stroke-width="2.5"/>
      <circle cx="46" cy="62" r="2.2" fill="${S}"/><circle cx="60" cy="70" r="2.2" fill="${S}"/>
      <circle cx="74" cy="62" r="2.2" fill="${S}"/><circle cx="58" cy="58" r="2.2" fill="${S}"/>
    `),

    orange_fruit: wrap(`
      <path d="M60 28 Q72 18 78 26 Q70 35 60 28 Z" fill="#22C55E" stroke="${S}" stroke-width="2.5"/>
      <circle cx="60" cy="60" r="30" fill="#FB923C" stroke="${S}" stroke-width="3.2"/>
      <circle cx="48" cy="48" r="2" fill="#EA580C"/><circle cx="70" cy="72" r="2" fill="#EA580C"/>
      <ellipse cx="44" cy="46" rx="5" ry="3" transform="rotate(-30 44 46)" fill="#fff" opacity="0.45"/>
    `),

    pear: wrap(`
      <path d="M60 26 L60 16" stroke="#78350F" stroke-width="4" stroke-linecap="round"/>
      <path d="M60 26 C48 26 44 42 42 54 C36 66 34 86 60 92 C86 86 84 66 78 54 C76 42 72 26 60 26 Z"
            fill="#A3E635" stroke="${S}" stroke-width="3.2"/>
    `),

    pineapple: wrap(`
      <path d="M60 36 L44 16 L56 26 L60 12 L64 26 L76 16 Z" fill="#22C55E" stroke="${S}" stroke-width="2.8" stroke-linejoin="round"/>
      <ellipse cx="60" cy="66" rx="22" ry="28" fill="#FBBF24" stroke="${S}" stroke-width="3.2"/>
      <path d="M44 50 L76 82 M44 82 L76 50" stroke="#D97706" stroke-width="2.5"/>
    `),

    cherry: wrap(`
      <path d="M44 64 Q56 26 64 24 Q68 24 76 64" fill="none" stroke="#16A34A" stroke-width="3.5" stroke-linecap="round"/>
      <circle cx="42" cy="74" r="15" fill="#E11D48" stroke="${S}" stroke-width="3"/>
      <circle cx="76" cy="74" r="15" fill="#E11D48" stroke="${S}" stroke-width="3"/>
      <circle cx="37" cy="68" r="3.5" fill="#fff" opacity="0.5"/>
      <circle cx="71" cy="68" r="3.5" fill="#fff" opacity="0.5"/>
    `),

    carrot: wrap(`
      <path d="M60 36 L48 16 M60 36 L60 14 M60 36 L74 18" stroke="#16A34A" stroke-width="6" stroke-linecap="round"/>
      <path d="M42 38 C42 30 78 30 78 38 L60 96 Z" fill="#F97316" stroke="${S}" stroke-width="3.2" stroke-linejoin="round"/>
      <line x1="50" y1="52" x2="60" y2="52" stroke="#C2410C" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="56" y1="68" x2="66" y2="68" stroke="#C2410C" stroke-width="2.5" stroke-linecap="round"/>
    `),

    tomato: wrap(`
      <path d="M46 36 L60 28 L74 36 L66 42 L54 42 Z" fill="#16A34A" stroke="${S}" stroke-width="2.5"/>
      <circle cx="60" cy="64" r="28" fill="#EF4444" stroke="${S}" stroke-width="3.2"/>
      <ellipse cx="46" cy="52" rx="5" ry="3" transform="rotate(-30 46 52)" fill="#fff" opacity="0.45"/>
    `),

    potato: wrap(`
      <ellipse cx="60" cy="60" rx="30" ry="26" fill="#C29B61" stroke="${S}" stroke-width="3.2"/>
      <circle cx="46" cy="52" r="2.2" fill="#78350F"/><circle cx="70" cy="64" r="2.5" fill="#78350F"/>
      <circle cx="56" cy="70" r="2" fill="#78350F"/><circle cx="68" cy="48" r="2" fill="#78350F"/>
    `),

    onion: wrap(`
      <path d="M60 28 L55 16 M60 28 L65 16" stroke="#16A34A" stroke-width="3.5" stroke-linecap="round"/>
      <path d="M60 28 C78 36 86 52 86 68 C86 84 74 94 60 94 C46 94 34 84 34 68 C34 52 42 36 60 28 Z"
            fill="#C084FC" stroke="${S}" stroke-width="3.2"/>
      <path d="M60 32 Q48 64 60 92 M60 32 Q72 64 60 92" fill="none" stroke="#9333EA" stroke-width="2" opacity="0.5"/>
    `),

    cucumber: wrap(`
      <rect x="44" y="20" width="32" height="78" rx="16" transform="rotate(15 60 59)" fill="#16A34A" stroke="${S}" stroke-width="3.2"/>
      <circle cx="55" cy="44" r="2.2" fill="#86EFAC"/><circle cx="64" cy="62" r="2.2" fill="#86EFAC"/><circle cx="52" cy="76" r="2.2" fill="#86EFAC"/>
    `),

    corn: wrap(`
      <ellipse cx="60" cy="52" rx="16" ry="32" fill="#FACC15" stroke="${S}" stroke-width="3"/>
      <path d="M40 54 Q40 88 60 92 Q48 76 40 54 Z" fill="#22C55E" stroke="${S}" stroke-width="2.8"/>
      <path d="M80 54 Q80 88 60 92 Q72 76 80 54 Z" fill="#22C55E" stroke="${S}" stroke-width="2.8"/>
      <line x1="48" y1="42" x2="72" y2="42" stroke="#CA8A04" stroke-width="2"/>
      <line x1="46" y1="54" x2="74" y2="54" stroke="#CA8A04" stroke-width="2"/>
    `),

    eggplant: wrap(`
      <path d="M48 34 Q60 18 72 34 L60 40 Z" fill="#22C55E" stroke="${S}" stroke-width="2.8"/>
      <path d="M46 36 C44 52 38 68 44 84 C50 96 72 96 76 80 C80 64 72 50 72 36 Z"
            fill="#7E22CE" stroke="${S}" stroke-width="3.2"/>
    `),

    bread: wrap(`
      <path d="M24 54 C24 36 40 30 60 30 C80 30 96 36 96 54 L92 86 Q92 92 84 92 L36 92 Q28 92 28 86 Z"
            fill="#FDE68A" stroke="${S}" stroke-width="3.2"/>
      <path d="M24 54 C24 36 40 30 60 30 C80 30 96 36 96 54 Z" fill="#D97706" stroke="${S}" stroke-width="3"/>
    `),

    cheese: wrap(`
      <polygon points="22,76 96,76 88,36 22,56" fill="#FDE047" stroke="${S}" stroke-width="3.2" stroke-linejoin="round"/>
      <circle cx="44" cy="64" r="5" fill="#F59E0B"/><circle cx="72" cy="58" r="6" fill="#F59E0B"/><circle cx="62" cy="70" r="3.5" fill="#F59E0B"/>
    `),

    milk: wrap(`
      <polygon points="40,34 80,34 72,22 48,22" fill="#E0F2FE" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>
      <rect x="40" y="34" width="40" height="60" rx="4" fill="#fff" stroke="${S}" stroke-width="3.2"/>
      <rect x="40" y="54" width="40" height="22" fill="#38BDF8" opacity="0.85"/>
      <text x="60" y="69" text-anchor="middle" font-size="11" font-weight="bold" fill="#fff">حليب</text>
    `),

    egg: wrap(`
      <path d="M60 20 C76 20 86 52 86 70 C86 88 74 96 60 96 C46 96 34 88 34 70 C34 52 44 20 60 20 Z"
            fill="#FEF3C7" stroke="${S}" stroke-width="3.2"/>
      <ellipse cx="49" cy="46" rx="4" ry="8" transform="rotate(15 49 46)" fill="#fff" opacity="0.7"/>
    `),

    honey: wrap(`
      <rect x="44" y="22" width="32" height="12" rx="4" fill="#92400E" stroke="${S}" stroke-width="3"/>
      <rect x="34" y="34" width="52" height="60" rx="14" fill="#FBBF24" stroke="${S}" stroke-width="3.2"/>
      <ellipse cx="60" cy="66" rx="16" ry="12" fill="#FEF3C7" stroke="${S}" stroke-width="2"/>
      <text x="60" y="70" text-anchor="middle" font-size="12" font-weight="bold" fill="#92400E">عسل</text>
    `),

    cake: wrap(`
      <rect x="57" y="18" width="6" height="16" fill="#F472B6" stroke="${S}" stroke-width="2"/>
      <path d="M60 10 Q65 15 60 18 Q55 15 60 10 Z" fill="#FACC15" stroke="${S}" stroke-width="1.8"/>
      <rect x="36" y="34" width="48" height="24" rx="6" fill="#FDE68A" stroke="${S}" stroke-width="3"/>
      <rect x="26" y="58" width="68" height="34" rx="8" fill="#FDA4AF" stroke="${S}" stroke-width="3.2"/>
      <path d="M26 66 Q38 74 48 66 Q60 74 72 66 Q84 74 94 66" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"/>
    `),

    ice_cream: wrap(`
      <polygon points="44,54 76,54 60,98" fill="#F59E0B" stroke="${S}" stroke-width="3.2" stroke-linejoin="round"/>
      <circle cx="60" cy="46" r="17" fill="#F472B6" stroke="${S}" stroke-width="3"/>
      <circle cx="60" cy="30" r="11" fill="#FFFDF7" stroke="${S}" stroke-width="2.8"/>
      <circle cx="60" cy="18" r="4.5" fill="#E11D48" stroke="${S}" stroke-width="2"/>
    `),

    pizza: wrap(`
      <polygon points="60,20 26,88 94,88" fill="#FDE047" stroke="${S}" stroke-width="3.2" stroke-linejoin="round"/>
      <path d="M24 88 Q60 98 96 88" fill="none" stroke="#D97706" stroke-width="10" stroke-linecap="round"/>
      <circle cx="56" cy="56" r="6" fill="#EF4444" stroke="${S}" stroke-width="2"/>
      <circle cx="46" cy="74" r="5" fill="#EF4444" stroke="${S}" stroke-width="2"/>
      <circle cx="70" cy="72" r="5.5" fill="#EF4444" stroke="${S}" stroke-width="2"/>
    `),

    // --- HOME, KITCHEN, BATHROOM & DAILY OBJECTS ---
    cup: wrap(`
      <polygon points="38,32 82,32 76,92 44,92" fill="#F8FAFC" stroke="${S}" stroke-width="3.2" stroke-linejoin="round"/>
      <polygon points="42,56 78,56 75,90 45,90" fill="#38BDF8" opacity="0.85"/>
    `),

    plate: wrap(`
      <circle cx="60" cy="58" r="36" fill="#F8FAFC" stroke="${S}" stroke-width="3.2"/>
      <circle cx="60" cy="58" r="24" fill="#E2E8F0" stroke="${S}" stroke-width="2.2"/>
      <circle cx="60" cy="58" r="17" fill="#fff"/>
    `),

    spoon: wrap(`
      <g transform="rotate(28 60 58)">
        <ellipse cx="60" cy="34" rx="13" ry="18" fill="#E2E8F0" stroke="${S}" stroke-width="3.2"/>
        <rect x="55.5" y="51" width="9" height="46" rx="4.5" fill="#CBD5E1" stroke="${S}" stroke-width="3"/>
      </g>
    `),

    fork: wrap(`
      <g transform="rotate(-20 60 58)">
        <rect x="55.5" y="54" width="9" height="44" rx="4.5" fill="#CBD5E1" stroke="${S}" stroke-width="3"/>
        <rect x="46" y="42" width="28" height="14" rx="4" fill="#E2E8F0" stroke="${S}" stroke-width="3"/>
        <line x1="50" y1="22" x2="50" y2="42" stroke="${S}" stroke-width="3.5" stroke-linecap="round"/>
        <line x1="60" y1="22" x2="60" y2="42" stroke="${S}" stroke-width="3.5" stroke-linecap="round"/>
        <line x1="70" y1="22" x2="70" y2="42" stroke="${S}" stroke-width="3.5" stroke-linecap="round"/>
      </g>
    `),

    knife: wrap(`
      <g transform="rotate(-24 60 58)">
        <path d="M53 18 L67 18 L67 60 L53 60 Z" fill="#E2E8F0" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>
        <rect x="52" y="60" width="16" height="34" rx="5" fill="#78350F" stroke="${S}" stroke-width="3"/>
        <circle cx="60" cy="70" r="2.2" fill="#FDE047"/><circle cx="60" cy="82" r="2.2" fill="#FDE047"/>
      </g>
    `),

    pot: wrap(`
      <rect x="20" y="52" width="10" height="8" rx="3" fill="${S}"/>
      <rect x="90" y="52" width="10" height="8" rx="3" fill="${S}"/>
      <rect x="28" y="44" width="64" height="46" rx="10" fill="#64748B" stroke="${S}" stroke-width="3.2"/>
      <path d="M24 44 L96 44 Q90 32 60 32 Q30 32 24 44 Z" fill="#94A3B8" stroke="${S}" stroke-width="3"/>
      <circle cx="60" cy="28" r="5" fill="#F97316" stroke="${S}" stroke-width="2.5"/>
    `),

    kettle: wrap(`
      <path d="M76 48 Q98 48 92 76 L78 76" fill="none" stroke="${S}" stroke-width="6" stroke-linecap="round"/>
      <polygon points="36,56 18,46 24,68 38,68" fill="#EF4444" stroke="${S}" stroke-width="2.8"/>
      <path d="M36 44 L80 44 L86 88 L30 88 Z" fill="#EF4444" stroke="${S}" stroke-width="3.2" stroke-linejoin="round"/>
      <circle cx="58" cy="38" r="5" fill="#FACC15" stroke="${S}" stroke-width="2.5"/>
    `),

    sugar: wrap(`
      <polygon points="60,26 88,42 88,76 60,92 32,76 32,42" fill="#F8FAFC" stroke="${S}" stroke-width="3.2" stroke-linejoin="round"/>
      <line x1="60" y1="58" x2="60" y2="92" stroke="${S}" stroke-width="2.5"/>
      <line x1="60" y1="58" x2="88" y2="42" stroke="${S}" stroke-width="2.5"/>
      <line x1="60" y1="58" x2="32" y2="42" stroke="${S}" stroke-width="2.5"/>
      <polygon points="48,36 53,41 48,46 43,41" fill="#BAE6FD"/>
    `),

    salt: wrap(`
      <path d="M44 36 Q60 22 76 36 Z" fill="#94A3B8" stroke="${S}" stroke-width="3"/>
      <polygon points="42,36 78,36 82,92 38,92" fill="#F8FAFC" stroke="${S}" stroke-width="3.2" stroke-linejoin="round"/>
      <text x="60" y="70" text-anchor="middle" font-size="14" font-weight="bold" fill="${S}">ملح</text>
    `),

    soap: wrap(`
      <rect x="28" y="46" width="64" height="36" rx="16" fill="#F9A8D4" stroke="${S}" stroke-width="3.2"/>
      <rect x="38" y="54" width="22" height="7" rx="3.5" fill="#fff" opacity="0.7"/>
      <circle cx="76" cy="30" r="6" fill="#BAE6FD" stroke="#38BDF8" stroke-width="2"/>
      <circle cx="90" cy="38" r="4" fill="#BAE6FD" stroke="#38BDF8" stroke-width="2"/>
      <circle cx="88" cy="24" r="3" fill="#BAE6FD"/>
    `),

    toothbrush: wrap(`
      <g transform="rotate(-24 60 58)">
        <rect x="54" y="34" width="12" height="62" rx="6" fill="#0EA5E9" stroke="${S}" stroke-width="3"/>
        <rect x="50" y="20" width="10" height="16" rx="2" fill="#fff" stroke="${S}" stroke-width="2.5"/>
        <path d="M51 24 L46 24 M51 28 L46 28 M51 32 L46 32" stroke="${S}" stroke-width="2.5" stroke-linecap="round"/>
      </g>
    `),

    towel: wrap(`
      <line x1="22" y1="28" x2="98" y2="28" stroke="#64748B" stroke-width="6" stroke-linecap="round"/>
      <rect x="32" y="28" width="56" height="64" rx="6" fill="#38BDF8" stroke="${S}" stroke-width="3.2"/>
      <line x1="34" y1="76" x2="86" y2="76" stroke="#fff" stroke-width="4"/>
      <line x1="34" y1="84" x2="86" y2="84" stroke="#fff" stroke-width="3"/>
    `),

    comb: wrap(`
      <rect x="26" y="30" width="68" height="18" rx="8" fill="#A855F7" stroke="${S}" stroke-width="3"/>
      ${[34,42,50,58,66,74,82].map(x =>
        `<line x1="${x}" y1="48" x2="${x}" y2="82" stroke="#A855F7" stroke-width="4" stroke-linecap="round"/>
         <line x1="${x}" y1="48" x2="${x}" y2="82" stroke="${S}" stroke-width="1.6" stroke-linecap="round"/>`
      ).join('')}
    `),

    bathtub: wrap(`
      <path d="M24 54 L96 54 L90 84 Q88 92 78 92 L42 92 Q32 92 30 84 Z" fill="#F8FAFC" stroke="${S}" stroke-width="3.2" stroke-linejoin="round"/>
      <path d="M84 54 L84 32 Q84 24 76 24" fill="none" stroke="#94A3B8" stroke-width="5" stroke-linecap="round"/>
      <circle cx="44" cy="44" r="7" fill="#BAE6FD" stroke="#38BDF8" stroke-width="2"/>
      <circle cx="58" cy="42" r="9" fill="#BAE6FD" stroke="#38BDF8" stroke-width="2"/>
    `),

    bed: wrap(`
      <rect x="20" y="40" width="10" height="54" rx="4" fill="#92400E" stroke="${S}" stroke-width="3"/>
      <rect x="90" y="54" width="10" height="40" rx="4" fill="#92400E" stroke="${S}" stroke-width="3"/>
      <rect x="28" y="60" width="64" height="22" rx="4" fill="#60A5FA" stroke="${S}" stroke-width="3"/>
      <rect x="30" y="50" width="18" height="10" rx="5" fill="#fff" stroke="${S}" stroke-width="2.5"/>
    `),

    pillow: wrap(`
      <path d="M24 40 Q60 34 96 40 Q92 60 96 80 Q60 86 24 80 Q28 60 24 40 Z"
            fill="#E0E7FF" stroke="${S}" stroke-width="3.2" stroke-linejoin="round"/>
      ${dotEyes(50, 58, 70, 2.5)}
      ${smile(60, 64, 9, 5)}
    `),

    chair: wrap(`
      <rect x="36" y="24" width="48" height="34" rx="6" fill="#F59E0B" stroke="${S}" stroke-width="3"/>
      <rect x="32" y="58" width="56" height="10" rx="4" fill="#D97706" stroke="${S}" stroke-width="3"/>
      <rect x="36" y="68" width="8" height="28" rx="3" fill="#B45309" stroke="${S}" stroke-width="2.5"/>
      <rect x="76" y="68" width="8" height="28" rx="3" fill="#B45309" stroke="${S}" stroke-width="2.5"/>
    `),

    table: wrap(`
      <rect x="20" y="42" width="80" height="12" rx="5" fill="#D97706" stroke="${S}" stroke-width="3.2"/>
      <rect x="28" y="54" width="9" height="40" rx="3" fill="#92400E" stroke="${S}" stroke-width="2.8"/>
      <rect x="83" y="54" width="9" height="40" rx="3" fill="#92400E" stroke="${S}" stroke-width="2.8"/>
    `),

    sofa: wrap(`
      <rect x="22" y="40" width="76" height="34" rx="10" fill="#FB7185" stroke="${S}" stroke-width="3.2"/>
      <rect x="16" y="52" width="14" height="30" rx="6" fill="#F43F5E" stroke="${S}" stroke-width="3"/>
      <rect x="90" y="52" width="14" height="30" rx="6" fill="#F43F5E" stroke="${S}" stroke-width="3"/>
      <rect x="28" y="66" width="64" height="16" rx="5" fill="#FDA4AF" stroke="${S}" stroke-width="2.8"/>
    `),

    lamp: wrap(`
      <polygon points="38,24 82,24 92,54 28,54" fill="#FDE047" stroke="${S}" stroke-width="3.2" stroke-linejoin="round"/>
      <rect x="56" y="54" width="8" height="34" fill="#64748B" stroke="${S}" stroke-width="2.8"/>
      <rect x="40" y="86" width="40" height="10" rx="5" fill="#475569" stroke="${S}" stroke-width="3"/>
    `),

    tv: wrap(`
      <path d="M46 28 L36 14 M74 28 L84 14" stroke="${S}" stroke-width="3" stroke-linecap="round"/>
      <rect x="20" y="28" width="80" height="58" rx="10" fill="#334155" stroke="${S}" stroke-width="3.2"/>
      <rect x="28" y="36" width="64" height="42" rx="6" fill="#7DD3FC" stroke="${S}" stroke-width="2.5"/>
      <circle cx="50" cy="54" r="5" fill="#FDE047"/><circle cx="70" cy="60" r="8" fill="#4ADE80"/>
    `),

    fridge: wrap(`
      <rect x="34" y="18" width="52" height="80" rx="8" fill="#E0F2FE" stroke="${S}" stroke-width="3.2"/>
      <line x1="34" y1="48" x2="86" y2="48" stroke="${S}" stroke-width="3"/>
      <line x1="44" y1="30" x2="44" y2="42" stroke="#64748B" stroke-width="4" stroke-linecap="round"/>
      <line x1="44" y1="58" x2="44" y2="74" stroke="#64748B" stroke-width="4" stroke-linecap="round"/>
    `),

    key: wrap(`
      <circle cx="38" cy="58" r="16" fill="#FBBF24" stroke="${S}" stroke-width="3.2"/>
      <circle cx="38" cy="58" r="6" fill="#fff" stroke="${S}" stroke-width="2.8"/>
      <rect x="52" y="53" width="42" height="10" rx="4" fill="#FBBF24" stroke="${S}" stroke-width="3"/>
      <rect x="74" y="63" width="7" height="12" rx="2" fill="#FBBF24" stroke="${S}" stroke-width="2.5"/>
      <rect x="85" y="63" width="7" height="9" rx="2" fill="#FBBF24" stroke="${S}" stroke-width="2.5"/>
    `),

    lock: wrap(`
      <path d="M40 50 L40 36 A20 20 0 0 1 80 36 L80 50" fill="none" stroke="#94A3B8" stroke-width="8" stroke-linecap="round"/>
      <path d="M40 50 L40 36 A20 20 0 0 1 80 36 L80 50" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round"/>
      <rect x="30" y="50" width="60" height="44" rx="10" fill="#FBBF24" stroke="${S}" stroke-width="3.2"/>
      <circle cx="60" cy="68" r="5" fill="${S}"/><rect x="58" y="70" width="4" height="12" rx="2" fill="${S}"/>
    `),

    clock: wrap(`
      <rect x="50" y="16" width="20" height="8" rx="4" fill="#F59E0B" stroke="${S}" stroke-width="2.8"/>
      <circle cx="60" cy="58" r="32" fill="#FBBF24" stroke="${S}" stroke-width="3.2"/>
      <circle cx="60" cy="58" r="24" fill="#fff" stroke="${S}" stroke-width="2.8"/>
      <line x1="60" y1="58" x2="60" y2="40" stroke="${S}" stroke-width="3.5" stroke-linecap="round"/>
      <line x1="60" y1="58" x2="74" y2="66" stroke="${S}" stroke-width="3.5" stroke-linecap="round"/>
      <circle cx="60" cy="58" r="3.5" fill="${S}"/>
    `),

    broom: wrap(`
      <g transform="rotate(20 60 58)">
        <rect x="56" y="14" width="8" height="52" rx="4" fill="#D97706" stroke="${S}" stroke-width="2.8"/>
        <polygon points="42,66 78,66 84,96 36,96" fill="#FDE047" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>
        <line x1="48" y1="78" x2="46" y2="96" stroke="#CA8A04" stroke-width="2.5"/>
        <line x1="60" y1="78" x2="60" y2="96" stroke="#CA8A04" stroke-width="2.5"/>
        <line x1="72" y1="78" x2="74" y2="96" stroke="#CA8A04" stroke-width="2.5"/>
      </g>
    `),

    trash: wrap(`
      <rect x="34" y="28" width="52" height="10" rx="4" fill="#64748B" stroke="${S}" stroke-width="3"/>
      <polygon points="38,38 82,38 76,94 44,94" fill="#94A3B8" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>
      <line x1="52" y1="48" x2="53" y2="84" stroke="${S}" stroke-width="3" stroke-linecap="round"/>
      <line x1="68" y1="48" x2="67" y2="84" stroke="${S}" stroke-width="3" stroke-linecap="round"/>
    `),

    // --- CLOTHES & ACCESSORIES ---
    shirt: wrap(`
      <path d="M40 24 L20 38 L28 54 L38 48 L38 92 L82 92 L82 48 L92 54 L100 38 L80 24 Q60 34 40 24 Z"
            fill="#38BDF8" stroke="${S}" stroke-width="3.2" stroke-linejoin="round"/>
    `),

    pants: wrap(`
      <path d="M36 24 L84 24 L88 94 L66 94 L60 52 L54 94 L32 94 Z"
            fill="#2563EB" stroke="${S}" stroke-width="3.2" stroke-linejoin="round"/>
    `),

    jacket: wrap(`
      <path d="M42 24 L26 32 L24 72 L36 72 L36 92 L84 92 L84 72 L96 72 L94 32 L78 24 Z"
            fill="#1D4ED8" stroke="${S}" stroke-width="3.2" stroke-linejoin="round"/>
      <line x1="60" y1="28" x2="60" y2="92" stroke="${S}" stroke-width="2.8"/>
      <circle cx="53" cy="46" r="3" fill="#FACC15"/><circle cx="53" cy="60" r="3" fill="#FACC15"/>
    `),

    dress: wrap(`
      <path d="M46 22 L74 22 L72 48 L92 92 L28 92 L48 48 Z"
            fill="#F472B6" stroke="${S}" stroke-width="3.2" stroke-linejoin="round"/>
      <line x1="46" y1="48" x2="74" y2="48" stroke="#EC4899" stroke-width="4"/>
    `),

    shoe: wrap(`
      <path d="M22 68 C22 50 38 44 54 44 L66 64 L92 68 C98 70 98 84 90 84 L26 84 C20 84 22 76 22 68 Z"
            fill="#2563EB" stroke="${S}" stroke-width="3.2" stroke-linejoin="round"/>
      <rect x="22" y="78" width="74" height="8" rx="4" fill="#fff" stroke="${S}" stroke-width="2.5"/>
      <line x1="40" y1="45" x2="40" y2="62" stroke="#fff" stroke-width="3" stroke-linecap="round"/>
      <line x1="48" y1="45" x2="48" y2="62" stroke="#fff" stroke-width="3" stroke-linecap="round"/>
    `),

    sock: wrap(`
      <path d="M44 22 L70 22 L70 64 L88 76 C96 82 90 96 76 94 L46 84 Q40 80 44 66 Z"
            fill="#FB7185" stroke="${S}" stroke-width="3.2" stroke-linejoin="round"/>
      <rect x="44" y="22" width="26" height="12" rx="2" fill="#FDE047" stroke="${S}" stroke-width="2.5"/>
    `),

    sandal: wrap(`
      <ellipse cx="60" cy="58" rx="24" ry="38" fill="#FDE68A" stroke="${S}" stroke-width="3.5"/>
      <path d="M60 36 L44 68 M60 36 L76 68" stroke="#F43F5E" stroke-width="6" stroke-linecap="round"/>
      <circle cx="60" cy="36" r="5" fill="#F43F5E" stroke="${S}" stroke-width="2"/>
    `),

    hat: wrap(`
      <path d="M32 68 C32 40 44 28 60 28 C76 28 88 40 88 68 Z" fill="#FACC15" stroke="${S}" stroke-width="3.2"/>
      <circle cx="60" cy="24" r="6" fill="#F43F5E" stroke="${S}" stroke-width="2.5"/>
      <rect x="33" y="58" width="54" height="10" fill="#F43F5E" stroke="${S}" stroke-width="2.5"/>
      <ellipse cx="60" cy="70" rx="42" ry="9" fill="#FACC15" stroke="${S}" stroke-width="3.2"/>
    `),

    glasses: wrap(`
      <line x1="20" y1="48" x2="30" y2="54" stroke="${S}" stroke-width="4" stroke-linecap="round"/>
      <line x1="100" y1="48" x2="90" y2="54" stroke="${S}" stroke-width="4" stroke-linecap="round"/>
      <rect x="28" y="48" width="26" height="22" rx="7" fill="#7DD3FC" stroke="${S}" stroke-width="3.2"/>
      <rect x="66" y="48" width="26" height="22" rx="7" fill="#7DD3FC" stroke="${S}" stroke-width="3.2"/>
      <line x1="54" y1="56" x2="66" y2="56" stroke="${S}" stroke-width="3.5"/>
    `),

    glove: wrap(`
      <path d="M40 84 L40 52 C40 44 48 44 48 52 L48 34 C48 26 56 26 56 34 L56 28 C56 20 65 20 65 28 L65 36 C65 28 73 28 73 36 L73 56 C78 48 85 52 80 64 L74 84 Z"
            fill="#F97316" stroke="${S}" stroke-width="3.2" stroke-linejoin="round"/>
      <rect x="38" y="80" width="38" height="12" rx="6" fill="#fff" stroke="${S}" stroke-width="3"/>
    `),

    umbrella: wrap(`
      <path d="M60 60 L60 88 Q60 96 52 94" fill="none" stroke="#92400E" stroke-width="4.5" stroke-linecap="round"/>
      <path d="M22 60 A38 36 0 0 1 98 60 Q88 54 79 60 Q69 54 60 60 Q50 54 41 60 Q32 54 22 60 Z"
            fill="#EC4899" stroke="${S}" stroke-width="3.2" stroke-linejoin="round"/>
      <line x1="60" y1="24" x2="60" y2="18" stroke="${S}" stroke-width="3.5" stroke-linecap="round"/>
    `),

    // --- SCHOOL, TOYS & TOOLS ---
    book: wrap(`
      <rect x="32" y="24" width="56" height="72" rx="6" fill="#2563EB" stroke="${S}" stroke-width="3.2"/>
      <rect x="44" y="34" width="36" height="52" rx="3" fill="#fff" stroke="${S}" stroke-width="2.2"/>
      <line x1="52" y1="48" x2="72" y2="48" stroke="#CBD5E1" stroke-width="4" stroke-linecap="round"/>
      <line x1="52" y1="60" x2="72" y2="60" stroke="#CBD5E1" stroke-width="4" stroke-linecap="round"/>
      <line x1="52" y1="72" x2="68" y2="72" stroke="#CBD5E1" stroke-width="4" stroke-linecap="round"/>
    `),

    pencil: wrap(`
      <g transform="rotate(35 60 58)">
        <rect x="52" y="22" width="16" height="56" fill="#FACC15" stroke="${S}" stroke-width="3"/>
        <rect x="52" y="16" width="16" height="10" rx="3" fill="#F472B6" stroke="${S}" stroke-width="3"/>
        <polygon points="52,78 68,78 60,96" fill="#FDE68A" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>
        <polygon points="57,89 63,89 60,96" fill="${S}"/>
      </g>
    `),

    scissors: wrap(`
      <circle cx="42" cy="80" r="11" fill="none" stroke="#EF4444" stroke-width="5"/>
      <circle cx="78" cy="80" r="11" fill="none" stroke="#EF4444" stroke-width="5"/>
      <line x1="48" y1="70" x2="74" y2="24" stroke="#94A3B8" stroke-width="7" stroke-linecap="round"/>
      <line x1="72" y1="70" x2="46" y2="24" stroke="#94A3B8" stroke-width="7" stroke-linecap="round"/>
      <circle cx="60" cy="48" r="3.5" fill="${S}"/>
    `),

    ruler: wrap(`
      <g transform="rotate(-22 60 58)">
        <rect x="18" y="46" width="84" height="24" rx="4" fill="#FACC15" stroke="${S}" stroke-width="3.2"/>
        ${[28,38,48,58,68,78,88].map(x =>
          `<line x1="${x}" y1="46" x2="${x}" y2="56" stroke="${S}" stroke-width="2.5"/>`
        ).join('')}
      </g>
    `),

    bag: wrap(`
      <path d="M46 30 A14 14 0 0 1 74 30" fill="none" stroke="${S}" stroke-width="4"/>
      <rect x="28" y="30" width="64" height="64" rx="16" fill="#F43F5E" stroke="${S}" stroke-width="3.2"/>
      <rect x="38" y="58" width="44" height="26" rx="8" fill="#FB7185" stroke="${S}" stroke-width="2.8"/>
      <line x1="48" y1="50" x2="72" y2="50" stroke="#FACC15" stroke-width="4" stroke-linecap="round"/>
    `),

    ball: wrap(`
      <circle cx="60" cy="58" r="32" fill="#fff" stroke="${S}" stroke-width="3.2"/>
      <path d="M60 58 L60 26 A32 32 0 0 1 88 42 Z" fill="#EF4444"/>
      <path d="M60 58 L88 42 A32 32 0 0 1 88 74 Z" fill="#FACC15"/>
      <path d="M60 58 L88 74 A32 32 0 0 1 60 90 Z" fill="#22C55E"/>
      <path d="M60 58 L60 90 A32 32 0 0 1 32 74 Z" fill="#3B82F6"/>
      <path d="M60 58 L32 74 A32 32 0 0 1 32 42 Z" fill="#EC4899"/>
      <path d="M60 58 L32 42 A32 32 0 0 1 60 26 Z" fill="#8B5CF6"/>
      <circle cx="60" cy="58" r="32" fill="none" stroke="${S}" stroke-width="3.2"/>
      <circle cx="60" cy="58" r="6" fill="#fff" stroke="${S}" stroke-width="2.5"/>
    `),

    teddy: wrap(`
      <circle cx="38" cy="30" r="10" fill="#D97706" stroke="${S}" stroke-width="3"/>
      <circle cx="82" cy="30" r="10" fill="#D97706" stroke="${S}" stroke-width="3"/>
      <ellipse cx="60" cy="78" rx="22" ry="20" fill="#F59E0B" stroke="${S}" stroke-width="3"/>
      <circle cx="60" cy="46" r="20" fill="#F59E0B" stroke="${S}" stroke-width="3"/>
      <ellipse cx="60" cy="52" rx="9" ry="7" fill="#FEF3C7"/>
      ${dotEyes(52, 43, 68, 2.6)}
      <circle cx="60" cy="50" r="3.5" fill="${S}"/>
      <ellipse cx="60" cy="78" rx="12" ry="12" fill="#FEF3C7"/>
    `),

    blocks: wrap(`
      <rect x="26" y="54" width="32" height="32" rx="4" fill="#3B82F6" stroke="${S}" stroke-width="3"/>
      <rect x="62" y="54" width="32" height="32" rx="4" fill="#EF4444" stroke="${S}" stroke-width="3"/>
      <rect x="44" y="22" width="32" height="32" rx="4" fill="#FACC15" stroke="${S}" stroke-width="3"/>
      <text x="60" y="44" text-anchor="middle" font-size="16" font-weight="900" fill="${S}">أ</text>
      <text x="42" y="76" text-anchor="middle" font-size="16" font-weight="900" fill="#fff">ب</text>
      <text x="78" y="76" text-anchor="middle" font-size="16" font-weight="900" fill="#fff">ت</text>
    `),

    kite: wrap(`
      <path d="M60 76 Q52 92 70 98" fill="none" stroke="${S}" stroke-width="2.5" stroke-linecap="round"/>
      <polygon points="60,16 88,46 60,76 32,46" fill="#F43F5E" stroke="${S}" stroke-width="3.2" stroke-linejoin="round"/>
      <polygon points="60,16 88,46 60,46" fill="#FACC15"/>
      <polygon points="60,46 32,46 60,76" fill="#38BDF8"/>
      <line x1="60" y1="16" x2="60" y2="76" stroke="${S}" stroke-width="2.5"/>
      <line x1="32" y1="46" x2="88" y2="46" stroke="${S}" stroke-width="2.5"/>
    `),

    balloon: wrap(`
      <path d="M60 74 Q54 88 64 98" fill="none" stroke="${S}" stroke-width="2.5" stroke-linecap="round"/>
      <ellipse cx="60" cy="46" rx="24" ry="29" fill="#EC4899" stroke="${S}" stroke-width="3.2"/>
      <polygon points="56,74 64,74 60,80" fill="#EC4899" stroke="${S}" stroke-width="2"/>
      <ellipse cx="48" cy="36" rx="4" ry="8" transform="rotate(20 48 36)" fill="#fff" opacity="0.5"/>
    `),

    gift: wrap(`
      <rect x="28" y="44" width="64" height="50" rx="6" fill="#EC4899" stroke="${S}" stroke-width="3.2"/>
      <rect x="24" y="34" width="72" height="14" rx="4" fill="#F472B6" stroke="${S}" stroke-width="3"/>
      <rect x="54" y="34" width="12" height="60" fill="#FACC15" stroke="${S}" stroke-width="2.5"/>
      <circle cx="52" cy="26" r="8" fill="#FACC15" stroke="${S}" stroke-width="2.8"/>
      <circle cx="68" cy="26" r="8" fill="#FACC15" stroke="${S}" stroke-width="2.8"/>
    `),

    drum: wrap(`
      <rect x="28" y="42" width="64" height="46" rx="8" fill="#EF4444" stroke="${S}" stroke-width="3.2"/>
      <ellipse cx="60" cy="42" rx="32" ry="10" fill="#FEF3C7" stroke="${S}" stroke-width="3"/>
      <path d="M30 50 L45 84 L60 50 L75 84 L90 50" fill="none" stroke="#FACC15" stroke-width="3"/>
      <line x1="34" y1="22" x2="54" y2="38" stroke="#92400E" stroke-width="4" stroke-linecap="round"/>
      <line x1="86" y1="22" x2="66" y2="38" stroke="#92400E" stroke-width="4" stroke-linecap="round"/>
    `),

    scale: wrap(`
      <rect x="38" y="86" width="44" height="8" rx="4" fill="#94A3B8" stroke="${S}" stroke-width="2.8"/>
      <rect x="57" y="34" width="6" height="52" fill="#CBD5E1" stroke="${S}" stroke-width="2.5"/>
      <line x1="28" y1="34" x2="92" y2="34" stroke="#94A3B8" stroke-width="5" stroke-linecap="round"/>
      <circle cx="60" cy="34" r="6" fill="#FBBF24" stroke="${S}" stroke-width="2.5"/>
      <polygon points="28,36 16,64 40,64" fill="#F8FAFC" stroke="${S}" stroke-width="2.8" stroke-linejoin="round"/>
      <polygon points="92,36 80,64 104,64" fill="#F8FAFC" stroke="${S}" stroke-width="2.8" stroke-linejoin="round"/>
    `),

    flashlight: wrap(`
      <g transform="rotate(-25 60 58)">
        <rect x="48" y="40" width="24" height="50" rx="6" fill="#3B82F6" stroke="${S}" stroke-width="3"/>
        <polygon points="42,24 78,24 72,40 48,40" fill="#FACC15" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>
        <rect x="57" y="54" width="6" height="12" rx="3" fill="#EF4444"/>
      </g>
    `),

    // --- VEHICLES & PROFESSIONS ---
    car: wrap(`
      <path d="M32 54 L42 36 L78 36 L88 54 Z" fill="#93C5FD" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>
      <line x1="60" y1="36" x2="60" y2="54" stroke="${S}" stroke-width="3"/>
      <rect x="18" y="52" width="84" height="28" rx="10" fill="#EF4444" stroke="${S}" stroke-width="3.2"/>
      <circle cx="24" cy="64" r="4" fill="#FDE047" stroke="${S}" stroke-width="2"/>
      <circle cx="96" cy="64" r="4" fill="#FDE047" stroke="${S}" stroke-width="2"/>
      <circle cx="38" cy="82" r="11" fill="#334155" stroke="${S}" stroke-width="3"/><circle cx="38" cy="82" r="4.5" fill="#CBD5E1"/>
      <circle cx="82" cy="82" r="11" fill="#334155" stroke="${S}" stroke-width="3"/><circle cx="82" cy="82" r="4.5" fill="#CBD5E1"/>
    `),

    bus: wrap(`
      <rect x="16" y="34" width="88" height="46" rx="10" fill="#FACC15" stroke="${S}" stroke-width="3.2"/>
      <rect x="24" y="42" width="16" height="16" rx="3" fill="#BAE6FD" stroke="${S}" stroke-width="2.5"/>
      <rect x="46" y="42" width="16" height="16" rx="3" fill="#BAE6FD" stroke="${S}" stroke-width="2.5"/>
      <rect x="68" y="42" width="26" height="16" rx="3" fill="#BAE6FD" stroke="${S}" stroke-width="2.5"/>
      <circle cx="34" cy="82" r="10" fill="#334155" stroke="${S}" stroke-width="3"/><circle cx="34" cy="82" r="4" fill="#CBD5E1"/>
      <circle cx="84" cy="82" r="10" fill="#334155" stroke="${S}" stroke-width="3"/><circle cx="84" cy="82" r="4" fill="#CBD5E1"/>
    `),

    train: wrap(`
      <circle cx="34" cy="24" r="6" fill="#CBD5E1"/><circle cx="44" cy="18" r="8" fill="#E2E8F0"/>
      <rect x="28" y="32" width="10" height="14" fill="#334155" stroke="${S}" stroke-width="2.5"/>
      <rect x="20" y="44" width="76" height="36" rx="8" fill="#10B981" stroke="${S}" stroke-width="3.2"/>
      <rect x="60" y="32" width="32" height="22" rx="4" fill="#3B82F6" stroke="${S}" stroke-width="3"/>
      <rect x="66" y="38" width="18" height="12" rx="2" fill="#BAE6FD" stroke="${S}" stroke-width="2"/>
      <circle cx="34" cy="84" r="9" fill="#334155" stroke="${S}" stroke-width="3"/>
      <circle cx="58" cy="84" r="9" fill="#334155" stroke="${S}" stroke-width="3"/>
      <circle cx="82" cy="84" r="9" fill="#334155" stroke="${S}" stroke-width="3"/>
    `),

    airplane: wrap(`
      <polygon points="54,54 32,20 48,20 72,54" fill="#38BDF8" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>
      <path d="M18 58 L84 48 C98 46 104 54 96 62 L24 68 L14 50 L24 50 Z" fill="#F8FAFC" stroke="${S}" stroke-width="3.2" stroke-linejoin="round"/>
      <polygon points="56,64 40,94 54,94 72,62" fill="#38BDF8" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>
      <circle cx="76" cy="54" r="3" fill="#0284C7"/><circle cx="64" cy="56" r="3" fill="#0284C7"/>
    `),

    ship: wrap(`
      <rect x="52" y="24" width="16" height="22" fill="#EF4444" stroke="${S}" stroke-width="2.8"/>
      <rect x="34" y="42" width="52" height="20" rx="4" fill="#F8FAFC" stroke="${S}" stroke-width="3"/>
      <polygon points="18,62 102,62 88,88 32,88" fill="#1D4ED8" stroke="${S}" stroke-width="3.2" stroke-linejoin="round"/>
      <path d="M16 92 Q38 86 60 92 Q82 98 104 92" fill="none" stroke="#38BDF8" stroke-width="4" stroke-linecap="round"/>
    `),

    bicycle: wrap(`
      <circle cx="32" cy="74" r="16" fill="none" stroke="${S}" stroke-width="4"/>
      <circle cx="88" cy="74" r="16" fill="none" stroke="${S}" stroke-width="4"/>
      <polyline points="32,74 52,48 76,48 88,74 56,74 52,48" fill="none" stroke="#EF4444" stroke-width="4" stroke-linejoin="round"/>
      <line x1="46" y1="42" x2="58" y2="42" stroke="${S}" stroke-width="4" stroke-linecap="round"/>
      <line x1="76" y1="48" x2="78" y2="36" stroke="${S}" stroke-width="3.5" stroke-linecap="round"/>
    `),

    rocket: wrap(`
      <polygon points="34,70 24,88 44,80" fill="#EF4444" stroke="${S}" stroke-width="2.8"/>
      <polygon points="86,70 96,88 76,80" fill="#EF4444" stroke="${S}" stroke-width="2.8"/>
      <path d="M60 16 C78 32 80 62 74 82 L46 82 C40 62 42 32 60 16 Z" fill="#F8FAFC" stroke="${S}" stroke-width="3.2"/>
      <circle cx="60" cy="48" r="10" fill="#38BDF8" stroke="${S}" stroke-width="3"/>
      <polygon points="52,82 68,82 60,100" fill="#F97316" stroke="${S}" stroke-width="2.5"/>
    `),

    ambulance: wrap(`
      <rect x="18" y="38" width="84" height="42" rx="8" fill="#fff" stroke="${S}" stroke-width="3.2"/>
      <rect x="52" y="28" width="16" height="10" rx="4" fill="#EF4444" stroke="${S}" stroke-width="2.5"/>
      <rect x="44" y="48" width="6" height="18" fill="#EF4444"/><rect x="38" y="54" width="18" height="6" fill="#EF4444"/>
      <rect x="74" y="46" width="20" height="16" rx="3" fill="#BAE6FD" stroke="${S}" stroke-width="2.5"/>
      <circle cx="36" cy="82" r="10" fill="#334155" stroke="${S}" stroke-width="3"/>
      <circle cx="84" cy="82" r="10" fill="#334155" stroke="${S}" stroke-width="3"/>
    `),

    firetruck: wrap(`
      <rect x="16" y="42" width="88" height="38" rx="8" fill="#EF4444" stroke="${S}" stroke-width="3.2"/>
      <rect x="22" y="28" width="54" height="10" rx="3" fill="#CBD5E1" stroke="${S}" stroke-width="2.5"/>
      <rect x="74" y="48" width="22" height="16" rx="3" fill="#BAE6FD" stroke="${S}" stroke-width="2.5"/>
      <circle cx="84" cy="36" r="5" fill="#FACC15" stroke="${S}" stroke-width="2"/>
      <circle cx="36" cy="82" r="10" fill="#334155" stroke="${S}" stroke-width="3"/>
      <circle cx="84" cy="82" r="10" fill="#334155" stroke="${S}" stroke-width="3"/>
    `),

    police_car: wrap(`
      <rect x="52" y="28" width="16" height="9" rx="3" fill="#3B82F6" stroke="${S}" stroke-width="2.5"/>
      <path d="M32 54 L42 36 L78 36 L88 54 Z" fill="#BAE6FD" stroke="${S}" stroke-width="3"/>
      <rect x="18" y="52" width="84" height="28" rx="10" fill="#1E293B" stroke="${S}" stroke-width="3.2"/>
      <rect x="42" y="54" width="36" height="24" fill="#fff"/>
      <circle cx="38" cy="82" r="10" fill="#334155" stroke="${S}" stroke-width="3"/>
      <circle cx="82" cy="82" r="10" fill="#334155" stroke="${S}" stroke-width="3"/>
    `),

    stethoscope: wrap(`
      <path d="M36 26 Q32 62 60 62 Q88 62 84 26" fill="none" stroke="${S}" stroke-width="5" stroke-linecap="round"/>
      <circle cx="36" cy="24" r="5" fill="#3B82F6" stroke="${S}" stroke-width="2.5"/>
      <circle cx="84" cy="24" r="5" fill="#3B82F6" stroke="${S}" stroke-width="2.5"/>
      <path d="M60 62 L60 80 Q60 92 74 88" fill="none" stroke="${S}" stroke-width="4.5" stroke-linecap="round"/>
      <circle cx="80" cy="84" r="10" fill="#94A3B8" stroke="${S}" stroke-width="3"/>
    `),

    helmet: wrap(`
      <path d="M24 72 C24 38 40 24 60 24 C80 24 96 38 96 72 Z" fill="#FACC15" stroke="${S}" stroke-width="3.2"/>
      <rect x="54" y="20" width="12" height="32" rx="4" fill="#F59E0B" stroke="${S}" stroke-width="2.5"/>
      <rect x="18" y="68" width="84" height="10" rx="5" fill="#EAB308" stroke="${S}" stroke-width="3"/>
    `),

    // --- SHAPES & COLORS ---
    shape_circle: wrap(`<circle cx="60" cy="58" r="34" fill="#38BDF8" stroke="${S}" stroke-width="3.2"/>${dotEyes(51,55,69)}${smile(60,64,10,5)}`),
    shape_square: wrap(`<rect x="26" y="24" width="68" height="68" rx="8" fill="#F43F5E" stroke="${S}" stroke-width="3.2"/>${dotEyes(51,55,69)}${smile(60,64,10,5)}`),
    shape_triangle: wrap(`<polygon points="60,20 96,88 24,88" fill="#FACC15" stroke="${S}" stroke-width="3.2" stroke-linejoin="round"/>${dotEyes(53,62,67)}${smile(60,70,9,4)}`),
    shape_star: wrap(`<polygon points="60,16 72,41 99,45 79,64 84,91 60,78 36,91 41,64 21,45 48,41" fill="#A855F7" stroke="${S}" stroke-width="3.2" stroke-linejoin="round"/>${dotEyes(52,55,68)}${smile(60,63,9,4)}`),
    shape_heart: wrap(`<path d="M60 90 C36 74 20 58 20 40 C20 26 32 20 44 20 C52 20 58 26 60 32 C62 26 68 20 76 20 C88 20 100 26 100 40 C100 58 84 74 60 90 Z" fill="#EC4899" stroke="${S}" stroke-width="3.2"/>${dotEyes(50,46,70)}${smile(60,55,10,5)}`),
    shape_rectangle: wrap(`<rect x="18" y="34" width="84" height="48" rx="6" fill="#22C55E" stroke="${S}" stroke-width="3.2"/>${dotEyes(50,56,70)}${smile(60,64,10,5)}`),
    shape_diamond: wrap(`<polygon points="60,18 94,58 60,96 26,58" fill="#FB923C" stroke="${S}" stroke-width="3.2" stroke-linejoin="round"/>${dotEyes(51,55,69)}${smile(60,64,9,4)}`),
    shape_oval: wrap(`<ellipse cx="60" cy="58" rx="40" ry="26" fill="#6366F1" stroke="${S}" stroke-width="3.2"/>${dotEyes(50,55,70)}${smile(60,63,10,5)}`),

    color_red: makeColorSplash('#EF4444'),
    color_blue: makeColorSplash('#3B82F6'),
    color_yellow: makeColorSplash('#FACC15'),
    color_green: makeColorSplash('#22C55E'),
    color_orange: makeColorSplash('#F97316'),
    color_purple: makeColorSplash('#A855F7'),
    color_pink: makeColorSplash('#EC4899'),
    color_brown: makeColorSplash('#92400E'),
    color_black: makeColorSplash('#1E293B'),
    color_white: makeColorSplash('#FFFFFF'),

    // --- BODY, SENSES & EMOTIONS ---
    eye: wrap(`
      <path d="M18 58 Q60 24 102 58 Q60 92 18 58 Z" fill="#fff" stroke="${S}" stroke-width="3.2" stroke-linejoin="round"/>
      <circle cx="60" cy="58" r="16" fill="#38BDF8" stroke="${S}" stroke-width="2.5"/>
      <circle cx="60" cy="58" r="8" fill="${S}"/>
      <circle cx="55" cy="52" r="3.5" fill="#fff"/>
    `),

    ear: wrap(`
      <path d="M46 30 C64 16 86 30 82 54 C80 68 70 72 68 82 C66 92 50 96 44 84"
            fill="#FDBA74" stroke="${S}" stroke-width="3.2" stroke-linecap="round"/>
      <path d="M54 44 C64 38 72 46 66 58 C62 64 56 64 56 72" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round"/>
    `),

    nose: wrap(`
      <path d="M58 24 L50 64 C48 74 56 78 62 76 C70 76 74 70 70 62"
            fill="#FDBA74" stroke="${S}" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>
    `),

    mouth: wrap(`
      <path d="M26 56 Q60 40 94 56 Q80 86 60 86 Q40 86 26 56 Z" fill="#F43F5E" stroke="${S}" stroke-width="3.2" stroke-linejoin="round"/>
      <path d="M36 58 Q60 66 84 58" fill="#fff" stroke="${S}" stroke-width="2"/>
      <ellipse cx="60" cy="76" rx="14" ry="7" fill="#FB7185"/>
    `),

    hand: wrap(`
      <path d="M38 84 L38 52 C38 45 46 45 46 52 L46 32 C46 25 54 25 54 32 L54 26 C54 19 63 19 63 26 L63 34 C63 27 71 27 71 34 L71 54 C77 46 86 52 80 64 L74 86 Q60 94 38 84 Z"
            fill="#FDBA74" stroke="${S}" stroke-width="3.2" stroke-linejoin="round"/>
    `),

    foot: wrap(`
      <path d="M46 26 L68 26 L68 62 C78 72 86 84 74 92 C60 98 40 90 42 74 Z"
            fill="#FDBA74" stroke="${S}" stroke-width="3.2" stroke-linejoin="round"/>
      <circle cx="80" cy="74" r="3.5" fill="#FDBA74" stroke="${S}" stroke-width="2"/>
    `),

    tooth: wrap(`
      <path d="M34 32 C34 20 52 20 60 28 C68 20 86 20 86 32 C88 54 80 92 70 92 C64 92 64 72 60 72 C56 72 56 92 50 92 C40 92 32 54 34 32 Z"
            fill="#fff" stroke="${S}" stroke-width="3.2" stroke-linejoin="round"/>
      ${dotEyes(50, 44, 70, 2.5)}
      ${smile(60, 52, 10, 5)}
    `),

    face_happy: wrap(`
      <circle cx="60" cy="58" r="34" fill="#FDE047" stroke="${S}" stroke-width="3.2"/>
      ${dotEyes(48, 50, 72, 3.5)}
      ${blush(40, 62, 80)}
      <path d="M44 64 Q60 80 76 64" fill="none" stroke="${S}" stroke-width="3.5" stroke-linecap="round"/>
    `),

    face_sad: wrap(`
      <circle cx="60" cy="58" r="34" fill="#93C5FD" stroke="${S}" stroke-width="3.2"/>
      ${dotEyes(48, 50, 72, 3.5)}
      <path d="M44 74 Q60 60 76 74" fill="none" stroke="${S}" stroke-width="3.5" stroke-linecap="round"/>
      <path d="M42 58 Q38 66 42 70 Q46 66 42 58 Z" fill="#38BDF8" stroke="${S}" stroke-width="1.5"/>
    `),

    face_angry: wrap(`
      <circle cx="60" cy="58" r="34" fill="#FCA5A5" stroke="${S}" stroke-width="3.2"/>
      <line x1="42" y1="42" x2="54" y2="48" stroke="${S}" stroke-width="3.5" stroke-linecap="round"/>
      <line x1="78" y1="42" x2="66" y2="48" stroke="${S}" stroke-width="3.5" stroke-linecap="round"/>
      ${dotEyes(48, 53, 72, 3.2)}
      <path d="M46 72 Q60 64 74 72" fill="none" stroke="${S}" stroke-width="3.5" stroke-linecap="round"/>
    `),

    face_sleepy: wrap(`
      <circle cx="60" cy="58" r="34" fill="#DDD6FE" stroke="${S}" stroke-width="3.2"/>
      <path d="M42 52 Q48 58 54 52 M66 52 Q72 58 78 52" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round"/>
      <circle cx="60" cy="68" r="5" fill="#F472B6" stroke="${S}" stroke-width="2"/>
      <text x="84" y="34" font-size="16" font-weight="bold" fill="#6D28D9">Z</text>
      <text x="94" y="24" font-size="12" font-weight="bold" fill="#6D28D9">z</text>
    `),

    // --- EXTRA OBJECTS FOR COMPARISONS, SCIENCE, NUMBERS ---
    wood: wrap(`
      <rect x="24" y="44" width="72" height="32" rx="14" fill="#92400E" stroke="${S}" stroke-width="3.2"/>
      <ellipse cx="36" cy="60" rx="10" ry="16" fill="#FDE68A" stroke="${S}" stroke-width="3"/>
      <ellipse cx="36" cy="60" rx="5" ry="9" fill="none" stroke="#B45309" stroke-width="2"/>
      <line x1="54" y1="54" x2="82" y2="54" stroke="#78350F" stroke-width="2.5" stroke-linecap="round"/>
    `),

    stone: wrap(`
      <polygon points="24,74 30,42 58,30 88,40 94,72 68,86 34,86"
               fill="#94A3B8" stroke="${S}" stroke-width="3.2" stroke-linejoin="round"/>
      <polyline points="30,42 54,56 88,40" fill="none" stroke="${S}" stroke-width="2.5"/>
      <line x1="54" y1="56" x2="68" y2="86" stroke="${S}" stroke-width="2.5"/>
    `),

    feather: wrap(`
      <path d="M28 88 C36 52 56 26 92 22 C88 58 64 76 38 78" fill="#38BDF8" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>
      <line x1="22" y1="94" x2="84" y2="30" stroke="#fff" stroke-width="3" stroke-linecap="round"/>
    `),

    candle: wrap(`
      <path d="M60 14 Q68 24 60 32 Q52 24 60 14 Z" fill="#F97316" stroke="${S}" stroke-width="2"/>
      <rect x="46" y="36" width="28" height="58" rx="4" fill="#FEF3C7" stroke="${S}" stroke-width="3.2"/>
      <path d="M46 46 Q54 54 60 46 Q68 54 74 46" fill="none" stroke="#FDE68A" stroke-width="5"/>
    `),

    camera: wrap(`
      <rect x="42" y="26" width="24" height="10" rx="3" fill="#64748B" stroke="${S}" stroke-width="2.8"/>
      <rect x="22" y="34" width="76" height="52" rx="10" fill="#334155" stroke="${S}" stroke-width="3.2"/>
      <circle cx="60" cy="60" r="17" fill="#38BDF8" stroke="#fff" stroke-width="4"/>
      <circle cx="60" cy="60" r="8" fill="#0284C7"/>
      <circle cx="84" cy="44" r="4" fill="#FACC15"/>
    `),

    phone: wrap(`
      <rect x="38" y="18" width="44" height="80" rx="9" fill="#334155" stroke="${S}" stroke-width="3.2"/>
      <rect x="44" y="28" width="32" height="56" rx="4" fill="#BAE6FD"/>
      <circle cx="60" cy="91" r="3.5" fill="#94A3B8"/>
    `),

    crown: wrap(`
      <polygon points="22,78 24,34 44,54 60,26 76,54 96,34 98,78"
               fill="#FACC15" stroke="${S}" stroke-width="3.2" stroke-linejoin="round"/>
      <circle cx="60" cy="60" r="5" fill="#EF4444"/><circle cx="40" cy="64" r="4" fill="#3B82F6"/><circle cx="80" cy="64" r="4" fill="#22C55E"/>
    `),

    coin: wrap(`
      <circle cx="60" cy="58" r="30" fill="#FBBF24" stroke="${S}" stroke-width="3.2"/>
      <circle cx="60" cy="58" r="22" fill="#FDE047" stroke="#D97706" stroke-width="2.5"/>
      <polygon points="60,44 64,53 74,54 67,61 68,70 60,66 52,70 53,61 46,54 56,53" fill="#D97706"/>
    `),

    magnet: wrap(`
      <path d="M36 30 L36 62 A24 24 0 0 0 84 62 L84 30 L70 30 L70 62 A10 10 0 0 1 50 62 L50 30 Z"
            fill="#EF4444" stroke="${S}" stroke-width="3.2" stroke-linejoin="round"/>
      <rect x="36" y="26" width="14" height="12" fill="#CBD5E1" stroke="${S}" stroke-width="2.5"/>
      <rect x="70" y="26" width="14" height="12" fill="#CBD5E1" stroke="${S}" stroke-width="2.5"/>
    `),

    num_1: makeNumberBubble('١', '#EF4444'),
    num_2: makeNumberBubble('٢', '#3B82F6'),
    num_3: makeNumberBubble('٣', '#22C55E'),
    num_4: makeNumberBubble('٤', '#F59E0B'),
    num_5: makeNumberBubble('٥', '#A855F7'),

    dots_1: makeDots(1, '#EC4899'),
    dots_2: makeDots(2, '#3B82F6'),
    dots_3: makeDots(3, '#22C55E'),
    dots_4: makeDots(4, '#F59E0B'),
    dots_5: makeDots(5, '#A855F7')
  };

  global.MalikIllustrations = {
    get(key) {
      return ICONS[key] || ICONS.star;
    },
    has(key) {
      return Object.prototype.hasOwnProperty.call(ICONS, key);
    },
    keys() {
      return Object.keys(ICONS);
    }
  };
})(window);
