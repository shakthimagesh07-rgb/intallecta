import {
  BookOpen, FlaskConical, Globe2, Landmark, Lightbulb, Newspaper,
  SpellCheck, Trophy,
} from 'lucide-react';

export function IntellectaLogo({ compact = false }) {
  return (
    <span className={`brand-lockup ${compact ? 'brand-compact' : ''}`}>
      <svg className="brand-symbol" viewBox="0 0 52 52" role="img" aria-label="Intellecta lightbulb and book">
        <path d="M26 5.5c-8.1 0-14.2 6.1-14.2 13.7 0 5 2.7 8.5 6.2 11.4 1.8 1.5 2.6 3.1 2.8 5h10.4c.2-1.9 1-3.5 2.8-5 3.5-2.9 6.2-6.4 6.2-11.4C40.2 11.6 34.1 5.5 26 5.5Z" fill="#F4C982" stroke="#4F5362" strokeWidth="2.2" strokeLinejoin="round" />
        <path d="M21 39h10M22.5 43h7M19 48c4.2-2.5 9.8-2.5 14 0M26 12v10m-7-3 7 3 7-3" fill="none" stroke="#4F5362" strokeWidth="2.2" strokeLinecap="round" />
        <path d="M5 31.5c7.7-2 14.7-.7 21 3.7 6.3-4.4 13.3-5.7 21-3.7v13c-7.7-2-14.7-.7-21 3.7-6.3-4.4-13.3-5.7-21-3.7v-13Z" fill="#E4DEF7" stroke="#4F5362" strokeWidth="2.2" strokeLinejoin="round" />
        <path d="M26 35.2v13" stroke="#4F5362" strokeWidth="2" />
      </svg>
      <span className="brand-name">intellecta<span>.</span></span>
    </span>
  );
}

const MASCOTS = [
  { id: 'poppy', name: 'Poppy', trait: 'The curious fox', color: '#f3a681', accent: '#f7d27d', face: 'fox' },
  { id: 'milo', name: 'Milo', trait: 'The thoughtful owl', color: '#9a91d1', accent: '#d8d1f3', face: 'owl' },
  { id: 'bloom', name: 'Bloom', trait: 'The kind cloud', color: '#7abf9d', accent: '#b9e8d0', face: 'cloud' },
  { id: 'orbit', name: 'Orbit', trait: 'The brave explorer', color: '#7dabc5', accent: '#c4e1ee', face: 'star' },
];

export function Mascot({ id = 'poppy', size = 68 }) {
  const mascot = MASCOTS.find((item) => item.id === id) || MASCOTS[0];
  const { color, accent, face } = mascot;
  return (
    <svg width={size} height={size} viewBox="0 0 88 88" aria-hidden="true">
      {face === 'fox' && <><path d="M17 37 15 13l21 13m35 11 2-24-21 13" fill={color} stroke="#454957" strokeWidth="2.4" strokeLinejoin="round" /><path d="m20 19 13 9m35-9-13 9" stroke={accent} strokeWidth="5" strokeLinecap="round" /></>}
      {face === 'owl' && <><path d="m20 26 1-13 15 10m31 3-1-13-15 10" fill={color} stroke="#454957" strokeWidth="2.4" strokeLinejoin="round" /><circle cx="31" cy="37" r="13" fill={accent} stroke="#454957" strokeWidth="2" /><circle cx="57" cy="37" r="13" fill={accent} stroke="#454957" strokeWidth="2" /></>}
      {face === 'cloud' && <path d="M21 60a15 15 0 0 1-1-30 20 20 0 0 1 38-3 16 16 0 1 1 9 33H21Z" fill={color} stroke="#454957" strokeWidth="2.4" strokeLinejoin="round" />}
      {face === 'star' && <path d="m44 11 9 20 22 2-17 14 5 22-19-12-19 12 5-22-17-14 22-2 9-20Z" fill={color} stroke="#454957" strokeWidth="2.4" strokeLinejoin="round" />}
      {(face === 'fox' || face === 'owl') && <path d="M18 45c0-15 11-25 26-25s26 10 26 25v15c0 12-11 20-26 20S18 72 18 60V45Z" fill={color} stroke="#454957" strokeWidth="2.4" />}
      {face === 'cloud' && <path d="M25 51c9 8 29 8 38 0v12c0 11-8 17-19 17S25 74 25 63V51Z" fill={color} stroke="#454957" strokeWidth="2" />}
      {face === 'star' && <ellipse cx="44" cy="45" rx="18" ry="16" fill={accent} />}
      {face === 'fox' && <path d="M22 48c8-8 36-8 44 0v17c-9 10-35 10-44 0V48Z" fill="#fff1df" />}
      {face === 'owl' && <><circle cx="32" cy="39" r="5" fill="#454957" /><circle cx="56" cy="39" r="5" fill="#454957" /><path d="m39 48 5 5 5-5" fill="#edb86f" stroke="#454957" strokeWidth="1.5" strokeLinejoin="round" /></>}
      {face !== 'owl' && <><circle cx="34" cy="48" r="2.7" fill="#454957" /><circle cx="54" cy="48" r="2.7" fill="#454957" /><path d="M38 57c4 4 8 4 12 0" fill="none" stroke="#454957" strokeWidth="2" strokeLinecap="round" /></>}
      <circle cx="26" cy="55" r="4" fill="#ee9c9b" opacity=".6" /><circle cx="62" cy="55" r="4" fill="#ee9c9b" opacity=".6" />
      <path d="M24 78c4 5 10 7 20 7s16-2 20-7" fill="none" stroke="#454957" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export function TopicGlyph({ icon, size = 22 }) {
  const common = { size, strokeWidth: 1.8, 'aria-hidden': true };
  const icons = {
    globe: <Globe2 {...common} />,
    flask: <FlaskConical {...common} />,
    landmark: <Landmark {...common} />,
    trophy: <Trophy {...common} />,
    spell: <SpellCheck {...common} />,
    newspaper: <Newspaper {...common} />,
  };
  return icons[icon] || <BookOpen {...common} />;
}

export { MASCOTS };
