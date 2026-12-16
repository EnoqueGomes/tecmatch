// Ilustrações da página /servicos/seguranca-de-maquinas-nr-12.
// Desenhos esquemáticos (SVG), sem dados de casos reais. Usam o mesmo estilo das ilustrações de ruído.
import { Styles } from './NoiseIllustrations';

const RED = '#C62828';

export function Nr12HeroScene() {
  const beams = [124, 140, 156, 172, 188, 204];
  return (
    <figure className="mt-10">
      <Styles />
      <svg
        className="tm-il block h-auto w-full rounded border-2 border-ink/10 bg-white"
        viewBox="0 0 640 260"
        role="img"
        aria-label="Transportador com motor coberto por proteção fixa, botão de parada de emergência e cortina de luz no acesso"
      >
        <defs>
          <pattern id="tm-grid2" width="20" height="20" patternUnits="userSpaceOnUse">
            <path className="sl" strokeWidth="1" d="M20 0H0V20" />
          </pattern>
          <pattern id="tm-mesh" width="8" height="8" patternUnits="userSpaceOnUse">
            <path className="sa" strokeWidth="1.2" d="M0 0L8 8M8 0L0 8" />
          </pattern>
        </defs>
        <rect width="640" height="260" fill="url(#tm-grid2)" stroke="none" opacity=".7" />
        <path d="M16 220H624" />
        {/* transportador */}
        <circle className="fs" cx="150" cy="158" r="14" />
        <circle className="fs" cx="450" cy="158" r="14" />
        <path d="M150 144H450M150 172H450" />
        <rect className="fs" x="166" y="172" width="8" height="48" />
        <rect className="fs" x="426" y="172" width="8" height="48" />
        <rect className="fs" x="240" y="118" width="42" height="26" />
        <rect className="fs" x="332" y="118" width="42" height="26" />
        {/* motor e transmissão sob proteção fixa */}
        <rect className="fs" x="44" y="158" width="56" height="38" rx="3" />
        <path d="M54 166V188M62 166V188M70 166V188" />
        <path strokeWidth="4" d="M100 177L140 162" />
        <rect x="32" y="134" width="132" height="70" fill="url(#tm-mesh)" />
        <rect x="32" y="134" width="132" height="70" />
        <path d="M60 204V220M136 204V220" />
        {/* parada de emergência */}
        <rect className="fs" x="296" y="190" width="20" height="30" />
        <circle cx="306" cy="184" r="13" fill="#F6D58A" />
        <circle cx="306" cy="184" r="8" fill={RED} />
        {/* cortina de luz */}
        <rect className="fs" x="500" y="110" width="10" height="110" />
        <rect className="fs" x="568" y="110" width="10" height="110" />
        {beams.map((y) => (
          <path key={y} className="sa" strokeDasharray="4 5" d={`M512 ${y}H566`} />
        ))}
        <text className="tx" x="98" y="124" textAnchor="middle">Proteção fixa</text>
        <text className="tx" x="306" y="244" textAnchor="middle">Parada de emergência</text>
        <text className="tx" x="539" y="98" textAnchor="middle">Cortina de luz</text>
        <text className="tx" x="300" y="40" textAnchor="middle">ILUSTRATIVO</text>
      </svg>
      <figcaption className="mt-2 text-sm text-ink/50">
        Proteções, dispositivos e comandos definidos a partir da apreciação de riscos de cada máquina.
      </figcaption>
    </figure>
  );
}

// Matriz 5 x 5: a cor sobe com severidade + probabilidade.
const MATRIX = Array.from({ length: 25 }, (_, k) => {
  const col = k % 5;
  const row = Math.floor(k / 5);
  const level = col + (4 - row); // 0 (baixo) a 8 (alto)
  const cls = level >= 7 ? 'n1' : level >= 5 ? 'n2' : level >= 4 ? 'n3' : level >= 2 ? 'n4' : 'n5';
  return { x: 50 + col * 24, y: 18 + row * 24, cls };
});

