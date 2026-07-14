/* global React */
// Food illustrations — flat editorial style with deterministic palette by meal name.
// Each meal renders as an SVG "card" with background swatch + an iconographic glyph.

const FOOD_PALETTES = [
  // [bg, ink, accent1, accent2, accent3]
  ['#f1d9b1', '#5e3b1a', '#c25a3c', '#7b5a2f', '#3e2c14'], // toast / amber
  ['#e8d8a8', '#4d3c1e', '#a64a30', '#6b4d20', '#2c2110'], // mustard
  ['#cfdcb7', '#34471d', '#6f7d4a', '#9bb46a', '#2a3514'], // sage
  ['#f6d4c3', '#7c3018', '#c25a3c', '#a64a30', '#3a160b'], // terracotta
  ['#e5cfb5', '#3a2814', '#7c4a64', '#a26588', '#241410'], // plum sand
  ['#cfd9c8', '#26361f', '#586438', '#b5a55c', '#1a2412'], // herb
  ['#f0c7a1', '#5a2a10', '#c98a1f', '#a87013', '#2e1606'], // squash
  ['#e3c9b0', '#3e2914', '#b23d54', '#7c4a64', '#1f120a'], // berry sand
  ['#dbcab0', '#2e2110', '#6b5d47', '#a87013', '#1a140d'], // grain
  ['#e9d3b5', '#5a3b1f', '#a64a30', '#6f7d4a', '#241510'], // baked
];

function hashStr(s) {
  let h = 0;
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0;
  return h;
}

// Glyph functions — each receives palette and returns SVG fragment.
// Designed to be calm, "food-y", legible at small sizes.

function GBowl({ p, seed }) {
  const tilt = ((seed >> 3) % 14) - 7;
  return (
    <g transform={`translate(0,4) rotate(${tilt} 60 50)`}>
      {/* steam */}
      <path d="M44 22 c2 -4 -2 -8 0 -12" stroke={p[3]} strokeWidth="2" fill="none" opacity="0.5" strokeLinecap="round" />
      <path d="M60 18 c2 -4 -2 -8 0 -12" stroke={p[3]} strokeWidth="2" fill="none" opacity="0.55" strokeLinecap="round" />
      <path d="M76 22 c2 -4 -2 -8 0 -12" stroke={p[3]} strokeWidth="2" fill="none" opacity="0.5" strokeLinecap="round" />
      {/* bowl */}
      <path d="M22 44 H98 A36 32 0 0 1 22 44 Z" fill={p[1]} />
      <ellipse cx="60" cy="44" rx="38" ry="6" fill={p[1]} />
      <ellipse cx="60" cy="42" rx="36" ry="4" fill={p[2]} opacity="0.85" />
      {/* food bits */}
      <circle cx="48" cy="40" r="3" fill={p[3]} />
      <circle cx="60" cy="38" r="3.5" fill={p[4]} />
      <circle cx="72" cy="41" r="2.5" fill={p[3]} />
      <circle cx="55" cy="42" r="2" fill={p[0]} opacity="0.6" />
      <circle cx="68" cy="38" r="1.5" fill={p[0]} opacity="0.5" />
    </g>
  );
}

function GPlate({ p }) {
  return (
    <g>
      <circle cx="60" cy="50" r="34" fill={p[1]} />
      <circle cx="60" cy="50" r="29" fill={p[0]} opacity="0.6" />
      {/* protein chunk */}
      <path d="M48 42 q8 -6 18 0 q4 4 0 10 q-10 6 -18 0 q-4 -4 0 -10z" fill={p[3]} />
      {/* greens */}
      <ellipse cx="74" cy="58" rx="6" ry="3" fill={p[2]} transform="rotate(-20 74 58)" />
      <ellipse cx="46" cy="60" rx="5" ry="3" fill={p[2]} transform="rotate(25 46 60)" />
      {/* garnish dot */}
      <circle cx="62" cy="52" r="2" fill={p[4]} />
    </g>
  );
}

function GSandwich({ p }) {
  return (
    <g>
      <rect x="20" y="36" width="80" height="10" rx="3" fill={p[3]} />
      <rect x="22" y="44" width="76" height="6" fill={p[2]} />
      <path d="M24 50 q6 -3 12 0 q6 -3 12 0 q6 -3 12 0 q6 -3 12 0 q6 -3 12 0 v3 h-60 z" fill={p[1]} />
      <rect x="22" y="55" width="76" height="6" fill={p[0]} opacity="0.7" />
      <rect x="20" y="60" width="80" height="10" rx="3" fill={p[3]} />
      {/* seeds */}
      <circle cx="40" cy="40" r="1.2" fill={p[1]} />
      <circle cx="58" cy="41" r="1.2" fill={p[1]} />
      <circle cx="74" cy="40" r="1.2" fill={p[1]} />
      <circle cx="88" cy="41" r="1.2" fill={p[1]} />
    </g>
  );
}

