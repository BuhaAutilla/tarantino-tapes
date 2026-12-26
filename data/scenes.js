// Original drawings on a 300×400 sheet. halftone.js turns them into dots.
const rect = (x, y, w, h, f, e = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}" ${e}/>`,
  circle = (x, y, q, f, e = '') => `<circle cx="${x}" cy="${y}" r="${q}" fill="${f}" ${e}/>`,
  shape = (p, f, e = '') => `<path d="${p}" fill="${f}" ${e}/>`,
  stroke = (p, s, w) => `<path d="${p}" fill="none" stroke="${s}" stroke-width="${w}" stroke-linecap="round"/>`;
const palm = (x, y, h, k) =>
  stroke(`M${x} ${y}q14 ${-h / 2} 4 ${-h}`, k, 8) +
  [
    [-52, 14],
    [-42, -22],
    [-8, -42],
    [36, -32],
    [54, 8],
  ]
    .map(([a, b]) => shape(`M${x + 4} ${y - h}q${a / 2} ${b - 26} ${a} ${b + 14}q${-a / 3} -18 ${-a} ${-b - 14}`, k))
    .join('');

const SCENES = {
  'reservoir-dogs': () =>
    rect(0, 0, 300, 400, '#8e9a8c') +
    [0, 60, 120, 180, 240].map((x) => rect(x, 0, 3, 290, '#7b877a')).join('') +
    rect(0, 290, 300, 110, '#5b5148') +
    shape('M150 90L20 400H280Z', '#fff3b8', 'opacity=".55"') +
    stroke('M150 0V70', '#1c1614', 4) +
    shape('M112 92q38-46 76 0z', '#1c1614') +
    circle(150, 92, 10, '#fff6cf') +
    `<ellipse cx="158" cy="352" rx="62" ry="12" fill="#2c2420" opacity=".6"/>` +
    rect(118, 212, 64, 62, '#b3231c') +
    rect(118, 212, 18, 62, '#8c1712') +
    rect(112, 280, 76, 14, '#d43a2c') +
    stroke('M118 294L112 350M182 294L190 350M128 294V336M172 294V336', '#1c1614', 6),
  'pulp-fiction': () =>
    rect(0, 0, 300, 400, '#c62a1c') +
    rect(20, 24, 260, 170, '#2b1a4a') +
    shape('M20 194V140H60V110H96V150H140V90H176V130H220V100H250V146H280V194Z', '#171030') +
    [
      [40, 150],
      [70, 125],
      [80, 140],
      [150, 110],
      [162, 140],
      [232, 120],
      [262, 160],
    ]
      .map(([x, y]) => rect(x, y, 7, 9, '#ffd02e'))
      .join('') +
    stroke('M52 60H170', '#ff6fa0', 7) +
    stroke('M52 78H130', '#46e0da', 5) +
    rect(0, 300, 300, 100, '#f3ede0') +
    rect(0, 300, 300, 14, '#a9b2b8') +
    `<ellipse cx="150" cy="352" rx="60" ry="12" fill="#b9b2a4"/>` +
    stroke('M172 200L188 118', '#d92b1c', 9) +
    shape('M112 194H190L174 346H128Z', '#fff') +
    shape('M160 194H190L174 346H156Z', '#ecd3cf') +
    shape('M106 194q8-40 44-40t46 40z', '#fff8ee') +
    circle(148, 146, 13, '#d3122a') +
    stroke('M150 134q6-16 18-18', '#4d7a2c', 3),
  'jackie-brown': () =>
    `<defs><linearGradient id="j" x2="0" y2="1"><stop stop-color="#1b8fa3"/><stop offset="1" stop-color="#ffcf8a"/></linearGradient></defs>` +
    rect(0, 0, 300, 400, 'url(#j)') +
    circle(210, 250, 58, '#fff0c2') +
    shape('M0 300H300V400H0Z', '#463630') +
    shape('M130 300H170L230 400H70Z', '#2a201d') +
    [312, 336, 366].map((y, i) => rect(147 - i, y, 6 + i * 2, 14 + i * 3, '#fff')).join('') +
    `<g transform="rotate(-14 150 150)">` +
    shape('M36 140q10-22 40-22H240q34 6 40 24q-10 14-40 14H70q-26 0-34-16z', '#fff') +
    shape('M70 156H240q30 0 40-14q-14 6-40 6H40q8 8 30 8z', '#c8d3d6') +
    shape('M50 122L28 74H56L92 118Z', '#e0462e') +
    shape('M140 146L92 206H122L190 146Z', '#dfe7e8') +
    [0, 1, 2, 3, 4, 5, 6].map((i) => circle(108 + i * 18, 131, 4, '#1b5966')).join('') +
    `</g>` +
    palm(46, 330, 110, '#2a201d'),
  'kill-bill-vol-1': () =>
    rect(0, 0, 300, 400, '#1f3a5f') +
    circle(206, 92, 48, '#f4f1dd') +
    shape('M0 270q70-40 150-14t150-10V400H0Z', '#dcebf2') +
    shape('M0 320q90-30 170 0t130-6V400H0Z', '#fff') +
    stroke('M0 60q80 10 120 60t90 40M70 82q10-30 40-44M120 120q30-4 50-26', '#2c1a1c', 9) +
    [
      [110, 38],
      [168, 92],
      [208, 158],
      [60, 72],
      [136, 134],
      [92, 52],
    ]
      .map(([x, y]) => circle(x, y, 9, '#f58aa3') + circle(x - 3, y - 3, 4, '#ffd1da'))
      .join('') +
    shape('M176 262L216 236L256 262Z', '#5c6670') +
    rect(192, 262, 48, 34, '#7f8b95') +
    rect(204, 268, 24, 22, '#ffd66b') +
    rect(208, 296, 16, 50, '#5c6670') +
    rect(190, 344, 52, 14, '#7f8b95') +
    shape('M172 262q44-34 88 0l-12-2q-32-20-64 0z', '#fff') +
    [
      [30, 140],
      [80, 210],
      [140, 60],
      [260, 190],
      [150, 220],
      [40, 250],
      [270, 40],
    ]
      .map(([x, y]) => circle(x, y, 3, '#fff'))
      .join(''),
  'kill-bill-vol-2': () =>
    `<defs><linearGradient id="k" x2="0" y2="1"><stop stop-color="#f7b34c"/><stop offset="1" stop-color="#fbe3a8"/></linearGradient></defs>` +
    rect(0, 0, 300, 400, 'url(#k)') +
    circle(70, 90, 40, '#fff6d8') +
    shape('M0 240L60 200H110L130 232L200 190H250L300 236V300H0Z', '#d0733c') +
    rect(0, 280, 300, 120, '#c08a4e') +
    shape('M110 400L160 280H176L230 400Z', '#e3b77c') +
    rect(132, 206, 82, 80, '#fff') +
    rect(132, 206, 24, 80, '#e0cdb2') +
    shape('M122 210L173 168L224 210Z', '#7a3a26') +
    rect(160, 136, 26, 40, '#fff') +
    shape('M156 138L173 116L190 138Z', '#7a3a26') +
    stroke('M173 116V98M166 105H180', '#3a1c14', 4) +
    shape('M162 286V250q12-16 24 0V286Z', '#3a1c14') +
    stroke('M48 350V262M48 320H28V292M48 304H68V282', '#40602f', 13),
  'death-proof': () =>
    rect(0, 0, 300, 400, '#241c4d') +
    [
      [40, 40],
      [90, 80],
      [150, 30],
      [210, 70],
      [262, 36],
      [240, 110],
      [60, 120],
    ]
      .map(([x, y]) => circle(x, y, 2, '#fff'))
      .join('') +
    shape('M0 190q80-30 150-10t150-16V230H0Z', '#17123a') +
    rect(0, 220, 300, 180, '#3a315f') +
    shape('M130 220H170L300 400H0Z', '#15112b') +
    rect(147, 226, 6, 16, '#ffd02e') +
    shape('M84 296L0 400H140Z', '#fff2b0', 'opacity=".5"') +
    shape('M216 296L160 400H300Z', '#fff2b0', 'opacity=".5"') +
    rect(146, 350, 8, 50, '#ffd02e') +
    shape('M78 262L104 224H196L222 262Z', '#0c0918') +
    shape('M92 260L110 232H190L208 260Z', '#6a7bb5') +
    rect(62, 260, 176, 46, '#c9482c', 'rx="8"') +
    rect(62, 286, 176, 20, '#8f2c1c', 'rx="6"') +
    rect(116, 270, 68, 18, '#1a1010') +
    circle(84, 278, 13, '#fff8d2') +
    circle(216, 278, 13, '#fff8d2') +
    rect(70, 306, 26, 18, '#0c0918') +
    rect(204, 306, 26, 18, '#0c0918'),
  'inglourious-basterds': () =>
    rect(0, 0, 300, 400, '#4a0b12') +
    rect(40, 60, 220, 140, '#fbf0d8') +
    shape('M40 200q20-60 34-24q10-60 32-14q14-80 40-10q18-60 40 6q20-40 34 14q14-30 40 28z', '#ff7a1a') +
    shape('M70 200q16-36 28-8q16-44 36-6q20-40 44 4q16-20 30 10z', '#ffd02e') +
    shape('M0 0H70q-10 120-40 240H0Z', '#b01824') +
    shape('M300 0H230q10 120 40 240H300Z', '#b01824') +
    stroke('M22 0q0 120-10 230M46 0q-2 110-18 220M278 0q0 120 10 230M254 0q2 110 18 220', '#7d0e18', 5) +
    shape('M0 0H300V34q-37 24-75 0t-75 0t-75 0t-75 0Z', '#d02a34') +
    rect(0, 250, 300, 150, '#26060a') +
    [0, 1, 2]
      .map((k) =>
        [...Array(7)]
          .map((_, i) =>
            rect(i * 50 - (k % 2 ? 25 : 0) + 4, 262 + k * 46, 42, 60, ['#7d0e18', '#96131f', '#b01824'][k], 'rx="12"'),
          )
          .join(''),
      )
      .join(''),
  'django-unchained': () =>
    `<defs><linearGradient id="u" x2="0" y2="1"><stop stop-color="#c6321e"/><stop offset="1" stop-color="#ffc05a"/></linearGradient></defs>` +
    rect(0, 0, 300, 400, 'url(#u)') +
    circle(150, 226, 72, '#fff0b8') +
    shape('M0 262q80-26 150-8t150-10V400H0Z', '#8c2f1a') +
    shape('M0 308q90-24 180-4t120-10V400H0Z', '#3a130e') +
    stroke('M58 320q8-70-4-130M56 240q-20-24-40-28M56 220q20-26 44-32', '#24100c', 14) +
    [
      [20, 190, 38],
      [62, 160, 46],
      [104, 180, 34],
    ]
      .map((a) => circle(...a, '#24100c'))
      .join('') +
    rect(186, 240, 74, 48, '#24100c') +
    shape('M176 242L223 206L270 242Z', '#24100c') +
    [196, 216, 236, 254].map((x) => rect(x, 248, 4, 44, '#8c2f1a')).join('') +
    [...Array(18)].map((_, i) => circle(14 + ((i * 47) % 290), 330 + ((i * 23) % 62), 5, '#fff6e6')).join('') +
    stroke('M0 304H300M20 292V326M90 292V322M160 292V322M230 290V320M290 288V320', '#120706', 4),
  'the-hateful-eight': () =>
    rect(0, 0, 300, 400, '#55809a') +
    shape('M0 200L70 110L130 190L200 90L300 210V300H0Z', '#86aec2') +
    shape('M0 270q100-30 300 0V400H0Z', '#eef7fb') +
    [34, 74, 256]
      .map(
        (x, i) =>
          shape(`M${x} ${150 + i * 8}L${x - 26} 278H${x + 26}Z`, '#2d4a52') +
          shape(`M${x} ${150 + i * 8}L${x - 12} 206L${x} 196L${x + 12} 206Z`, '#fff'),
      )
      .join('') +
    rect(98, 232, 124, 72, '#5a3321') +
    [246, 262, 278, 292].map((y) => rect(98, y, 124, 3, '#40221a')).join('') +
    shape('M82 238L112 188H208L238 238Z', '#fff') +
    shape('M82 238H238L232 228H88Z', '#c5dbe6') +
    rect(186, 166, 18, 34, '#40221a') +
    stroke('M196 158q-14-18 4-32t-2-34', '#dbe8ee', 9) +
    rect(116, 252, 26, 24, '#ffc93c') +
    rect(178, 252, 26, 24, '#ffc93c') +
    rect(150, 254, 20, 50, '#2a1510') +
    shape('M116 304H204L250 400H60Z', '#ffe9a8', 'opacity=".5"') +
    [...Array(34)].map((_, i) => circle((i * 89) % 300, (i * 61) % 390, 2 + (i % 3), '#fff')).join(''),
  'once-upon-a-time-in-hollywood': () =>
    `<defs><linearGradient id="o" x2="0" y2="1"><stop stop-color="#5b4b9c"/><stop offset=".6" stop-color="#ff8f8f"/><stop offset="1" stop-color="#ffd58a"/></linearGradient></defs>` +
    rect(0, 0, 300, 400, 'url(#o)') +
    circle(150, 240, 48, '#fff1bd') +
    shape('M0 270q60-40 120-16t100-14t80 10V400H0Z', '#7c3f6e') +
    shape('M0 318H300V400H0Z', '#2c1836') +
    palm(48, 330, 190, '#2c1836') +
    palm(262, 330, 140, '#2c1836') +
    rect(140, 220, 10, 110, '#1a0d22') +
    rect(176, 220, 10, 110, '#1a0d22') +
    rect(98, 150, 130, 76, '#e2372c', 'rx="10"') +
    rect(106, 158, 114, 60, '#fff4dc', 'rx="6"') +
    shape('M163 128L170 144L187 146L174 157L178 174L163 165L148 174L152 157L139 146L156 144Z', '#ffd02e') +
    [176, 190, 204].map((y, i) => rect(118, y, [90, 70, 82][i], 6, '#7c3f6e')).join('') +
    rect(60, 346, 110, 20, '#46c7c9', 'rx="8"') +
    shape('M84 348L98 330H138L150 348Z', '#bdf0ee') +
    circle(84, 368, 10, '#0e0714') +
    circle(146, 368, 10, '#0e0714') +
    stroke('M200 368H280', '#ffd02e', 4),
  'four-rooms': () =>
    rect(0, 0, 300, 400, '#777') +
    shape('M0 0L110 110V270L0 400Z', '#aaa') +
    shape('M300 0L190 110V270L300 400Z', '#444') +
    shape('M0 0H300L190 110H110Z', '#222') +
    shape('M0 400L110 270H190L300 400Z', '#111') +
    shape('M60 400L128 270H172L240 400Z', '#ccc') +
    rect(126, 150, 48, 120, '#fff') +
    rect(134, 158, 32, 112, '#222') +
    circle(159, 216, 4, '#fff') +
    shape('M12 90L48 118V328L12 370Z', '#222') +
    shape('M66 132L98 152V276L66 312Z', '#222') +
    shape('M288 90L252 118V328L288 370Z', '#eee') +
    shape('M234 132L202 152V276L234 312Z', '#eee') +
    circle(42, 226, 5, '#fff') +
    circle(93, 216, 4, '#fff') +
    circle(258, 226, 5, '#111') +
    circle(207, 216, 4, '#111') +
    circle(150, 60, 20, '#fff') +
    stroke('M150 0V44', '#fff', 3),
  'from-dusk-till-dawn': () =>
    rect(0, 0, 300, 400, '#333') +
    circle(190, 130, 84, '#fff') +
    circle(166, 110, 12, '#ccc') +
    circle(214, 160, 18, '#ccc') +
    shape('M0 270L70 230L150 262L230 226L300 256V400H0Z', '#111') +
    rect(60, 262, 180, 74, '#000') +
    shape('M60 262V240H84V250H108V240H132V250H168V240H192V250H216V240H240V262Z', '#000') +
    rect(132, 284, 36, 52, '#fff') +
    rect(82, 284, 28, 22, '#ddd') +
    rect(190, 284, 28, 22, '#ddd') +
    shape('M132 336H168L230 400H70Z', '#bbb') +
    [
      [80, 70, 1.5],
      [232, 96, 1],
      [130, 170, 0.9],
      [40, 150, 0.8],
    ]
      .map(
        ([x, y, q]) =>
          `<g transform="translate(${x} ${y}) scale(${q})">` +
          shape('M0 0q-14-18-38-10q8 6 8 16q12-6 18 4q4-6 12 2q8-8 12-2q6-10 18-4q0-10 8-16q-24-8-38 10z', '#000') +
          '</g>',
      )
      .join(''),
  'true-romance': () =>
    rect(0, 0, 300, 400, '#eee') +
    shape('M150 330C20 240 30 90 104 90q34 0 46 40q12-40 46-40C270 90 280 240 150 330Z', '#111') +
    shape('M150 306C44 226 56 108 106 108q30 0 44 52q14-52 44-52q8 0 14 3C130 130 110 220 150 306Z', '#555') +
    stroke('M30 300L276 120', '#eee', 9) +
    shape('M276 120L240 126L262 154Z', '#eee'),
  desperado: () =>
    rect(0, 0, 300, 400, '#ddd') +
    circle(150, 170, 130, '#fff') +
    `<g transform="rotate(18 150 200)">` +
    rect(138, 30, 24, 170, '#222') +
    rect(130, 14, 40, 34, '#000') +
    shape('M150 170q58-10 58 44q0 20-14 36q36 20 36 62q0 60-80 60t-80-60q0-42 36-62q-14-16-14-36q0-54 58-44z', '#111') +
    circle(150, 250, 26, '#ddd') +
    rect(118, 318, 64, 10, '#ddd') +
    stroke('M144 40V320M150 40V320M156 40V320', '#999', 1.5) +
    '</g>',
  'sin-city': () =>
    rect(0, 0, 300, 400, '#111') +
    [
      [0, 120, 50],
      [56, 60, 54],
      [116, 150, 40],
      [162, 40, 60],
      [228, 100, 72],
    ]
      .map(
        ([x, y, w]) =>
          rect(x, y, w, 340, '#000') +
          [...Array(12)]
            .map((_, i) =>
              (i * 7 + x) % 3 ? rect(x + 8 + (i % 3) * 14, y + 16 + Math.floor(i / 3) * 30, 8, 14, '#eee') : '',
            )
            .join(''),
      )
      .join('') +
    [...Array(40)].map((_, i) => stroke(`M${(i * 53) % 320} ${(i * 37) % 380}l-12 46`, '#fff', 2)).join('') +
    rect(0, 330, 300, 70, '#888'),
  'planet-terror': () =>
    rect(0, 0, 300, 400, '#444') +
    circle(150, 150, 96, '#fff') +
    circle(150, 150, 66, '#999') +
    circle(150, 150, 24, '#000') +
    [0, 120, 240]
      .map((a) => `<g transform="rotate(${a} 150 150)">` + shape('M150 150L112 62q38-18 76 0z', '#000') + '</g>')
      .join('') +
    shape('M0 300q60-40 150-10t150-10V400H0Z', '#000'),
  csi: () =>
    rect(0, 0, 300, 400, '#222') +
    rect(0, 0, 300, 110, '#eee') +
    shape('M60 170H240V330H60Z', '#fff') +
    shape('M74 184H226V316H74Z', '#444') +
    circle(110, 250, 22, '#ddd') +
    rect(132, 234, 80, 34, '#aaa', 'rx="14"') +
    stroke('M150 170V60', '#fff', 8) +
    rect(138, 48, 24, 16, '#111'),
};
SCENES['yukis-revenge'] = SCENES['kill-bill-vol-1'];

const projector = (film) =>
  rect(0, 0, 300, 400, '#222') +
  rect(26, 50, 248, 160, '#fff') +
  circle(150, 130, 66, 'none', 'stroke="#777" stroke-width="7"') +
  stroke('M150 50V210M26 130H274', '#999', 3) +
  `<text x="150" y="164" text-anchor="middle" font-family="Impact,Arial Narrow,sans-serif" font-weight="900" font-size="92" fill="#000">${film.year ? String(film.year).slice(2) : 10}</text>` +
  shape('M150 396L26 210H274Z', '#aaa') +
  rect(116, 362, 68, 38, '#000');

export const sceneFor = (film) => (SCENES[film.id] ?? projector)(film);