const DRAWINGS = [
  <svg key="risco" className="tm-il block h-auto w-full rounded border border-ink/10 bg-paper" viewBox="0 0 320 170" role="img" aria-label="Matriz de risco cinco por cinco ao lado de uma lista de verificação">
    {MATRIX.map((c) => (
      <rect key={`${c.x}-${c.y}`} className={c.cls} x={c.x} y={c.y} width="22" height="22" stroke="none" />
    ))}
    <rect x="48" y="16" width="122" height="122" strokeWidth="1.5" />
    <circle cx="157" cy="29" r="15" strokeWidth="2.5" />
    <text className="tx" x="109" y="156" textAnchor="middle">Probabilidade</text>
    <text className="tx" x="34" y="77" textAnchor="middle" transform="rotate(-90 34 77)">Severidade</text>
    <rect className="fs" x="200" y="22" width="96" height="120" rx="2" />
    {[44, 70, 96, 122].map((y, i) => (
      <g key={y}>
        <rect x="212" y={y - 8} width="12" height="12" rx="2" />
        {i < 3 && <path className="sa" strokeWidth="2.5" d={`M214 ${y - 2}L217 ${y + 1}L223 ${y - 6}`} />}
        <path className="sl" d={`M232 ${y - 2}H284`} />
      </g>
    ))}
  </svg>,
  <svg key="distancia" className="tm-il block h-auto w-full rounded border border-ink/10 bg-paper" viewBox="0 0 320 170" role="img" aria-label="Braço tentando alcançar uma engrenagem atrás de uma tela de proteção, com a distância de segurança cotada">
    <path d="M10 150H310" />
    <rect x="150" y="26" width="14" height="124" fill="url(#tm-mesh)" />
    <rect x="150" y="26" width="14" height="124" />
    <circle className="fs" cx="244" cy="84" r="28" />
    <circle className="sa" cx="244" cy="84" r="32" strokeWidth="6" strokeDasharray="6 6" />
    <circle className="fa" cx="244" cy="84" r="8" stroke="none" />
    <path className="fs" d="M20 98C60 92 100 90 136 86L148 84L148 96L136 98C100 102 60 108 20 112Z" />
    <path d="M164 128H212M164 122V134M212 122V134" />
    <text className="tx" x="188" y="166" textAnchor="middle">Distância de segurança</text>
    <text className="tx" x="157" y="18" textAnchor="middle">Proteção</text>
    <text className="tx" x="244" y="134" textAnchor="middle">Perigo</text>
  </svg>,
  <svg key="intertravada" className="tm-il block h-auto w-full rounded border border-ink/10 bg-paper" viewBox="0 0 320 170" role="img" aria-label="Máquina com porta de proteção aberta e chave de intertravamento que desliga a máquina">
    <path d="M10 150H310" />
    <rect className="fs" x="150" y="34" width="140" height="116" />
    <circle className="fs" cx="220" cy="92" r="26" />
    <circle className="sa" cx="220" cy="92" r="30" strokeWidth="6" strokeDasharray="6 6" />
    <path d="M150 34L96 48V136L150 150" fill="url(#tm-mesh)" />
    <path d="M150 34L96 48V136L150 150" />
    <rect className="fa" x="152" y="62" width="14" height="22" />
    <rect className="fs" x="134" y="68" width="14" height="10" />
    <circle cx="272" cy="50" r="9" fill={RED} stroke="none" />
    <path stroke="#FFFFFF" strokeWidth="2.5" d="M267 50H277" />
    <text className="tx" x="160" y="22" textAnchor="middle">Chave de intertravamento</text>
    <text className="tx" x="200" y="166" textAnchor="middle">Porta aberta = máquina parada</text>
  </svg>,
  <svg key="bloqueio" className="tm-il block h-auto w-full rounded border border-ink/10 bg-paper" viewBox="0 0 320 170" role="img" aria-label="Painel elétrico com chave seccionadora travada por cadeado e etiqueta de bloqueio">
    <path d="M10 150H310" />
    <rect className="fs" x="70" y="18" width="120" height="132" rx="2" />
    <path className="sl" d="M84 34H176M84 46H150" />
    <circle className="fs" cx="130" cy="92" r="24" />
    <rect className="fs" x="122" y="62" width="16" height="60" rx="3" />
    <path strokeWidth="4" d="M166 84V70a12 12 0 0 1 24 0V84" />
    <rect className="fa" x="158" y="84" width="40" height="32" rx="3" />
    <circle className="fs" cx="178" cy="98" r="4" stroke="none" />
    <path d="M198 106L212 112" />
    <rect className="fs" x="210" y="100" width="92" height="40" rx="3" transform="rotate(6 256 120)" />
    <text className="tx" x="256" y="117" textAnchor="middle" transform="rotate(6 256 120)" style={{ fill: RED }}>NÃO OPERE</text>
    <text className="tx" x="256" y="133" textAnchor="middle" transform="rotate(6 256 120)" style={{ fontSize: 12 }}>manutenção</text>
    <text className="tx" x="130" y="166" textAnchor="middle">Seccionadora bloqueada</text>
  </svg>,
  <svg key="comando" className="tm-il block h-auto w-full rounded border border-ink/10 bg-paper" viewBox="0 0 640 170" role="img" aria-label="Diagrama de blocos do sistema de comando de segurança: sensores, relé de segurança com dois canais, contatores K1 e K2 e motor">
    {[
      { x: 20, t1: 'Entrada', t2: 'sensores', t3: 'e botões' },
      { x: 186, t1: 'Lógica', t2: 'relé de', t3: 'segurança' },
      { x: 352, t1: 'Saída', t2: 'contatores', t3: 'K1 e K2' },
    ].map((b) => (
      <g key={b.t1}>
        <rect className="fs" x={b.x} y="40" width="130" height="80" rx="3" />
        <text className="tx" x={b.x + 65} y="66" textAnchor="middle" style={{ fill: '#14213D', fontSize: 15 }}>{b.t1}</text>
        <text className="tx" x={b.x + 65} y="88" textAnchor="middle">{b.t2}</text>
        <text className="tx" x={b.x + 65} y="104" textAnchor="middle">{b.t3}</text>
      </g>
    ))}
    {[150, 316, 482].map((x) => (
      <g key={x}>
        <path className="sa" strokeWidth="2.5" d={`M${x} 68H${x + 32}M${x + 26} 62L${x + 32} 68L${x + 26} 74`} />
        <path className="sa" strokeWidth="2.5" d={`M${x} 92H${x + 32}M${x + 26} 86L${x + 32} 92L${x + 26} 98`} />
      </g>
    ))}
    <circle className="fs" cx="566" cy="80" r="40" />
    <text className="tx" x="566" y="86" textAnchor="middle" style={{ fill: '#14213D', fontSize: 18 }}>M</text>
    <text className="tx" x="320" y="150" textAnchor="middle">Dois canais independentes: uma falha não impede a parada</text>
    <text className="tx" x="320" y="24" textAnchor="middle">ILUSTRATIVO</text>
  </svg>,
];

