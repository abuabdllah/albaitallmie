window.SCENES = (() => {
const sp = (x, y, s, c, d) => `<use class="spark" href="#i-sp" x="${x}" y="${y}" width="${s}" height="${s}" style="color:${c};animation-delay:${d || 0}s"/>`;
const wrap = (label, body) => `<svg class="sc" viewBox="0 0 400 250" preserveAspectRatio="xMidYMid slice" role="img" aria-label="${label}">${body}</svg>`;
const room = (id, a, b, f1, f2) => `<defs><linearGradient id="${id}w" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient><linearGradient id="${id}f" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${f1}"/><stop offset="1" stop-color="${f2}"/></linearGradient></defs><rect width="400" height="250" fill="url(#${id}w)"/><rect y="190" width="400" height="60" fill="url(#${id}f)"/>`;

return {
ac: wrap('غسيل مكيف وتبريد قوي', room('ac', '#eaf3ff', '#cfe0fb', '#f5e8d6', '#e4cfb1') +
 `<rect x="88" y="44" width="224" height="70" rx="16" fill="#0f1b33" opacity=".08" transform="translate(4 6)"/>
  <rect x="88" y="44" width="224" height="70" rx="16" fill="#fff"/><rect x="88" y="44" width="224" height="22" rx="11" fill="#f3f7fd"/>
  <rect x="104" y="92" width="192" height="12" rx="6" fill="#dfe8f5"/><path d="M110 98h180" stroke="#b9c8de" stroke-width="2" stroke-dasharray="6 5"/>
  <circle cx="290" cy="58" r="4" fill="#1fae5b"/><text x="112" y="62" font-family="El Messiri" font-weight="800" font-size="13" fill="#0b2a66">COOL</text>
  <g fill="none" stroke="#17b3c6" stroke-width="4" stroke-linecap="round" opacity=".85">
   <path class="flow" d="M130 122c-8 18 8 30 0 48s8 30 0 46"/><path class="flow" d="M180 122c-8 18 8 30 0 48s8 30 0 46" style="animation-delay:.3s"/>
   <path class="flow" d="M230 122c-8 18 8 30 0 48s8 30 0 46" style="animation-delay:.6s"/><path class="flow" d="M280 122c-8 18 8 30 0 48s8 30 0 46" style="animation-delay:.9s"/></g>
  <g transform="translate(308 150)"><rect width="70" height="44" rx="12" fill="#0b2a66"/><text x="35" y="30" text-anchor="middle" font-family="El Messiri" font-weight="800" font-size="20" fill="#fff">18°</text></g>
  <rect x="30" y="130" width="40" height="60" rx="6" fill="#fff" opacity=".7"/><path d="M50 130v60M30 160h40" stroke="#cfe0fb" stroke-width="3"/>
  ${sp(70, 28, 22, '#17b3c6')}${sp(318, 22, 18, '#c8a24c', .7)}${sp(250, 196, 20, '#fff', 1.4)}`),

sofa: wrap('تنظيف مجلس بالبخار', room('so', '#f0f6ff', '#d8e6fb', '#f7e9d6', '#e8d2b4') +
 `<rect x="250" y="34" width="110" height="80" rx="8" fill="#fff"/><rect x="258" y="42" width="94" height="64" rx="5" fill="#cbe8ff"/><path d="M305 42v64" stroke="#fff" stroke-width="4"/>
  <ellipse cx="190" cy="212" rx="160" ry="14" fill="#c8a982" opacity=".4"/>
  <rect x="40" y="120" width="300" height="70" rx="22" fill="#1491a3"/><rect x="50" y="94" width="280" height="52" rx="18" fill="#5dd3df"/>
  <rect x="24" y="124" width="40" height="80" rx="16" fill="#127f90"/><rect x="316" y="124" width="40" height="80" rx="16" fill="#127f90"/>
  <rect x="64" y="156" width="252" height="38" rx="12" fill="#36bccb"/><path d="M190 156v38" stroke="#127f90" stroke-width="3"/>
  <rect x="78" y="108" width="48" height="36" rx="10" fill="#c8a24c"/><rect x="254" y="108" width="48" height="36" rx="10" fill="#fff"/>
  <g transform="translate(330 150)"><rect x="0" y="20" width="46" height="62" rx="10" fill="#0b2a66"/><circle cx="23" cy="40" r="7" fill="#17b3c6"/></g>
  <path d="M340 170c-30 0-40-30-70-36" stroke="#0f1b33" stroke-width="5" fill="none" stroke-linecap="round"/>
  <rect x="246" y="126" width="34" height="12" rx="4" fill="#0f1b33" transform="rotate(-12 263 132)"/>
  <g fill="#fff"><circle class="rise" cx="240" cy="120" r="9"/><circle class="rise" cx="226" cy="124" r="7" style="animation-delay:.6s"/><circle class="rise" cx="250" cy="112" r="6" style="animation-delay:1.2s"/><circle class="rise" cx="232" cy="116" r="8" style="animation-delay:1.8s"/></g>
  ${sp(90, 56, 22, '#17b3c6')}${sp(170, 70, 16, '#c8a24c', .8)}${sp(120, 196, 18, '#fff', 1.5)}`),

rug: wrap('غسيل موكيت وسجاد', room('ru', '#eef5ff', '#d6e4fa', '#efe3d2', '#dccaae') +
 `<path d="M50 120h300l30 110H20Z" fill="#b5413a"/><path d="M70 132h260l22 86H48Z" fill="none" stroke="#e7c27a" stroke-width="6"/>
  <path d="M200 150l40 30-40 30-40-30Z" fill="#1d4f8a"/><path d="M200 162l24 18-24 18-24-18Z" fill="#e7c27a"/>
  <path d="M50 120l-30 110M350 120l30 110" stroke="#e7c27a" stroke-width="3" stroke-dasharray="2 5"/>
  <g class="slide"><g transform="translate(270 128)">
   <path d="M30 0V-70" stroke="#0f1b33" stroke-width="6" stroke-linecap="round"/><rect x="12" y="-78" width="36" height="12" rx="6" fill="#0f1b33"/>
   <rect x="0" y="0" width="64" height="44" rx="12" fill="#0b2a66"/><rect x="-6" y="38" width="76" height="12" rx="6" fill="#0f1b33"/>
   <circle cx="44" cy="14" r="5" fill="#17b3c6"/>
   <g fill="#fff" opacity=".9"><circle class="rise" cx="10" cy="40" r="5"/><circle class="rise" cx="22" cy="42" r="4" style="animation-delay:.5s"/><circle class="rise" cx="4" cy="36" r="3" style="animation-delay:1s"/></g>
  </g></g>
  <rect x="40" y="40" width="80" height="54" rx="6" fill="#fff" opacity=".8"/>
  ${sp(140, 30, 20, '#17b3c6')}${sp(330, 50, 18, '#c8a24c', .9)}${sp(90, 170, 18, '#fff', 1.6)}`),

apt: wrap('تنظيف شقة', `<defs><linearGradient id="apw" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#cfe6ff"/><stop offset="1" stop-color="#eef6ff"/></linearGradient></defs>
  <rect width="400" height="250" fill="url(#apw)"/><circle cx="330" cy="50" r="26" fill="#ffd56a" opacity=".9"/>
  <rect x="40" y="110" width="70" height="120" fill="#b9cde8"/><rect x="300" y="130" width="70" height="100" fill="#b9cde8"/>
  <rect x="120" y="40" width="160" height="190" rx="6" fill="#0b2a66"/><rect x="120" y="40" width="160" height="16" rx="6" fill="#0f3a8e"/>
  ${[0,1,2,3].map(r => [0,1,2].map(c => `<rect class="glint" x="${136 + c * 48}" y="${70 + r * 36}" width="32" height="24" rx="4" fill="#bfe8ff" style="animation-delay:${((r * 3 + c) * .35).toFixed(2)}s"/>`).join('')).join('')}
  <rect x="182" y="200" width="36" height="30" rx="4" fill="#17b3c6"/>
  <rect y="228" width="400" height="22" fill="#9fb3cc"/>
  <g transform="translate(70 190)"><path d="M0 40V0" stroke="#0f1b33" stroke-width="4"/><path d="M-14 0h28" stroke="#0f1b33" stroke-width="8" stroke-linecap="round"/></g>
  <g fill="#fff"><circle class="rise" cx="296" cy="200" r="8"/><circle class="rise" cx="310" cy="206" r="5" style="animation-delay:.7s"/><circle class="rise" cx="286" cy="210" r="6" style="animation-delay:1.4s"/></g>
  ${sp(130, 20, 22, '#c8a24c')}${sp(262, 96, 18, '#fff', .8)}${sp(96, 70, 16, '#0b2a66', 1.5)}`),

villa: wrap('تنظيف فيلا', `<defs><linearGradient id="viw" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#bfe2ff"/><stop offset="1" stop-color="#eef7ff"/></linearGradient></defs>
  <rect width="400" height="250" fill="url(#viw)"/>
  <g class="spin" transform="translate(66 52)"><circle r="22" fill="#ffd56a"/>${[0,45,90,135,180,225,270,315].map(a => `<rect x="-3" y="-40" width="6" height="12" rx="3" fill="#ffd56a" transform="rotate(${a})"/>`).join('')}</g>
  <rect y="206" width="400" height="44" fill="#9bd27a"/><rect y="206" width="400" height="8" fill="#7fbf5d"/>
  <path d="M110 110l90-60 90 60z" fill="#c8a24c"/><rect x="122" y="108" width="156" height="100" fill="#fff"/>
  <rect x="278" y="128" width="70" height="80" fill="#f3f7fd"/><rect x="274" y="122" width="78" height="10" rx="3" fill="#0b2a66"/>
  <rect x="140" y="126" width="36" height="30" rx="3" fill="#bfe8ff"/><rect x="224" y="126" width="36" height="30" rx="3" fill="#bfe8ff"/>
  <rect x="184" y="160" width="32" height="48" rx="3" fill="#0b2a66"/><rect x="294" y="146" width="38" height="28" rx="3" fill="#bfe8ff"/>
  <path d="M140 141h36M242 126v30" stroke="#fff" stroke-width="3"/>
  <g class="sway"><path d="M54 206c4-40 0-70-6-96" stroke="#8a5a3a" stroke-width="7" fill="none"/>
   <g fill="#2bb36a"><ellipse cx="30" cy="104" rx="26" ry="8" transform="rotate(-20 30 104)"/><ellipse cx="70" cy="102" rx="26" ry="8" transform="rotate(20 70 102)"/><ellipse cx="48" cy="92" rx="8" ry="22"/></g></g>
  ${sp(180, 70, 20, '#fff')}${sp(300, 90, 18, '#17b3c6', .9)}${sp(240, 180, 18, '#ffd56a', 1.6)}${sp(130, 176, 14, '#17b3c6', 2.1)}`),

mosque: wrap('تنظيف مسجد', `<defs><linearGradient id="mow" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0b2a66"/><stop offset="1" stop-color="#5b8cf0"/></linearGradient><radialGradient id="mog"><stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient></defs>
  <rect width="400" height="250" fill="url(#mow)"/>
  <circle class="glint" cx="200" cy="120" r="120" fill="url(#mog)"/>
  <path d="M332 38a18 18 0 1 0 14 30 14 14 0 1 1-14-30Z" fill="#ffe7a3"/>
  <rect y="214" width="400" height="36" fill="#e9e2d2"/>
  <rect x="120" y="140" width="160" height="76" fill="#fff"/>
  <path d="M140 140a60 60 0 0 1 120 0z" fill="#17b3c6"/><path d="M200 80v-14" stroke="#ffe7a3" stroke-width="4"/><circle cx="200" cy="62" r="5" fill="#ffe7a3"/>
  <rect x="80" y="76" width="24" height="140" fill="#fff"/><path d="M80 76l12-20 12 20z" fill="#17b3c6"/><rect x="76" y="110" width="32" height="8" rx="2" fill="#dfe8f5"/>
  <rect x="296" y="76" width="24" height="140" fill="#fff"/><path d="M296 76l12-20 12 20z" fill="#17b3c6"/><rect x="292" y="110" width="32" height="8" rx="2" fill="#dfe8f5"/>
  <path d="M184 216v-34a16 16 0 0 1 32 0v34z" fill="#0b2a66"/>
  <path d="M138 168a10 10 0 0 1 20 0v20h-20zM242 168a10 10 0 0 1 20 0v20h-20z" fill="#bfe8ff"/>
  ${sp(60, 30, 18, '#fff')}${sp(150, 40, 14, '#ffe7a3', .7)}${sp(250, 30, 16, '#fff', 1.3)}${sp(360, 110, 14, '#fff', 1.9)}`),

yard: wrap('غسيل الحوش بالضغط', `<defs><linearGradient id="yaw" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#cfeaff"/><stop offset="1" stop-color="#f0f8ff"/></linearGradient></defs>
  <rect width="400" height="250" fill="url(#yaw)"/><rect y="40" width="400" height="90" fill="#f4ead9"/><path d="M0 40h400" stroke="#e2d2b8" stroke-width="6"/>
  <rect y="130" width="400" height="120" fill="#d9cfc0"/>
  ${[0,1,2,3,4,5,6,7].map(i => `<path d="M${i * 56} 130l-30 120" stroke="#c4b8a6" stroke-width="2"/>`).join('')}<path d="M0 170h400M0 212h400" stroke="#c4b8a6" stroke-width="2"/>
  <path d="M190 150h210v100H150Z" fill="#ece6dc"/>
  <g class="sway"><path d="M330 130v-50" stroke="#8a5a3a" stroke-width="8"/><circle cx="330" cy="66" r="32" fill="#2bb36a"/><circle cx="312" cy="80" r="20" fill="#239a5b"/></g>
  <g transform="translate(60 120)"><path d="M0 0l70 30" stroke="#0f1b33" stroke-width="8" stroke-linecap="round"/><rect x="-14" y="-10" width="30" height="22" rx="6" fill="#c8a24c"/>
   <g stroke="#7fd6ff" stroke-width="3" stroke-linecap="round" fill="none"><path class="flow" d="M72 32l60 34"/><path class="flow" d="M72 32l70 20" style="animation-delay:.2s"/><path class="flow" d="M72 32l50 46" style="animation-delay:.4s"/></g></g>
  <ellipse cx="220" cy="196" rx="40" ry="8" fill="#bfe8ff" opacity=".7"/>
  ${sp(200, 150, 20, '#fff')}${sp(270, 196, 16, '#17b3c6', .8)}${sp(120, 60, 18, '#c8a24c', 1.5)}`),

bird: wrap('تركيب طارد الحمام', `<defs><linearGradient id="biw" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#bfe2ff"/><stop offset="1" stop-color="#eaf5ff"/></linearGradient></defs>
  <rect width="400" height="250" fill="url(#biw)"/>
  <rect x="150" y="30" width="230" height="220" fill="#f3ece0"/><rect x="140" y="118" width="250" height="12" fill="#d9cdb8"/>
  ${Array.from({length: 22}, (_, i) => `<path d="M${148 + i * 11} 118l3-12 3 12" fill="#9aa6b5"/>`).join('')}
  <rect x="190" y="146" width="150" height="80" rx="6" fill="#bfe8ff"/><rect x="196" y="152" width="138" height="68" rx="4" fill="none" stroke="#fff" stroke-width="4"/>
  <g stroke="#0b2a66" stroke-width="1.5" opacity=".55">${Array.from({length: 13}, (_, i) => `<path d="M${190 + i * 12.5} 146v80"/>`).join('')}${Array.from({length: 7}, (_, i) => `<path d="M190 ${146 + i * 13.3}h150"/>`).join('')}</g>
  <rect x="200" y="52" width="110" height="46" rx="8" fill="#fff"/><path d="M212 84h86" stroke="#dfe8f5" stroke-width="6"/>
  <g stroke="#0b2a66" stroke-width="1.5" opacity=".55">${Array.from({length: 10}, (_, i) => `<path d="M${200 + i * 12} 52v46"/>`).join('')}<path d="M200 66h110M200 82h110"/></g>
  <g class="fly"><g transform="translate(120 108)"><ellipse cx="0" cy="0" rx="18" ry="11" fill="#8f9bb0"/><circle cx="-16" cy="-6" r="7" fill="#7b879c"/><path d="M-22 -6l-6 2 6 2" fill="#c8a24c"/>
   <path class="wing" d="M-2 -4c8-18 22-20 30-16-8 4-14 12-22 20z" fill="#a9b4c6"/></g></g>
  <g transform="translate(70 200)"><rect width="120" height="34" rx="17" fill="#0b2a66"/><text x="60" y="23" text-anchor="middle" font-family="El Messiri" font-weight="800" font-size="15" fill="#fff">حماية كاملة</text></g>
  ${sp(350, 60, 18, '#17b3c6')}${sp(160, 40, 16, '#c8a24c', .9)}${sp(320, 200, 16, '#fff', 1.6)}`),
};
})();
window.PHOTOS = {
 ac: ['photo-1792799888905-8696bd32a11a', 'فني يغسل وحدة مكيف خارجية'],
 sofa: ['photo-1686178827149-6d55c72d81df', 'تنظيف كنب ومجالس بالشفط'],
 rug: ['photo-1781637590564-01c65dbf2039', 'عامل ينظف موكيت بالمكنسة'],
 apt: ['photo-1758273238415-01ec03d9ef27', 'تنظيف أرضيات شقة'],
 villa: ['photo-1745761320791-5ae142edee8c', 'فيلا نظيفة بين النخيل'],
 mosque: ['photo-1590190924082-30c948798ce3', 'سجاد مسجد نظيف'],
 yard: ['photo-1718152421680-d1580e843cc9', 'غسيل أرضيات بالضغط العالي'],
 bird: ['photo-1602665523799-dfb496d5452e', 'حمام على سطح مبنى'],
};
window.photoImg = (k, w) => { const p = window.PHOTOS[k]; if (!p) return ''; const u = s => 'https://images.unsplash.com/' + p[0] + '?auto=format&fit=crop&w=' + s + '&h=' + Math.round(s * .625) + '&q=70';
 return '<img src="' + u(w || 640) + '" srcset="' + u(480) + ' 480w, ' + u(800) + ' 800w, ' + u(1200) + ' 1200w" sizes="(max-width:600px) 100vw, 400px" alt="' + p[1] + '" loading="lazy" decoding="async" width="' + (w || 640) + '" height="' + Math.round((w || 640) * .625) + '">'; };
