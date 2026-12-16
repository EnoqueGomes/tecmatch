// Ilustrações da página /servicos/comissionamento-obras-equipamentos-instalacoes.
// Desenhos esquemáticos (SVG), sem dados de casos reais. Mesmo estilo das ilustrações de ruído e NR-12.
import { Styles } from './NoiseIllustrations';

// Selo de "verificado": círculo laranja com um visto branco.
function Check({ x, y, r = 11 }: { x: number; y: number; r?: number }) {
  return (
    <g>
      <circle className="fa" cx={x} cy={y} r={r} stroke="none" />
      <path stroke="#FFFFFF" strokeWidth="2.5" d={`M${x - r * 0.45} ${y}l${r * 0.32} ${r * 0.32} ${r * 0.6} -${r * 0.62}`} />
    </g>
  );
}

const PANEL = 'tm-il block h-auto w-full rounded border border-ink/10 bg-paper';

export function CommissioningHeroScene() {
  return (
    <figure className="mt-10">
      <Styles />
      <svg
        className="tm-il block h-auto w-full rounded border-2 border-ink/10 bg-white"
        viewBox="0 0 640 260"
        role="img"
        aria-label="Edificação em corte com quadro elétrico, bomba, rede de sprinklers, dutos de ar e chiller na cobertura, e uma área industrial com tanque e conjunto motobomba, todos com selo de verificado, ao lado de uma prancheta de checklist"
      >
        <defs>
          <pattern id="tm-grid3" width="20" height="20" patternUnits="userSpaceOnUse">
            <path className="sl" strokeWidth="1" d="M20 0H0V20" />
          </pattern>
        </defs>
        <rect width="640" height="260" fill="url(#tm-grid3)" stroke="none" opacity=".7" />
        <path d="M16 220H624" />
        {/* edificação em corte */}
        <rect className="fs" x="40" y="64" width="260" height="156" />
        <path d="M40 116H300M40 168H300" />
        {/* chiller na cobertura */}
        <rect className="fs" x="196" y="40" width="80" height="24" rx="2" />
        <circle cx="216" cy="52" r="7" />
        <circle cx="236" cy="52" r="7" />
        <circle cx="256" cy="52" r="7" />
        {/* duto de ar (3º pavimento) */}
        <rect className="fs" x="56" y="74" width="170" height="16" />
        <path d="M80 90V98M120 90V98M160 90V98M200 90V98" />
        {/* sprinklers (2º pavimento) */}
        <path className="sa" strokeWidth="3" d="M150 202V126H286" />
        {[176, 216, 256].map((x) => (
          <path key={x} className="fa" stroke="none" d={`M${x - 5} 128H${x + 5}L${x} 136Z`} />
        ))}
        {/* quadro elétrico e bomba (térreo) */}
        <rect className="fs" x="58" y="176" width="40" height="44" rx="2" />
        <path className="sl" d="M64 186H92M64 194H92M64 202H86" />
        <circle className="fs" cx="150" cy="206" r="12" />
        <rect className="fs" x="166" y="198" width="30" height="16" rx="2" />
        <path d="M138 218H200" />
        <Check x={98} y={172} />
        <Check x={162} y={186} />
        <Check x={286} y={116} />
        <Check x={278} y={38} />
        {/* área industrial */}
        <rect className="fs" x="350" y="96" width="62" height="124" rx="10" />
        <path className="sl" d="M350 130H412M350 186H412" />
        <path strokeWidth="5" d="M412 196H452" />
        <circle className="fs" cx="434" cy="178" r="11" />
        <path d="M434 189V196M434 178L440 172" />
        <circle className="fs" cx="470" cy="196" r="16" />
        <rect className="fs" x="488" y="184" width="54" height="26" rx="3" />
        <path d="M496 190V204M504 190V204M512 190V204" />
        <path d="M452 220V212H548V220" />
        <Check x={412} y={96} />
        <Check x={542} y={180} />
        {/* prancheta */}
        <rect className="fs" x="566" y="92" width="58" height="84" rx="3" />
        <rect className="fl" x="582" y="86" width="26" height="10" rx="2" />
        {[112, 132, 152].map((y) => (
          <g key={y}>
            <path className="sa" strokeWidth="2.5" d={`M574 ${y}l4 4 7-8`} />
            <path className="sl" d={`M590 ${y}H616`} />
          </g>
        ))}
        <text className="tx" x="170" y="244" textAnchor="middle">Instalações prediais</text>
        <text className="tx" x="450" y="244" textAnchor="middle">Equipamentos e utilidades</text>
        <text className="tx" x="595" y="196" textAnchor="middle">Checklist</text>
        <text className="tx" x="460" y="40" textAnchor="middle">ILUSTRATIVO</text>
      </svg>
      <figcaption className="mt-2 text-sm text-ink/50">
        Cada sistema é inspecionado, testado e documentado antes de entrar em operação.
      </figcaption>
    </figure>
  );
}