const SOLUTIONS = [
  {
    title: 'Apreciação de riscos',
    text: 'Cada perigo é estimado por severidade e probabilidade (ABNT NBR ISO 12100), para corrigir primeiro o que é mais grave.',
  },
  {
    title: 'Distâncias de segurança',
    text: 'Proteções posicionadas de modo que mãos e braços não alcancem a zona de perigo (ABNT NBR ISO 13857).',
  },
  {
    title: 'Proteções móveis intertravadas',
    text: 'Abrir a proteção para a máquina, que só volta a funcionar com ela fechada (ISO 14119 e ABNT NBR ISO 14120).',
  },
  {
    title: 'Bloqueio de energia na manutenção',
    text: 'Dispositivos e procedimento para intervir com a máquina desenergizada, travada e sinalizada.',
  },
  {
    title: 'Sistema de comando de segurança',
    text: 'Sensores, lógica e contatores redundantes, na categoria que a apreciação de riscos exigir (ABNT NBR 14153 e ISO 13849-1).',
  },
];

export function Nr12SolutionsGallery() {
  return (
    <section className="mt-12">
      <Styles />
      <h2 className="font-display text-2xl font-semibold text-ink">O que a adequação envolve, em desenho</h2>
      <p className="mt-2 text-ink/70">
        A NR-12 não pede a mesma solução para todas as máquinas. A apreciação de riscos define qual combinação de
        proteções, dispositivos e procedimentos cada uma precisa.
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
  { title: 'Inventário', text: 'Lista das máquinas com tipo, capacidade e localização.', d: 'M10 6H30V34H10ZM15 13H25M15 19H25M15 25H21' },
  { title: 'Apreciação de riscos', text: 'Perigos, zonas de risco e nível de cada um, máquina a máquina.', d: 'M20 5L36 33H4ZM20 15V23M20 28V28.5' },
  { title: 'Plano de ação', text: 'Medidas priorizadas, com prazos e responsáveis.', d: 'M6 8H34V34H6ZM6 15H34M13 4V11M27 4V11M12 22H18M12 28H24' },
  { title: 'Projeto', text: 'Especificação de proteções, dispositivos e sistema de comando, com memorial.', d: 'M8 32L28 12L32 16L12 36H8ZM24 16L28 20' },
  { title: 'Implantação', text: 'Acompanhamento técnico da fabricação e da instalação.', d: 'M8 30L22 16M18 12a7 7 0 1 0 10 10l6 6-4 4-6-6' },
  { title: 'Validação e laudo', text: 'Testes das proteções e laudo de conformidade com ART.', d: 'M20 6a11 11 0 1 0 0.01 0ZM15 17L19 21L26 13M14 27L11 37L20 33L29 37L26 27' },
];

export function Nr12Roadmap() {
  return (
    <section className="mt-12">
      <Styles />
      <h2 className="font-display text-2xl font-semibold text-ink">Do diagnóstico ao laudo</h2>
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