function GEgg({ p }) {
  return (
    <g>
      <ellipse cx="60" cy="52" rx="34" ry="26" fill={p[0]} />
      <circle cx="60" cy="50" r="13" fill={p[2]} />
      <circle cx="56" cy="46" r="3" fill={p[0]} opacity="0.7" />
      <circle cx="80" cy="60" r="2" fill={p[3]} />
      <circle cx="42" cy="62" r="2" fill={p[3]} />
    </g>
  );
}

function GFish({ p }) {
  return (
    <g>
      <path d="M22 50 q12 -22 38 -16 q22 5 32 16 l-10 8 q-22 16 -42 12 q-10 -2 -18 -10 z" fill={p[3]} />
      <path d="M22 50 q4 -6 12 -8 l-6 16 q-4 -2 -6 -8z" fill={p[4]} />
      <circle cx="78" cy="44" r="2.5" fill={p[0]} />
      <circle cx="78" cy="44" r="1" fill={p[4]} />
      <path d="M30 58 q4 3 10 4" stroke={p[1]} strokeWidth="1.4" fill="none" opacity="0.5" />
    </g>
  );
}

function GSalad({ p }) {
  return (
    <g>
      <path d="M22 60 H98 A38 28 0 0 1 22 60 Z" fill={p[1]} />
      <circle cx="42" cy="48" r="11" fill={p[2]} />
      <circle cx="58" cy="44" r="13" fill={p[2]} />
      <circle cx="76" cy="50" r="11" fill={p[2]} />
      <circle cx="64" cy="50" r="8" fill={p[3]} opacity="0.85" />
      <circle cx="50" cy="54" r="6" fill={p[3]} opacity="0.85" />
      <circle cx="80" cy="44" r="3" fill={p[0]} />
      <circle cx="46" cy="46" r="2" fill={p[0]} />
    </g>
  );
}

function GNoodle({ p }) {
  return (
    <g>
      <path d="M22 46 H98 A36 30 0 0 1 22 46 Z" fill={p[1]} />
      <path
        d="M28 48 q8 -4 16 0 t16 0 t16 0 t16 0
           M28 52 q8 -4 16 0 t16 0 t16 0 t16 0
           M30 56 q8 -4 16 0 t16 0 t16 0 t14 0"
        stroke={p[0]} strokeWidth="2.5" fill="none" strokeLinecap="round" opacity="0.85"
      />
      <circle cx="48" cy="44" r="3" fill={p[3]} />
      <circle cx="68" cy="42" r="3" fill={p[3]} />
      <circle cx="56" cy="44" r="2" fill={p[4]} />
    </g>
  );
}

function GBread({ p }) {
  return (
    <g>
      <path d="M28 36 q12 -10 32 -10 t32 10 l-6 32 q-2 6 -8 6 H42 q-6 0 -8 -6 z" fill={p[3]} />
      <path d="M36 40 q24 -8 48 0" stroke={p[4]} strokeWidth="1.6" fill="none" opacity="0.5" />
      <path d="M44 48 q16 -6 32 0" stroke={p[4]} strokeWidth="1.4" fill="none" opacity="0.4" />
      <path d="M50 56 q10 -4 20 0" stroke={p[4]} strokeWidth="1.2" fill="none" opacity="0.35" />
    </g>
  );
}

function GBerry({ p }) {
  return (
    <g>
      <circle cx="52" cy="56" r="14" fill={p[3]} />
      <circle cx="70" cy="52" r="12" fill={p[2]} />
      <circle cx="64" cy="64" r="10" fill={p[4]} />
      <path d="M52 42 q-4 -8 -10 -6" stroke={p[1]} strokeWidth="2" fill="none" strokeLinecap="round" />
      <path d="M70 40 q-2 -8 -8 -10" stroke={p[1]} strokeWidth="2" fill="none" strokeLinecap="round" />
      <circle cx="56" cy="54" r="1.4" fill={p[0]} />
      <circle cx="68" cy="58" r="1.4" fill={p[0]} />
    </g>
  );
}

function GWrap({ p }) {
  return (
    <g transform="rotate(-12 60 50)">
      <rect x="22" y="34" width="76" height="32" rx="6" fill={p[0]} />
      <rect x="22" y="34" width="76" height="32" rx="6" fill="none" stroke={p[1]} strokeWidth="2" />
      <path d="M28 48 h64 M28 56 h64" stroke={p[2]} strokeWidth="3" opacity="0.6" />
      <circle cx="40" cy="50" r="2" fill={p[3]} />
      <circle cx="80" cy="52" r="2" fill={p[3]} />
    </g>
  );
}

