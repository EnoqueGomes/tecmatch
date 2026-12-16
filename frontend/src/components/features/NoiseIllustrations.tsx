// Ilustrações da página /servicos/projeto-mitigacao-ruido-vibracao.
// Desenhos esquemáticos (SVG), sem dados de casos reais. As cores seguem o tema do site.

const CSS = `
.tm-il{stroke:#14213D;stroke-width:2;stroke-linecap:round;stroke-linejoin:round;fill:none}
.tm-il .fs{fill:#FFFFFF}.tm-il .fa{fill:#D9822B}.tm-il .fl{fill:#C9CCC4;stroke:none}
.tm-il .sa{stroke:#D9822B}.tm-il .sl{stroke:#C9CCC4}
.tm-il .tx{fill:#4A5568;stroke:none;font-family:"IBM Plex Mono",monospace;font-size:13px}
.tm-il .n1{fill:#B3261E}.tm-il .n2{fill:#E0662A}.tm-il .n3{fill:#F0A92B}.tm-il .n4{fill:#F6D58A}.tm-il .n5{fill:#5E8F82}
`;

export function Styles() {
  return <style>{CSS}</style>;
}

export function NoiseHeroScene() {
  return (
    <figure className="mt-10">
      <Styles />
      <svg className="tm-il block h-auto w-full rounded border-2 border-ink/10 bg-white" viewBox="0 0 560 340" role="img" aria-label="Ilustração de um equipamento industrial emitindo ruído, uma barreira acústica e uma residência vizinha, com níveis sonoros antes e depois da barreira">
      <defs><pattern id="tm-grid" width="20" height="20" patternUnits="userSpaceOnUse"><path className="sl" strokeWidth="1" d="M20 0H0V20"/></pattern></defs>
      <rect width="560" height="340" fill="url(#tm-grid)" stroke="none" opacity=".7"/>
      <path d="M16 290H544"/>
      
      <rect className="fs" x="34" y="150" width="130" height="140"/>
      <path className="fa" d="M34 150L99 112L164 150Z"/>
      <rect className="fl" x="50" y="200" width="30" height="30"/><rect className="fl" x="118" y="200" width="30" height="30"/>
      <rect className="fs" x="84" y="250" width="30" height="40"/>
      <rect className="fs" x="170" y="226" width="56" height="64" rx="3"/>
      <circle cx="198" cy="258" r="20"/><path className="sa" strokeWidth="3" d="M198 238V278M178 258H218M184 244L212 272M212 244L184 272"/>
      
      <path className="sa" strokeWidth="2.5" d="M240 236a34 34 0 0 1 0 44"/>
      <path className="sa" strokeWidth="2.5" d="M256 222a54 54 0 0 1 0 72"/>
      <path className="sa" strokeWidth="2.5" opacity=".7" d="M272 208a74 74 0 0 1 0 100"/>
      
      <rect className="fs" x="300" y="176" width="16" height="114"/>
      <path className="sl" d="M300 196H316M300 216H316M300 236H316M300 256H316M300 276H316"/>
      <path className="sa" strokeWidth="2" strokeDasharray="4 6" d="M330 248a20 20 0 0 1 0 28"/>
      
      <rect className="fs" x="404" y="214" width="108" height="76"/>
      <path className="fa" d="M396 216L458 172L520 216Z"/>
      <rect className="fl" x="420" y="232" width="24" height="24"/><rect className="fs" x="470" y="246" width="24" height="44"/>
      
      <text className="tx" x="198" y="214" textAnchor="middle">Fonte</text>
      <text className="tx" x="308" y="166" textAnchor="middle">Barreira</text>
      <text className="tx" x="458" y="160" textAnchor="middle">Receptor</text>
      <path d="M34 314H512M34 306V322M512 306V322"/>
      <text className="tx" x="273" y="334" textAnchor="middle">ILUSTRATIVO</text>
      </svg>
      <figcaption className="mt-2 text-sm text-ink/50">Fonte, caminho e receptor: o projeto atua em cada um deles.</figcaption>
    </figure>
  );
}

const SOLUTIONS = [
  { title: 'Enclausuramento acústico', text: 'Cabine com painéis isolantes e absorventes, ventilação com silenciador e acesso para manutenção.' },
  { title: 'Barreira acústica', text: 'Interrompe o caminho do som e cria uma zona de sombra acústica no receptor.' },
  { title: 'Silenciador', text: 'Reduz o ruído de fluxos de ar e gases, como a exaustão de geradores e ventiladores.' },
  { title: 'Sistema antivibratório', text: 'Molas, coxins e base de inércia isolam a máquina da laje e da estrutura.' },
  { title: 'Isolamento de salas de máquinas', text: 'Parede dupla, forro absorvente e porta acústica mantêm o ruído dentro da sala.' },
];

