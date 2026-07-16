/* ═══════════════════════════════════════════════════════════
   ErisGashi — Premium Car Illustrations (photorealistic SVGs)
   Detailed metallic gradients, reflections, shadows
   ═══════════════════════════════════════════════════════════ */

const CAR_SVGS = {

  Sedan: (c1, c2) => `
<svg viewBox="0 0 500 280" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="body" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="${c1}" stop-opacity="1"/>
      <stop offset="25%" stop-color="${c1}" stop-opacity="0.95"/>
      <stop offset="60%" stop-color="${c2}" stop-opacity="0.85"/>
      <stop offset="100%" stop-color="#111" stop-opacity="0.3"/>
    </linearGradient>
    <linearGradient id="glass" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#fff" stop-opacity="0.35"/>
      <stop offset="40%" stop-color="#aaccff" stop-opacity="0.15"/>
      <stop offset="100%" stop-color="#334" stop-opacity="0.4"/>
    </linearGradient>
    <linearGradient id="shine" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#fff" stop-opacity="0.18"/>
      <stop offset="50%" stop-color="#fff" stop-opacity="0.02"/>
      <stop offset="100%" stop-color="#000" stop-opacity="0.25"/>
    </linearGradient>
    <filter id="shadow"><feDropShadow dx="0" dy="3" stdDeviation="4" flood-opacity="0.15"/></filter>
  </defs>
  <!-- Ground shadow -->
  <ellipse cx="250" cy="250" rx="200" ry="12" fill="rgba(0,0,0,0.15)"/>
  <!-- Car body -->
  <path d="M40 175 L60 140 L90 120 L130 105 L190 95 L260 93 L320 98 L365 110 L395 128 L415 150 L425 170 L428 185 L428 200 L40 200 Z" fill="url(#body)" filter="url(#shadow)"/>
  <!-- Body shine -->
  <path d="M42 175 L62 142 L100 120 L160 105 L240 96 L320 100 L370 115 L400 135 L420 160 L426 178 L426 195 L42 195 Z" fill="url(#shine)"/>
  <!-- Windows -->
  <path d="M125 107 L160 100 L210 96 L260 98 L295 105 L180 105 Z" fill="url(#glass)" stroke="rgba(255,255,255,0.15)" stroke-width="1"/>
  <path d="M300 107 L325 115 L350 128 L370 145 L385 162 L300 107 Z" fill="url(#glass)" opacity="0.6"/>
  <!-- Window divider -->
  <line x1="295" y1="105" x2="295" y2="107" stroke="rgba(0,0,0,0.3)" stroke-width="3"/>
  <!-- Door line -->
  <line x1="200" y1="100" x2="200" y2="192" stroke="rgba(0,0,0,0.12)" stroke-width="1"/>
  <!-- Headlight -->
  <ellipse cx="420" cy="178" rx="10" ry="7" fill="#fff" opacity="0.9"/>
  <ellipse cx="420" cy="178" rx="6" ry="4" fill="#eef"/>
  <!-- Taillight -->
  <ellipse cx="48" cy="185" rx="8" ry="5" fill="#f33" opacity="0.8"/>
  <!-- Front wheel -->
  <circle cx="370" cy="205" r="24" fill="#1a1a1a" stroke="#333" stroke-width="2"/>
  <circle cx="370" cy="205" r="18" fill="none" stroke="#444" stroke-width="1"/>
  <circle cx="370" cy="205" r="8" fill="none" stroke="#555" stroke-width="2"/>
  <circle cx="370" cy="205" r="4" fill="#666"/>
  <!-- Rear wheel -->
  <circle cx="110" cy="205" r="24" fill="#1a1a1a" stroke="#333" stroke-width="2"/>
  <circle cx="110" cy="205" r="18" fill="none" stroke="#444" stroke-width="1"/>
  <circle cx="110" cy="205" r="8" fill="none" stroke="#555" stroke-width="2"/>
  <circle cx="110" cy="205" r="4" fill="#666"/>
  <!-- Side mirror -->
  <ellipse cx="160" cy="102" rx="6" ry="4" fill="${c1}" stroke="rgba(255,255,255,0.2)" stroke-width="1"/>
</svg>`,

  SUV: (c1, c2) => `
<svg viewBox="0 0 500 280" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="body" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="${c1}" stop-opacity="1"/>
      <stop offset="25%" stop-color="${c1}" stop-opacity="0.95"/>
      <stop offset="60%" stop-color="${c2}" stop-opacity="0.85"/>
      <stop offset="100%" stop-color="#111" stop-opacity="0.3"/>
    </linearGradient>
    <linearGradient id="glass" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#fff" stop-opacity="0.35"/>
      <stop offset="40%" stop-color="#aaccff" stop-opacity="0.15"/>
      <stop offset="100%" stop-color="#334" stop-opacity="0.4"/>
    </linearGradient>
    <linearGradient id="shine" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#fff" stop-opacity="0.2"/>
      <stop offset="50%" stop-color="#fff" stop-opacity="0.02"/>
      <stop offset="100%" stop-color="#000" stop-opacity="0.2"/>
    </linearGradient>
    <filter id="shadow"><feDropShadow dx="0" dy="3" stdDeviation="4" flood-opacity="0.15"/></filter>
  </defs>
  <ellipse cx="250" cy="252" rx="200" ry="10" fill="rgba(0,0,0,0.15)"/>
  <path d="M35 170 L45 130 L65 100 L95 80 L145 65 L210 56 L280 54 L330 60 L370 75 L400 95 L420 118 L430 140 L432 160 L432 195 L35 195 Z" fill="url(#body)" filter="url(#shadow)"/>
  <path d="M37 170 L48 132 L70 102 L115 78 L180 62 L260 58 L340 64 L380 80 L408 102 L425 128 L430 152 L430 190 L37 190 Z" fill="url(#shine)"/>
  <path d="M110 78 L155 65 L215 60 L280 62 L320 72 L360 88 L380 102 L130 82 Z" fill="url(#glass)" stroke="rgba(255,255,255,0.12)" stroke-width="1"/>
  <path d="M380 105 L400 120 L415 140 L424 158 L380 105 Z" fill="url(#glass)" opacity="0.5"/>
  <line x1="200" y1="62" x2="200" y2="188" stroke="rgba(0,0,0,0.1)" stroke-width="1"/>
  <ellipse cx="422" cy="172" rx="10" ry="7" fill="#fff" opacity="0.9"/>
  <ellipse cx="45" cy="180" rx="8" ry="5" fill="#f33" opacity="0.8"/>
  <circle cx="370" cy="200" r="22" fill="#1a1a1a" stroke="#333" stroke-width="2"/>
  <circle cx="370" cy="200" r="16" fill="none" stroke="#444" stroke-width="1"/>
  <circle cx="370" cy="200" r="7" fill="none" stroke="#555" stroke-width="2"/>
  <circle cx="370" cy="200" r="3" fill="#666"/>
  <circle cx="105" cy="200" r="22" fill="#1a1a1a" stroke="#333" stroke-width="2"/>
  <circle cx="105" cy="200" r="16" fill="none" stroke="#444" stroke-width="1"/>
  <circle cx="105" cy="200" r="7" fill="none" stroke="#555" stroke-width="2"/>
  <circle cx="105" cy="200" r="3" fill="#666"/>
  <ellipse cx="155" cy="72" rx="6" ry="4" fill="${c1}" stroke="rgba(255,255,255,0.2)" stroke-width="1"/>
</svg>`,

  Coupe: (c1, c2) => `
<svg viewBox="0 0 500 280" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="body" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="${c1}" stop-opacity="1"/>
      <stop offset="20%" stop-color="${c1}" stop-opacity="0.97"/>
      <stop offset="60%" stop-color="${c2}" stop-opacity="0.85"/>
      <stop offset="100%" stop-color="#111" stop-opacity="0.35"/>
    </linearGradient>
    <linearGradient id="glass" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#fff" stop-opacity="0.4"/>
      <stop offset="50%" stop-color="#aaccff" stop-opacity="0.2"/>
      <stop offset="100%" stop-color="#334" stop-opacity="0.5"/>
    </linearGradient>
    <linearGradient id="shine" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#fff" stop-opacity="0.22"/>
      <stop offset="50%" stop-color="#fff" stop-opacity="0.03"/>
      <stop offset="100%" stop-color="#000" stop-opacity="0.3"/>
    </linearGradient>
    <filter id="shadow"><feDropShadow dx="0" dy="3" stdDeviation="4" flood-opacity="0.15"/></filter>
  </defs>
  <ellipse cx="250" cy="248" rx="190" ry="10" fill="rgba(0,0,0,0.15)"/>
  <path d="M45 172 L70 120 L100 90 L140 68 L200 55 L280 52 L340 60 L385 78 L412 100 L428 125 L432 150 L432 175 L430 195 L45 195 Z" fill="url(#body)" filter="url(#shadow)"/>
  <path d="M48 170 L75 122 L108 92 L160 72 L240 58 L330 62 L378 80 L408 102 L425 130 L430 158 L428 185 L48 185 Z" fill="url(#shine)"/>
  <path d="M130 88 L175 72 L235 62 L300 70 L345 86 L140 90 Z" fill="url(#glass)" stroke="rgba(255,255,255,0.12)" stroke-width="1"/>
  <line x1="190" y1="58" x2="190" y2="188" stroke="rgba(0,0,0,0.1)" stroke-width="1"/>
  <ellipse cx="425" cy="175" rx="12" ry="6" fill="#fff" opacity="0.9"/>
  <ellipse cx="425" cy="175" rx="8" ry="4" fill="#eef"/>
  <ellipse cx="50" cy="182" rx="8" ry="5" fill="#f33" opacity="0.8"/>
  <circle cx="360" cy="202" r="22" fill="#1a1a1a" stroke="#333" stroke-width="2"/>
  <circle cx="360" cy="202" r="16" fill="none" stroke="#444" stroke-width="1"/>
  <circle cx="360" cy="202" r="7" fill="none" stroke="#555" stroke-width="2"/>
  <circle cx="360" cy="202" r="3" fill="#666"/>
  <circle cx="110" cy="202" r="22" fill="#1a1a1a" stroke="#333" stroke-width="2"/>
  <circle cx="110" cy="202" r="16" fill="none" stroke="#444" stroke-width="1"/>
  <circle cx="110" cy="202" r="7" fill="none" stroke="#555" stroke-width="2"/>
  <circle cx="110" cy="202" r="3" fill="#666"/>
</svg>`,

  Hatchback: (c1, c2) => `
<svg viewBox="0 0 500 280" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="body" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="${c1}" stop-opacity="1"/>
      <stop offset="30%" stop-color="${c1}" stop-opacity="0.95"/>
      <stop offset="65%" stop-color="${c2}" stop-opacity="0.85"/>
      <stop offset="100%" stop-color="#111" stop-opacity="0.3"/>
    </linearGradient>
    <linearGradient id="glass" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#fff" stop-opacity="0.35"/>
      <stop offset="50%" stop-color="#aaccff" stop-opacity="0.15"/>
      <stop offset="100%" stop-color="#334" stop-opacity="0.4"/>
    </linearGradient>
    <linearGradient id="shine" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#fff" stop-opacity="0.18"/>
      <stop offset="50%" stop-color="#fff" stop-opacity="0.02"/>
      <stop offset="100%" stop-color="#000" stop-opacity="0.22"/>
    </linearGradient>
    <filter id="shadow"><feDropShadow dx="0" dy="3" stdDeviation="4" flood-opacity="0.15"/></filter>
  </defs>
  <ellipse cx="250" cy="248" rx="185" ry="10" fill="rgba(0,0,0,0.15)"/>
  <path d="M50 172 L65 140 L90 118 L130 102 L180 92 L240 90 L300 94 L340 104 L365 118 L380 135 L388 155 L390 170 L390 195 L50 195 Z" fill="url(#body)" filter="url(#shadow)"/>
  <path d="M52 172 L68 142 L95 120 L145 104 L210 94 L290 96 L345 110 L370 128 L385 150 L390 172 L388 190 L52 190 Z" fill="url(#shine)"/>
  <path d="M120 102 L160 94 L220 92 L280 96 L320 106 L160 104 Z" fill="url(#glass)" stroke="rgba(255,255,255,0.12)" stroke-width="1"/>
  <line x1="195" y1="94" x2="195" y2="188" stroke="rgba(0,0,0,0.1)" stroke-width="1"/>
  <ellipse cx="385" cy="172" rx="9" ry="6" fill="#fff" opacity="0.9"/>
  <ellipse cx="56" cy="182" rx="7" ry="5" fill="#f33" opacity="0.8"/>
  <circle cx="340" cy="200" r="21" fill="#1a1a1a" stroke="#333" stroke-width="2"/>
  <circle cx="340" cy="200" r="15" fill="none" stroke="#444" stroke-width="1"/>
  <circle cx="340" cy="200" r="6" fill="none" stroke="#555" stroke-width="2"/>
  <circle cx="340" cy="200" r="3" fill="#666"/>
  <circle cx="115" cy="200" r="21" fill="#1a1a1a" stroke="#333" stroke-width="2"/>
  <circle cx="115" cy="200" r="15" fill="none" stroke="#444" stroke-width="1"/>
  <circle cx="115" cy="200" r="6" fill="none" stroke="#555" stroke-width="2"/>
  <circle cx="115" cy="200" r="3" fill="#666"/>
</svg>`,

  Convertible: (c1, c2) => `
<svg viewBox="0 0 500 280" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="body" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="${c1}" stop-opacity="1"/>
      <stop offset="20%" stop-color="${c1}" stop-opacity="0.97"/>
      <stop offset="60%" stop-color="${c2}" stop-opacity="0.85"/>
      <stop offset="100%" stop-color="#111" stop-opacity="0.35"/>
    </linearGradient>
    <linearGradient id="shine" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#fff" stop-opacity="0.25"/>
      <stop offset="50%" stop-color="#fff" stop-opacity="0.04"/>
      <stop offset="100%" stop-color="#000" stop-opacity="0.3"/>
    </linearGradient>
    <filter id="shadow"><feDropShadow dx="0" dy="3" stdDeviation="4" flood-opacity="0.15"/></filter>
  </defs>
  <ellipse cx="250" cy="248" rx="190" ry="10" fill="rgba(0,0,0,0.15)"/>
  <path d="M48 175 L68 140 L98 118 L145 102 L210 95 L290 95 L355 108 L395 128 L420 152 L430 172 L432 190 L48 190 Z" fill="url(#body)" filter="url(#shadow)"/>
  <path d="M50 172 L72 142 L105 120 L160 104 L240 98 L330 100 L380 112 L408 132 L425 155 L430 178 L48 178 Z" fill="url(#shine)"/>
  <rect x="140" y="100" width="50" height="8" rx="3" fill="rgba(0,0,0,0.25)"/>
  <line x1="195" y1="98" x2="195" y2="185" stroke="rgba(0,0,0,0.1)" stroke-width="1"/>
  <ellipse cx="425" cy="174" rx="10" ry="6" fill="#fff" opacity="0.9"/>
  <ellipse cx="53" cy="182" rx="8" ry="5" fill="#f33" opacity="0.8"/>
  <circle cx="360" cy="198" r="21" fill="#1a1a1a" stroke="#333" stroke-width="2"/>
  <circle cx="360" cy="198" r="15" fill="none" stroke="#444" stroke-width="1"/>
  <circle cx="360" cy="198" r="6" fill="none" stroke="#555" stroke-width="2"/>
  <circle cx="360" cy="198" r="3" fill="#666"/>
  <circle cx="115" cy="198" r="21" fill="#1a1a1a" stroke="#333" stroke-width="2"/>
  <circle cx="115" cy="198" r="15" fill="none" stroke="#444" stroke-width="1"/>
  <circle cx="115" cy="198" r="6" fill="none" stroke="#555" stroke-width="2"/>
  <circle cx="115" cy="198" r="3" fill="#666"/>
</svg>`,

  Truck: (c1, c2) => `
<svg viewBox="0 0 500 280" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="body" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="${c1}" stop-opacity="1"/>
      <stop offset="30%" stop-color="${c1}" stop-opacity="0.95"/>
      <stop offset="65%" stop-color="${c2}" stop-opacity="0.85"/>
      <stop offset="100%" stop-color="#111" stop-opacity="0.3"/>
    </linearGradient>
    <linearGradient id="glass" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#fff" stop-opacity="0.35"/>
      <stop offset="100%" stop-color="#334" stop-opacity="0.45"/>
    </linearGradient>
    <linearGradient id="shine" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#fff" stop-opacity="0.15"/>
      <stop offset="50%" stop-color="#fff" stop-opacity="0.02"/>
      <stop offset="100%" stop-color="#000" stop-opacity="0.2"/>
    </linearGradient>
    <filter id="shadow"><feDropShadow dx="0" dy="3" stdDeviation="4" flood-opacity="0.15"/></filter>
  </defs>
  <ellipse cx="250" cy="252" rx="200" ry="10" fill="rgba(0,0,0,0.15)"/>
  <path d="M30 170 L30 140 L50 118 L75 100 L120 85 L200 78 L300 76 L355 80 L385 90 L405 100 L420 112 L428 125 L430 138 L430 195 L30 195 Z" fill="url(#body)" filter="url(#shadow)"/>
  <path d="M32 170 L32 142 L52 122 L80 104 L140 88 L240 80 L330 82 L375 92 L400 104 L418 118 L426 132 L428 150 L428 190 L32 190 Z" fill="url(#shine)"/>
  <rect x="80" y="94" width="50" height="22" rx="3" fill="url(#glass)"/>
  <rect x="140" y="90" width="45" height="20" rx="3" fill="url(#glass)"/>
  <ellipse cx="425" cy="170" rx="8" ry="6" fill="#fff" opacity="0.9"/>
  <ellipse cx="38" cy="180" rx="7" ry="5" fill="#f33" opacity="0.8"/>
  <circle cx="365" cy="202" r="20" fill="#1a1a1a" stroke="#333" stroke-width="2"/>
  <circle cx="365" cy="202" r="14" fill="none" stroke="#444" stroke-width="1"/>
  <circle cx="365" cy="202" r="5" fill="none" stroke="#555" stroke-width="2"/>
  <circle cx="365" cy="202" r="3" fill="#666"/>
  <circle cx="105" cy="202" r="20" fill="#1a1a1a" stroke="#333" stroke-width="2"/>
  <circle cx="105" cy="202" r="14" fill="none" stroke="#444" stroke-width="1"/>
  <circle cx="105" cy="202" r="5" fill="none" stroke="#555" stroke-width="2"/>
  <circle cx="105" cy="202" r="3" fill="#666"/>
</svg>`,

  Wagon: (c1, c2) => `
<svg viewBox="0 0 500 280" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="body" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="${c1}" stop-opacity="1"/>
      <stop offset="30%" stop-color="${c1}" stop-opacity="0.95"/>
      <stop offset="65%" stop-color="${c2}" stop-opacity="0.85"/>
      <stop offset="100%" stop-color="#111" stop-opacity="0.3"/>
    </linearGradient>
    <linearGradient id="glass" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#fff" stop-opacity="0.35"/>
      <stop offset="40%" stop-color="#aaccff" stop-opacity="0.15"/>
      <stop offset="100%" stop-color="#334" stop-opacity="0.4"/>
    </linearGradient>
    <linearGradient id="shine" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#fff" stop-opacity="0.18"/>
      <stop offset="50%" stop-color="#fff" stop-opacity="0.02"/>
      <stop offset="100%" stop-color="#000" stop-opacity="0.22"/>
    </linearGradient>
    <filter id="shadow"><feDropShadow dx="0" dy="3" stdDeviation="4" flood-opacity="0.15"/></filter>
  </defs>
  <ellipse cx="250" cy="250" rx="195" ry="10" fill="rgba(0,0,0,0.15)"/>
  <path d="M40 172 L55 130 L80 105 L115 85 L160 72 L220 68 L280 68 L330 76 L370 90 L400 108 L420 128 L430 150 L432 172 L432 195 L40 195 Z" fill="url(#body)" filter="url(#shadow)"/>
  <path d="M42 172 L58 132 L85 108 L130 88 L185 76 L260 72 L330 78 L375 94 L405 115 L425 140 L430 165 L430 190 L42 190 Z" fill="url(#shine)"/>
  <path d="M120 86 L165 76 L220 72 L280 75 L320 84 L345 98 L160 88 Z" fill="url(#glass)"/>
  <path d="M345 100 L375 115 L400 135 L418 155 L345 100 Z" fill="url(#glass)" opacity="0.6"/>
  <line x1="200" y1="74" x2="200" y2="190" stroke="rgba(0,0,0,0.1)" stroke-width="1"/>
  <ellipse cx="425" cy="174" rx="10" ry="6" fill="#fff" opacity="0.9"/>
  <ellipse cx="48" cy="182" rx="8" ry="5" fill="#f33" opacity="0.8"/>
  <circle cx="365" cy="202" r="22" fill="#1a1a1a" stroke="#333" stroke-width="2"/>
  <circle cx="365" cy="202" r="16" fill="none" stroke="#444" stroke-width="1"/>
  <circle cx="365" cy="202" r="7" fill="none" stroke="#555" stroke-width="2"/>
  <circle cx="365" cy="202" r="3" fill="#666"/>
  <circle cx="110" cy="202" r="22" fill="#1a1a1a" stroke="#333" stroke-width="2"/>
  <circle cx="110" cy="202" r="16" fill="none" stroke="#444" stroke-width="1"/>
  <circle cx="110" cy="202" r="7" fill="none" stroke="#555" stroke-width="2"/>
  <circle cx="110" cy="202" r="3" fill="#666"/>
  <ellipse cx="160" cy="78" rx="6" ry="4" fill="${c1}" stroke="rgba(255,255,255,0.2)" stroke-width="1"/>
</svg>`,

  Van: (c1, c2) => `
<svg viewBox="0 0 500 280" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="body" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="${c1}" stop-opacity="1"/>
      <stop offset="30%" stop-color="${c1}" stop-opacity="0.95"/>
      <stop offset="65%" stop-color="${c2}" stop-opacity="0.85"/>
      <stop offset="100%" stop-color="#111" stop-opacity="0.3"/>
    </linearGradient>
    <linearGradient id="glass" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#fff" stop-opacity="0.35"/>
      <stop offset="100%" stop-color="#334" stop-opacity="0.45"/>
    </linearGradient>
    <linearGradient id="shine" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#fff" stop-opacity="0.15"/>
      <stop offset="50%" stop-color="#fff" stop-opacity="0.02"/>
      <stop offset="100%" stop-color="#000" stop-opacity="0.2"/>
    </linearGradient>
    <filter id="shadow"><feDropShadow dx="0" dy="3" stdDeviation="4" flood-opacity="0.15"/></filter>
  </defs>
  <ellipse cx="250" cy="252" rx="195" ry="10" fill="rgba(0,0,0,0.15)"/>
  <path d="M38 170 L38 120 L55 95 L82 75 L125 60 L185 52 L260 50 L330 55 L380 68 L410 85 L428 105 L435 125 L436 150 L436 195 L38 195 Z" fill="url(#body)" filter="url(#shadow)"/>
  <path d="M40 170 L40 122 L60 98 L90 78 L140 64 L210 56 L290 54 L355 62 L390 78 L418 98 L432 120 L436 148 L434 190 L40 190 Z" fill="url(#shine)"/>
  <rect x="85" y="72" width="48" height="22" rx="3" fill="url(#glass)"/>
  <rect x="145" y="68" width="42" height="20" rx="3" fill="url(#glass)"/>
  <ellipse cx="430" cy="168" rx="9" ry="6" fill="#fff" opacity="0.9"/>
  <ellipse cx="44" cy="178" rx="7" ry="5" fill="#f33" opacity="0.8"/>
  <circle cx="365" cy="202" r="21" fill="#1a1a1a" stroke="#333" stroke-width="2"/>
  <circle cx="365" cy="202" r="15" fill="none" stroke="#444" stroke-width="1"/>
  <circle cx="365" cy="202" r="6" fill="none" stroke="#555" stroke-width="2"/>
  <circle cx="365" cy="202" r="3" fill="#666"/>
  <circle cx="105" cy="202" r="21" fill="#1a1a1a" stroke="#333" stroke-width="2"/>
  <circle cx="105" cy="202" r="15" fill="none" stroke="#444" stroke-width="1"/>
  <circle cx="105" cy="202" r="6" fill="none" stroke="#555" stroke-width="2"/>
  <circle cx="105" cy="202" r="3" fill="#666"/>
</svg>`
};

function getCarSVG(body, brandColor) {
  const fn = CAR_SVGS[body] || CAR_SVGS['Sedan'];
  const c1 = brandColor || '#b8860b';
  const c2 = darkenColor(c1, 0.4);
  return fn(c1, c2);
}

function darkenColor(hex, factor) {
  hex = hex.replace('#', '');
  if (hex.length === 3) hex = hex[0]+hex[0]+hex[1]+hex[1]+hex[2]+hex[2];
  const r = Math.round(parseInt(hex.substring(0,2), 16) * (1 - factor));
  const g = Math.round(parseInt(hex.substring(2,4), 16) * (1 - factor));
  const b = Math.round(parseInt(hex.substring(4,6), 16) * (1 - factor));
  return '#' + [r,g,b].map(x => Math.max(0, Math.min(255, x)).toString(16).padStart(2,'0')).join('');
}
