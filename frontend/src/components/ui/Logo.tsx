interface LogoProps {
  variant?: 'full' | 'icon';
  className?: string;
  // Versão para fundo escuro: "Tec" em branco e ícone laranja.
  onDark?: boolean;
}

export function Logo({ variant = 'full', className, onDark = false }: LogoProps) {
  const icon = (
    <svg viewBox="0 0 64 64" className="h-8 w-8 shrink-0" aria-hidden="true">
      <rect width="64" height="64" rx="14" fill={onDark ? '#D9822B' : '#14213D'} />
      <path
        d="M16 40 L32 17 L48 40"
        fill="none"
        stroke={onDark ? '#14213D' : '#EEF1EC'}
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <line
        x1="12"
        y1="48"
        x2="52"
        y2="48"
        stroke={onDark ? '#14213D' : '#EEF1EC'}
        strokeWidth="2"
        strokeLinecap="round"
        opacity="0.5"
      />
      <circle cx="32" cy="17" r="3.5" fill={onDark ? '#FFFFFF' : '#D9822B'} />
    </svg>
  );

  if (variant === 'icon') {
    return <span className={className}>{icon}</span>;
  }

  return (
    <span className={`inline-flex items-center gap-2 ${className ?? ''}`}>
      {icon}
      <span className="font-display text-xl font-semibold tracking-tight">
        <span className={onDark ? 'text-white' : 'text-ink'}>Tec</span>
        <span className={onDark ? 'text-[#F2A65A]' : 'text-signal'}>Match</span>
      </span>
    </span>
  );
}
