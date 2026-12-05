/* Original 32x32 pixel-style SVG icons. Use them by name, e.g. ICONS.folder */
(() => {
  const S = body =>
    `<svg viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg" shape-rendering="crispEdges">${body}</svg>`;
  const AUTO = 'shape-rendering="auto"';

  const page = `<path d="M6.5 2.5h14l6 6v21h-20z" fill="#fff" stroke="#000"/><path d="M20.5 2.5v6h6" fill="#c0c0c0" stroke="#000"/>`;
  const folderBack = `<path d="M2.5 7.5h10l2 3h15v18h-27z" fill="#c9a227" stroke="#000"/>`;
  const folderFront = `<path d="M2.5 12.5h27v16h-27z" fill="#ffd966" stroke="#000"/><path d="M3 13h26v1H3z" fill="#fff3b0"/>`;
  const monitor = screen =>
    `<rect x="3.5" y="3.5" width="25" height="18" fill="#c0c0c0" stroke="#000"/>${screen}` +
    `<rect x="12.5" y="21.5" width="7" height="3" fill="#808080" stroke="#000"/>` +
    `<rect x="5.5" y="24.5" width="21" height="5" fill="#c0c0c0" stroke="#000"/>` +
    `<rect x="21" y="26" width="3" height="1" fill="#0c0"/><rect x="8" y="26" width="8" height="1" fill="#808080"/>`;
  const speaker = `<path d="M4.5 12.5h6l7-6v20l-7-6h-6z" fill="#c0c0c0" stroke="#000"/>`;

  window.ICONS = {
    computer: S(monitor(
      `<rect x="6.5" y="6.5" width="19" height="12" fill="#008080" stroke="#808080"/><path d="M8 8h6v1H8zm0 2h9v1H8z" fill="#9ff"/>`
    )),
    display: S(monitor(
      `<rect x="6" y="6" width="20" height="13" fill="#3a78d8"/><path d="M6 16l6-5 5 4 3-2 6 5v1H6z" fill="#3cb043"/><rect x="20" y="8" width="3" height="3" fill="#ffd700"/>`
    )),
    folder: S(folderBack + folderFront),
    docs: S(
      folderBack +
      `<rect x="7.5" y="4.5" width="16" height="14" fill="#fff" stroke="#000"/><path d="M10 8h11v1H10zm0 3h11v1H10zm0 3h8v1h-8z" fill="#000080"/>` +
      `<path d="M2.5 14.5h27v14h-27z" fill="#ffd966" stroke="#000"/><path d="M3 15h26v1H3z" fill="#fff3b0"/>`
    ),
    programs: S(
      folderBack + folderFront +
      `<rect x="9.5" y="16.5" width="13" height="9" fill="#c0c0c0" stroke="#000"/><rect x="10" y="17" width="12" height="2" fill="#000080"/>`
    ),
    file: S(page),
    doc: S(
      page +
      `<rect x="9" y="11" width="15" height="2" fill="#000080"/><path d="M9 15h15v1H9zm0 3h15v1H9zm0 3h15v1H9zm0 3h10v1H9z" fill="#808080"/>`
    ),
    txt: S(page + `<path d="M9 9h9v1H9zm0 3h15v1H9zm0 3h15v1H9zm0 3h15v1H9zm0 3h15v1H9zm0 3h10v1H9z" fill="#404040"/>`),
    pdf: S(
      page +
      `<rect x="3.5" y="15.5" width="19" height="9" fill="#c00" stroke="#000"/>` +
      `<text x="13" y="22.5" font-family="Arial,sans-serif" font-size="7" font-weight="700" fill="#fff" text-anchor="middle">PDF</text>`
    ),
    exe: S(
      `<rect x="2.5" y="5.5" width="27" height="22" fill="#c0c0c0" stroke="#000"/><rect x="3" y="6" width="26" height="4" fill="#000080"/>` +
      `<rect x="24" y="7" width="4" height="2" fill="#c0c0c0"/><rect x="5.5" y="12.5" width="21" height="12" fill="#fff" stroke="#808080"/>` +
      `<path d="M8 15h6v6H8z" fill="#008080"/><path d="M16 15h8v1h-8zm0 3h8v1h-8zm0 3h5v1h-5z" fill="#808080"/>`
    ),
    terminal: S(
      `<rect x="2.5" y="4.5" width="27" height="23" fill="#c0c0c0" stroke="#000"/><rect x="4.5" y="6.5" width="23" height="19" fill="#000" stroke="#808080"/>` +
      `<text x="6" y="15" font-family="Courier New,monospace" font-size="7" font-weight="700" fill="#c0c0c0">C:\\&gt;</text>` +
      `<rect x="6" y="18" width="5" height="2" fill="#c0c0c0"/>`
    ),
    mail: S(
      `<rect x="2.5" y="7.5" width="27" height="18" fill="#fff" stroke="#000"/>` +
      `<path d="M2.5 7.5L16 18.5L29.5 7.5" fill="none" stroke="#000" ${AUTO}/>` +
      `<path d="M2.5 25.5l10-9m17 9l-10-9" stroke="#808080" fill="none" ${AUTO}/>`
    ),
    send: S(
      `<rect x="2.5" y="9.5" width="21" height="15" fill="#fff" stroke="#000"/><path d="M2.5 9.5L13 18l10.5-8.5" fill="none" stroke="#000" ${AUTO}/>` +
      `<path d="M18 22h7v-4l6 6-6 6v-4h-7z" fill="#3cb043" stroke="#000" ${AUTO}/>`
    ),
    recycle: S(
      `<rect x="6.5" y="7.5" width="19" height="3" fill="#a0a0a0" stroke="#000"/><path d="M8.5 10.5h15l-2 18h-11z" fill="#e4e4e4" stroke="#000"/>` +
      `<path d="M12 13v13m4-13v13m4-13v13" stroke="#808080"/>`
    ),
    recycleFull: S(
      `<path d="M9 8l3-6 6 2-2 5zM16 8l6-5 4 5z" fill="#fff" stroke="#000"/>` +
      `<rect x="6.5" y="7.5" width="19" height="3" fill="#a0a0a0" stroke="#000"/><path d="M8.5 10.5h15l-2 18h-11z" fill="#e4e4e4" stroke="#000"/>` +
      `<path d="M12 13v13m4-13v13m4-13v13" stroke="#808080"/>`
    ),
    globe: S(
      `<circle cx="16" cy="16" r="12.5" fill="#3a78d8" stroke="#000" ${AUTO}/>` +
      `<path d="M9 9c3 0 4 2 6 2s1 3-1 4-3 3-5 2-3-5 0-8zM19 18c2-1 5 0 6 2s-2 5-4 5-3-2-3-4z" fill="#3cb043" ${AUTO}/>` +
      `<ellipse cx="16" cy="16" rx="5.5" ry="12.5" fill="none" stroke="#bde" stroke-width=".8" ${AUTO}/><path d="M3.5 16h25" stroke="#bde" stroke-width=".8"/>`
    ),
    link: S(
      `<rect x="3.5" y="11.5" width="14" height="9" rx="4.5" fill="none" stroke="#000" stroke-width="3" ${AUTO}/>` +
      `<rect x="14.5" y="11.5" width="14" height="9" rx="4.5" fill="none" stroke="#000080" stroke-width="3" ${AUTO}/>`
    ),
    code: S(
      `<rect x="2.5" y="5.5" width="27" height="22" fill="#24292e" stroke="#000"/>` +
      `<path d="M11 11l-5 5 5 5M21 11l5 5-5 5" fill="none" stroke="#fff" stroke-width="2" ${AUTO}/>` +
      `<path d="M18 9l-4 14" stroke="#7fd" stroke-width="2" ${AUTO}/>`
    ),
    user: S(
      `<rect x="3.5" y="3.5" width="25" height="25" fill="#fff8dc" stroke="#000"/>` +
      `<circle cx="16" cy="12" r="5" fill="#f2c08b" stroke="#000" ${AUTO}/>` +
      `<path d="M7.5 28.5c0-6 4-9 8.5-9s8.5 3 8.5 9z" fill="#000080" stroke="#000" ${AUTO}/>`
    ),
    briefcase: S(
      `<rect x="12.5" y="5.5" width="7" height="4" fill="none" stroke="#000"/><rect x="3.5" y="9.5" width="25" height="17" fill="#8b5a2b" stroke="#000"/>` +
      `<path d="M4 16h24v1H4z" fill="#5c3a1a"/><rect x="14.5" y="14.5" width="3" height="4" fill="#ffd966" stroke="#000"/>`
    ),
    journey: S(
      `<path d="M3.5 7.5l8-3 9 3 8-3v20l-8 3-9-3-8 3z" fill="#f3e3b0" stroke="#000" ${AUTO}/><path d="M11.5 4.5v20m9-17v20" stroke="#b8a070"/>` +
      `<path d="M6 22c3-1 3-6 7-6s4 4 8 1 2-6 5-8" fill="none" stroke="#c00" stroke-dasharray="2 1.5" ${AUTO}/>` +
      `<path d="M23 7l4 4m0-4l-4 4" stroke="#c00" stroke-width="1.6" ${AUTO}/>`
    ),
    rocket: S(
      `<path d="M16 2c5 4 7 10 6 17h-12c-1-7 1-13 6-17z" fill="#e8e8e8" stroke="#000" ${AUTO}/><circle cx="16" cy="11" r="2.5" fill="#3a78d8" stroke="#000" ${AUTO}/>` +
      `<path d="M10 15l-4 6 4 1zM22 15l4 6-4 1z" fill="#c00" stroke="#000" ${AUTO}/><path d="M12 20l4 10 4-10z" fill="#ff9d00" ${AUTO}/>`
    ),
    skills: S(
      `<path d="M10 4v4m4-4v4m4-4v4m4-4v4M10 24v4m4-4v4m4-4v4m4-4v4M4 10h4m-4 4h4m-4 4h4m-4 4h4M24 10h4m-4 4h4m-4 4h4m-4 4h4" stroke="#808080" stroke-width="2"/>` +
      `<rect x="7.5" y="7.5" width="17" height="17" fill="#303030" stroke="#000"/><rect x="11.5" y="11.5" width="9" height="9" fill="#008080" stroke="#9ff"/>`
    ),
    education: S(
      `<path d="M8 15v6c3 3 13 3 16 0v-6l-8 3z" fill="#444" stroke="#000" ${AUTO}/>` +
      `<path d="M16 6L30 12L16 18L2 12z" fill="#222" stroke="#000" ${AUTO}/>` +
      `<path d="M26 13v9" stroke="#ffd700" stroke-width="1.5"/><circle cx="26" cy="23" r="1.8" fill="#ffd700" ${AUTO}/>`
    ),
    cert: S(
      `<path d="M10 18l-3 11 5-2 3 4 2-11zM22 18l3 11-5-2-3 4-2-11z" fill="#c00" stroke="#000" ${AUTO}/>` +
      `<circle cx="16" cy="13" r="9.5" fill="#ffd700" stroke="#000" ${AUTO}/><circle cx="16" cy="13" r="6" fill="none" stroke="#b8860b" ${AUTO}/>`
    ),
    settings: S(
      `<circle cx="16" cy="16" r="11" fill="none" stroke="#000" stroke-width="6" stroke-dasharray="4.6 4" ${AUTO}/>` +
      `<circle cx="16" cy="16" r="11" fill="none" stroke="#a0a0a0" stroke-width="4" stroke-dasharray="4.6 4" ${AUTO}/>` +
      `<circle cx="16" cy="16" r="8.5" fill="#c0c0c0" stroke="#000" ${AUTO}/><circle cx="16" cy="16" r="3.5" fill="#fff" stroke="#000" ${AUTO}/>`
    ),
    image: S(
      `<rect x="3.5" y="5.5" width="25" height="21" fill="#fff" stroke="#000"/><rect x="6" y="8" width="20" height="16" fill="#9cd3ff"/>` +
      `<path d="M6 24l7-9 5 6 3-3 5 6z" fill="#3cb043"/><rect x="19" y="10" width="4" height="4" fill="#ffd700"/>`
    ),
    help: S(
      `<circle cx="16" cy="16" r="12.5" fill="#ffd966" stroke="#000" ${AUTO}/>` +
      `<text x="16" y="22.5" text-anchor="middle" font-family="Georgia,serif" font-size="18" font-weight="700" fill="#000080">?</text>`
    ),
    question: S(
      `<circle cx="16" cy="16" r="13" fill="#fff" stroke="#000" ${AUTO}/>` +
      `<text x="16" y="23" text-anchor="middle" font-family="Georgia,serif" font-size="19" font-weight="700" fill="#1a5fd0">?</text>`
    ),
    info: S(
      `<circle cx="16" cy="16" r="13" fill="#fff" stroke="#000" ${AUTO}/><circle cx="16" cy="16" r="11" fill="#1a5fd0" ${AUTO}/>` +
      `<rect x="14.5" y="13" width="3" height="10" fill="#fff"/><rect x="14.5" y="8" width="3" height="3" fill="#fff"/>`
    ),
    error: S(
      `<circle cx="16" cy="16" r="13" fill="#d00" stroke="#600" ${AUTO}/>` +
      `<path d="M10.5 10.5l11 11m0-11l-11 11" stroke="#fff" stroke-width="3" ${AUTO}/>`
    ),
    warning: S(
      `<path d="M16 3L30 28H2z" fill="#ffd700" stroke="#000" stroke-linejoin="round" ${AUTO}/>` +
      `<rect x="14.5" y="11" width="3" height="9" fill="#000"/><rect x="14.5" y="22" width="3" height="3" fill="#000"/>`
    ),
    shutdown: S(
      `<path d="M10 9A10 10 0 1 0 22 9" fill="none" stroke="#000" stroke-width="5" stroke-linecap="round" ${AUTO}/>` +
      `<path d="M10 9A10 10 0 1 0 22 9" fill="none" stroke="#e33" stroke-width="3" stroke-linecap="round" ${AUTO}/>` +
      `<path d="M16 4v11" stroke="#000" stroke-width="5" stroke-linecap="round" ${AUTO}/>` +
      `<path d="M16 4v11" stroke="#e33" stroke-width="3" stroke-linecap="round" ${AUTO}/>`
    ),
    run: S(
      `<rect x="3.5" y="7.5" width="22" height="20" fill="#fff" stroke="#000"/><rect x="4" y="8" width="21" height="4" fill="#000080"/>` +
      `<path d="M12 23L26 9m-7 0h7v7" fill="none" stroke="#000" stroke-width="2.5" ${AUTO}/>`
    ),
    drive: S(
      `<path d="M3.5 13.5l4-6h17l4 6z" fill="#e0e0e0" stroke="#000"/><rect x="3.5" y="13.5" width="25" height="9" fill="#c0c0c0" stroke="#000"/>` +
      `<rect x="22" y="17" width="3" height="2" fill="#0c0"/><path d="M6 18h12v1H6z" fill="#808080"/>`
    ),
    floppy: S(
      `<path d="M5.5 4.5h19l3 3v20h-22z" fill="#2a4d8f" stroke="#000"/><rect x="9.5" y="4.5" width="12" height="8" fill="#c0c0c0" stroke="#000"/>` +
      `<rect x="17" y="6" width="3" height="5" fill="#2a4d8f"/><rect x="8.5" y="16.5" width="15" height="11" fill="#fff" stroke="#000"/>` +
      `<path d="M10 19h12v1H10zm0 3h12v1H10z" fill="#808080"/>`
    ),
    print: S(
      `<rect x="8.5" y="3.5" width="15" height="9" fill="#fff" stroke="#000"/><rect x="3.5" y="12.5" width="25" height="11" fill="#c0c0c0" stroke="#000"/>` +
      `<rect x="8.5" y="20.5" width="15" height="8" fill="#fff" stroke="#000"/><rect x="23" y="15" width="3" height="2" fill="#0c0"/>`
    ),
    phone: S(
      `<rect x="9.5" y="2.5" width="13" height="27" rx="2" fill="#333" stroke="#000" ${AUTO}/><rect x="11" y="6" width="10" height="17" fill="#9cd3ff"/>` +
      `<rect x="15" y="25" width="2" height="2" fill="#c0c0c0"/>`
    ),
    sound: S(speaker + `<path d="M21 11c2 2 2 8 0 10M24 8c4 4 4 12 0 16" fill="none" stroke="#000" stroke-width="1.6" ${AUTO}/>`),
    mute: S(speaker + `<path d="M21 12l8 8m0-8l-8 8" stroke="#d00" stroke-width="2.4" ${AUTO}/>`),
    snake: S(
      `<rect x="2.5" y="2.5" width="27" height="27" fill="#000" stroke="#808080"/>` +
      `<path d="M5 22h10v-6H9v-6h13v7" fill="none" stroke="#33ff66" stroke-width="3"/>` +
      `<rect x="20" y="16" width="4" height="4" fill="#c8ffc8"/><rect x="23" y="6" width="4" height="4" fill="#ff5555"/>`
    ),
    cards: S(
      `<rect x="4.5" y="7.5" width="14" height="19" fill="#1084d0" stroke="#000" transform="rotate(-12 11 17)" ${AUTO}/>` +
      `<rect x="13.5" y="5.5" width="14" height="20" fill="#fff" stroke="#000"/>` +
      `<path d="M20.5 9.5l3.5 5.5-3.5 5.5-3.5-5.5z" fill="#d00" ${AUTO}/>`
    ),
    games: S(
      `<path d="M4.5 22.5h23l-2 6h-19z" fill="#c0c0c0" stroke="#000"/>` +
      `<rect x="14.5" y="11.5" width="3" height="11" fill="#404040" stroke="#000"/>` +
      `<circle cx="16" cy="8.5" r="5" fill="#d00" stroke="#000" ${AUTO}/>` +
      `<rect x="21.5" y="19.5" width="4" height="3" fill="#ffd700" stroke="#000"/>`
    ),
    back: S(`<path d="M3 16L14 5v6h15v10H14v6z" fill="#3cb043" stroke="#000" ${AUTO}/>`),
    forward: S(`<path d="M29 16L18 5v6H3v10h15v6z" fill="#3cb043" stroke="#000" ${AUTO}/>`),
    up: S(folderBack + folderFront + `<path d="M16 13l7 7h-4v6h-6v-6H9z" fill="#3cb043" stroke="#000" ${AUTO}/>`),
  };
})();
