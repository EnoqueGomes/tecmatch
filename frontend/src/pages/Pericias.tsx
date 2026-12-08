import {
  Building2,
  ClipboardList,
  FileSearch,
  FileWarning,
  Gavel,
  HardHat,
  MessageCircle,
  Ruler,
  Scale,
  Search,
  ShieldCheck,
  Stamp,
  Users,
  Warehouse,
  Wrench,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/Button';
import { LinkedInCallout } from '@/components/ui/LinkedInCallout';
import { PERICIAS_FAQ } from '@/content/faq';
import { META } from '@/content/meta';
import { COMPANY, REGIONS, REGIONS_TEXT } from '@/content/site';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';

// Página de vistorias, perícias e assistência técnica pericial.
// Endereço: /vistorias-e-pericias

const ACTIVITIES = [
  {
    icon: Search,
    title: 'Acompanhamento de diligências',
    description:
      'Um engenheiro da TecMatch acompanha o perito judicial no local, aponta os pontos técnicos relevantes e garante que nada importante fique fora da avaliação.',
  },
  {
    icon: Scale,
    title: 'Suporte ao setor jurídico',
    description:
      'Entregamos subsídios técnicos para a redação de quesitos estratégicos, para que a pergunta certa seja feita ao perito.',
  },
  {
    icon: ClipboardList,
    title: 'Elaboração de pareceres técnicos',
    description:
      'Laudos e pareceres claros, precisos e fundamentados em norma, prontos para instruir o processo ou orientar uma decisão interna.',
  },
  {
    icon: Users,
    title: 'Representação como perito assistente',
    description:
      'Atuamos como assistente técnico da parte, com ética e posicionamento técnico sólido, em todas as fases da perícia.',
  },
  {
    icon: FileWarning,
    title: 'Impugnação de laudos',
    description:
      'Quando o laudo apresenta inconsistências, omissões ou conclusões que não condizem com os fatos, preparamos a contestação técnica.',
  },
];

const ADVISORY = [
  {
    tag: 'Em campo',
    icon: FileSearch,
    title: 'Acompanhamento detalhado',
    description:
      'Seguimos a diligência no ambiente de trabalho ou no local vistoriado e fechamos com um parecer técnico completo, que registra medições, condições observadas e análises.',
  },
  {
    tag: 'Após o laudo',
    icon: Gavel,
    title: 'Atuação diante de laudo desfavorável',
    description:
      'Montamos subsídios para a manifestação da parte e quesitos suplementares, aprofundamos a análise do caso e evidenciamos o que não se sustenta tecnicamente.',
  },
  {
    tag: 'Em todas as etapas',
    icon: ShieldCheck,
    title: 'Conformidade legal',
    description: 'Pareceres e subsídios alinhados à legislação aplicável ao caso.',
  },
];

const LEGAL_BASES = [
  'NRs · Portaria 3.214/78',
  'CLT',
  'Código de Processo Civil',
  'Código de Processo Penal',
  'Legislação ambiental',
  'NBRs',
  'Código de Defesa do Consumidor',
];

const SERVICE_GROUPS = [
  {
    icon: HardHat,
    title: 'Perícias trabalhistas',
    subtitle: 'Apoio técnico em ações e fiscalizações.',
    items: [
      ['Insalubridade', 'NR-15'],
      ['Periculosidade', 'NR-16'],
      ['Acidente de trabalho', ''],
      ['Ergonomia', 'NR-17'],
      ['Doença ocupacional', ''],
    ],
  },
  {
    icon: Wrench,
    title: 'Máquinas e instalações',
    subtitle: 'Laudos para equipamentos e sistemas.',
    items: [
      ['Segurança em máquinas e equipamentos', 'NR-12'],
      ['Instalações elétricas', 'NR-10'],
      ['Caldeiras e vasos de pressão', 'NR-13'],
      ['Trabalho em altura', 'NR-35'],
      ['Espaços confinados', 'NR-33'],
    ],
  },
  {
    icon: Building2,
    title: 'Vistorias de edificações e imóveis',
    subtitle: 'Inspeção, avaliação e patologias.',
    items: [
      ['Vistoria cautelar de vizinhança', ''],
      ['Inspeção predial e patologias construtivas', ''],
      ['Avaliação de imóveis rurais e industriais', ''],
      ['Vistoria de entrega e recebimento de obra', ''],
      ['Prevenção e combate a incêndio', ''],
    ],
  },
  {
    icon: Warehouse,
    title: 'Agroindústria e armazenagem',
    subtitle: 'Foco em unidades de grãos e cooperativas.',
    items: [
      ['Silos e unidades armazenadoras', ''],
      ['Risco de explosão por poeira', ''],
      ['Segurança em máquinas agrícolas', 'NR-31'],
      ['Laudos para seguradoras e auditorias', ''],
      ['Perícia ambiental', ''],
    ],
  },
];

const STEPS = [
  {
    title: 'Triagem',
    description: 'Você descreve o caso. Um engenheiro entende o objetivo, o prazo e os documentos disponíveis.',
  },
  {
    title: 'Proposta',
    description: 'Enviamos escopo, prazo e valor. A TecMatch seleciona e supervisiona o profissional do seu caso.',
  },
  {
    title: 'Vistoria ou diligência',
    description: 'Visita técnica, medições, registro e acompanhamento do perito quando houver processo.',
  },
  {
    title: 'Laudo ou parecer',
    description: 'Entrega do documento técnico, com ART, pronto para uso no processo ou na decisão interna.',
  },
];

const AUDIENCE = [
  { title: 'Empresas', description: 'Defesa técnica em ações trabalhistas, autuações e sinistros.' },
  { title: 'Cooperativas', description: 'Laudos e vistorias em unidades de recebimento, armazenagem e indústria.' },
  {
    title: 'Escritórios de advocacia',
    description: 'Perito assistente, quesitos e impugnação de laudos para o seu cliente.',
  },
  { title: 'Proprietários e síndicos', description: 'Vistorias, inspeção predial e laudos para resolver disputas.' },
];

const QUOTE_LINK = '/orcamento?servico=pericias';

export function Pericias() {
  useDocumentMeta(META.pericias);

  const whatsappHref = `https://wa.me/${COMPANY.whatsapp}?text=${encodeURIComponent(
    'Olá, TecMatch! Quero uma proposta de vistoria/perícia.',
  )}`;

  return (
    <div>
      {/* Abertura */}
      <section className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-16 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <span className="inline-flex items-center gap-2 rounded border-2 border-signal/40 bg-signal/5 px-3 py-1 text-sm font-medium text-signal-dark">
            <Stamp size={16} aria-hidden="true" />
            Vistorias e perícias
          </span>
          <h1 className="mt-4 font-display text-4xl font-semibold leading-tight text-ink md:text-5xl">
            Vistorias e perícias com assistência técnica de ponta a ponta
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-ink/70">
            Acompanhamos diligências, produzimos laudos e pareceres e contestamos laudos periciais com fundamentação
            técnica. Sua empresa, seu escritório ou sua cooperativa fala com um engenheiro desde o primeiro contato.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to={QUOTE_LINK}>
              <Button>Solicitar proposta</Button>
            </Link>
            <a href={whatsappHref} target="_blank" rel="noopener noreferrer">
              <Button variant="secondary">
                <MessageCircle size={18} aria-hidden="true" />
                Falar no WhatsApp
              </Button>
            </a>
          </div>
          <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 font-mono text-sm text-ink/60">
            <li>+ Laudos com ART</li>
            <li>+ Perito assistente</li>
            <li>+ Atendimento no {REGIONS.map((region) => region.uf).join(', ')}</li>
          </ul>
        </div>
        <HeroIllustration />
      </section>

      {/* Atuação técnica */}
      <section className="border-y-2 border-ink/10 bg-white">
        <div className="mx-auto max-w-6xl px-6 py-16">
          <p className="font-mono text-xs uppercase tracking-widest text-ink/50">Atuação técnica</p>
          <h2 className="mt-2 font-display text-3xl font-semibold text-ink">Como atuamos em processos periciais</h2>
          <p className="mt-3 max-w-3xl text-ink/70">
            Do primeiro quesito à resposta ao laudo do perito, a TecMatch cobre cada etapa do processo e mantém o setor
            jurídico informado.
          </p>
          <ul className="mt-8 border-t-2 border-ink">
            {ACTIVITIES.map(({ icon: Icon, title, description }) => (
              <li key={title} className="grid gap-3 border-b border-ink/10 py-6 md:grid-cols-[2.5rem_1fr_1.6fr] md:gap-8">
                <Icon size={24} className="text-signal-dark" aria-hidden="true" />
                <h3 className="font-display text-xl font-semibold text-ink">{title}</h3>
                <p className="text-ink/70">{description}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Assessoria */}
      <section className="bg-ink text-paper">
        <div className="mx-auto max-w-6xl px-6 py-16">
          <p className="font-mono text-xs uppercase tracking-widest text-paper/50">Assessoria</p>
          <h2 className="mt-2 font-display text-3xl font-semibold">Assessoria técnica estratégica em perícias</h2>
          <p className="mt-3 max-w-3xl text-paper/70">
            Três frentes que usamos para proteger o interesse do cliente, da vistoria ao recurso.
          </p>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {ADVISORY.map(({ tag, icon: Icon, title, description }) => (
              <article key={title} className="rounded border-2 border-paper/15 p-6">
                <Icon size={28} className="text-signal" aria-hidden="true" />
                <p className="mt-4 font-mono text-xs uppercase tracking-widest text-signal">{tag}</p>
                <h3 className="mt-2 font-display text-xl font-semibold">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-paper/70">{description}</p>
              </article>
            ))}
          </div>
          <ul className="mt-6 flex flex-wrap gap-2" aria-label="Bases legais e normativas">
            {LEGAL_BASES.map((base) => (
              <li key={base} className="rounded border border-paper/20 px-3 py-1 font-mono text-xs text-paper/70">
                {base}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Tipos de serviço */}
      <section className="mx-auto max-w-6xl px-6 py-16">
        <p className="font-mono text-xs uppercase tracking-widest text-ink/50">Tipos de serviço</p>
        <h2 className="mt-2 font-display text-3xl font-semibold text-ink">Principais tipos de vistoria e perícia</h2>
        <p className="mt-3 max-w-3xl text-ink/70">
          Se o seu caso não aparece na lista, fale com a gente. A equipe de engenharia avalia e indica o profissional
          adequado.
        </p>
        <div className="mt-8 grid gap-5 md:grid-cols-2">
          {SERVICE_GROUPS.map(({ icon: Icon, title, subtitle, items }) => (
            <div key={title} className="rounded border-2 border-ink/10 bg-white p-6">
              <Icon size={26} className="text-signal-dark" aria-hidden="true" />
              <h3 className="mt-3 font-display text-xl font-semibold text-ink">{title}</h3>
              <p className="mt-1 text-sm text-ink/60">{subtitle}</p>
              <ul className="mt-4">
                {items.map(([label, norm]) => (
                  <li
                    key={label}
                    className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 border-t border-ink/10 py-2.5 text-ink/80"
                  >
                    <span>{label}</span>
                    {norm && <span className="font-mono text-xs text-ink/50">{norm}</span>}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Como funciona */}
      <section className="border-y-2 border-ink/10 bg-white">
        <div className="mx-auto max-w-6xl px-6 py-16">
          <p className="font-mono text-xs uppercase tracking-widest text-ink/50">Como funciona</p>
          <h2 className="mt-2 font-display text-3xl font-semibold text-ink">Da primeira conversa ao parecer assinado</h2>
          <ol className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {STEPS.map((step, index) => (
              <li key={step.title} className="border-t-2 border-ink pt-4">
                <span className="font-mono text-xs uppercase tracking-widest text-signal-dark">Etapa {index + 1}</span>
                <h3 className="mt-2 font-display text-lg font-semibold text-ink">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink/70">{step.description}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Para quem + onde */}
      <section className="mx-auto max-w-6xl px-6 py-16">
        <h2 className="font-display text-3xl font-semibold text-ink">Quem contrata a TecMatch</h2>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {AUDIENCE.map((item) => (
            <div key={item.title} className="border-l-4 border-signal pl-4">
              <h3 className="font-display text-lg font-semibold text-ink">{item.title}</h3>
              <p className="mt-1 text-sm text-ink/70">{item.description}</p>
            </div>
          ))}
        </div>
        <p className="mt-10 max-w-3xl leading-relaxed text-ink/80">
          A sede é em {COMPANY.city}/{COMPANY.state} e atendemos vistorias e perícias em {REGIONS_TEXT}. Para outros
          estados, fale com a equipe para confirmar o seu caso.
        </p>
      </section>

      {/* Perguntas frequentes */}
      <section className="mx-auto max-w-6xl px-6 pb-16">
        <h2 className="font-display text-3xl font-semibold text-ink">Perguntas frequentes</h2>
        <div className="mt-6 flex max-w-3xl flex-col gap-6">
          {PERICIAS_FAQ.map((item) => (
            <div key={item.question}>
              <h3 className="font-display text-lg font-semibold text-ink">{item.question}</h3>
              <p className="mt-1 leading-relaxed text-ink/70">{item.answer}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Chamada final */}
      <section className="bg-blueprint text-paper">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-6 py-12 md:flex-row md:items-center">
          <div>
            <h2 className="font-display text-2xl font-semibold">Conte o caso e receba uma proposta</h2>
            <p className="mt-2 text-paper/70">
              Laudo, parecer, diligência ou impugnação: a equipe da TecMatch responde com escopo e prazo.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link to={QUOTE_LINK}>
              <Button>Solicitar proposta</Button>
            </Link>
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded border-2 border-paper px-5 py-2.5 text-sm font-medium text-paper transition-colors hover:bg-paper hover:text-ink"
            >
              <MessageCircle size={18} aria-hidden="true" />
              WhatsApp {COMPANY.whatsappDisplay}
            </a>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-6 py-12">
        <LinkedInCallout />
      </div>
    </div>
  );
}

// Ilustração da abertura: engenheiro vistoriando silos e uma edificação com trinca,
// e a "folha de laudo" com a estrutura de um parecer.
function HeroIllustration() {
  return (
    <div className="min-w-0">
      <svg
        viewBox="0 0 560 300"
        role="img"
        aria-label="Ilustração de um engenheiro vistoriando silos e uma edificação com trinca"
        className="block h-auto w-full rounded border-2 border-ink/10 bg-white"
        fill="none"
        stroke="#14213D"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <defs>
          <pattern id="pericias-grid" width="20" height="20" patternUnits="userSpaceOnUse">
            <path d="M20 0H0V20" stroke="#C9CCC4" strokeWidth={1} opacity={0.6} />
          </pattern>
        </defs>
        <rect width="560" height="300" fill="url(#pericias-grid)" stroke="none" />
        <path d="M16 270H544" />
        {[48, 116, 184].map((x) => (
          <g key={x}>
            <rect x={x} y={100} width={58} height={170} fill="#fff" />
            <path d={`M${x} 100L${x + 29} 68L${x + 58} 100Z`} fill="#D9822B" />
            <path d={`M${x} 140H${x + 58}M${x} 180H${x + 58}M${x} 220H${x + 58}`} stroke="#C9CCC4" />
          </g>
        ))}
        <rect x="276" y="160" width="150" height="110" fill="#fff" />
        {[
          [292, 176],
          [337, 176],
          [382, 176],
          [292, 220],
          [382, 220],
        ].map(([x, y]) => (
          <rect key={`${x}-${y}`} x={x} y={y} width="26" height="26" fill="#C9CCC4" stroke="none" />
        ))}
        <rect x="337" y="234" width="26" height="36" fill="#fff" />
        <path d="M276 136H426M276 128V144M426 128V144" />
        <text x="351" y="122" textAnchor="middle" fill="#14213D" stroke="none" fontFamily="IBM Plex Mono, monospace" fontSize="13">
          18,40 m
        </text>
        <circle cx="352" cy="195" r="34" fill="#fff" />
        <path d="M352 170L360 188L346 204L358 222" stroke="#D9822B" strokeWidth={4} />
        <path d="M376 220L400 246" strokeWidth={7} />
        <circle cx="480" cy="186" r="11" fill="#fff" />
        <path d="M467 183a13 11 0 0 1 26 0Z" fill="#D9822B" />
        <path d="M464 183H496" />
        <rect x="466" y="200" width="28" height="44" rx="4" fill="#fff" />
        <path d="M467 218H493" stroke="#D9822B" strokeWidth={3} />
        <path d="M473 244V270M487 244V270" />
        <rect x="498" y="212" width="22" height="30" rx="2" fill="#fff" />
        <path d="M503 222H515M503 229H515M503 236H511" stroke="#C9CCC4" />
        <text x="544" y="290" textAnchor="end" fill="#14213D" fillOpacity={0.5} stroke="none" fontFamily="IBM Plex Mono, monospace" fontSize="12">
          ESC. 1:200
        </text>
      </svg>

      <div className="relative mt-4 rounded border-2 border-ink/10 bg-white p-5 font-mono text-sm lg:-mt-10 lg:ml-10">
        <div className="flex flex-wrap items-baseline justify-between gap-2 border-b-2 border-ink pb-2">
          <span className="font-display text-base font-semibold text-ink">Laudo técnico</span>
          <span className="text-xs text-ink/50">Modelo ilustrativo</span>
        </div>
        <dl className="mt-3 grid grid-cols-[auto_1fr] gap-x-4 gap-y-1.5 text-ink/80">
          <dt className="text-ink/50">Objeto</dt>
          <dd>Vistoria técnica</dd>
          <dt className="text-ink/50">Normas</dt>
          <dd>NRs · NBRs · CPC</dd>
          <dt className="text-ink/50">Resp.</dt>
          <dd>Engenheiro + ART</dd>
        </dl>
        <ul className="mt-3 flex flex-col gap-1.5 text-ink/80">
          {['Diligência acompanhada em campo', 'Registro fotográfico e medições', 'Quesitos respondidos'].map((item) => (
            <li key={item} className="flex items-center gap-2">
              <Ruler size={14} className="shrink-0 text-signal-dark" aria-hidden="true" />
              {item}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
