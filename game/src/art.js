// Ashen Lantern art — every figure is drawn in code as layered SVG: hooded keeper,
// thirteen spire creatures, card illustrations, icons and the arched hall behind them.
// Gradients are namespaced per figure so several can share one page.

const G = (id, stops) =>
  `<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1">${stops.map(([o, c]) => `<stop offset="${o}" stop-color="${c}"/>`).join('')}</linearGradient>`;
const RG = (id, stops) =>
  `<radialGradient id="${id}" cx=".5" cy=".4" r=".75">${stops.map(([o, c]) => `<stop offset="${o}" stop-color="${c}"/>`).join('')}</radialGradient>`;
const eye = (x, y, r = 4, c = '#ffd97a') =>
  `<circle cx="${x}" cy="${y}" r="${r + 3}" fill="${c}" opacity=".25"/><circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/><circle cx="${x}" cy="${y}" r="${r * .45}" fill="#1a0f05"/>`;

export function heroArt() {
  return `<svg viewBox="0 0 220 260" class="figure" aria-hidden="true"><defs>
  ${G('hcloak', [[0, '#1d6f6a'], [.55, '#124a4e'], [1, '#0a2e35']])}
  ${G('hgold', [[0, '#ffe9a8'], [.5, '#e8b34b'], [1, '#9a6a1f']])}
  ${RG('hflame', [[0, '#fff3c4'], [.45, '#ffb340'], [1, '#e4572e']])}
  ${G('hblade', [[0, '#f4fbff'], [.5, '#a8c8d8'], [1, '#5d7d8f']])}</defs>
  <ellipse cx="110" cy="248" rx="66" ry="10" fill="#000" opacity=".45"/>
  <path d="M110 34 C66 44 52 96 56 150 L44 244 L86 232 L110 246 L134 232 L176 244 L164 150 C168 96 154 44 110 34Z" fill="url(#hcloak)" stroke="#062227" stroke-width="3"/>
  <path d="M110 34 C84 42 72 78 74 118 L146 118 C148 78 136 42 110 34Z" fill="#0d3a40"/>
  <path d="M110 52 C88 60 80 88 84 112 C92 128 128 128 136 112 C140 88 132 60 110 52Z" fill="#f2c79b" stroke="#8a5a33" stroke-width="2"/>
  <path d="M110 40 C78 50 70 84 76 108 C82 76 94 62 110 60 C126 62 138 76 144 108 C150 84 142 50 110 40Z" fill="#0f5560" stroke="#062227" stroke-width="2.5"/>
  ${eye(96, 92, 4.5, '#3a2410')}${eye(124, 92, 4.5, '#3a2410')}
  <path d="M86 82 Q96 77 105 82 M115 82 Q124 77 134 82" stroke="#5a3a1a" stroke-width="3" fill="none" stroke-linecap="round"/>
  <path d="M100 112 Q110 118 120 112" stroke="#a85f3a" stroke-width="3" fill="none" stroke-linecap="round"/>
  <circle cx="86" cy="104" r="6" fill="#e88a6a" opacity=".55"/><circle cx="134" cy="104" r="6" fill="#e88a6a" opacity=".55"/>
  <path d="M78 132 L142 132 L136 196 L84 196Z" fill="#175263" stroke="#062227" stroke-width="2.5"/><path d="M110 156 C120 170 120 182 110 192 C100 182 100 170 110 156Z" fill="#ffb340"/>
  <path d="M78 132 L142 132 L140 148 L80 148Z" fill="url(#hgold)"/>
  <rect x="100" y="152" width="20" height="16" rx="3" fill="url(#hgold)" stroke="#7a5514" stroke-width="2"/>
  <path d="M84 196 L136 196 L142 238 L78 238Z" fill="#123f45"/>
  <path d="M60 140 C40 156 34 190 44 214 L66 206 C58 184 60 162 70 148Z" fill="url(#hcloak)" stroke="#062227" stroke-width="2.5"/>
  <path d="M160 140 C184 128 198 104 196 78 L176 84 C176 106 168 124 152 134Z" fill="url(#hcloak)" stroke="#062227" stroke-width="2.5"/>
  <g transform="rotate(24 196 70)"><rect x="191" y="6" width="10" height="66" rx="4" fill="url(#hblade)" stroke="#3d5a6b" stroke-width="2"/>
  <path d="M191 6 L196 -8 L201 6Z" fill="url(#hblade)" stroke="#3d5a6b" stroke-width="2"/>
  <rect x="180" y="70" width="32" height="8" rx="3" fill="url(#hgold)" stroke="#7a5514" stroke-width="2"/>
  <rect x="192" y="78" width="8" height="20" rx="3" fill="#5a3a16"/></g>
  <g><path d="M28 196 L58 196 L54 238 C46 246 36 246 32 238Z" fill="#173f4a" stroke="url(#hgold)" stroke-width="4"/>
  <circle cx="43" cy="212" r="13" fill="url(#hflame)"/><path d="M43 198 C50 208 50 218 43 226 C36 218 36 208 43 198Z" fill="#fff3c4"/>
  <rect x="24" y="188" width="38" height="9" rx="4" fill="url(#hgold)" stroke="#7a5514" stroke-width="2"/>
  <path d="M34 188 C34 176 52 176 52 188" fill="none" stroke="url(#hgold)" stroke-width="4"/></g>
  <path d="M92 132 L84 196 M128 132 L136 196" stroke="#e8b34b" stroke-width="2" opacity=".6"/>
  </svg>`;
}