const DRAWINGS = [
  <svg key="montagem" className={PANEL} viewBox="0 0 320 170" role="img" aria-label="Folha de projeto de uma tubulação com válvula ao lado da tubulação instalada, conferida com lupa e selo de verificado">
    <rect className="fs" x="18" y="22" width="112" height="118" rx="2" />
    <path className="sl" d="M18 122H130M96 122V140" />
    <path stroke="#3B5B7A" d="M30 70H118" />
    <path stroke="#3B5B7A" d="M66 62L80 78M66 78L80 62" />
    <path stroke="#3B5B7A" d="M73 62V50H85" />
    <path strokeWidth="7" d="M160 90H300" />
    <path d="M196 80V100M204 80V100M256 80V100M264 80V100" strokeWidth="3" />
    <path className="fs" d="M218 78L242 102M218 102L242 78" strokeWidth="3" />
    <path strokeWidth="3" d="M230 80V70H242" />
    <circle className="sa" cx="230" cy="88" r="26" strokeWidth="3" />
    <path className="sa" strokeWidth="6" d="M249 107L266 124" />
    <Check x={286} y={58} />
    <text className="tx" x="74" y="160" textAnchor="middle">Projeto</text>
    <text className="tx" x="230" y="160" textAnchor="middle">Instalado</text>
  </svg>,
  <svg key="frio" className={PANEL} viewBox="0 0 320 170" role="img" aria-label="Motor elétrico parado ligado por dois cabos de teste a um instrumento de medição de resistência de isolamento">
    <path d="M10 140H310" />
    <rect className="fs" x="30" y="72" width="104" height="58" rx="4" />
    <path d="M44 80V122M54 80V122M64 80V122" />
    <rect className="fs" x="134" y="92" width="18" height="18" />
    <rect className="fs" x="86" y="56" width="32" height="16" rx="2" />
    <path d="M46 130V140M118 130V140" />
    <rect className="fs" x="196" y="40" width="96" height="78" rx="6" />
    <rect className="fl" x="208" y="52" width="72" height="26" rx="2" />
    <text className="tx" x="244" y="70" textAnchor="middle" style={{ fill: '#14213D' }}>MΩ</text>
    <circle className="fs" cx="226" cy="98" r="8" />
    <circle className="fs" cx="262" cy="98" r="8" />
    <path className="sa" strokeWidth="2.5" d="M226 118C226 150 140 150 108 72" />
    <path stroke="#C62828" strokeWidth="2.5" d="M262 118C262 160 120 160 100 72" />
    <text className="tx" x="160" y="162" textAnchor="middle">Equipamento desligado</text>
    <text className="tx" x="244" y="30" textAnchor="middle">Isolação</text>
  </svg>,
  <svg key="quente" className={PANEL} viewBox="0 0 320 170" role="img" aria-label="Conjunto motobomba em funcionamento com seta de rotação, manômetro na tubulação de saída e seta de vazão">
    <path d="M10 140H310" />
    <rect className="fs" x="24" y="84" width="80" height="44" rx="4" />
    <path d="M36 92V120M46 92V120M56 92V120" />
    <path className="sa" strokeWidth="2.5" d="M52 70a20 12 0 1 1 30 4M82 74l-2-9M82 74l-9 0" />
    <path strokeWidth="4" d="M104 106H120" />
    <circle className="fs" cx="140" cy="106" r="22" />
    <path d="M30 128V140H156V128" />
    <path strokeWidth="7" d="M140 84V58H300" />
    <circle className="fs" cx="206" cy="36" r="16" />
    <path d="M206 52V58" />
    <path className="sa" strokeWidth="2.5" d="M206 36L216 28" />
    <path className="sl" d="M194 42l3-2M218 42l-3-2M206 23v3" />
    <path className="sa" strokeWidth="2.5" d="M250 74H292M284 68L292 74L284 80" />
    <text className="tx" x="206" y="12" textAnchor="middle">Pressão</text>
    <text className="tx" x="271" y="96" textAnchor="middle">Vazão</text>
    <text className="tx" x="94" y="162" textAnchor="middle">Corrente e rotação</text>
  </svg>,
  <svg key="aceitacao" className={PANEL} viewBox="0 0 320 170" role="img" aria-label="Fábrica com teste de aceitação aprovado, seta de transporte até o local da obra, onde o equipamento passa pelo teste de aceitação em campo">
    <path d="M10 130H310" />
    <path className="fs" d="M24 130V72L52 88V72L80 88V72L108 88V130Z" />
    <rect className="fs" x="84" y="40" width="12" height="40" />
    <rect className="fl" x="40" y="104" width="22" height="26" />
    <Check x={104} y={64} />
    <path className="sa" strokeWidth="2.5" strokeDasharray="6 6" d="M126 104H194" />
    <path className="sa" strokeWidth="2.5" d="M186 96L196 104L186 112" />
    <rect className="fs" x="212" y="66" width="86" height="64" />
    <path d="M212 88H298" />
    <rect className="fs" x="232" y="98" width="46" height="24" rx="3" />
    <circle cx="246" cy="110" r="6" />
    <Check x={298} y={62} />
    <text className="tx" x="72" y="154" textAnchor="middle">Teste na fábrica</text>
    <text className="tx" x="256" y="154" textAnchor="middle">Teste no local</text>
  </svg>,
  <svg key="entrega" className="tm-il block h-auto w-full rounded border border-ink/10 bg-paper" viewBox="0 0 640 170" role="img" aria-label="Documentação de entrega: desenho como construído, pastas do data book, certificado de comissionamento e equipe da operação em treinamento">
    {/* as built */}
    <rect className="fs" x="24" y="24" width="130" height="102" rx="2" />
    <path className="sl" d="M24 110H154M120 110V126" />
    <path stroke="#3B5B7A" d="M40 50H100V90H136M70 50V30M100 70H136" />
    {/* data book */}
    {[200, 228, 256].map((x, i) => (
      <g key={x}>
        <rect className="fs" x={x} y={36 + i * 4} width="26" height={90 - i * 4} rx="2" />
        <path className={i === 1 ? 'sa' : 'sl'} strokeWidth="3" d={`M${x + 6} ${58 + i * 4}H${x + 20}`} />
      </g>
    ))}
    {/* certificado */}
    <rect className="fs" x="330" y="24" width="120" height="102" rx="2" />
    <path className="sl" d="M346 46H434M346 58H434M346 70H410" />
    <circle className="fa" cx="420" cy="100" r="14" stroke="none" />
    <path className="sa" strokeWidth="3" d="M412 112L406 128M428 112L434 128" />
    <path stroke="#FFFFFF" strokeWidth="2.5" d="M414 100l4 4 8-8" />
    {/* treinamento */}
    <rect className="fs" x="496" y="24" width="120" height="64" rx="2" />
    <path className="sa" strokeWidth="2.5" d="M508 70l18-20 18 12 24-26 22 10" />
    {[520, 556, 592].map((x) => (
      <g key={x}>
        <circle className="fs" cx={x} cy="106" r="9" />
        <path d={`M${x - 12} 130a12 12 0 0 1 24 0`} />
      </g>
    ))}
    <text className="tx" x="89" y="152" textAnchor="middle">Como construído</text>
    <text className="tx" x="241" y="152" textAnchor="middle">Data book</text>
    <text className="tx" x="390" y="152" textAnchor="middle">Relatório e certificado</text>
    <text className="tx" x="556" y="152" textAnchor="middle">Treinamento</text>
  </svg>,
];