const DRAWINGS = [
  <>
      <svg className="tm-il block h-auto w-full rounded border border-ink/10 bg-paper" viewBox="0 0 320 170" role="img" aria-label="Corte de um enclausuramento acústico com painéis isolantes, ventilação com silenciador e o ruído reduzido do lado de fora">
      <defs><pattern id="tm-hatch" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path className="sa" strokeWidth="1.5" d="M0 0V6"/></pattern></defs>
      <path d="M10 150H310"/>
      <rect x="60" y="44" width="150" height="106" fill="url(#tm-hatch)"/>
      <rect className="fs" x="68" y="52" width="134" height="98"/>
      <rect className="fs" x="168" y="22" width="34" height="22"/><path className="sl" d="M174 22V44M180 22V44M186 22V44M192 22V44M198 22V44"/>
      <path d="M185 18V6M180 11L185 6L190 11"/>
      <rect className="fs" x="88" y="104" width="78" height="46" rx="3"/>
      <circle cx="110" cy="127" r="13"/><circle className="fa" cx="110" cy="127" r="4"/>
      <path d="M132 114H156M132 122H156M132 130H150"/>
      <path className="sa" strokeWidth="2.5" d="M150 88a22 22 0 0 1 18 10M140 76a36 36 0 0 1 32 18"/>
      <path className="sa" strokeWidth="2" strokeDasharray="3 5" d="M224 112a14 14 0 0 1 0 22"/>
      <rect className="fl" x="76" y="68" width="22" height="16"/>
      <text className="tx" x="135" y="166" textAnchor="middle">Painel isolante + absorvente</text>
      <text className="tx" x="214" y="16" textAnchor="start">Ventilação</text>
      <text className="tx" x="246" y="128">Fora</text>
      </svg>
  </>,
  <>
      <svg className="tm-il block h-auto w-full rounded border border-ink/10 bg-paper" viewBox="0 0 320 170" role="img" aria-label="Barreira acústica entre uma fonte industrial e uma casa, criando uma zona de sombra acústica atrás dela">
      <path className="fl" opacity=".55" d="M164 64L310 118V150H164Z"/>
      <path d="M10 150H310"/>
      <rect className="fs" x="20" y="104" width="46" height="46" rx="2"/>
      <circle cx="43" cy="127" r="13"/><path className="sa" strokeWidth="2.5" d="M43 114V140M30 127H56"/>
      <path className="sa" strokeWidth="2.5" d="M76 112a20 20 0 0 1 0 30M88 100a36 36 0 0 1 0 54"/>
      <path className="sa" strokeDasharray="4 5" d="M50 108L158 60"/>
      <path className="sa" strokeDasharray="4 5" d="M158 60Q190 72 236 112"/>
      <rect x="152" y="58" width="12" height="92" fill="url(#tm-hatch)"/>
      <rect className="fs" x="242" y="112" width="56" height="38"/>
      <path className="fa" d="M236 114L270 88L304 114Z"/>
      <rect className="fl" x="252" y="122" width="14" height="14"/><rect className="fs" x="276" y="126" width="12" height="24"/>
      <text className="tx" x="43" y="96" textAnchor="middle">Fonte</text>
      <text className="tx" x="158" y="48" textAnchor="middle">Barreira</text>
      <text className="tx" x="214" y="166" textAnchor="middle">Sombra acústica</text>
      </svg>
  </>,
  <>
      <svg className="tm-il block h-auto w-full rounded border border-ink/10 bg-paper" viewBox="0 0 320 170" role="img" aria-label="Gerador com a exaustão passando por um silenciador em corte, com ruído forte na entrada e fraco na saída">
      <path d="M10 150H310"/>
      <rect className="fs" x="14" y="90" width="96" height="60" rx="3"/>
      <path className="sl" d="M24 100V140M32 100V140M40 100V140M48 100V140"/>
      <circle cx="82" cy="120" r="14"/><circle className="fa" cx="82" cy="120" r="4"/>
      <path strokeWidth="8" d="M110 104H132"/>
      <rect className="fs" x="132" y="82" width="116" height="44" rx="22"/>
      <rect className="fl" x="152" y="90" width="12" height="28"/><rect className="fl" x="178" y="90" width="12" height="28"/><rect className="fl" x="204" y="90" width="12" height="28"/>
      <path className="sa" strokeWidth="2.5" d="M140 104C150 92 156 116 168 104S186 96 196 104S214 112 228 104"/>
      <path strokeWidth="8" d="M248 104H276V56"/>
      <path className="sa" strokeWidth="2" strokeDasharray="3 5" d="M266 44a12 12 0 0 1 20 0"/>
      <path className="sa" strokeWidth="2.5" d="M114 88a14 14 0 0 1 14 0M110 76a26 26 0 0 1 22 0"/>
      <text className="tx" x="62" y="166" textAnchor="middle">Gerador</text>
      <text className="tx" x="190" y="146" textAnchor="middle">Silenciador</text>
      <text className="tx" x="276" y="30" textAnchor="middle">Saída</text>
      </svg>
  </>,
  <>
      <svg className="tm-il block h-auto w-full rounded border border-ink/10 bg-paper" viewBox="0 0 320 170" role="img" aria-label="Bomba sobre base de inércia apoiada em molas, com vibração forte na máquina e quase nenhuma na laje">
      <rect className="fl" x="10" y="140" width="300" height="18"/>
      <rect className="fs" x="58" y="66" width="132" height="44" rx="3"/>
      <circle cx="94" cy="88" r="15"/><circle className="fa" cx="94" cy="88" r="5"/>
      <path d="M120 76H176M120 88H176M120 100H166"/>
      <rect x="50" y="110" width="148" height="14" fill="url(#tm-hatch)"/><rect x="50" y="110" width="148" height="14"/>
      <path className="sa" strokeWidth="2.5" d="M70 124V127L62 130L78 133L62 136L70 139V140M178 124V127L170 130L186 133L170 136L178 139V140"/>
      <path className="sa" strokeWidth="2.5" d="M46 74l-6 6 6 6M202 74l6 6-6 6"/>
      <rect className="fs" x="232" y="20" width="78" height="76" rx="2"/>
      <path className="sl" strokeWidth="2" d="M240 44c5-16 9 16 14 0s9 16 14 0 9 16 14 0 9 16 14 0"/>
      <path className="sa" strokeWidth="2" d="M240 76c5-4 9 4 14 0s9 4 14 0 9 4 14 0 9 4 14 0"/>
      <text className="tx" x="271" y="62" textAnchor="middle">máquina</text>
      <text className="tx" x="271" y="92" textAnchor="middle">laje</text>
      <text className="tx" x="124" y="56" textAnchor="middle">Bomba</text>
      <text className="tx" x="124" y="168" textAnchor="middle">Molas + base de inércia</text>
      </svg>
  </>,
  <>
      <svg className="tm-il block h-auto w-full rounded border border-ink/10 bg-paper" viewBox="0 0 640 170" role="img" aria-label="Corte de uma sala de máquinas com parede dupla isolante, painéis absorventes no forro e porta acústica, e uma casa vizinha protegida do lado de fora">
      <path d="M10 150H630"/>
      <rect x="60" y="30" width="16" height="120" fill="url(#tm-hatch)"/><rect x="60" y="30" width="16" height="120"/>
      <rect x="360" y="30" width="16" height="120" fill="url(#tm-hatch)"/><rect x="360" y="30" width="16" height="120"/>
      <rect x="60" y="18" width="316" height="12" fill="url(#tm-hatch)"/><rect x="60" y="18" width="316" height="12"/>
      <rect className="fs" x="76" y="30" width="284" height="120"/>
      <rect className="fl" x="96" y="34" width="46" height="10"/><rect className="fl" x="162" y="34" width="46" height="10"/><rect className="fl" x="228" y="34" width="46" height="10"/><rect className="fl" x="294" y="34" width="46" height="10"/>
      <rect className="fs" x="110" y="92" width="120" height="58" rx="3"/>
      <circle cx="146" cy="121" r="18"/><path className="sa" strokeWidth="2.5" d="M146 103V139M128 121H164"/>
      <path d="M184 104H218M184 116H218M184 128H210"/>
      <path className="sa" strokeWidth="2.5" d="M244 102a22 22 0 0 1 0 32M260 90a40 40 0 0 1 0 56"/>
      <rect className="fs" x="316" y="86" width="40" height="64"/><path d="M322 92H350V144H322"/><circle className="fa" cx="346" cy="120" r="3" stroke="none"/>
      <path className="sa" strokeWidth="2" strokeDasharray="3 5" d="M392 108a16 16 0 0 1 0 26"/>
      <rect className="fs" x="470" y="100" width="90" height="50"/>
      <path className="fa" d="M460 102L515 66L570 102Z"/>
      <rect className="fl" x="484" y="114" width="20" height="18"/><rect className="fs" x="526" y="118" width="18" height="32"/>
      <text className="tx" x="68" y="166" textAnchor="middle">Parede dupla</text>
      <text className="tx" x="218" y="62" textAnchor="middle">Painéis absorventes no forro</text>
      <text className="tx" x="336" y="166" textAnchor="middle">Porta acústica</text>
      <text className="tx" x="515" y="166" textAnchor="middle">Vizinho</text>
      </svg>
  </>,
];