const BODIES = {
  imp: (g) => `<path d="M100 70 C60 78 48 130 56 196 L70 236 L88 204 L100 238 L114 204 L132 236 L146 196 C154 130 140 78 100 70Z" fill="${g}" stroke="#2a0d05" stroke-width="3"/>
    <path d="M62 84 C40 60 34 34 44 14 C60 34 72 52 78 70Z M138 84 C160 60 166 34 156 14 C140 34 128 52 122 70Z" fill="#5a2410" stroke="#2a0d05" stroke-width="3"/>
    <circle cx="100" cy="96" r="36" fill="#c65a2e" stroke="#2a0d05" stroke-width="3"/>
    ${eye(86, 92, 5)}${eye(114, 92, 5)}<path d="M82 116 Q100 130 118 116 L112 128 L104 118 L96 128 L88 118Z" fill="#fff3c4" stroke="#2a0d05" stroke-width="2"/>
    <path d="M56 140 C30 150 20 178 28 202 L48 196 C44 176 50 158 62 150Z M144 140 C170 150 180 178 172 202 L152 196 C156 176 150 158 138 150Z" fill="#a84a24" stroke="#2a0d05" stroke-width="3"/>
    <path d="M28 202 L18 218 M34 204 L28 222 M172 202 L182 218 M166 204 L172 222" stroke="#f2e3c4" stroke-width="5" stroke-linecap="round"/>
    <ellipse cx="100" cy="168" rx="26" ry="34" fill="#e8975a" opacity=".8"/><path d="M100 140 C108 154 108 166 100 176 C92 166 92 154 100 140Z" fill="#ffb340"/>`,
  bat: (g) => `<path d="M96 96 C50 60 18 62 6 34 C30 40 34 26 30 12 C58 34 84 44 96 66Z M104 96 C150 60 182 62 194 34 C170 40 166 26 170 12 C142 34 116 44 104 66Z" fill="#3a2a5e" stroke="#170f2e" stroke-width="3"/>
    <path d="M100 62 C70 70 60 112 68 158 L82 206 L96 176 L104 206 L118 176 L132 206 L132 158 C140 112 130 70 100 62Z" fill="${g}" stroke="#170f2e" stroke-width="3"/>
    <path d="M74 70 L64 34 L92 56Z M126 70 L136 34 L108 56Z" fill="#4a3678" stroke="#170f2e" stroke-width="3"/>
    <path d="M78 66 L72 46 L88 58Z M122 66 L128 46 L112 58Z" fill="#e88ab0"/>
    <circle cx="100" cy="96" r="32" fill="#5a4494" stroke="#170f2e" stroke-width="3"/>
    ${eye(87, 92, 5, '#ff7a9a')}${eye(113, 92, 5, '#ff7a9a')}
    <path d="M84 114 Q100 124 116 114 L110 132 L100 120 L90 132Z" fill="#fff" stroke="#170f2e" stroke-width="2"/>
    <ellipse cx="100" cy="156" rx="22" ry="32" fill="#7a63b8" opacity=".85"/>`,
  hound: (g) => `<path d="M36 196 C30 140 58 104 104 100 L164 104 C184 110 192 132 186 156 L172 196 L150 196 L146 164 L84 164 L76 196 L54 196Z" fill="${g}" stroke="#240a04" stroke-width="3"/>
    <path d="M150 108 C168 78 196 66 204 82 C210 96 196 122 172 130Z" fill="#8a3a18" stroke="#240a04" stroke-width="3"/>
    <path d="M158 92 L146 56 L176 78Z M182 84 L188 48 L200 82Z" fill="#5a2410" stroke="#240a04" stroke-width="3"/>
    ${eye(184, 96, 4.5, '#ffb340')}<path d="M188 116 L206 112 L200 128 L186 128Z" fill="#fff3c4" stroke="#240a04" stroke-width="2"/>
    <path d="M40 150 C14 140 6 112 18 92 C28 118 44 130 58 134Z" fill="#e4572e" stroke="#240a04" stroke-width="3"/>
    <path d="M70 104 C84 84 104 76 122 84 C106 92 96 104 92 118Z M104 100 C118 82 140 76 154 86 C136 92 126 104 122 118Z" fill="#ffb340" opacity=".9"/>
    <path d="M54 196 L48 228 L72 228 L76 196 M146 196 L142 228 L166 228 L172 196" fill="#6e2c12" stroke="#240a04" stroke-width="3"/>
    <circle cx="96" cy="138" r="7" fill="#ffb340"/><circle cx="126" cy="146" r="5" fill="#ffb340"/><circle cx="72" cy="150" r="5" fill="#e4572e"/>`,
  archer: (g) => `<path d="M100 78 C68 86 58 132 64 196 L78 238 L94 206 L106 238 L122 206 L136 238 L140 196 C146 132 132 86 100 78Z" fill="${g}" stroke="#1c1a12" stroke-width="3"/>
    <circle cx="100" cy="74" r="34" fill="#efe6cc" stroke="#1c1a12" stroke-width="3"/>
    <circle cx="87" cy="72" r="9" fill="#14120c"/><circle cx="113" cy="72" r="9" fill="#14120c"/>${eye(87, 72, 3.5, '#7ae8c8')}${eye(113, 72, 3.5, '#7ae8c8')}
    <path d="M100 80 L94 94 L106 94Z" fill="#14120c"/><path d="M84 104 L116 104 M90 98 L90 110 M100 98 L100 110 M110 98 L110 110" stroke="#1c1a12" stroke-width="3"/>
    <path d="M66 78 C70 44 130 44 134 78 L122 66 C110 56 90 56 78 66Z" fill="#2e4a3a" stroke="#1c1a12" stroke-width="3"/>
    <path d="M72 140 Q100 128 128 140 M74 162 Q100 150 126 162 M78 184 Q100 174 122 184" stroke="#efe6cc" stroke-width="7" fill="none" stroke-linecap="round"/>
    <path d="M150 40 C186 84 186 160 150 208" fill="none" stroke="#8a5a2e" stroke-width="7" stroke-linecap="round"/>
    <path d="M150 40 L150 208" stroke="#efe6cc" stroke-width="2.5"/>
    <path d="M104 124 L152 124 M140 114 L154 124 L140 134" stroke="#d8c9a0" stroke-width="5" fill="none" stroke-linecap="round"/>
    <path d="M64 140 C40 148 30 172 38 194 L56 188 C52 170 56 154 66 148Z" fill="#3a5a48" stroke="#1c1a12" stroke-width="3"/>`,
  witch: (g) => `<path d="M100 84 C62 94 50 150 58 210 L44 242 L84 230 L100 244 L116 230 L156 242 L142 210 C150 150 138 94 100 84Z" fill="${g}" stroke="#12081f" stroke-width="3"/>
    <circle cx="100" cy="92" r="30" fill="#b8d8a8" stroke="#12081f" stroke-width="3"/>
    <path d="M40 78 L160 78 L112 30 L128 6 L84 44Z" fill="#2e1a4a" stroke="#12081f" stroke-width="3"/>
    <rect x="34" y="74" width="132" height="12" rx="6" fill="#3d2566" stroke="#12081f" stroke-width="3"/>
    <circle cx="100" cy="80" r="8" fill="#e4572e" stroke="#ffd97a" stroke-width="2.5"/>
    ${eye(88, 92, 4.5, '#c8ff7a')}${eye(112, 92, 4.5, '#c8ff7a')}
    <path d="M88 112 Q100 104 112 112" stroke="#3a5a2e" stroke-width="3" fill="none" stroke-linecap="round"/>
    <path d="M72 100 C64 140 70 176 60 206 M128 100 C136 140 130 176 140 206" stroke="#1d3a24" stroke-width="9" fill="none" stroke-linecap="round"/>
    <path d="M150 120 L186 60 M186 60 L176 44 M186 60 L198 50 M186 60 L192 40" stroke="#5a3a16" stroke-width="7" fill="none" stroke-linecap="round"/>
    <circle cx="188" cy="52" r="12" fill="#9b7ede" opacity=".45"/><circle cx="188" cy="52" r="6" fill="#c8a8ff"/>
    <path d="M58 150 C34 160 26 188 36 210 M142 150 C162 162 168 186 160 206" stroke="#2e5a3a" stroke-width="10" fill="none" stroke-linecap="round"/>
    <path d="M36 210 l-8 14 M44 212 l-2 16 M160 206 l8 14 M152 210 l2 16" stroke="#7ac85a" stroke-width="4" stroke-linecap="round"/>`,
  golem: (g) => `<path d="M100 56 L150 74 L164 150 L148 238 L116 238 L108 184 L92 184 L84 238 L52 238 L36 150 L50 74Z" fill="${g}" stroke="#0a1a22" stroke-width="3.5"/>
    <path d="M64 60 L136 60 L146 108 L54 108Z" fill="#3d6a7a" stroke="#0a1a22" stroke-width="3"/>
    ${eye(82, 84, 5, '#7ae8ff')}${eye(118, 84, 5, '#7ae8ff')}
    <path d="M78 100 L122 100 M88 100 L88 108 M100 100 L100 108 M112 100 L112 108" stroke="#0a1a22" stroke-width="4"/>
    <path d="M50 84 C18 96 8 140 20 182 L48 176 C42 144 46 116 58 102Z M150 84 C182 96 192 140 180 182 L152 176 C158 144 154 116 142 102Z" fill="#2e5566" stroke="#0a1a22" stroke-width="3.5"/>
    <circle cx="34" cy="190" r="17" fill="#3d6a7a" stroke="#0a1a22" stroke-width="3"/><circle cx="166" cy="190" r="17" fill="#3d6a7a" stroke="#0a1a22" stroke-width="3"/>
    <path d="M66 126 L96 118 L104 148 L74 158Z M112 132 L140 124 L144 156 L116 162Z M80 166 L118 160 L122 184 L84 188Z" fill="#4a8296" stroke="#0a1a22" stroke-width="2.5" opacity=".9"/>
    <path d="M60 70 C70 50 92 44 104 54 C90 56 78 64 72 76Z M118 58 C132 44 150 44 158 56 C144 56 132 62 126 72Z" fill="#57c785"/>
    <circle cx="76" cy="140" r="6" fill="#e8d8c8"/><circle cx="128" cy="146" r="5" fill="#e8d8c8"/><circle cx="100" cy="172" r="6" fill="#f2c79b"/>
    <path d="M84 238 L80 250 L108 250 L108 238 M116 238 L116 250 L144 250 L148 238" fill="#2e5566" stroke="#0a1a22" stroke-width="3"/>`,
  knight: (g) => `<path d="M100 70 C64 80 54 134 60 198 L72 240 L92 208 L108 240 L128 208 L140 240 L142 198 C148 134 136 80 100 70Z" fill="${g}" stroke="#0c1420" stroke-width="3"/>
    <path d="M68 84 C68 44 132 44 132 84 L132 112 C120 126 80 126 68 112Z" fill="#8fa8b8" stroke="#0c1420" stroke-width="3"/>
    <path d="M100 44 L100 118 M76 84 L124 84" stroke="#0c1420" stroke-width="4"/>
    ${eye(86, 84, 4, '#7ae8ff')}${eye(114, 84, 4, '#7ae8ff')}
    <path d="M100 44 C92 24 108 10 128 16 C112 24 106 34 106 46Z" fill="#2e8a8a" stroke="#0c1420" stroke-width="2.5"/>
    <path d="M66 140 L134 140 L128 196 L72 196Z" fill="#5d7d8f" stroke="#0c1420" stroke-width="3"/>
    <path d="M100 148 L100 188 M80 162 L120 162" stroke="#e8b34b" stroke-width="5"/>
    <path d="M22 128 L66 118 L62 196 C50 210 34 210 26 196Z" fill="#3d5a6b" stroke="#e8b34b" stroke-width="4"/>
    <path d="M44 140 C50 152 50 164 44 174 C38 164 38 152 44 140Z" fill="#7ae8ff"/>
    <g transform="rotate(-28 168 120)"><rect x="163" y="38" width="10" height="84" rx="4" fill="#c8dbe8" stroke="#0c1420" stroke-width="2.5"/>
    <rect x="150" y="120" width="36" height="8" rx="3" fill="#e8b34b" stroke="#0c1420" stroke-width="2"/><rect x="164" y="128" width="8" height="22" rx="3" fill="#3a2a16"/></g>
    <path d="M70 196 C76 216 74 232 66 244 M130 196 C124 216 126 232 134 244" stroke="#2e8a8a" stroke-width="7" fill="none" stroke-linecap="round"/>`,
  wraith: (g) => `<path d="M100 40 C58 52 46 110 56 168 L44 226 L74 202 L92 234 L108 202 L128 234 L144 202 L158 226 L146 168 C156 110 142 52 100 40Z" fill="${g}" stroke="#1a1030" stroke-width="3" opacity=".96"/>
    <path d="M100 56 C76 64 68 94 76 118 C84 136 116 136 124 118 C132 94 124 64 100 56Z" fill="#e8e2f4" stroke="#1a1030" stroke-width="2.5"/>
    <ellipse cx="87" cy="92" rx="7" ry="12" fill="#1a1030"/><ellipse cx="113" cy="92" rx="7" ry="12" fill="#1a1030"/>
    ${eye(87, 92, 3, '#c8a8ff')}${eye(113, 92, 3, '#c8a8ff')}
    <ellipse cx="100" cy="118" rx="8" ry="13" fill="#1a1030"/>
    <path d="M70 60 L52 30 L84 48Z M130 60 L148 30 L116 48Z" fill="#8a76c8" stroke="#1a1030" stroke-width="2.5"/>
    <path d="M56 140 C28 132 14 108 20 84 L40 92 C38 112 46 126 60 130Z M144 140 C172 132 186 108 180 84 L160 92 C162 112 154 126 140 130Z" fill="#6a58a8" stroke="#1a1030" stroke-width="3"/>
    <path d="M20 84 L8 66 M28 88 L20 68 M180 84 L192 66 M172 88 L180 68" stroke="#c8dbe8" stroke-width="5" stroke-linecap="round"/>
    <path d="M78 160 L100 146 L122 160 L112 196 L88 196Z" fill="#c8b8e8" opacity=".55" stroke="#e8e2f4" stroke-width="2"/>
    <circle cx="64" cy="196" r="5" fill="#c8a8ff" opacity=".8"/><circle cx="140" cy="210" r="4" fill="#c8a8ff" opacity=".8"/><circle cx="100" cy="222" r="4" fill="#7ae8ff" opacity=".8"/>`,
  moth: (g) => `<path d="M96 92 C48 52 14 54 4 22 C34 30 40 14 38 2 C64 28 88 42 96 62Z M104 92 C152 52 186 54 196 22 C166 30 160 14 162 2 C136 28 112 42 104 62Z" fill="#e8d8b0" stroke="#4a3a1a" stroke-width="3"/>
    <circle cx="46" cy="52" r="13" fill="#b8862e" opacity=".75"/><circle cx="154" cy="52" r="13" fill="#b8862e" opacity=".75"/>
    <circle cx="46" cy="52" r="6" fill="#2a1c0c"/><circle cx="154" cy="52" r="6" fill="#2a1c0c"/>
    <path d="M100 66 C70 74 60 118 68 166 L80 214 L94 182 L106 214 L120 182 L132 214 L132 166 C140 118 130 74 100 66Z" fill="${g}" stroke="#33240e" stroke-width="3"/>
    <path d="M84 66 C76 42 60 30 44 32 M116 66 C124 42 140 30 156 32" fill="none" stroke="#4a3a1a" stroke-width="5" stroke-linecap="round"/>
    <circle cx="42" cy="32" r="6" fill="#ffb340"/><circle cx="158" cy="32" r="6" fill="#ffb340"/>
    <circle cx="100" cy="98" r="31" fill="#f2e3c4" stroke="#33240e" stroke-width="3"/>
    ${eye(88, 94, 5, '#8a5a1a')}${eye(112, 94, 5, '#8a5a1a')}
    <path d="M90 116 Q100 124 110 116" stroke="#7a5514" stroke-width="3" fill="none" stroke-linecap="round"/>
    <circle cx="78" cy="108" r="6" fill="#e8a87a" opacity=".6"/><circle cx="122" cy="108" r="6" fill="#e8a87a" opacity=".6"/>
    <path d="M76 146 L124 146 L118 196 L82 196Z" fill="#7a4a5e" stroke="#33240e" stroke-width="2.5"/>
    <path d="M100 156 C108 168 108 178 100 186 C92 178 92 168 100 156Z" fill="#ffb340"/>
    <path d="M68 150 C44 160 36 186 44 206 M132 150 C156 160 164 186 156 206" stroke="#8a6a3a" stroke-width="10" fill="none" stroke-linecap="round"/>`,
  crab: (g) => `<path d="M52 196 L24 226 M66 204 L48 236 M134 204 L152 236 M148 196 L176 226" stroke="#7a2c12" stroke-width="11" stroke-linecap="round"/>
    <ellipse cx="100" cy="162" rx="72" ry="52" fill="${g}" stroke="#38120a" stroke-width="3.5"/>
    <path d="M40 148 Q100 116 160 148 M48 178 Q100 152 152 178" fill="none" stroke="#38120a" stroke-width="3" opacity=".55"/>
    <path d="M62 122 L74 100 L86 120 M96 114 L108 92 L118 116 M126 122 L140 104 L146 128" fill="#a83a14" stroke="#38120a" stroke-width="3"/>
    <circle cx="100" cy="152" r="17" fill="#ffb340" opacity=".9"/><path d="M100 138 C108 150 108 160 100 168 C92 160 92 150 100 138Z" fill="#fff3c4"/>
    <path d="M78 122 L72 92 M122 122 L128 92" stroke="#7a2c12" stroke-width="7" stroke-linecap="round"/>
    <circle cx="71" cy="86" r="13" fill="#f2e3c4" stroke="#38120a" stroke-width="3"/><circle cx="129" cy="86" r="13" fill="#f2e3c4" stroke="#38120a" stroke-width="3"/>
    ${eye(71, 86, 4.5, '#2a1608')}${eye(129, 86, 4.5, '#2a1608')}
    <path d="M38 150 C10 140 2 106 18 84 C30 68 54 70 62 88 L44 96 L58 108 C48 124 46 138 50 152Z" fill="#c65a2e" stroke="#38120a" stroke-width="3.5"/>
    <path d="M162 150 C190 140 198 106 182 84 C170 68 146 70 138 88 L156 96 L142 108 C152 124 154 138 150 152Z" fill="#c65a2e" stroke="#38120a" stroke-width="3.5"/>
    <path d="M84 196 Q100 206 116 196" stroke="#38120a" stroke-width="3.5" fill="none" stroke-linecap="round"/>`,
  minotaur: (g) => `<path d="M100 84 C56 94 44 152 54 212 L70 244 L90 210 L110 244 L130 210 L146 244 L148 212 C158 152 144 94 100 84Z" fill="${g}" stroke="#1f1206" stroke-width="3.5"/>
    <path d="M56 76 C28 70 12 44 20 18 C36 42 54 52 70 54Z M144 76 C172 70 188 44 180 18 C164 42 146 52 130 54Z" fill="#efe6cc" stroke="#1f1206" stroke-width="3"/>
    <circle cx="100" cy="88" r="38" fill="#8a5a2e" stroke="#1f1206" stroke-width="3.5"/>
    <ellipse cx="100" cy="108" rx="24" ry="17" fill="#c89a68" stroke="#1f1206" stroke-width="3"/>
    <circle cx="90" cy="106" r="4.5" fill="#1f1206"/><circle cx="110" cy="106" r="4.5" fill="#1f1206"/>
    <path d="M88 120 Q100 128 112 120" stroke="#1f1206" stroke-width="3.5" fill="none"/>
    <circle cx="100" cy="126" r="9" fill="none" stroke="#e8b34b" stroke-width="4"/>
    ${eye(82, 82, 5, '#ff5a3c')}${eye(118, 82, 5, '#ff5a3c')}
    <path d="M68 70 Q82 60 94 70 M106 70 Q118 60 132 70" stroke="#1f1206" stroke-width="5" fill="none" stroke-linecap="round"/>
    <path d="M62 140 L138 140 L132 200 L68 200Z" fill="#b8862e" stroke="#1f1206" stroke-width="3"/>
    <path d="M62 140 L138 140 L136 158 L64 158Z" fill="#e8b34b"/><circle cx="100" cy="178" r="13" fill="#e4572e" stroke="#ffd97a" stroke-width="3"/>
    <path d="M54 146 C26 156 16 188 28 214 L50 206 C44 184 48 164 60 154Z M146 146 C174 156 184 188 172 214 L150 206 C156 184 152 164 140 154Z" fill="#7a4a22" stroke="#1f1206" stroke-width="3.5"/>
    <path d="M28 214 L16 232 M40 212 L34 234 M172 214 L184 232 M160 212 L166 234" stroke="#efe6cc" stroke-width="6" stroke-linecap="round"/>`,
  serpent: (g) => `<path d="M40 238 C30 196 70 188 104 196 C140 204 168 190 162 158 C156 128 116 126 96 140 C78 152 84 176 104 180" fill="none" stroke="${g}" stroke-width="30" stroke-linecap="round"/>
    <path d="M40 238 C30 196 70 188 104 196 C140 204 168 190 162 158" fill="none" stroke="#ffb340" stroke-width="7" stroke-linecap="round" opacity=".65"/>
    <path d="M96 140 C84 104 92 66 122 44 L158 62 C140 84 132 112 134 142Z" fill="${g}" stroke="#0a2422" stroke-width="3"/>
    <path d="M122 44 C140 26 170 26 186 44 C172 66 146 74 126 64Z" fill="#1d7a6e" stroke="#0a2422" stroke-width="3"/>
    ${eye(158, 46, 5, '#ffd97a')}<path d="M182 54 L198 60 M182 60 L196 70" stroke="#e4572e" stroke-width="4" stroke-linecap="round"/>
    <path d="M168 62 L164 76 L176 66Z" fill="#fff"/>
    <path d="M118 52 C104 34 104 14 118 4 C124 22 128 38 130 52Z M140 40 C134 20 142 4 156 0 C156 18 152 32 148 44Z" fill="#ffb340" stroke="#0a2422" stroke-width="2.5"/>
    <g><rect x="52" y="96" width="34" height="44" rx="7" fill="#173f4a" stroke="#e8b34b" stroke-width="4"/>
    <circle cx="69" cy="118" r="12" fill="#ffb340"/><path d="M69 104 C76 114 76 124 69 132 C62 124 62 114 69 104Z" fill="#fff3c4"/>
    <path d="M58 96 C58 82 80 82 80 96" fill="none" stroke="#e8b34b" stroke-width="4"/></g>
    <path d="M86 140 C60 132 44 112 48 92" fill="none" stroke="#1d7a6e" stroke-width="11" stroke-linecap="round"/>`,
  king: (g) => `<path d="M100 78 C52 90 40 156 50 220 L36 248 L82 236 L100 250 L118 236 L164 248 L150 220 C160 156 148 90 100 78Z" fill="${g}" stroke="#1a0505" stroke-width="3.5"/>
    <path d="M64 52 L72 14 L92 40 L100 6 L108 40 L128 14 L136 52Z" fill="#e8b34b" stroke="#7a5514" stroke-width="3"/>
    <circle cx="72" cy="12" r="6" fill="#ff5a3c"/><circle cx="100" cy="5" r="7" fill="#ffd97a"/><circle cx="128" cy="12" r="6" fill="#ff5a3c"/>
    <circle cx="100" cy="84" r="34" fill="#eec39a" stroke="#1a0505" stroke-width="3"/>
    <path d="M66 78 C66 52 134 52 134 78 L122 64 C108 56 92 56 78 64Z" fill="#3a1414"/>
    ${eye(86, 84, 5, '#ffb340')}${eye(114, 84, 5, '#ffb340')}
    <path d="M74 72 Q86 64 96 72 M104 72 Q114 64 126 72" stroke="#1a0505" stroke-width="4.5" fill="none" stroke-linecap="round"/>
    <path d="M80 108 C88 132 112 132 120 108 L112 142 L100 128 L88 142Z" fill="#d8d8d8" stroke="#1a0505" stroke-width="2.5"/>
    <path d="M88 104 Q100 112 112 104" stroke="#7a2a1a" stroke-width="3.5" fill="none"/>
    <path d="M64 138 L136 138 L130 204 L70 204Z" fill="#5e1a1a" stroke="#e8b34b" stroke-width="3.5"/>
    <circle cx="100" cy="168" r="19" fill="#ffb340" stroke="#ffd97a" stroke-width="3"/>
    <path d="M100 150 C110 164 110 176 100 186 C90 176 90 164 100 150Z" fill="#fff3c4"/>
    <path d="M50 146 C22 158 14 192 28 218 L50 208 C44 186 48 164 60 154Z" fill="#4a1212" stroke="#1a0505" stroke-width="3"/>
    <g><rect x="156" y="86" width="9" height="128" rx="4" fill="#8a5a2e" stroke="#1a0505" stroke-width="2.5"/>
    <rect x="138" y="34" width="46" height="58" rx="9" fill="#2a0d0d" stroke="#e8b34b" stroke-width="4.5"/>
    <circle cx="161" cy="63" r="17" fill="#ffb340"/><path d="M161 44 C171 58 171 70 161 82 C151 70 151 58 161 44Z" fill="#fff3c4"/>
    <path d="M146 34 C146 18 176 18 176 34" fill="none" stroke="#e8b34b" stroke-width="4.5"/></g>
    <path d="M150 146 C168 138 178 120 176 100 L156 106 C156 124 150 136 140 142Z" fill="#4a1212" stroke="#1a0505" stroke-width="3"/>`,
};

