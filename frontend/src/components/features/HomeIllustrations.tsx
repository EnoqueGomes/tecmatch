// Ilustrações da página inicial (SVG desenhado à mão, sem fotos).

function CheckBadge({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <circle cx={x} cy={y} r="17" fill="#D9822B" />
      <path
        d={`M${x - 8} ${y}l6 6 11-12`}
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </g>
  );
}

// Topo da página inicial: unidade de grãos, galpão e prédio, todos com selo de verificado.
export function HomeHeroScene() {
  return (
    <svg
      viewBox="0 0 560 440"
      role="img"
      aria-label="Ilustração de uma unidade agroindustrial com silos, um galpão industrial e um prédio, todos com selo de verificado, e um engenheiro com prancheta"
      className="block h-auto w-full"
    >
      <circle cx="300" cy="210" r="200" fill="#1B3A5C" />
      <circle cx="300" cy="210" r="140" fill="#22466E" />
      <path d="M40 380H540" stroke="#4E6B8F" strokeWidth="2" />
      <g stroke="#0E1830" strokeWidth="2.5" strokeLinejoin="round">
        <rect x="70" y="200" width="62" height="180" fill="#E8EDF3" />
        <path d="M70 200L101 160L132 200Z" fill="#D9822B" />
        <rect x="140" y="200" width="62" height="180" fill="#E8EDF3" />
        <path d="M140 200L171 160L202 200Z" fill="#D9822B" />
        <rect x="210" y="230" width="44" height="150" fill="#C9D2DF" />
        <path d="M210 230L232 200L254 230Z" fill="#F2A65A" />
        <path d="M232 200V120H300V140" fill="none" stroke="#C9D2DF" strokeWidth="5" />
        <rect x="290" y="260" width="140" height="120" fill="#FFFFFF" />
        <path d="M290 260L325 232L360 260L395 232L430 260" fill="#E8EDF3" />
        <rect x="440" y="170" width="76" height="210" fill="#FFFFFF" />
      </g>
      <g fill="#14213D">
        <rect x="306" y="286" width="26" height="22" />
        <rect x="344" y="286" width="26" height="22" />
        <rect x="382" y="286" width="26" height="22" />
        <rect x="344" y="330" width="26" height="50" />
      </g>
      <g fill="#9FB3CB">
        {[188, 220, 252, 284].map((y) => (
          <g key={y}>
            <rect x="452" y={y} width="18" height="16" />
            <rect x="486" y={y} width="18" height="16" />
          </g>
        ))}
      </g>
      <path
        d="M70 240H132M70 280H132M70 320H132M140 240H202M140 280H202M140 320H202"
        stroke="#B5C3D6"
        strokeWidth="2"
      />
      <CheckBadge x={132} y={168} />
      <CheckBadge x={430} y={246} />
      <CheckBadge x={516} y={160} />
      <g stroke="#0E1830" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round">
        <rect x="250" y="322" width="26" height="44" rx="6" fill="#F2A65A" />
        <circle cx="263" cy="306" r="11" fill="#F6D9B8" />
        <path d="M249 302a14 11 0 0 1 28 0Z" fill="#FFFFFF" />
        <path d="M256 366V380M270 366V380" />
        <rect x="274" y="332" width="20" height="26" rx="2" fill="#FFFFFF" />
      </g>
      <g transform="translate(26 40)">
        <rect width="206" height="64" rx="14" fill="#FFFFFF" />
        <circle cx="32" cy="32" r="16" fill="#3D7A5C" />
        <path
          d="M25 32l5 5 9-10"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <text x="58" y="28" fontFamily="IBM Plex Sans, sans-serif" fontSize="13" fill="#5A6578">
          Responsável técnico
        </text>
        <text x="58" y="47" fontFamily="Space Grotesk, sans-serif" fontSize="16" fontWeight="700" fill="#14213D">
          ART emitida
        </text>
      </g>
    </svg>
  );
}

// Desenho de cada área de atuação: forma principal (branca) + destaque (laranja).
const AREA_DRAWINGS: Record<string, { main: string; accent: string }> = {
  agro: {
    main: 'M30 100V40L45 24L60 40V100ZM66 100V40L81 24L96 40V100Z',
    accent: 'M106 100V60H130V100M20 100H140',
  },
  maquinas: {
    main: 'M30 40H110V86H30Z',
    accent: 'M50 63a13 13 0 1 0 26 0a13 13 0 1 0-26 0M116 30V96M126 30V96',
  },
  eletrica: { main: 'M44 20H106V96H44Z', accent: 'M80 32L64 60H84L70 86' },
  acustica: {
    main: 'M24 42H52V78H24Z',
    accent: 'M64 44a22 22 0 0 1 0 32M78 34a38 38 0 0 1 0 52M92 24a54 54 0 0 1 0 72',
  },
  comissionamento: {
    main: 'M46 18H104V100H46Z',
    accent: 'M58 40l6 6 10-12M82 42H94M58 66l6 6 10-12M82 68H94',
  },
  pericias: {
    main: 'M36 16H96L108 28V100H36Z',
    accent: 'M84 66a16 16 0 1 0 0.1 0M96 78L116 98',
  },
};

export function AreaDrawing({ area }: { area: keyof typeof AREA_DRAWINGS }) {
  const drawing = AREA_DRAWINGS[area];
  return (
    <svg
      width="150"
      height="110"
      viewBox="0 0 150 110"
      aria-hidden="true"
      fill="none"
      stroke="#14213D"
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={drawing.main} fill="#FFFFFF" />
      <path d={drawing.accent} stroke="#D9822B" strokeWidth="4" />
    </svg>
  );
}