function GPancake({ p }) {
  return (
    <g>
      <ellipse cx="60" cy="68" rx="36" ry="6" fill={p[1]} opacity="0.5" />
      <rect x="24" y="52" width="72" height="14" rx="7" fill={p[3]} />
      <rect x="26" y="40" width="68" height="14" rx="7" fill={p[2]} />
      <path d="M26 44 q34 -10 68 0" fill={p[4]} opacity="0.4" />
      <circle cx="60" cy="38" r="6" fill={p[0]} />
      <circle cx="58" cy="36" r="2" fill={p[4]} />
    </g>
  );
}

function GSmoothie({ p }) {
  return (
    <g>
      <path d="M40 30 h40 v6 l-4 36 a4 4 0 0 1 -4 4 H48 a4 4 0 0 1 -4 -4 l-4 -36 z" fill={p[2]} />
      <path d="M42 38 h36 l-2 14 H44 z" fill={p[0]} opacity="0.7" />
      <rect x="56" y="22" width="4" height="14" rx="2" fill={p[1]} />
      <circle cx="58" cy="22" r="3" fill={p[3]} />
      <circle cx="50" cy="48" r="2" fill={p[3]} />
      <circle cx="70" cy="52" r="2" fill={p[4]} />
    </g>
  );
}

const GLYPHS = {
  bowl: GBowl,
  plate: GPlate,
  sandwich: GSandwich,
  egg: GEgg,
  fish: GFish,
  salad: GSalad,
  noodle: GNoodle,
  bread: GBread,
  berry: GBerry,
  wrap: GWrap,
  pancake: GPancake,
  smoothie: GSmoothie,
};

// Keyword → glyph mapping (rough but ordered)
const KEYWORDS = [
  ['smoothie|shake|protein shake|yogurt parfait', 'smoothie'],
  ['oat|granola|pancake|waffle|french toast', 'pancake'],
  ['egg|omelet|frittata|scramble', 'egg'],
  ['salmon|tuna|cod|tilapia|fish|shrimp', 'fish'],
  ['salad|kale|spinach|caesar', 'salad'],
  ['noodle|pho|ramen|pasta|spaghetti|pad thai|stir.?fry|stir fry', 'noodle'],
  ['rice|grain|burrito bowl|poke|buddha|quinoa|bowl', 'bowl'],
  ['sandwich|burger|panini|toast', 'sandwich'],
  ['wrap|burrito|taco|quesadilla', 'wrap'],
  ['bread|bagel|focaccia|loaf|biscuit|muffin', 'bread'],
  ['berry|fruit|smoothie bowl|parfait|porridge', 'berry'],
  ['chicken|beef|steak|pork|tofu|stew|curry|braise|roast|chili', 'plate'],
];

function pickGlyph(name) {
  const lower = name.toLowerCase();
  for (const [pat, key] of KEYWORDS) {
    if (new RegExp(pat, 'i').test(lower)) return key;
  }
  // fallback by hash
  const keys = Object.keys(GLYPHS);
  return keys[hashStr(lower) % keys.length];
}

function FoodIllustration({ meal, className, style }) {
  const name = (meal?.name || 'meal').trim();
  const seed = hashStr(name);
  const palette = FOOD_PALETTES[seed % FOOD_PALETTES.length];
  const key = pickGlyph(name);
  const Glyph = GLYPHS[key];

  // Decorative repeating elements behind glyph for richness
  const dots = [];
  for (let i = 0; i < 4; i++) {
    const x = ((seed >> (i * 3)) & 0xff) % 110 + 5;
    const y = ((seed >> (i * 3 + 1)) & 0xff) % 80 + 10;
    const r = (((seed >> (i * 2)) & 7) % 3) + 1.5;
    dots.push(<circle key={i} cx={x} cy={y} r={r} fill={palette[2]} opacity="0.10" />);
  }

  return (
    <svg
      viewBox="0 0 120 100"
      preserveAspectRatio="xMidYMid slice"
      className={'illus ' + (className || '')}
      style={{ background: palette[0], ...style }}
      aria-label={name}
    >
      {/* subtle paper hatch */}
      <defs>
        <pattern id={`hatch-${seed}`} width="6" height="6" patternUnits="userSpaceOnUse" patternTransform={`rotate(${seed % 60})`}>
          <rect width="6" height="6" fill="transparent" />
          <path d="M0 6 L6 0" stroke={palette[1]} strokeWidth="0.3" opacity="0.08" />
        </pattern>
      </defs>
      <rect width="120" height="100" fill={`url(#hatch-${seed})`} />
      {dots}
      <Glyph p={palette} seed={seed} />
    </svg>
  );
}

window.FoodIllustration = FoodIllustration;
