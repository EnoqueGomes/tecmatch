import {
  ArrowRight,
  BadgeCheck,
  ClipboardCheck,
  Cog,
  FileText,
  Flame,
  MessageCircle,
  Quote as QuoteIcon,
  Search,
  Warehouse,
  Wheat,
} from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AreaDrawing, HomeHeroScene } from '@/components/features/HomeIllustrations';
import { RegionalNetwork } from '@/components/features/RegionalNetwork';
import { Button } from '@/components/ui/Button';
import { LinkedInCallout } from '@/components/ui/LinkedInCallout';
import { VideoFacade } from '@/components/ui/VideoFacade';
import { CATEGORIES } from '@/content/categories';
import { HOME_FAQ } from '@/content/faq';
import { GUIDES } from '@/content/guides';
import { META } from '@/content/meta';
import { SERVICES, servicesOf } from '@/content/services';
import { COMPANY, HOME_VIDEO, PROOF_STATS, TESTIMONIALS } from '@/content/site';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';

const WHATSAPP_HOME = `https://wa.me/${COMPANY.whatsapp}?text=${encodeURIComponent(
  'Olá! Vim pelo site da TecMatch e gostaria de falar sobre um serviço de engenharia.',
)}`;

// Normas que a TecMatch aplica nos serviços publicados (mesma lista das páginas de serviço).
const NORMS = [
  'NR-10',
  'NR-12',
  'NR-33',
  'NR-35',
  'NBR 5410',
  'NBR 5419',
  'NBR 10151 e 10152',
  'NBR 15575',
  'ISO 9613-2',
  'Zonas 20, 21 e 22 (poeira combustível)',
];

// Mesmo passo a passo mostrado em cada página de serviço.
const ENGINEERING_STEPS = [
  {
    title: 'Você conta o que precisa',
    description: 'Peça um orçamento pelo site, comece pelo autodiagnóstico gratuito ou fale com a equipe no WhatsApp.',
  },
  {
    title: 'A TecMatch define escopo e proposta',
    description:
      'Entendemos o seu caso, por conversa e, quando necessário, visita técnica, e retornamos com escopo, prazo e valor.',
  },
  {
    title: 'Execução com responsabilidade técnica',
    description:
      'O trabalho é elaborado por engenheiro habilitado e entregue com ART. Quando o escopo pede outra especialidade, envolvemos profissionais da rede com registro conferido.',
  },
];

const STEPS = [
  {
    title: 'Descreva o serviço',
    description: 'Conte o que precisa, onde e qual o orçamento esperado. Leva menos de dois minutos.',
  },
  {
    title: 'Receba propostas',
    description: 'Profissionais da sua região enviam preço, prazo e como resolveriam o problema.',
  },
  {
    title: 'Escolha e contrate',
    description: 'Compare avaliações e propostas, converse pelo chat e feche com quem fizer mais sentido.',
  },
];

const SERVICE_ICONS = [Flame, Cog, Warehouse];

const AGRO_CARDS = [
  ...servicesOf('agro').map((service, index) => ({
    to: `/servicos/${service.slug}`,
    icon: SERVICE_ICONS[index] ?? Warehouse,
    title: service.title,
    description: service.description,
  })),
  {
    to: '/diagnostico-seguranca-silos',
    icon: ClipboardCheck,
    title: 'Autodiagnóstico gratuito',
    description: '20 perguntas, 5 minutos: veja o nível de adequação da sua unidade e os pontos críticos.',
  },
];

const VERIFICATION_STEPS = [
  {
    icon: FileText,
    text: 'O profissional informa o número do registro no Crea (engenheiros) ou no CRT (técnicos).',
  },
  {
    icon: Search,
    text: 'Nossa equipe confere o número na consulta pública do conselho.',
  },
  { icon: BadgeCheck, text: 'Só então o perfil recebe o selo de verificado.' },
];