const SOLUTIONS = [
  {
    title: 'Inspeção de montagem',
    text: 'Conferência do que foi instalado contra o projeto, as especificações e as normas, antes de energizar ou pressurizar.',
  },
  {
    title: 'Testes a frio',
    text: 'Com o sistema desligado: isolação, continuidade, aperto, sentido de ligação, estanqueidade e ajustes de proteção.',
  },
  {
    title: 'Partida e testes a quente',
    text: 'Sistema em funcionamento: pressão, vazão, corrente, temperatura, intertravamentos e alarmes medidos e registrados.',
  },
  {
    title: 'Testes de aceitação na fábrica e no local',
    text: 'Acompanhamento do teste do equipamento no fornecedor e da repetição no local, antes do aceite e do pagamento final.',
  },
  {
    title: 'Entrega técnica',
    text: 'Desenhos como construído, data book com certificados e manuais, relatório de comissionamento e treinamento da equipe que vai operar.',
  },
];

export function CommissioningGallery() {
  return (
    <section className="mt-12">
      <Styles />
      <h2 className="font-display text-2xl font-semibold text-ink">O que o comissionamento verifica, em desenho</h2>
      <p className="mt-2 text-ink/70">
        A profundidade dos testes depende do sistema e do risco. O plano de comissionamento define o que será testado,
        como, por quem e qual resultado é aceito.
      </p>
      <div className="mt-5 grid gap-6 sm:grid-cols-2">
        {SOLUTIONS.map((item, index) => (
          <figure
            key={item.title}
            className={`rounded border-2 border-ink/10 bg-white p-4 ${index === SOLUTIONS.length - 1 ? 'sm:col-span-2' : ''}`}
          >
            {DRAWINGS[index]}
            <figcaption className="mt-3">
              <span className="block font-display text-lg font-semibold text-ink">{item.title}</span>
              <span className="mt-1 block text-sm leading-snug text-ink/70">{item.text}</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

const STEPS = [
  { title: 'Requisitos e plano', text: 'O que o dono espera de cada sistema e o plano de testes e critérios de aceite.', d: 'M10 6H30V34H10ZM15 13H25M15 19H25M15 25H21' },
  { title: 'Revisão de projeto', text: 'Leitura crítica do projeto para que ele possa ser testado e mantido.', d: 'M17 17m-10 0a10 10 0 1 0 20 0a10 10 0 1 0-20 0M25 25L35 35' },
  { title: 'Inspeção de montagem', text: 'Checklists por sistema durante a obra, com registro de pendências.', d: 'M8 6H32V36H8ZM13 15l3 3 5-6M24 15H28M13 26l3 3 5-6M24 26H28' },
  { title: 'Testes a frio', text: 'Ensaios com o sistema desligado e correção do que falhar.', d: 'M20 4V26M12 12L28 20M28 12L12 20M14 36H26M20 26V36' },
  { title: 'Partida e testes a quente', text: 'Operação assistida, medições e ajustes até atingir o projeto.', d: 'M20 22m-14 0a14 14 0 1 0 28 0M20 22L28 12M6 22H10M30 22H34' },
  { title: 'Entrega e garantia', text: 'Documentação, treinamento e reavaliação no período de garantia.', d: 'M20 6a11 11 0 1 0 0.01 0ZM15 17L19 21L26 13M14 27L11 37L20 33L29 37L26 27' },
];

export function CommissioningRoadmap() {
  return (
    <section className="mt-12">
      <Styles />
      <h2 className="font-display text-2xl font-semibold text-ink">Da especificação à entrega</h2>
      <ol className="mt-5 grid gap-x-6 gap-y-6 border-t-2 border-ink pt-5 sm:grid-cols-3">
        {STEPS.map((step, index) => (
          <li key={step.title} className="flex flex-col gap-1.5">
            <svg className="tm-il h-10 w-10" viewBox="0 0 40 40" aria-hidden="true">
              <path d={step.d} />
            </svg>
            <span className="font-mono text-xs uppercase tracking-wide text-signal-dark">Etapa {index + 1}</span>
            <h3 className="font-display text-lg font-semibold text-ink">{step.title}</h3>
            <p className="text-sm leading-snug text-ink/70">{step.text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