const PALETTES = {
  imp: ['#e8975a', '#a83a14'], bat: ['#7a63b8', '#33245e'], hound: ['#c65a2e', '#5e2410'],
  archer: ['#4a6e58', '#22392c'], witch: ['#4a2a72', '#1d0f38'], golem: ['#5d94a8', '#24424f'],
  knight: ['#6e8fa3', '#2c4252'], wraith: ['#a892d8', '#4a3878'], moth: ['#c8a86a', '#6e5226'],
  crab: ['#e07a3e', '#8a3414'], minotaur: ['#a8703a', '#4a2c10'],
  serpent: ['#2e9a86', '#0f4a42'], king: ['#7a2222', '#2a0808'],
};

export function enemyArt(kind) {
  const [a, b] = PALETTES[kind] || PALETTES.imp;
  const id = `e-${kind}`;
  return `<svg viewBox="0 0 200 252" class="figure" aria-hidden="true"><defs>${G(id, [[0, a], [1, b]])}${RG(`${id}g`, [[0, '#ffd97a'], [1, '#e4572e']])}</defs>
  <ellipse cx="100" cy="242" rx="62" ry="9" fill="#000" opacity=".45"/>${BODIES[kind](`url(#${id})`)}</svg>`;
}

// ---- card illustrations: a small painted scene per card, in a gold-rimmed window ----
const CARD_SCENES = {
  sword: '<path d="M60 8 L68 62 L60 74 L52 62Z" fill="#d8ecf6"/><rect x="38" y="70" width="44" height="8" rx="3" fill="#e8b34b"/><rect x="56" y="78" width="8" height="18" fill="#5a3a16"/><path d="M20 30 L38 44 M100 26 L84 42" stroke="#ffd97a" stroke-width="4" stroke-linecap="round"/>',
  shield: '<path d="M60 8 L96 20 L92 62 C84 84 70 94 60 98 C50 94 36 84 28 62 L24 20Z" fill="#1d6f6a" stroke="#e8b34b" stroke-width="5"/><path d="M60 30 C70 46 70 60 60 72 C50 60 50 46 60 30Z" fill="#ffb340"/>',
  bell: '<path d="M60 14 C84 14 92 40 92 64 L100 80 L20 80 L28 64 C28 40 36 14 60 14Z" fill="#e8b34b" stroke="#7a5514" stroke-width="4"/><circle cx="60" cy="90" r="9" fill="#9a6a1f"/><path d="M14 34 Q6 56 14 76 M106 34 Q114 56 106 76" stroke="#ffd97a" stroke-width="4" fill="none"/>',
  fangs: '<path d="M34 14 L48 14 L42 74Z M72 14 L86 14 L78 74Z" fill="#f4ecd8" stroke="#8a7a5a" stroke-width="3"/><path d="M20 88 Q60 74 100 88" stroke="#e4572e" stroke-width="6" fill="none"/>',
  ember: '<circle cx="60" cy="56" r="26" fill="#e4572e"/><path d="M60 22 C76 44 76 64 60 80 C44 64 44 44 60 22Z" fill="#ffb340"/><path d="M60 42 C68 54 68 64 60 72 C52 64 52 54 60 42Z" fill="#fff3c4"/><circle cx="30" cy="30" r="4" fill="#ffb340"/><circle cx="92" cy="24" r="3" fill="#ffd97a"/><circle cx="98" cy="70" r="4" fill="#e4572e"/>',
  smoke: '<circle cx="42" cy="66" r="22" fill="#9ab8c0" opacity=".8"/><circle cx="68" cy="52" r="26" fill="#c8dde4" opacity=".85"/><circle cx="88" cy="70" r="18" fill="#7a9aa6" opacity=".8"/><path d="M24 34 Q60 18 96 34" stroke="#ffd97a" stroke-width="4" fill="none" stroke-dasharray="2 8" stroke-linecap="round"/>',
  gate: '<rect x="24" y="12" width="72" height="84" fill="#3d5a6b" stroke="#e8b34b" stroke-width="4"/><path d="M38 12 L38 96 M60 12 L60 96 M82 12 L82 96 M24 38 L96 38 M24 68 L96 68" stroke="#16262f" stroke-width="6"/>',
  pommel: '<circle cx="60" cy="34" r="20" fill="#e8b34b" stroke="#7a5514" stroke-width="4"/><circle cx="60" cy="34" r="9" fill="#e4572e"/><rect x="54" y="52" width="12" height="40" rx="5" fill="#5a3a16"/><path d="M22 24 L38 36 M98 24 L82 36" stroke="#ffd97a" stroke-width="4" stroke-linecap="round"/>',
  cleave: '<path d="M14 84 C40 30 80 14 108 20 C84 34 52 62 34 94Z" fill="#d8ecf6"/><path d="M14 84 C44 44 78 26 102 26" stroke="#7ae8ff" stroke-width="4" fill="none"/>',
  kindle: '<path d="M34 88 L86 60 M34 60 L86 88" stroke="#8a5a2e" stroke-width="10" stroke-linecap="round"/><path d="M60 14 C74 34 74 50 60 62 C46 50 46 34 60 14Z" fill="#ffb340"/><path d="M60 34 C66 44 66 52 60 58 C54 52 54 44 60 34Z" fill="#fff3c4"/>',
  breath: '<path d="M18 40 Q52 22 78 40 Q96 52 82 66 Q70 76 62 64 M14 66 Q44 52 70 66" stroke="#a8e6d8" stroke-width="7" fill="none" stroke-linecap="round"/><circle cx="96" cy="30" r="5" fill="#a8e6d8"/>',
  shatter: '<path d="M60 10 L78 44 L108 40 L84 62 L96 94 L60 74 L24 94 L36 62 L12 40 L42 44Z" fill="#9b7ede" stroke="#e8ddff" stroke-width="3"/><path d="M60 10 L60 74 M24 94 L84 62" stroke="#2a1a4a" stroke-width="3"/>',
  lance: '<path d="M18 92 L88 22" stroke="#8a5a2e" stroke-width="8" stroke-linecap="round"/><path d="M84 12 L106 8 L100 32 L82 30Z" fill="#d8ecf6"/><circle cx="34" cy="30" r="13" fill="#f2ecd8"/><circle cx="40" cy="26" r="11" fill="#123a4a"/>',
  wick: '<rect x="38" y="44" width="44" height="52" rx="8" fill="#173f4a" stroke="#e8b34b" stroke-width="4"/><path d="M60 18 C72 34 72 46 60 56 C48 46 48 34 60 18Z" fill="#ffb340"/><path d="M60 56 L60 88" stroke="#fff3c4" stroke-width="4"/>',
  hymn: '<circle cx="42" cy="76" r="13" fill="#ffd97a"/><rect x="52" y="22" width="7" height="54" fill="#ffd97a"/><path d="M52 22 Q84 14 92 34 Q74 30 59 40Z" fill="#e8b34b"/><circle cx="84" cy="84" r="10" fill="#a8e6d8"/><rect x="92" y="40" width="6" height="44" fill="#a8e6d8"/>',
  ward: '<path d="M60 8 L96 20 L92 62 C84 84 70 94 60 98 C50 94 36 84 28 62 L24 20Z" fill="#7a2222" stroke="#ffb340" stroke-width="5"/><path d="M60 26 C74 46 74 62 60 76 C46 62 46 46 60 26Z" fill="#ffb340"/><path d="M60 46 C66 56 66 64 60 70 C54 64 54 56 60 46Z" fill="#fff3c4"/>',
  whirl: '<path d="M60 16 A38 38 0 1 1 24 66" fill="none" stroke="#ffb340" stroke-width="9" stroke-linecap="round"/><path d="M14 52 L26 74 L40 56Z" fill="#ffb340"/><circle cx="60" cy="56" r="14" fill="#e4572e"/><path d="M60 44 C67 53 67 60 60 67 C53 60 53 53 60 44Z" fill="#fff3c4"/>',
  hex: '<circle cx="60" cy="54" r="34" fill="#2a1a4a" stroke="#9b7ede" stroke-width="4"/><path d="M60 28 L72 66 L40 44 L80 44 L48 66Z" fill="none" stroke="#c8a8ff" stroke-width="4"/><circle cx="60" cy="54" r="6" fill="#c8ff7a"/>',
  tide: '<path d="M8 66 Q30 44 52 66 Q74 88 96 66 L112 66 L112 100 L8 100Z" fill="#1d7a8a"/><path d="M8 48 Q30 28 52 48 Q74 68 96 48" fill="none" stroke="#7ae8ff" stroke-width="7" stroke-linecap="round"/><circle cx="88" cy="24" r="11" fill="#f2ecd8"/>',
  pyre: '<path d="M28 92 L92 92 L82 70 L38 70Z" fill="#5a3a16"/><path d="M60 8 C86 40 86 64 60 78 C34 64 34 40 60 8Z" fill="#e4572e"/><path d="M60 34 C74 52 74 66 60 76 C46 66 46 52 60 34Z" fill="#ffb340"/><path d="M60 54 C66 63 66 70 60 76 C54 70 54 63 60 54Z" fill="#fff3c4"/>',
  toll: '<path d="M60 8 C88 8 96 38 96 62 L106 82 L14 82 L24 62 C24 38 32 8 60 8Z" fill="#8a2a1a" stroke="#ffb340" stroke-width="4"/><circle cx="60" cy="92" r="9" fill="#e8b34b"/><path d="M60 30 L60 66 M42 48 L78 48" stroke="#ffd97a" stroke-width="5"/>',
  phoenix: '<path d="M60 96 C50 70 54 48 60 34 C66 48 70 70 60 96Z" fill="#ffb340"/><path d="M58 62 C34 58 16 38 14 14 C36 26 52 40 58 54Z M62 62 C86 58 104 38 106 14 C84 26 68 40 62 54Z" fill="#e4572e"/><circle cx="60" cy="30" r="10" fill="#ffd97a"/><path d="M68 28 L82 32 L68 38Z" fill="#e8b34b"/>',
  stones: '<path d="M16 92 L44 52 L74 92Z" fill="#5d7d8f"/><path d="M52 92 L84 40 L112 92Z" fill="#7a9aae"/><circle cx="36" cy="30" r="12" fill="#8fa8b8"/><circle cx="78" cy="18" r="9" fill="#a8c0d0"/><path d="M30 44 L38 56 M72 30 L80 42" stroke="#ffd97a" stroke-width="4" stroke-linecap="round"/>',
  sanctuary: '<path d="M22 96 L22 48 Q60 12 98 48 L98 96Z" fill="#f2ecd8" stroke="#e8b34b" stroke-width="4"/><path d="M46 96 L46 58 Q60 44 74 58 L74 96Z" fill="#1d6f6a"/><circle cx="60" cy="36" r="9" fill="#ffb340"/>',
  star: '<path d="M60 6 L72 42 L110 42 L80 64 L92 100 L60 78 L28 100 L40 64 L10 42 L48 42Z" fill="#ffd97a" stroke="#e8b34b" stroke-width="3"/><circle cx="60" cy="56" r="11" fill="#fff3c4"/>',
  veil: '<path d="M56 52 C30 26 12 26 6 8 C26 16 30 6 30 0 C44 16 54 30 56 42Z M64 52 C90 26 108 26 114 8 C94 16 90 6 90 0 C76 16 66 30 64 42Z" fill="#e8d8b0" stroke="#8a6a2e" stroke-width="3"/><circle cx="30" cy="30" r="7" fill="#b8862e"/><circle cx="90" cy="30" r="7" fill="#b8862e"/><ellipse cx="60" cy="68" rx="17" ry="30" fill="#7a4a5e" stroke="#e8b34b" stroke-width="3"/><path d="M60 52 C67 62 67 70 60 77 C53 70 53 62 60 52Z" fill="#ffb340"/>',
  lash: '<path d="M22 96 C30 56 58 30 98 18" fill="none" stroke="#e4572e" stroke-width="8" stroke-linecap="round"/><path d="M30 100 C42 64 68 42 102 34" fill="none" stroke="#ffb340" stroke-width="6" stroke-linecap="round"/><path d="M98 18 L108 8 M102 34 L114 28" stroke="#ffd97a" stroke-width="5" stroke-linecap="round"/><rect x="14" y="88" width="20" height="10" rx="4" fill="#5a3a16" transform="rotate(-38 24 93)"/><circle cx="70" cy="70" r="4" fill="#ffb340"/><circle cx="48" cy="84" r="3" fill="#e4572e"/>',
  oil: '<path d="M46 34 L74 34 L80 92 Q60 100 40 92Z" fill="#b8862e" stroke="#7a5514" stroke-width="4"/><rect x="52" y="18" width="16" height="16" rx="3" fill="#5a3a16"/><path d="M60 44 C70 58 70 70 60 79 C50 70 50 58 60 44Z" fill="#ffb340"/><path d="M60 60 C65 67 65 72 60 76 C55 72 55 67 60 60Z" fill="#fff3c4"/><circle cx="30" cy="40" r="4" fill="#ffd97a"/><circle cx="92" cy="56" r="3" fill="#ffb340"/>',
  gravetoll: '<path d="M60 10 C86 10 94 36 94 58 L102 76 L18 76 L26 58 C26 36 34 10 60 10Z" fill="#4a5a66" stroke="#c8dbe8" stroke-width="4"/><circle cx="60" cy="86" r="8" fill="#8fa8b8"/><path d="M48 30 L60 48 L52 62 M72 26 L64 44" stroke="#141e26" stroke-width="4" fill="none"/><path d="M12 40 Q6 58 12 72 M108 40 Q114 58 108 72" stroke="#9b7ede" stroke-width="4" fill="none"/>',
  dawn: '<circle cx="60" cy="66" r="24" fill="#ffb340"/><path d="M60 22 L60 34 M26 36 L34 44 M94 36 L86 44 M14 66 L26 66 M94 66 L106 66" stroke="#ffd97a" stroke-width="6" stroke-linecap="round"/><path d="M6 96 Q34 82 60 96 Q86 110 114 96 L114 106 L6 106Z" fill="#1d6f6a"/><path d="M34 84 L40 72 L46 84 M56 88 L62 74 L68 88 M78 84 L84 72 L90 84" fill="#0d3542"/>',
};

export function cardArt(kind) {
  return `<svg viewBox="0 0 120 106" class="card-art-svg" aria-hidden="true">
  <rect width="120" height="106" fill="#0e2e3a"/><circle cx="60" cy="52" r="42" fill="#17495a"/>
  <circle cx="60" cy="52" r="42" fill="none" stroke="#e8b34b" stroke-width="1.5" opacity=".5"/>
  ${CARD_SCENES[kind] || CARD_SCENES.sword}</svg>`;
}

// ---- small icons (intents, map nodes, relics, potions, resources) ----
const ICONS = {
  sword: '<path d="M14 2 L17 11 L14 14 L11 11Z" fill="currentColor"/><rect x="7" y="14" width="14" height="3" rx="1.5" fill="currentColor"/><rect x="12.5" y="17" width="3" height="6" fill="currentColor"/>',
  swords: '<path d="M5 3 L15 15 M23 3 L13 15" stroke="currentColor" stroke-width="3.4" stroke-linecap="round"/><path d="M4 18 L9 23 M24 18 L19 23" stroke="currentColor" stroke-width="3.4" stroke-linecap="round"/>',
  shield: '<path d="M14 2 L24 6 L22 16 C20 22 16 25 14 26 C12 25 8 22 6 16 L4 6Z" fill="currentColor"/>',
  buff: '<path d="M14 3 L24 16 L17 16 L17 25 L11 25 L11 16 L4 16Z" fill="currentColor"/>',
  debuff: '<path d="M14 25 L4 12 L11 12 L11 3 L17 3 L17 12 L24 12Z" fill="currentColor"/>',
  flame: '<path d="M14 2 C20 10 21 16 14 22 C7 16 8 10 14 2Z" fill="currentColor"/><path d="M14 12 C17 16 17 19 14 22 C11 19 11 16 14 12Z" fill="#fff3c4"/>',
  skull: '<circle cx="14" cy="12" r="9" fill="currentColor"/><rect x="9" y="18" width="10" height="6" rx="2" fill="currentColor"/><circle cx="10.5" cy="12" r="2.6" fill="#14100a"/><circle cx="17.5" cy="12" r="2.6" fill="#14100a"/>',
  moon: '<path d="M20 3 A11 11 0 1 0 25 19 A13 13 0 0 1 20 3Z" fill="currentColor"/>',
  camp: '<path d="M14 4 L26 24 L2 24Z" fill="currentColor"/><path d="M14 13 L20 24 L8 24Z" fill="#14100a" opacity=".55"/>',
  coin: '<circle cx="14" cy="14" r="11" fill="currentColor"/><circle cx="14" cy="14" r="7" fill="none" stroke="#7a5514" stroke-width="2.4"/>',
  chest: '<rect x="3" y="11" width="22" height="13" rx="2" fill="currentColor"/><path d="M3 11 Q14 2 25 11Z" fill="currentColor"/><rect x="11.5" y="12" width="5" height="7" fill="#14100a"/>',
  crown: '<path d="M3 22 L5 8 L11 15 L14 5 L17 15 L23 8 L25 22Z" fill="currentColor"/><rect x="3" y="22" width="22" height="3.4" fill="currentColor"/>',
  heart: '<path d="M14 25 C4 17 3 9 8 5 C11 3 14 5 14 8 C14 5 17 3 20 5 C25 9 24 17 14 25Z" fill="currentColor"/>',
  anchor: '<circle cx="14" cy="5" r="3.4" fill="none" stroke="currentColor" stroke-width="2.6"/><path d="M14 8 L14 24 M5 15 C5 21 9 24 14 24 C19 24 23 21 23 15 M5 15 L2 19 M5 15 L9 17 M23 15 L26 19 M23 15 L19 17" stroke="currentColor" stroke-width="2.8" fill="none" stroke-linecap="round"/>',
  quill: '<path d="M24 3 C14 5 6 13 4 24 L7 25 C8 18 12 12 18 9 C13 14 9 20 7 25 L10 26 C13 15 19 8 24 3Z" fill="currentColor"/>',
  kettle: '<path d="M7 12 L21 12 L23 24 L5 24Z" fill="currentColor"/><path d="M9 12 C9 5 19 5 19 12" fill="none" stroke="currentColor" stroke-width="2.8"/><path d="M21 15 L26 11" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>',
  chalice: '<path d="M6 3 L22 3 C22 12 18 16 14 16 C10 16 6 12 6 3Z" fill="currentColor"/><rect x="12.5" y="16" width="3" height="6" fill="currentColor"/><rect x="7" y="22" width="14" height="3" rx="1.5" fill="currentColor"/>',
  lens: '<circle cx="12" cy="12" r="8" fill="none" stroke="currentColor" stroke-width="3.2"/><path d="M18 18 L25 25" stroke="currentColor" stroke-width="3.6" stroke-linecap="round"/>',
  purse: '<path d="M9 8 L19 8 L23 24 Q14 28 5 24Z" fill="currentColor"/><rect x="8" y="4" width="12" height="5" rx="2" fill="currentColor"/>',
  bell: '<path d="M14 4 C20 4 22 10 22 16 L24 21 L4 21 L6 16 C6 10 8 4 14 4Z" fill="currentColor"/><circle cx="14" cy="24" r="2.6" fill="currentColor"/>',
  boots: '<path d="M7 3 L13 3 L13 16 L21 20 L21 25 L6 25 L6 20 L7 16Z" fill="currentColor"/>',
  tonic: '<path d="M11 3 L17 3 L17 9 L21 15 L21 25 L7 25 L7 15 L11 9Z" fill="currentColor"/>',
  spark: '<path d="M16 2 L6 16 L12 16 L10 26 L22 11 L16 11Z" fill="currentColor"/>',
  flask: '<circle cx="14" cy="18" r="8" fill="currentColor"/><rect x="11.5" y="3" width="5" height="8" fill="currentColor"/>',
  stone: '<path d="M6 22 L4 12 L12 4 L22 7 L25 17 L18 24Z" fill="currentColor"/>',
  deck: '<rect x="5" y="4" width="15" height="21" rx="2.5" fill="currentColor" transform="rotate(-8 12 14)"/><rect x="10" y="4" width="15" height="21" rx="2.5" fill="currentColor" opacity=".65" transform="rotate(7 17 14)"/>',
  energy: '<circle cx="14" cy="14" r="11" fill="currentColor"/><path d="M15 6 L9 15 L13 15 L12 22 L19 12 L15 12Z" fill="#14100a"/>',
  potion: '<path d="M11 3 L17 3 L17 9 L21 15 L21 25 L7 25 L7 15 L11 9Z" fill="currentColor"/>',
};

export function icon(name, size = 20) {
  return `<svg viewBox="0 0 28 28" width="${size}" height="${size}" class="icon" aria-hidden="true">${ICONS[name] || ICONS.coin}</svg>`;
}

// ---- the hall: arched windows, pillars, torches, banners, a tiled floor ----
export function sceneBg(boss = false) {
  const glow = boss ? '#ff8a5a' : '#ffd97a';
  const sky = boss ? ['#2a0d12', '#571f1f'] : ['#0a2e3a', '#175263'];
  const torch = (x) => `<g><rect x="${x - 3}" y="300" width="6" height="46" fill="#5a3a16"/>
    <path d="M${x} 262 C${x + 13} 282 ${x + 12} 296 ${x} 306 C${x - 12} 296 ${x - 13} 282 ${x} 262Z" fill="#ffb340"/>
    <path d="M${x} 280 C${x + 7} 292 ${x + 6} 300 ${x} 305 C${x - 6} 300 ${x - 7} 292 ${x} 280Z" fill="#fff3c4"/>
    <circle cx="${x}" cy="290" r="52" fill="${glow}" opacity=".14"/></g>`;
  const arch = (x, w) => `<g><path d="M${x} 430 L${x} 170 Q${x + w / 2} 70 ${x + w} 170 L${x + w} 430Z" fill="url(#sky)" stroke="#e8b34b" stroke-width="3" opacity=".95"/>
    <path d="M${x + w / 2} 96 L${x + w / 2} 430 M${x} 250 L${x + w} 250" stroke="#0a222c" stroke-width="7"/></g>`;
  const banner = (x, c) => `<g><rect x="${x - 4}" y="66" width="64" height="7" rx="3" fill="#8a5a2e"/>
    <path d="M${x} 73 L${x + 56} 73 L${x + 56} 196 L${x + 28} 172 L${x} 196Z" fill="${c}" stroke="#e8b34b" stroke-width="2.5"/>
    <path d="M${x + 28} 96 C${x + 40} 114 ${x + 40} 128 ${x + 28} 140 C${x + 16} 128 ${x + 16} 114 ${x + 28} 96Z" fill="#ffb340"/></g>`;
  let tiles = '';
  for (let i = 0; i < 9; i++) tiles += `<path d="M${i * 160 - 80} 720 L${430 + i * 52} 448" stroke="#0a222c" stroke-width="4" opacity=".7"/>`;
  for (let i = 0; i < 4; i++) tiles += `<path d="M0 ${486 + i * 62} L1280 ${486 + i * 62}" stroke="#0a222c" stroke-width="4" opacity=".7"/>`;
  let stars = '';
  for (let i = 0; i < 46; i++) stars += `<circle cx="${(i * 271) % 1280}" cy="${(i * 97) % 300 + 30}" r="${1 + (i % 3)}" fill="#fff" opacity="${.25 + (i % 4) * .16}"/>`;
  return `<svg viewBox="0 0 1280 720" preserveAspectRatio="xMidYMid slice" class="scene-bg" aria-hidden="true"><defs>
  ${G('sky', [[0, sky[1]], [1, sky[0]]])}${G('wall', [[0, '#14404c'], [.6, '#0d2f3a'], [1, '#08222b']])}
  ${G('floor', [[0, '#1a4a52'], [1, '#0a2a30']])}${RG('moon', [[0, '#fff8e0'], [.7, '#f2e3b0'], [1, '#e8c97a']])}</defs>
  <rect width="1280" height="720" fill="url(#wall)"/>${stars}
  ${arch(120, 170)}${arch(990, 170)}${arch(430, 420)}
  <circle cx="640" cy="190" r="86" fill="${glow}" opacity=".16"/><circle cx="640" cy="190" r="56" fill="url(#moon)"/>
  <circle cx="618" cy="172" r="10" fill="#e0c88f" opacity=".7"/><circle cx="662" cy="208" r="7" fill="#e0c88f" opacity=".7"/>
  ${banner(330, '#7a2222')}${banner(894, '#14524e')}
  ${[70, 360, 884, 1174].map((x) => `<g><rect x="${x}" y="120" width="36" height="330" fill="#175263" stroke="#08222b" stroke-width="3"/>
    <rect x="${x - 7}" y="104" width="50" height="22" rx="4" fill="#e8b34b"/><rect x="${x - 7}" y="442" width="50" height="22" rx="4" fill="#b8862e"/>
    <path d="M${x + 9} 140 L${x + 9} 430 M${x + 27} 140 L${x + 27} 430" stroke="#0d3542" stroke-width="5"/></g>`).join('')}
  ${torch(205)}${torch(1075)}
  <path d="M0 448 L1280 448 L1280 720 L0 720Z" fill="url(#floor)"/>${tiles}
  <ellipse cx="640" cy="560" rx="430" ry="92" fill="${glow}" opacity=".08"/>
  <ellipse cx="640" cy="560" rx="300" ry="60" fill="none" stroke="#e8b34b" stroke-width="3" opacity=".35"/>
  <ellipse cx="640" cy="560" rx="200" ry="40" fill="none" stroke="#e8b34b" stroke-width="2" opacity=".25"/>
  </svg>`;
}