export function NoiseSolutionsGallery() {
  return (
    <section className="mt-12">
      <Styles />
      <h2 className="font-display text-2xl font-semibold text-ink">As soluções, em desenho</h2>
      <p className="mt-2 text-ink/70">
        Cada solução é dimensionada pelo espectro de frequência medido, pela meta de redução e pelas condições de
        operação e manutenção do equipamento.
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

const LEGEND = [
  ['#B3261E', 'acima de 75 dB(A)'],
  ['#E0662A', '70 a 75'],
  ['#F0A92B', '65 a 70'],
  ['#F6D58A', '60 a 65'],
  ['#5E8F82', 'abaixo de 60'],
];

export function NoiseMapFigure() {
  return (
    <section className="mt-12">
      <Styles />
      <h2 className="font-display text-2xl font-semibold text-ink">Simulação: antes e depois</h2>
      <p className="mt-2 text-ink/70">
        O modelo de propagação sonora mostra, antes de qualquer obra, até onde cada faixa de ruído chega e quanto a
        intervenção reduz nas casas vizinhas.
      </p>
      <figure className="mt-5 rounded border-2 border-ink/10 bg-white p-4">
      <svg className="tm-il block h-auto w-full" viewBox="0 0 580 250" role="img" aria-label="Dois mapas de ruído vistos de cima: antes da intervenção as faixas de ruído alto alcançam as casas vizinhas; depois, com barreira e enclausuramento, as faixas ficam menores e as casas ficam na faixa mais baixa">
      <defs>
      <clipPath id="tm-pa"><rect x="0" y="24" width="275" height="210"/></clipPath>
      <clipPath id="tm-pb"><rect x="305" y="24" width="275" height="210"/></clipPath>
      </defs>
      <text className="tx" x="0" y="16">ANTES</text>
      <text className="tx" x="305" y="16">DEPOIS</text>
      <g clipPath="url(#tm-pa)">
      <rect className="n5" x="0" y="24" width="275" height="210" opacity=".35" stroke="none"/>
      <ellipse className="n5" cx="105" cy="130" rx="190" ry="120" stroke="none"/>
      <ellipse className="n4" cx="108" cy="130" rx="150" ry="96" stroke="none"/>
      <ellipse className="n3" cx="110" cy="130" rx="108" ry="70" stroke="none"/>
      <ellipse className="n2" cx="110" cy="130" rx="66" ry="44" stroke="none"/>
      <ellipse className="n1" cx="110" cy="130" rx="30" ry="22" stroke="none"/>
      </g>
      <g clipPath="url(#tm-pb)">
      <rect className="n5" x="305" y="24" width="275" height="210" opacity=".35" stroke="none"/>
      <ellipse className="n5" cx="405" cy="130" rx="130" ry="96" stroke="none"/>
      <ellipse className="n4" cx="410" cy="130" rx="90" ry="66" stroke="none"/>
      <ellipse className="n3" cx="410" cy="130" rx="58" ry="44" stroke="none"/>
      <ellipse className="n2" cx="412" cy="130" rx="34" ry="26" stroke="none"/>
      <ellipse className="n1" cx="414" cy="130" rx="14" ry="11" stroke="none"/>
      </g>
      <rect x="0" y="24" width="275" height="210" strokeWidth="1"/>
      <rect x="305" y="24" width="275" height="210" strokeWidth="1"/>
      <rect className="fs" x="30" y="90" width="64" height="80"/>
      <rect className="fs" x="335" y="90" width="64" height="80"/>
      <circle className="fs" cx="110" cy="130" r="6"/>
      <rect className="fs" x="404" y="122" width="18" height="16"/>
      <path strokeWidth="6" d="M462 70V190"/>
      <g className="fs"><rect x="214" y="52" width="22" height="18"/><rect x="236" y="120" width="22" height="18"/><rect x="214" y="186" width="22" height="18"/>
      <rect x="519" y="52" width="22" height="18"/><rect x="541" y="120" width="22" height="18"/><rect x="519" y="186" width="22" height="18"/></g>
      <text className="tx" x="62" y="186" textAnchor="middle">Galpão</text>
      <text className="tx" x="462" y="208" textAnchor="middle">Barreira</text>
      </svg>
        <figcaption className="mt-3 flex flex-wrap gap-x-4 gap-y-2 font-mono text-xs text-ink/60">
          {LEGEND.map(([color, label]) => (
            <span key={label} className="inline-flex items-center gap-1.5">
              <span className="inline-block h-3 w-3 rounded-sm" style={{ background: color }} />
              {label}
            </span>
          ))}
          <span>Mapa ilustrativo, sem dados de um caso real.</span>
        </figcaption>
      </figure>
    </section>
  );
}