// As seis áreas mostradas em cartões, com o desenho de cada uma.
const AREAS = [
  {
    area: 'agro',
    to: '/agroindustria',
    bg: 'bg-[#FCEBD8]',
    title: 'Agroindústria e grãos',
    text: 'Poeira combustível, NR-12, NR-33 e NR-35 em silos, armazéns, moinhos e fábricas de ração.',
  },
  {
    area: 'maquinas',
    to: '/servicos/seguranca-de-maquinas-nr-12',
    bg: 'bg-[#E3ECF5]',
    title: 'Segurança de máquinas (NR-12)',
    text: 'Apreciação de riscos, projeto de proteções e sistema de comando, e laudo de conformidade.',
  },
  {
    area: 'eletrica',
    to: '/servicos/projetos-eletricos-industriais',
    bg: 'bg-[#FFF4D6]',
    title: 'Engenharia elétrica',
    text: 'Projetos de baixa e média tensão, SPDA, aterramento, termografia e laudos de NR-10.',
  },
  {
    area: 'acustica',
    to: '/servicos/acustica-ruido-ambiental-vibracao',
    bg: 'bg-[#E4F0EA]',
    title: 'Acústica e vibração',
    text: 'Ruído ambiental e ocupacional, simulação e projetos de mitigação de ruído e vibração.',
  },
  {
    area: 'comissionamento',
    to: '/servicos/comissionamento-obras-equipamentos-instalacoes',
    bg: 'bg-[#EDE7F6]',
    title: 'Comissionamento',
    text: 'Inspeção de montagem, testes a frio e a quente e entrega técnica de obras e equipamentos.',
  },
  {
    area: 'pericias',
    to: '/vistorias-e-pericias',
    bg: 'bg-[#F3E6E3]',
    title: 'Vistorias e perícias',
    text: 'Perito assistente, pareceres técnicos, quesitos e impugnação de laudos.',
  },
] as const;

// Busca simples de serviço: compara as palavras digitadas com os títulos e descrições das páginas.
const normalize = (text: string) => text.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');

const SEARCHABLE = [
  ...SERVICES.map((service) => ({
    to: `/servicos/${service.slug}`,
    text: normalize(`${service.title} ${service.heading} ${service.description} ${service.slug}`),
  })),
  {
    to: '/vistorias-e-pericias',
    text: normalize('vistorias pericias perito assistente laudo judicial impugnacao parecer'),
  },
  {
    to: '/agroindustria',
    text: normalize('agroindustria graos silos armazem cooperativa moinho racao'),
  },
];

function findBestPage(query: string) {
  const words = normalize(query)
    .split(/[^a-z0-9-]+/)
    .filter((word) => word.length > 1);
  let best: { to: string; score: number } | undefined;
  for (const page of SEARCHABLE) {
    const score = words.filter((word) => page.text.includes(word)).length;
    if (score > 0 && (!best || score > best.score)) best = { to: page.to, score };
  }
  return best?.to;
}

const CHECK_ITEMS = ['Laudos e projetos com ART', 'Registro no Crea ou CRT conferido', 'Orçamento sem compromisso'];

const STEP_ICONS = [MessageCircle, FileText, BadgeCheck];

