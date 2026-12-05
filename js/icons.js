/* Original 32x32 SVG icons with soft shading. Use them by name, e.g. ICONS.folder
   Colors come from shared gradients (ig-*) that are added to the page once. */
(() => {
  /* ---------- shared gradients ---------- */
  const lin = (id, ...stops) =>
    `<linearGradient id="ig-${id}" x1="0" y1="0" x2="0" y2="1">${stops.map((c, i) => `<stop offset="${i / (stops.length - 1)}" stop-color="${c}"/>`).join('')}</linearGradient>`;
  const DEFS = `<svg aria-hidden="true" focusable="false" width="0" height="0" style="position:absolute;width:0;height:0;overflow:hidden"><defs>
    ${lin('metal', '#fdfdfe', '#e3e6ea', '#bfc5ce')}
    ${lin('steel', '#eef2f6', '#a9b4c2', '#7f8b9b')}
    ${lin('paper', '#ffffff', '#f1f4f8', '#dde3ea')}
    ${lin('fback', '#f5bd45', '#d4921a')}
    ${lin('ffront', '#fff0b8', '#ffd866', '#f2b632')}
    ${lin('teal', '#38c4c0', '#118a8c', '#0a5a60')}
    ${lin('sky', '#a8dcff', '#62aef0', '#2f7fd6')}
    ${lin('blue', '#6aa8ff', '#2f6fe0', '#1846b0')}
    ${lin('green', '#8ee88a', '#3fb84f', '#1f8a35')}
    ${lin('red', '#ff8a7a', '#e5403a', '#b51d1d')}
    ${lin('gold', '#fff0a0', '#ffd23f', '#e09d00')}
    ${lin('dark', '#4c5462', '#2a2f38', '#15181e')}
    ${lin('brown', '#dda06a', '#b07038', '#7a4618')}
    ${lin('skin', '#ffe0bd', '#f0b27a')}
    ${lin('orange', '#ffd27a', '#ff9a2e', '#e2600c')}
    ${lin('bin', '#f4f7fb', '#cfd8e3', '#a3b0c0')}
    ${lin('map', '#fffaf0', '#f3e6bf')}
    <radialGradient id="ig-globe" cx=".38" cy=".32" r=".75">
      <stop offset="0" stop-color="#b8e4ff"/><stop offset=".45" stop-color="#3f95ec"/><stop offset="1" stop-color="#174a9e"/>
    </radialGradient>
  </defs></svg>`;
  const inject = () => document.body.insertAdjacentHTML('afterbegin', DEFS);
  if (document.body) inject(); else document.addEventListener('DOMContentLoaded', inject);

  const S = body => `<svg viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg" stroke-linejoin="round">${body}</svg>`;
  const gloss = (cx = 12.5, cy = 9.5, rx = 7, ry = 4) => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="#fff" opacity=".28"/>`;

  /* gear outline: n teeth between radius ri (root) and ro (tip) */
  const gear = (cx, cy, ro, ri, n) => {
    let d = '';
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2 - Math.PI / 2, w = Math.PI / n;
      [[ri, a - w * 0.62], [ro, a - w * 0.36], [ro, a + w * 0.36], [ri, a + w * 0.62]].forEach(([r, t], j) => {
        d += `${i === 0 && j === 0 ? 'M' : 'L'}${(cx + r * Math.cos(t)).toFixed(2)} ${(cy + r * Math.sin(t)).toFixed(2)}`;
      });
    }
    return `${d}Z`;
  };

  /* ---------- building blocks ---------- */
  const page = `<path d="M7 2.5h12.5l7 7V28a1.5 1.5 0 0 1-1.5 1.5H7A1.5 1.5 0 0 1 5.5 28V4A1.5 1.5 0 0 1 7 2.5z" fill="url(#ig-paper)" stroke="#8592a3"/>` +
    `<path d="M19.5 2.5V8a1.5 1.5 0 0 0 1.5 1.5h5.5" fill="#e4e9f0" stroke="#8592a3"/>`;
  const folderBack = `<path d="M2.5 8A2 2 0 0 1 4.5 6h7.3l2.4 2.5h13.3a2 2 0 0 1 2 2V26.5a2 2 0 0 1-2 2h-23a2 2 0 0 1-2-2z" fill="url(#ig-fback)" stroke="#9c6508"/>`;
  const folderFront = `<path d="M2.5 13.5a2 2 0 0 1 2-2h23a2 2 0 0 1 2 2v13a2 2 0 0 1-2 2h-23a2 2 0 0 1-2-2z" fill="url(#ig-ffront)" stroke="#b07a10"/>` +
    `<path d="M4.5 12.8h23" stroke="#fffbe6" stroke-linecap="round"/>`;
  const monitor = screen =>
    `<rect x="2.5" y="3" width="27" height="19.5" rx="2.2" fill="url(#ig-metal)" stroke="#68717e"/>${screen}` +
    `<path d="M5.6 5.6h20.8L5.6 15.2z" fill="#fff" opacity=".14"/>` +
    `<circle cx="26.2" cy="20.6" r=".8" fill="#2fd158"/>` +
    `<path d="M12.5 22.5h7l1.2 3h-9.4z" fill="url(#ig-steel)" stroke="#68717e"/>` +
    `<rect x="7" y="25.5" width="18" height="3.5" rx="1.6" fill="url(#ig-metal)" stroke="#68717e"/>`;
  const screen = fill => `<rect x="5" y="5" width="22" height="14.5" rx="1" fill="${fill}" stroke="#26303d"/>`;
  const circleBadge = (fill, stroke) => `<circle cx="16" cy="16" r="13" fill="${fill}" stroke="${stroke}"/>${gloss(13, 9.5, 7.5, 4)}`;
  const speaker = `<path d="M4 12h5.5l7-6v20l-7-6H4a1 1 0 0 1-1-1v-6a1 1 0 0 1 1-1z" fill="url(#ig-steel)" stroke="#4b5563"/>`;
  const bin = `<path d="M7.2 10h17.6l-1.9 17.6a1.6 1.6 0 0 1-1.6 1.4H10.7a1.6 1.6 0 0 1-1.6-1.4z" fill="url(#ig-bin)" stroke="#5b6574"/>` +
    `<path d="M12.6 13l.5 12.5M16 13v12.5M19.4 13l-.5 12.5" stroke="#8592a3" stroke-linecap="round"/>` +
    `<rect x="5.5" y="6.8" width="21" height="3.6" rx="1.6" fill="url(#ig-metal)" stroke="#5b6574"/>`;
  const arrow = `<path d="M3 16L14 5.5v6h14a1.5 1.5 0 0 1 1.5 1.5v6a1.5 1.5 0 0 1-1.5 1.5H14v6z" fill="url(#ig-green)" stroke="#1d6b2a"/>` +
    `<path d="M14.8 12.6h12.6" stroke="#d8ffd2" stroke-linecap="round" opacity=".8"/>`;

  window.ICONS = {
    computer: S(monitor(screen('url(#ig-teal)') +
      `<path d="M8 9h7M8 12h10M8 15h5" stroke="#cffffb" stroke-width="1.5" stroke-linecap="round"/>`)),
    display: S(monitor(screen('url(#ig-sky)') +
      `<circle cx="21.5" cy="9.2" r="2" fill="#ffe36a"/><path d="M5.5 19v-3.4l5.2-4.6 4.2 3.6 3-2.2 8.6 6.3V19z" fill="url(#ig-green)"/>`)),

    folder: S(folderBack + folderFront),
    docs: S(folderBack +
      `<rect x="7" y="3.5" width="17" height="13" rx="1" fill="#fff" stroke="#97a3b2"/><path d="M10 6.8h11M10 9.6h11" stroke="#2f6fe0" stroke-width="1.3" stroke-linecap="round"/>` +
      folderFront),
    programs: S(folderBack + folderFront +
      `<rect x="10" y="15.5" width="12" height="9.5" rx="1.2" fill="#fff" stroke="#5b6574"/><path d="M10 16.7a1.2 1.2 0 0 1 1.2-1.2h9.6a1.2 1.2 0 0 1 1.2 1.2V18.5H10z" fill="url(#ig-blue)"/>`),
    up: S(folderBack + folderFront + `<path d="M16 14l6.5 6.5h-3.8V26h-5.4v-5.5H9.5z" fill="url(#ig-green)" stroke="#1d6b2a"/>`),

    file: S(page),
    doc: S(page +
      `<path d="M9.5 8.5h7M9.5 12h13M9.5 15.5h13M19.5 20h3M19.5 23.5h3" stroke="#a7b2c0" stroke-width="1.4" stroke-linecap="round"/>` +
      `<rect x="3" y="17.5" width="14" height="11.5" rx="2" fill="url(#ig-blue)" stroke="#16409a"/>` +
      `<path d="M6 21h8M6 23.5h8M6 26h5" stroke="#fff" stroke-width="1.4" stroke-linecap="round"/>`),
    txt: S(page + `<path d="M9.5 10h7M9.5 13.5h13M9.5 17h13M9.5 20.5h13M9.5 24h8" stroke="#8592a3" stroke-width="1.4" stroke-linecap="round"/>`),
    pdf: S(page +
      `<path d="M9.5 8.5h7M9.5 12h13" stroke="#a7b2c0" stroke-width="1.4" stroke-linecap="round"/>` +
      `<rect x="3" y="16.5" width="19" height="11" rx="2" fill="url(#ig-red)" stroke="#901414"/>` +
      `<text x="12.5" y="24.6" font-family="Arial,Helvetica,sans-serif" font-size="7.5" font-weight="700" fill="#fff" text-anchor="middle">PDF</text>`),

    exe: S(
      `<rect x="2.5" y="4.5" width="27" height="23" rx="2.2" fill="url(#ig-metal)" stroke="#5b6574"/>` +
      `<path d="M2.5 6.7a2.2 2.2 0 0 1 2.2-2.2h22.6a2.2 2.2 0 0 1 2.2 2.2V10h-27z" fill="url(#ig-blue)" stroke="#173f94"/>` +
      `<rect x="23.5" y="6.1" width="3.5" height="2.4" rx=".6" fill="#fff" opacity=".9"/>` +
      `<rect x="5" y="12.5" width="22" height="12.5" rx="1" fill="#fff" stroke="#a7b2c0"/>` +
      `<rect x="7" y="14.5" width="7" height="8.5" rx="1" fill="url(#ig-teal)"/>` +
      `<path d="M16.5 16h8.5M16.5 19h8.5M16.5 22h5.5" stroke="#a7b2c0" stroke-width="1.4" stroke-linecap="round"/>`),
    terminal: S(
      `<rect x="2.5" y="4.5" width="27" height="23" rx="2.5" fill="url(#ig-dark)" stroke="#0c0e12"/>` +
      `<path d="M2.5 7a2.5 2.5 0 0 1 2.5-2.5h22A2.5 2.5 0 0 1 29.5 7v2.2h-27z" fill="#5d6675"/>` +
      `<path d="M7.5 13.5l4.2 3.2-4.2 3.2" fill="none" stroke="#4be37f" stroke-width="2.2" stroke-linecap="round"/>` +
      `<path d="M14 21.5h7" stroke="#e8edf3" stroke-width="2.2" stroke-linecap="round"/>`),
    code: S(
      `<rect x="2.5" y="4.5" width="27" height="23" rx="3" fill="url(#ig-dark)" stroke="#0c0e12"/>` +
      `<path d="M11.5 11l-5 5 5 5M20.5 11l5 5-5 5" fill="none" stroke="#7cd4ff" stroke-width="2.2" stroke-linecap="round"/>` +
      `<path d="M17.8 9.5l-3.6 13" stroke="#ff7ac0" stroke-width="2.2" stroke-linecap="round"/>`),
    run: S(
      `<rect x="2.5" y="6.5" width="22" height="21" rx="2" fill="url(#ig-paper)" stroke="#5b6574"/>` +
      `<path d="M2.5 8.5a2 2 0 0 1 2-2h18a2 2 0 0 1 2 2v2.7h-22z" fill="url(#ig-blue)" stroke="#173f94"/>` +
      `<path d="M10 23L24.5 8.5" stroke="#1f8a35" stroke-width="3" stroke-linecap="round"/>` +
      `<path d="M17.5 7.5h8v8" fill="none" stroke="#1f8a35" stroke-width="3" stroke-linecap="round"/>`),

    mail: S(
      `<rect x="2.5" y="6.5" width="27" height="19.5" rx="2" fill="url(#ig-paper)" stroke="#6f7b8c"/>` +
      `<path d="M3.5 25l9.5-8.5M28.5 25L19 16.5" stroke="#b9c3cf" stroke-linecap="round"/>` +
      `<path d="M3.4 7.6L16 17.6 28.6 7.6z" fill="#fff"/>` +
      `<path d="M3.4 7.6L16 17.6 28.6 7.6" fill="none" stroke="#6f7b8c" stroke-width="1.2"/>` +
      `<rect x="22.5" y="19" width="4.5" height="4.5" rx=".6" fill="url(#ig-red)"/>`),
    send: S(
      `<rect x="2" y="7.5" width="21" height="15.5" rx="1.8" fill="url(#ig-paper)" stroke="#6f7b8c"/>` +
      `<path d="M2.9 8.6L12.5 16l9.6-7.4" fill="none" stroke="#6f7b8c" stroke-width="1.2"/>` +
      `<path d="M17 22.5h6V19l7 5.8-7 5.7v-3.5h-6z" fill="url(#ig-green)" stroke="#1d6b2a"/>`),

    recycle: S(bin),
    recycleFull: S(
      `<path d="M9 9.5l1.6-6.3 6.1 1.6-1.2 5z" fill="#fff" stroke="#8592a3"/>` +
      `<path d="M15.5 9.5l4.6-5.6 4.4 3.4-2.2 2.6z" fill="#fff3c4" stroke="#8592a3"/>` + bin),

    globe: S(
      `<circle cx="16" cy="16" r="13" fill="url(#ig-globe)" stroke="#123f8c"/>` +
      `<path d="M7.5 9.2c2.6-1 4.3.6 5.9 1.1s1.4 2.8-.6 3.8-1.9 3.3-4.6 2.6S5.6 12.6 7.5 9.2zM18.2 17.6c2.1-1.5 5.7-.9 6.7 1.7s-1.5 5.6-4.1 5.6-3.7-2-3.7-3.6zM19.5 5.6c2.3-.2 5 1.4 6.2 3.6-1.6.6-3.3.2-4.5-.7z" fill="url(#ig-green)" stroke="#1f7a30" stroke-width=".6"/>` +
      gloss(12, 9, 6.5, 3.5)),
    link: S(
      `<rect x="2.5" y="11" width="16" height="10" rx="5" fill="none" stroke="#4b5563" stroke-width="3.4"/>` +
      `<rect x="13.5" y="11" width="16" height="10" rx="5" fill="none" stroke="#2f6fe0" stroke-width="3.4"/>` +
      `<rect x="2.5" y="11" width="16" height="10" rx="5" fill="none" stroke="#a7b2c0" stroke-width="1"/>` +
      `<rect x="13.5" y="11" width="16" height="10" rx="5" fill="none" stroke="#9cc6ff" stroke-width="1"/>`),

    user: S(
      `<circle cx="16" cy="16" r="13" fill="url(#ig-sky)" stroke="#2a6db8"/>` +
      `<path d="M7 25.6c1.6-4.6 5-7.1 9-7.1s7.4 2.5 9 7.1A13 13 0 0 1 7 25.6z" fill="url(#ig-blue)" stroke="#16409a"/>` +
      `<circle cx="16" cy="12.5" r="5" fill="url(#ig-skin)" stroke="#b5743f"/>` +
      `<path d="M11 12.2c-.3-3.8 2.1-5.7 5-5.7s5.3 1.9 5 5.7c-1-1.7-3-2.4-5-2.4s-4 .7-5 2.4z" fill="#4a3324"/>`),
    briefcase: S(
      `<path d="M12 9V6.6A1.6 1.6 0 0 1 13.6 5h4.8A1.6 1.6 0 0 1 20 6.6V9" fill="none" stroke="#5a3311" stroke-width="2"/>` +
      `<rect x="2.5" y="9" width="27" height="18.5" rx="2.5" fill="url(#ig-brown)" stroke="#5a3311"/>` +
      `<path d="M3 16.5h26" stroke="#5a3311" stroke-width="1.2"/><path d="M4.5 10.6h23" stroke="#f2c48e" stroke-linecap="round" opacity=".8"/>` +
      `<rect x="13.5" y="14" width="5" height="5" rx="1" fill="url(#ig-gold)" stroke="#8a5a00"/>`),
    journey: S(
      `<path d="M2.5 7.5l8.5-3 10 3 8.5-3v20l-8.5 3-10-3-8.5 3z" fill="url(#ig-map)" stroke="#9c8448"/>` +
      `<path d="M11 4.5l10 3v20l-10-3z" fill="#eadcae" opacity=".7"/>` +
      `<path d="M6 23.5c3 0 3-5 7-5s4 3 7 0 1.5-6 5-7.5" fill="none" stroke="#d62a2a" stroke-width="1.6" stroke-dasharray="2.2 1.8" stroke-linecap="round"/>` +
      `<path d="M25 14s-4.2-4.3-4.2-7.2a4.2 4.2 0 0 1 8.4 0C29.2 9.7 25 14 25 14z" fill="url(#ig-red)" stroke="#901414"/>` +
      `<circle cx="25" cy="6.8" r="1.5" fill="#fff"/>`),
    rocket: S(
      `<path d="M16 2.5c5.5 4 7.5 10.5 6 17H10c-1.5-6.5.5-13 6-17z" fill="url(#ig-metal)" stroke="#4b5563"/>` +
      `<circle cx="16" cy="11" r="2.8" fill="url(#ig-sky)" stroke="#1f4f8f"/>` +
      `<path d="M10.3 14.5l-4.3 6 4.5.8zM21.7 14.5l4.3 6-4.5.8z" fill="url(#ig-red)" stroke="#901414"/>` +
      `<path d="M12.5 20h7L16 29.5z" fill="url(#ig-orange)"/><path d="M14.3 20h3.4L16 25z" fill="#fff0a0"/>`),
    skills: S(
      `<path d="M10 3.5v4M14 3.5v4M18 3.5v4M22 3.5v4M10 24.5v4M14 24.5v4M18 24.5v4M22 24.5v4M3.5 10h4M3.5 14h4M3.5 18h4M3.5 22h4M24.5 10h4M24.5 14h4M24.5 18h4M24.5 22h4" stroke="#d9a520" stroke-width="2" stroke-linecap="round"/>` +
      `<rect x="6.5" y="6.5" width="19" height="19" rx="2.5" fill="url(#ig-dark)" stroke="#0c0e12"/>` +
      `<rect x="11" y="11" width="10" height="10" rx="1.2" fill="url(#ig-teal)" stroke="#7ff3ea" stroke-width=".8"/>` +
      `<path d="M12.5 12.5h7" stroke="#fff" opacity=".45" stroke-linecap="round"/>`),
    education: S(
      `<path d="M8.5 15.5V21c3.5 3.5 11.5 3.5 15 0v-5.5L16 18.5z" fill="url(#ig-dark)" stroke="#0c0e12"/>` +
      `<path d="M16 5.5l14 6.5-14 6.5L2 12z" fill="#323946" stroke="#0c0e12"/>` +
      `<path d="M16 7.2l9.8 4.6" stroke="#6b7586" stroke-linecap="round"/>` +
      `<path d="M26 12.5v8.5" stroke="#f2b705" stroke-width="1.4"/><circle cx="26" cy="22.5" r="2" fill="url(#ig-gold)" stroke="#8a5a00"/>`),
    cert: S(
      `<path d="M10.5 17L7 29l5-2.2 3 4 2-11zM21.5 17L25 29l-5-2.2-3 4-2-11z" fill="url(#ig-red)" stroke="#901414"/>` +
      `<circle cx="16" cy="13" r="9.5" fill="url(#ig-gold)" stroke="#8a5a00"/>` +
      `<circle cx="16" cy="13" r="6.4" fill="none" stroke="#fff6c8" stroke-width="1.2"/>` +
      `<path d="M16 9l1.2 2.5 2.7.4-2 1.9.5 2.7-2.4-1.3-2.4 1.3.5-2.7-2-1.9 2.7-.4z" fill="#fffbe6"/>`),
    settings: S(
      `<path d="${gear(16, 16, 14, 10.6, 8)}" fill="url(#ig-steel)" stroke="#475161"/>` +
      `<circle cx="16" cy="16" r="7" fill="url(#ig-metal)" stroke="#475161"/>` +
      `<circle cx="16" cy="16" r="3.2" fill="url(#ig-blue)" stroke="#173f94"/>` + gloss(12.5, 10.5, 5, 2.6)),
    image: S(
      `<rect x="2.5" y="4.5" width="27" height="23" rx="2" fill="url(#ig-paper)" stroke="#68717e"/>` +
      `<rect x="5" y="7" width="22" height="18" rx="1" fill="url(#ig-sky)"/>` +
      `<path d="M5 25v-3.2l6.2-7.3 5 5.6 3.2-3.1 7.6 7V25z" fill="url(#ig-green)"/><circle cx="21" cy="11.5" r="2.3" fill="#ffe36a"/>`),

    help: S(circleBadge('url(#ig-blue)', '#16409a') +
      `<path d="M12 12.3a4 4 0 1 1 5.7 3.6c-1.1.6-1.7 1.3-1.7 2.6v.8" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round"/>` +
      `<circle cx="16" cy="23.3" r="1.7" fill="#fff"/>`),
    info: S(circleBadge('url(#ig-blue)', '#16409a') +
      `<circle cx="16" cy="9.6" r="2" fill="#fff"/><rect x="14.3" y="13" width="3.4" height="10.5" rx="1.4" fill="#fff"/>`),
    error: S(circleBadge('url(#ig-red)', '#901414') +
      `<path d="M11 11l10 10M21 11L11 21" stroke="#fff" stroke-width="3.2" stroke-linecap="round"/>`),
    warning: S(
      `<path d="M16 3.5c.8 0 1.5.4 1.9 1.1l11.2 20.3c.8 1.4-.2 3.1-1.9 3.1H4.8c-1.6 0-2.7-1.7-1.9-3.1L14.1 4.6c.4-.7 1.1-1.1 1.9-1.1z" fill="url(#ig-gold)" stroke="#8a5a00"/>` +
      `<rect x="14.4" y="10.5" width="3.2" height="10" rx="1.4" fill="#2b2100"/><circle cx="16" cy="24" r="1.8" fill="#2b2100"/>`),
    shutdown: S(circleBadge('url(#ig-red)', '#901414') +
      `<path d="M11.2 10.6a7.5 7.5 0 1 0 9.6 0" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round"/>` +
      `<path d="M16 7v8" stroke="#fff" stroke-width="2.6" stroke-linecap="round"/>`),

    drive: S(
      `<path d="M7 9.5h18l4 8.5H3z" fill="url(#ig-metal)" stroke="#5b6574"/>` +
      `<rect x="3" y="17.5" width="26" height="8.5" rx="1.6" fill="url(#ig-steel)" stroke="#5b6574"/>` +
      `<circle cx="25" cy="21.8" r="1.3" fill="#2fd158"/><path d="M6.5 21.8h11" stroke="#5f6b7b" stroke-width="1.4" stroke-linecap="round"/>`),
    floppy: S(
      `<path d="M5 3.5h19l4.5 4.5v18.5a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-21a2 2 0 0 1 2-2z" fill="url(#ig-blue)" stroke="#123a8a"/>` +
      `<rect x="9.5" y="3.5" width="12" height="8" rx=".6" fill="url(#ig-metal)" stroke="#5b6574"/><rect x="17" y="5" width="2.6" height="5" rx=".4" fill="#3a4a66"/>` +
      `<rect x="7" y="16" width="18" height="12.5" rx="1" fill="#fff" stroke="#97a3b2"/>` +
      `<path d="M9.5 19.5h13" stroke="#e5403a" stroke-width="1.3" stroke-linecap="round"/><path d="M9.5 22.5h13M9.5 25.5h9" stroke="#a7b2c0" stroke-width="1.3" stroke-linecap="round"/>`),
    print: S(
      `<rect x="8.5" y="3.5" width="15" height="9" rx=".6" fill="#fff" stroke="#8592a3"/>` +
      `<rect x="2.5" y="11.5" width="27" height="12" rx="2.5" fill="url(#ig-steel)" stroke="#475161"/>` +
      `<rect x="8.5" y="19.5" width="15" height="9.5" rx=".6" fill="url(#ig-paper)" stroke="#8592a3"/>` +
      `<path d="M11 23h10M11 25.8h7" stroke="#a7b2c0" stroke-linecap="round"/><circle cx="25" cy="15" r="1.2" fill="#2fd158"/>`),
    phone: S(
      `<rect x="8.5" y="2.5" width="15" height="27" rx="3.2" fill="url(#ig-dark)" stroke="#0c0e12"/>` +
      `<rect x="10.3" y="5.5" width="11.4" height="19" rx="1" fill="url(#ig-sky)"/>` +
      `<path d="M10.3 5.5h11.4L10.3 15z" fill="#fff" opacity=".18"/><rect x="14" y="26" width="4" height="1.6" rx=".8" fill="#a7b2c0"/>`),
    sound: S(speaker + `<path d="M20.5 11.5c1.8 2.2 1.8 6.8 0 9M24 8.5c3.6 4 3.6 11 0 15" fill="none" stroke="#2f6fe0" stroke-width="2" stroke-linecap="round"/>`),
    mute: S(speaker + `<path d="M20.5 12.5l7 7m0-7l-7 7" stroke="#e5403a" stroke-width="2.6" stroke-linecap="round"/>`),

    snake: S(
      `<rect x="2.5" y="2.5" width="27" height="27" rx="4" fill="url(#ig-dark)" stroke="#0c0e12"/>` +
      `<path d="M7 22.5h8v-6H9.5v-6H21v7" fill="none" stroke="#4be37f" stroke-width="3.4" stroke-linecap="round"/>` +
      `<circle cx="21" cy="17.5" r="2.4" fill="#c4fad6"/><circle cx="24.5" cy="8.3" r="2.5" fill="url(#ig-red)"/>` +
      `<path d="M24.6 5.9l1.1-1.4" stroke="#4be37f" stroke-width="1.1" stroke-linecap="round"/>`),
    cards: S(
      `<rect x="4" y="7" width="14" height="19" rx="2" fill="url(#ig-blue)" stroke="#123a8a" transform="rotate(-12 11 16.5)"/>` +
      `<rect x="13.5" y="5" width="14" height="20" rx="2" fill="url(#ig-paper)" stroke="#68717e"/>` +
      `<path d="M20.5 9.5l3.5 5.5-3.5 5.5-3.5-5.5z" fill="url(#ig-red)"/>`),
    games: S(
      `<path d="M4.5 23.5a2 2 0 0 1 2-2h19a2 2 0 0 1 2 2V27a1.5 1.5 0 0 1-1.5 1.5H6A1.5 1.5 0 0 1 4.5 27z" fill="url(#ig-dark)" stroke="#0c0e12"/>` +
      `<rect x="14.6" y="11" width="2.8" height="11" rx="1" fill="url(#ig-steel)" stroke="#2b3038" stroke-width=".8"/>` +
      `<circle cx="16" cy="9" r="5.2" fill="url(#ig-red)" stroke="#901414"/>${gloss(14.3, 7.3, 2, 1.3)}` +
      `<circle cx="22.5" cy="24.8" r="1.6" fill="#ffd23f"/><circle cx="9.5" cy="24.8" r="1.6" fill="#4be37f"/>`),

    database: S(
      `<path d="M5 8v16c0 2.5 4.9 4.5 11 4.5s11-2 11-4.5V8z" fill="url(#ig-blue)" stroke="#16409a"/>` +
      `<path d="M5 13.5c0 2.5 4.9 4.5 11 4.5s11-2 11-4.5M5 19c0 2.5 4.9 4.5 11 4.5s11-2 11-4.5" fill="none" stroke="#9cc6ff" stroke-width="1.2"/>` +
      `<ellipse cx="16" cy="8" rx="11" ry="4.5" fill="url(#ig-sky)" stroke="#16409a"/>`),
    api: S(
      `<rect x="2.5" y="6.5" width="27" height="19" rx="3" fill="url(#ig-dark)" stroke="#0c0e12"/>` +
      `<text x="16" y="19.6" text-anchor="middle" font-family="Consolas,'Courier New',monospace" font-size="9" font-weight="700" fill="#7cd4ff">{ }</text>`),

    back: S(arrow),
    forward: S(`<g transform="matrix(-1 0 0 1 32 0)">${arrow}</g>`),
  };
  ICONS.question = ICONS.help;
})();
