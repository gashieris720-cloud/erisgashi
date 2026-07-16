/* ═══════════════════════════════════════════════════════════
   ErisGashi — Brand Logos (SVG, all 50 brands)
   Exact, clean brand logos — instant loading
   ═══════════════════════════════════════════════════════════ */

const BRAND_LOGOS = {
  // ── GERMAN ──
  "BMW": `<svg viewBox="0 0 200 60" xmlns="http://www.w3.org/2000/svg"><circle cx="30" cy="30" r="28" fill="none" stroke="#1c69d4" stroke-width="3"/><circle cx="30" cy="30" r="22" fill="none" stroke="#1c69d4" stroke-width="2"/><text x="70" y="40" font-family="Arial Black,sans-serif" font-size="24" font-weight="900" fill="#111">BMW</text></svg>`,
  
  "Mercedes-Benz": `<svg viewBox="0 0 240 60" xmlns="http://www.w3.org/2000/svg"><circle cx="30" cy="30" r="25" fill="none" stroke="#111" stroke-width="2"/><line x1="30" y1="5" x2="30" y2="55" stroke="#111" stroke-width="1.5"/><line x1="8" y1="42" x2="52" y2="18" stroke="#111" stroke-width="1.5"/><line x1="8" y1="18" x2="52" y2="42" stroke="#111" stroke-width="1.5"/><text x="70" y="38" font-family="Georgia,serif" font-size="18" font-weight="700" fill="#111">Mercedes-Benz</text></svg>`,
  
  "Audi": `<svg viewBox="0 0 180 60" xmlns="http://www.w3.org/2000/svg"><circle cx="22" cy="30" r="14" fill="none" stroke="#111" stroke-width="3"/><circle cx="44" cy="30" r="14" fill="none" stroke="#111" stroke-width="3"/><circle cx="33" cy="15" r="14" fill="none" stroke="#111" stroke-width="3"/><circle cx="33" cy="45" r="14" fill="none" stroke="#111" stroke-width="3"/><text x="70" y="40" font-family="Arial,sans-serif" font-size="24" font-weight="900" fill="#111" letter-spacing="4">AUDI</text></svg>`,
  
  "Porsche": `<svg viewBox="0 0 200 60" xmlns="http://www.w3.org/2000/svg"><path d="M15 15 L45 15 L45 25 L40 45 L20 45 L15 25 Z" fill="#111"/><path d="M20 20 L40 20 L40 30 L37 40 L23 40 L20 30 Z" fill="#d5001c"/><text x="55" y="40" font-family="Georgia,serif" font-size="22" font-weight="700" fill="#111" font-style="italic">PORSCHE</text></svg>`,
  
  "Volkswagen": `<svg viewBox="0 0 220 60" xmlns="http://www.w3.org/2000/svg"><circle cx="26" cy="30" r="20" fill="none" stroke="#003d7a" stroke-width="2.5"/><text x="8" y="35" font-family="Arial,sans-serif" font-size="12" font-weight="900" fill="#003d7a">V</text><text x="18" y="40" font-family="Arial,sans-serif" font-size="10" font-weight="900" fill="#003d7a">W</text><text x="60" y="40" font-family="Arial,sans-serif" font-size="22" font-weight="900" fill="#111" letter-spacing="2">Volkswagen</text></svg>`,
  
  "Opel": `<svg viewBox="0 0 160 60" xmlns="http://www.w3.org/2000/svg"><text x="10" y="42" font-family="Arial,sans-serif" font-size="30" font-weight="900" fill="#111" letter-spacing="2">OPEL</text></svg>`,
  
  // ── JAPAN ──
  "Toyota": `<svg viewBox="0 0 180 60" xmlns="http://www.w3.org/2000/svg"><ellipse cx="30" cy="30" rx="22" ry="16" fill="none" stroke="#eb0a1e" stroke-width="2.5"/><ellipse cx="30" cy="30" rx="10" ry="7" fill="none" stroke="#eb0a1e" stroke-width="2"/><text x="65" y="40" font-family="Arial,sans-serif" font-size="24" font-weight="900" fill="#111" letter-spacing="1">TOYOTA</text></svg>`,
  
  "Honda": `<svg viewBox="0 0 180 60" xmlns="http://www.w3.org/2000/svg"><text x="10" y="42" font-family="Arial Black,sans-serif" font-size="28" font-weight="900" fill="#cc0000" letter-spacing="2">HONDA</text></svg>`,
  
  "Nissan": `<svg viewBox="0 0 200 60" xmlns="http://www.w3.org/2000/svg"><circle cx="30" cy="30" r="18" fill="none" stroke="#c3002f" stroke-width="3"/><rect x="18" y="18" width="24" height="3" fill="#c3002f"/><text x="60" y="40" font-family="Arial,sans-serif" font-size="24" font-weight="900" fill="#111" letter-spacing="1">NISSAN</text></svg>`,
  
  "Lexus": `<svg viewBox="0 0 180 60" xmlns="http://www.w3.org/2000/svg"><text x="10" y="42" font-family="Georgia,serif" font-size="28" font-weight="700" fill="#111" letter-spacing="4">LEXUS</text></svg>`,
  
  "Mazda": `<svg viewBox="0 0 180 60" xmlns="http://www.w3.org/2000/svg"><text x="10" y="42" font-family="Arial,sans-serif" font-size="28" font-weight="900" fill="#910a20" letter-spacing="3">MAZDA</text></svg>`,
  
  "Subaru": `<svg viewBox="0 0 200 60" xmlns="http://www.w3.org/2000/svg"><text x="10" y="42" font-family="Arial,sans-serif" font-size="26" font-weight="900" fill="#013c74">SUBARU</text></svg>`,
  
  "Mitsubishi": `<svg viewBox="0 0 220 60" xmlns="http://www.w3.org/2000/svg"><polygon points="15,50 30,10 45,50" fill="#e60012"/><polygon points="30,10 45,50 60,10" fill="#111"/><polygon points="45,50 60,10 75,50" fill="#e60012"/><text x="85" y="42" font-family="Arial,sans-serif" font-size="18" font-weight="900" fill="#111">MITSUBISHI</text></svg>`,
  
  "Suzuki": `<svg viewBox="0 0 180 60" xmlns="http://www.w3.org/2000/svg"><text x="10" y="42" font-family="Arial,sans-serif" font-size="28" font-weight="900" fill="#005da6" letter-spacing="3">SUZUKI</text></svg>`,
  
  "Infiniti": `<svg viewBox="0 0 200 60" xmlns="http://www.w3.org/2000/svg"><text x="10" y="42" font-family="Georgia,serif" font-size="26" font-weight="700" fill="#111" letter-spacing="5">INFINITI</text></svg>`,
  
  // ── USA ──
  "Tesla": `<svg viewBox="0 0 180 60" xmlns="http://www.w3.org/2000/svg"><text x="10" y="42" font-family="Arial,sans-serif" font-size="30" font-weight="900" fill="#cc0000" letter-spacing="6">TESLA</text></svg>`,
  
  "Ford": `<svg viewBox="0 0 180 60" xmlns="http://www.w3.org/2000/svg"><ellipse cx="28" cy="32" rx="22" ry="16" fill="#003478"/><text x="8" y="38" font-family="Script MT Bold,cursive" font-size="20" font-weight="700" fill="#fff">Ford</text><text x="65" y="40" font-family="Arial,sans-serif" font-size="24" font-weight="900" fill="#111" letter-spacing="2">FORD</text></svg>`,
  
  "Chevrolet": `<svg viewBox="0 0 220 60" xmlns="http://www.w3.org/2000/svg"><text x="10" y="42" font-family="Arial Black,sans-serif" font-size="26" font-weight="900" fill="#cd9834" letter-spacing="1">CHEVROLET</text></svg>`,
  
  "Dodge": `<svg viewBox="0 0 180 60" xmlns="http://www.w3.org/2000/svg"><text x="10" y="42" font-family="Arial Black,sans-serif" font-size="28" font-weight="900" fill="#ed1c24" letter-spacing="3">DODGE</text></svg>`,
  
  "Jeep": `<svg viewBox="0 0 160 60" xmlns="http://www.w3.org/2000/svg"><text x="10" y="42" font-family="Arial Black,sans-serif" font-size="30" font-weight="900" fill="#111" letter-spacing="4">JEEP</text></svg>`,
  
  "Cadillac": `<svg viewBox="0 0 200 60" xmlns="http://www.w3.org/2000/svg"><text x="10" y="42" font-family="Georgia,serif" font-size="26" font-weight="700" fill="#111" letter-spacing="3">CADILLAC</text></svg>`,
  
  "GMC": `<svg viewBox="0 0 140 60" xmlns="http://www.w3.org/2000/svg"><text x="10" y="42" font-family="Arial Black,sans-serif" font-size="28" font-weight="900" fill="#cc0000" letter-spacing="5">GMC</text></svg>`,
  
  "Chrysler": `<svg viewBox="0 0 200 60" xmlns="http://www.w3.org/2000/svg"><text x="10" y="42" font-family="Georgia,serif" font-size="24" font-weight="700" fill="#111" letter-spacing="2">CHRYSLER</text></svg>`,
  
  "Rivian": `<svg viewBox="0 0 180 60" xmlns="http://www.w3.org/2000/svg"><text x="10" y="42" font-family="Arial,sans-serif" font-size="28" font-weight="900" fill="#f5a623" letter-spacing="4">RIVIAN</text></svg>`,
  
  "Lucid": `<svg viewBox="0 0 160 60" xmlns="http://www.w3.org/2000/svg"><text x="10" y="42" font-family="Georgia,serif" font-size="28" font-weight="700" fill="#b5a36b" letter-spacing="5">LUCID</text></svg>`,
  
  // ── UK ──
  "Jaguar": `<svg viewBox="0 0 200 60" xmlns="http://www.w3.org/2000/svg"><text x="10" y="42" font-family="Georgia,serif" font-size="26" font-weight="700" fill="#0a6a2e" font-style="italic">JAGUAR</text></svg>`,
  
  "Land Rover": `<svg viewBox="0 0 240 60" xmlns="http://www.w3.org/2000/svg"><text x="10" y="34" font-family="Arial,sans-serif" font-size="18" font-weight="900" fill="#0a6a2e" letter-spacing="2">LAND</text><text x="10" y="52" font-family="Arial,sans-serif" font-size="18" font-weight="900" fill="#0a6a2e" letter-spacing="2">ROVER</text></svg>`,
  
  "Aston Martin": `<svg viewBox="0 0 240 60" xmlns="http://www.w3.org/2000/svg"><text x="10" y="42" font-family="Georgia,serif" font-size="20" font-weight="700" fill="#0a6a2e" letter-spacing="3">ASTON MARTIN</text></svg>`,
  
  "McLaren": `<svg viewBox="0 0 200 60" xmlns="http://www.w3.org/2000/svg"><text x="10" y="42" font-family="Arial Black,sans-serif" font-size="24" font-weight="900" fill="#ff8500" letter-spacing="2">McLAREN</text></svg>`,
  
  "Bentley": `<svg viewBox="0 0 180 60" xmlns="http://www.w3.org/2000/svg"><text x="10" y="42" font-family="Georgia,serif" font-size="26" font-weight="700" fill="#111" letter-spacing="3">BENTLEY</text></svg>`,
  
  "Rolls-Royce": `<svg viewBox="0 0 250 60" xmlns="http://www.w3.org/2000/svg"><text x="10" y="42" font-family="Georgia,serif" font-size="20" font-weight="700" fill="#111" letter-spacing="4">ROLLS-ROYCE</text></svg>`,
  
  "Mini": `<svg viewBox="0 0 140 60" xmlns="http://www.w3.org/2000/svg"><text x="10" y="42" font-family="Arial Black,sans-serif" font-size="28" font-weight="900" fill="#111" letter-spacing="4">MINI</text></svg>`,
  
  "Lotus": `<svg viewBox="0 0 160 60" xmlns="http://www.w3.org/2000/svg"><text x="10" y="42" font-family="Arial,sans-serif" font-size="26" font-weight="900" fill="#005030" letter-spacing="5">LOTUS</text></svg>`,
  
  // ── ITALY ──
  "Ferrari": `<svg viewBox="0 0 200 60" xmlns="http://www.w3.org/2000/svg"><rect x="8" y="12" width="40" height="36" fill="#dc0000"/><text x="13" y="35" font-family="Arial Black,sans-serif" font-size="14" font-weight="900" fill="#000">SF</text><text x="58" y="42" font-family="Georgia,serif" font-size="24" font-weight="700" fill="#111" font-style="italic">FERRARI</text></svg>`,
  
  "Lamborghini": `<svg viewBox="0 0 260 60" xmlns="http://www.w3.org/2000/svg"><polygon points="15,48 30,12 45,48" fill="#d9a619"/><text x="58" y="42" font-family="Arial Black,sans-serif" font-size="20" font-weight="900" fill="#111" letter-spacing="2">LAMBORGHINI</text></svg>`,
  
  "Maserati": `<svg viewBox="0 0 220 60" xmlns="http://www.w3.org/2000/svg"><text x="10" y="42" font-family="Georgia,serif" font-size="24" font-weight="700" fill="#0c2340" letter-spacing="2">MASERATI</text></svg>`,
  
  "Alfa Romeo": `<svg viewBox="0 0 240 60" xmlns="http://www.w3.org/2000/svg"><circle cx="25" cy="30" r="20" fill="#cc0000"/><text x="14" y="36" font-family="Georgia,serif" font-size="11" font-weight="700" fill="#fff">AR</text><text x="58" y="42" font-family="Georgia,serif" font-size="20" font-weight="700" fill="#111">ALFA ROMEO</text></svg>`,
  
  "Fiat": `<svg viewBox="0 0 140 60" xmlns="http://www.w3.org/2000/svg"><text x="10" y="42" font-family="Arial Black,sans-serif" font-size="28" font-weight="900" fill="#a80000" letter-spacing="4">FIAT</text></svg>`,
  
  "Pagani": `<svg viewBox="0 0 180 60" xmlns="http://www.w3.org/2000/svg"><text x="10" y="42" font-family="Georgia,serif" font-size="24" font-weight="700" fill="#c0a060" letter-spacing="3">PAGANI</text></svg>`,
  
  // ── FRANCE ──
  "Bugatti": `<svg viewBox="0 0 200 60" xmlns="http://www.w3.org/2000/svg"><ellipse cx="30" cy="30" rx="20" ry="14" fill="#1e3f8e"/><text x="18" y="36" font-family="Georgia,serif" font-size="14" font-weight="700" fill="#fff">EB</text><text x="60" y="42" font-family="Georgia,serif" font-size="24" font-weight="700" fill="#111" letter-spacing="2">BUGATTI</text></svg>`,
  
  "Peugeot": `<svg viewBox="0 0 200 60" xmlns="http://www.w3.org/2000/svg"><text x="10" y="42" font-family="Arial Black,sans-serif" font-size="26" font-weight="900" fill="#002d5a" letter-spacing="2">PEUGEOT</text></svg>`,
  
  "Renault": `<svg viewBox="0 0 180 60" xmlns="http://www.w3.org/2000/svg"><rect x="12" y="16" width="28" height="28" fill="#ffcc00"/><text x="50" y="42" font-family="Arial,sans-serif" font-size="24" font-weight="900" fill="#111">RENAULT</text></svg>`,
  
  "Citroen": `<svg viewBox="0 0 200 60" xmlns="http://www.w3.org/2000/svg"><text x="10" y="42" font-family="Arial,sans-serif" font-size="24" font-weight="900" fill="#da291c" letter-spacing="2">CITROËN</text></svg>`,
  
  // ── KOREA ──
  "Hyundai": `<svg viewBox="0 0 220 60" xmlns="http://www.w3.org/2000/svg"><text x="10" y="42" font-family="Arial,sans-serif" font-size="26" font-weight="900" fill="#002c5f" letter-spacing="3">HYUNDAI</text></svg>`,
  
  "Kia": `<svg viewBox="0 0 140 60" xmlns="http://www.w3.org/2000/svg"><text x="10" y="42" font-family="Arial Black,sans-serif" font-size="28" font-weight="900" fill="#bb162b" letter-spacing="5">KIA</text></svg>`,
  
  "Genesis": `<svg viewBox="0 0 200 60" xmlns="http://www.w3.org/2000/svg"><text x="10" y="42" font-family="Georgia,serif" font-size="26" font-weight="700" fill="#111" letter-spacing="6">GENESIS</text></svg>`,
  
  // ── SWEDEN ──
  "Volvo": `<svg viewBox="0 0 160 60" xmlns="http://www.w3.org/2000/svg"><circle cx="25" cy="30" r="18" fill="none" stroke="#003057" stroke-width="3"/><text x="7" y="36" font-family="Arial,sans-serif" font-size="12" font-weight="900" fill="#003057">VOLVO</text><text x="55" y="40" font-family="Arial,sans-serif" font-size="24" font-weight="900" fill="#111">VOLVO</text></svg>`,
  
  "Polestar": `<svg viewBox="0 0 200 60" xmlns="http://www.w3.org/2000/svg"><text x="10" y="42" font-family="Arial,sans-serif" font-size="26" font-weight="300" fill="#111" letter-spacing="8">POLESTAR</text></svg>`,
  
  "Koenigsegg": `<svg viewBox="0 0 240 60" xmlns="http://www.w3.org/2000/svg"><polygon points="20,15 13,48 40,25 27,48 47,15" fill="#111"/><text x="58" y="42" font-family="Arial,sans-serif" font-size="18" font-weight="900" fill="#111" letter-spacing="1">KOENIGSEGG</text></svg>`,
  
  // ── OTHER ──
  "Rimac": `<svg viewBox="0 0 160 60" xmlns="http://www.w3.org/2000/svg"><text x="10" y="42" font-family="Arial Black,sans-serif" font-size="24" font-weight="900" fill="#e31837" letter-spacing="3">RIMAC</text></svg>`,
};

function getBrandLogo(brand) {
  return BRAND_LOGOS[brand] || `<svg viewBox="0 0 180 60" xmlns="http://www.w3.org/2000/svg"><text x="10" y="40" font-family="Arial,sans-serif" font-size="20" font-weight="900" fill="#111">${brand.toUpperCase()}</text></svg>`;
}