export function Landing() {
  useDocumentMeta(META.home);
  const navigate = useNavigate();
  const [query, setQuery] = useState('');
  const featuredGuides = GUIDES.filter((guide) => guide.sector !== 'agro').slice(0, 3);

  function handleSearch(event: FormEvent) {
    event.preventDefault();
    navigate(findBestPage(query) ?? '/servicos');
  }

  return (
    <div>
      <section className="overflow-hidden bg-ink text-white">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-12 px-6 pb-20 pt-14 md:pt-16">
          <div className="flex min-w-0 flex-[1_1_440px] flex-col gap-6">
            <p className="self-start rounded-full bg-signal/15 px-4 py-2 text-sm text-[#F2A65A]">
              Empresa de engenharia · Curitiba/PR · PR, SC, RS, SP, MS e MT
            </p>
            <h1 className="font-display text-4xl font-bold leading-[1.04] tracking-tight md:text-6xl">
              Engenharia com ART e profissionais técnicos <span className="text-[#F2A65A]">verificados</span>.
            </h1>
            <p className="max-w-xl text-lg leading-relaxed text-paper/75">
              Estudos, laudos e projetos para indústrias e agroindústrias, com a responsabilidade técnica de um
              engenheiro habilitado. Ou encontre o profissional certo na nossa rede.
            </p>
            <form
              onSubmit={handleSearch}
              role="search"
              className="flex max-w-xl flex-wrap gap-2 rounded-2xl bg-white p-2"
            >
              <label htmlFor="busca-servico" className="sr-only">
                Que serviço você precisa?
              </label>
              <input
                id="busca-servico"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Ex.: laudo NR-12, SPDA, ruído ambiental…"
                className="min-w-0 flex-[1_1_240px] rounded-xl px-4 py-3 text-base text-ink outline-none focus-visible:ring-2 focus-visible:ring-signal"
              />
              <Button type="submit" className="flex-none rounded-xl">
                <Search size={16} aria-hidden="true" />
                Buscar serviço
              </Button>
            </form>
            <div className="flex flex-wrap gap-3">
              <Link to="/orcamento">
                <Button>
                  Pedir orçamento
                  <ArrowRight size={16} aria-hidden="true" />
                </Button>
              </Link>
              <a href={WHATSAPP_HOME} target="_blank" rel="noopener noreferrer">
                <Button variant="outlineLight">
                  <MessageCircle size={16} aria-hidden="true" />
                  Falar no WhatsApp
                </Button>
              </a>
            </div>
            <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-paper/75">
              {CHECK_ITEMS.map((item) => (
                <li key={item} className="flex items-center gap-2">
                  <BadgeCheck size={16} className="text-[#F2A65A]" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="min-w-0 flex-[1_1_420px]">
            <HomeHeroScene />
          </div>
        </div>
      </section>

      <section className="border-b border-ink/10 bg-white py-5" aria-label="Normas atendidas">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-x-3 gap-y-2 px-6">
          <p className="mr-2 text-sm text-ink/60">Normas que aplicamos</p>
          <ul className="flex flex-wrap gap-2">
            {NORMS.map((norm) => (
              <li key={norm} className="rounded-full bg-paper px-3 py-1.5 text-sm text-ink/85">
                {norm}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-10 pt-20" aria-labelledby="areas-title">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-2xl">
            <h2
              id="areas-title"
              className="font-display text-3xl font-bold leading-tight tracking-tight text-ink md:text-4xl"
            >
              O que a TecMatch faz, com ART
            </h2>
            <p className="mt-3 text-lg text-ink/70">
              Escolha a área. Cada uma tem página própria, com o que entregamos e como funciona.
            </p>
          </div>
          <Link to="/servicos" className="font-semibold text-signal-dark hover:underline">
            Ver todos os serviços →
          </Link>
        </div>
        <ul className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {AREAS.map((item) => (
            <li key={item.area}>
              <Link
                to={item.to}
                className="group flex h-full flex-col overflow-hidden rounded-3xl border border-ink/10 bg-white transition-shadow hover:shadow-lg"
              >
                <div className={`flex h-36 items-center justify-center ${item.bg}`}>
                  <AreaDrawing area={item.area} />
                </div>
                <div className="flex flex-1 flex-col gap-2 p-6">
                  <h3 className="font-display text-xl font-semibold text-ink">{item.title}</h3>
                  <p className="text-[15px] leading-relaxed text-ink/70">{item.text}</p>
                  <span className="mt-auto pt-2 text-sm font-semibold text-signal-dark group-hover:underline">
                    Ver serviços →
                  </span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-14" aria-label="Dois jeitos de contratar">
        <div className="grid gap-5 lg:grid-cols-2">
          <div className="flex flex-col gap-4 rounded-3xl bg-ink p-8 text-white md:p-10">
            <span className="text-sm text-[#F2A65A]">TecMatch Gerenciado</span>
            <h2 className="font-display text-3xl font-bold leading-tight">
              Contrate a TecMatch e receba o trabalho pronto
            </h2>
            <p className="text-lg leading-relaxed text-paper/75">
              Um só contato do início à entrega. A TecMatch assume o projeto técnico com equipe própria e, quando
              preciso, profissionais selecionados da rede.
            </p>
            <ol className="mt-1 flex flex-col gap-3">
              {ENGINEERING_STEPS.map((step, index) => (
                <li key={step.title} className="flex gap-3 text-[15px] text-paper/80">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-signal font-display text-sm font-bold text-ink">
                    {index + 1}
                  </span>
                  <span>
                    <strong className="text-white">{step.title}.</strong> {step.description}
                  </span>
                </li>
              ))}
            </ol>
            <div className="mt-auto flex flex-wrap gap-3 pt-3">
              <Link to="/orcamento">
                <Button>Pedir orçamento</Button>
              </Link>
              <Link to="/servico-gerenciado">
                <Button variant="outlineLight">Conhecer o Gerenciado</Button>
              </Link>
            </div>
          </div>
          <div className="flex flex-col gap-4 rounded-3xl bg-[#FCEBD8] p-8 md:p-10">
            <span className="text-sm text-[#8A4E14]">Marketplace</span>
            <h2 className="font-display text-3xl font-bold leading-tight text-ink">
              Publique o serviço e compare propostas
            </h2>
            <p className="text-lg leading-relaxed text-[#4A3A2A]">
              Engenheiros e técnicos da sua região enviam preço, prazo e como vão resolver.
            </p>
            <ol className="mt-1 flex flex-col gap-3">
              {STEPS.map((step, index) => (
                <li key={step.title} className="flex gap-3 text-[15px] text-[#4A3A2A]">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-ink font-display text-sm font-bold text-white">
                    {index + 1}
                  </span>
                  <span>
                    <strong className="text-ink">{step.title}.</strong> {step.description}
                  </span>
                </li>
              ))}
            </ol>
            <div className="rounded-2xl bg-white/70 p-4 text-sm text-[#4A3A2A]">
              <p className="font-semibold text-ink">Como o selo de verificado é concedido</p>
              <ul className="mt-2 flex flex-col gap-1.5">
                {VERIFICATION_STEPS.map(({ icon: Icon, text }) => (
                  <li key={text} className="flex gap-2">
                    <Icon size={16} className="mt-0.5 shrink-0 text-signal-dark" aria-hidden="true" />
                    {text}
                  </li>
                ))}
              </ul>
            </div>
            <div className="mt-auto flex flex-wrap gap-3 pt-3">
              <Link to="/registro">
                <Button variant="dark">Publicar um serviço</Button>
              </Link>
              <Link to="/buscar">
                <Button variant="secondary">Buscar profissionais</Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-6 pb-16">
        <RegionalNetwork />
      </div>

      <section className="bg-ink py-20" aria-labelledby="agro-title">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 md:grid-cols-5">
          <div className="md:col-span-2">
            <span className="inline-flex items-center gap-2 rounded-full bg-signal/15 px-4 py-2 text-sm text-[#F2A65A]">
              <Wheat size={16} aria-hidden="true" />
              Agroindústria
            </span>
            <h2 id="agro-title" className="mt-5 font-display text-3xl font-bold leading-tight text-white md:text-4xl">
              Segurança em unidades de grãos, do silo à expedição
            </h2>
            <p className="mt-4 text-paper/75">
              Poeira combustível, máquinas, espaços confinados e trabalho em altura concentram os riscos mais graves da
              armazenagem. A TecMatch elabora estudos, laudos e projetos com ART para cooperativas, cerealistas,
              indústrias e terminais.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link to="/orcamento?servico=agro">
                <Button>Pedir orçamento</Button>
              </Link>
              <Link to="/agroindustria">
                <Button variant="outlineLight">Ver soluções para o agro</Button>
              </Link>
            </div>
          </div>
          <ul className="grid gap-4 sm:grid-cols-2 md:col-span-3">
            {AGRO_CARDS.map(({ to, icon: Icon, title, description }) => (
              <li key={to}>
                <Link
                  to={to}
                  className="block h-full rounded-2xl bg-white/[0.06] p-6 ring-1 ring-white/10 transition hover:bg-white/10 hover:ring-signal"
                >
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-signal/15">
                    <Icon size={22} className="text-[#F2A65A]" aria-hidden="true" />
                  </span>
                  <h3 className="mt-4 font-display text-lg font-semibold text-white">{title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-paper/70">{description}</p>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-20" aria-labelledby="video-title">
        <div className="grid items-center gap-10 md:grid-cols-5">
          <div className="overflow-hidden rounded-3xl md:col-span-3">
            <VideoFacade video={HOME_VIDEO} />
          </div>
          <div className="md:col-span-2">
            <p className="text-sm font-medium text-signal-dark">Assista em 1 minuto</p>
            <h2 id="video-title" className="mt-2 font-display text-3xl font-bold leading-tight text-ink">
              Um bom estudo vai além do problema
            </h2>
            <p className="mt-3 leading-relaxed text-ink/75">
              Apontar o pó combustível não resolve nada sozinho. O estudo da TecMatch entrega recomendações e
              procedimentos para reduzir e controlar o acúmulo, sem trocar equipamentos.
            </p>
            <ul className="mt-4 flex flex-col gap-2 text-[15px] text-ink/80">
              {[
                'Mapa dos pontos de emissão e plano de ação com prioridades',
                'Procedimentos de limpeza e controle de fontes de ignição',
                'Documento com ART de engenheiro habilitado',
              ].map((item) => (
                <li key={item} className="flex gap-2">
                  <ClipboardCheck size={18} className="mt-0.5 shrink-0 text-moss" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
            <div className="mt-6">
              <Link to="/diagnostico-seguranca-silos">
                <Button>
                  Fazer o autodiagnóstico gratuito
                  <ArrowRight size={16} aria-hidden="true" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-20" aria-labelledby="como-trabalhamos-title">
        <div className="mx-auto max-w-7xl px-6">
          <h2
            id="como-trabalhamos-title"
            className="max-w-2xl font-display text-3xl font-bold leading-tight text-ink md:text-4xl"
          >
            Do primeiro contato ao documento assinado
          </h2>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {ENGINEERING_STEPS.map((step, index) => {
              const Icon = STEP_ICONS[index] ?? FileText;
              return (
                <div key={step.title} className="flex flex-col gap-3 rounded-3xl bg-paper p-7">
                  <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-ink">
                    <Icon size={26} className="text-[#F2A65A]" aria-hidden="true" />
                  </span>
                  <h3 className="font-display text-xl font-semibold text-ink">{step.title}</h3>
                  <p className="leading-relaxed text-ink/70">{step.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {(PROOF_STATS.length > 0 || TESTIMONIALS.length > 0) && (
        <section className="bg-ink py-20" aria-labelledby="prova-title">
          <div className="mx-auto max-w-7xl px-6">
            <h2 id="prova-title" className="font-display text-3xl font-bold text-white">
              Quem já trabalhou com a TecMatch
            </h2>
            {PROOF_STATS.length > 0 && (
              <dl className="mt-8 grid gap-6 sm:grid-cols-2 md:grid-cols-4">
                {PROOF_STATS.map((stat) => (
                  <div key={stat.label} className="rounded-2xl bg-white/[0.06] p-5">
                    <dt className="sr-only">{stat.label}</dt>
                    <dd className="font-display text-4xl font-bold text-white">{stat.value}</dd>
                    <p className="mt-1 text-sm text-paper/70" aria-hidden="true">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </dl>
            )}
            {TESTIMONIALS.length > 0 && (
              <div className="mt-10 grid gap-6 md:grid-cols-2">
                {TESTIMONIALS.map((item) => (
                  <figure key={item.name} className="rounded-2xl bg-white/[0.06] p-6">
                    <QuoteIcon size={20} className="text-signal" aria-hidden="true" />
                    <blockquote className="mt-3 text-paper/90">{item.quote}</blockquote>
                    <figcaption className="mt-4 text-sm text-paper/60">
                      <span className="font-medium text-white">{item.name}</span>, {item.role}
                      {item.company && ` · ${item.company}`}
                    </figcaption>
                  </figure>
                ))}
              </div>
            )}
          </div>
        </section>
      )}

      <section className="mx-auto max-w-7xl px-6 py-20">
        <h2 className="font-display text-2xl font-bold text-ink">Áreas dos profissionais da rede</h2>
        <div className="mt-6 flex flex-wrap gap-2">
          {CATEGORIES.map((category) => (
            <Link
              key={category.slug}
              to={`/buscar?category=${category.slug}`}
              className="rounded-full border border-ink/15 bg-white px-4 py-2 text-sm text-ink transition-colors hover:border-ink hover:bg-ink hover:text-white"
            >
              {category.name}
            </Link>
          ))}
        </div>
      </section>

      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="font-display text-3xl font-bold leading-tight text-ink">
                Guias para quem contrata serviço técnico
              </h2>
              <p className="mt-2 max-w-xl text-ink/70">
                Normas, registro profissional e o que conferir antes de fechar negócio.
              </p>
            </div>
            <Link to="/blog" className="font-semibold text-signal-dark hover:underline">
              Ver todos os guias →
            </Link>
          </div>
          <div className="mt-9 grid gap-5 md:grid-cols-3">
            {featuredGuides.map((guide) => (
              <article key={guide.slug} className="flex flex-col gap-2 rounded-3xl bg-paper p-7">
                <p className="text-sm font-medium text-signal-dark">{guide.category}</p>
                <h3 className="font-display text-lg font-semibold leading-snug text-ink">
                  <Link to={`/blog/${guide.slug}`} className="hover:text-blueprint">
                    {guide.title}
                  </Link>
                </h3>
                <p className="text-sm leading-relaxed text-ink/70">{guide.description}</p>
              </article>
            ))}
          </div>
          <LinkedInCallout className="mt-10" />
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-6 py-20">
        <h2 className="font-display text-3xl font-bold text-ink">Perguntas frequentes</h2>
        <div className="mt-8 flex flex-col gap-3">
          {HOME_FAQ.map((item) => (
            <details key={item.question} className="group rounded-2xl bg-white p-5 open:shadow-sm">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-lg font-semibold text-ink">
                {item.question}
                <span
                  className="text-2xl leading-none text-signal-dark transition-transform group-open:rotate-45"
                  aria-hidden="true"
                >
                  +
                </span>
              </summary>
              <p className="mt-3 leading-relaxed text-ink/75">{item.answer}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="px-6 pb-20" aria-labelledby="cta-final-title">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-6 rounded-[28px] bg-signal px-8 py-12 md:px-12">
          <div className="max-w-2xl">
            <h2 id="cta-final-title" className="font-display text-3xl font-bold leading-tight text-ink md:text-4xl">
              Conte o que a sua unidade precisa
            </h2>
            <p className="mt-3 text-lg text-[#3A2410]">
              Você recebe uma proposta com escopo, prazo e valor. Sem compromisso e sem tabela genérica: cada caso é
              analisado pela equipe técnica.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link to="/orcamento">
              <Button variant="dark">
                Pedir orçamento
                <ArrowRight size={16} aria-hidden="true" />
              </Button>
            </Link>
            <a href={WHATSAPP_HOME} target="_blank" rel="noopener noreferrer">
              <Button variant="light">
                <MessageCircle size={16} aria-hidden="true" />
                Falar no WhatsApp
              </Button>
            </a>
          </div>
        </div>
      </section>

      <section className="px-6 pb-20">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-6 rounded-[28px] border border-ink/10 bg-white px-8 py-10 md:px-12">
          <div>
            <h2 className="font-display text-2xl font-bold text-ink">É profissional técnico?</h2>
            <p className="mt-2 max-w-md text-ink/70">
              Monte seu perfil, escolha suas áreas de atuação e comece a receber pedidos de serviço.
            </p>
          </div>
          <Link to="/registro">
            <Button variant="dark">Cadastrar como profissional</Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
