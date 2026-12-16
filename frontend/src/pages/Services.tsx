import { Activity, ClipboardCheck, Cog, Flame, Gavel, Zap } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/Button';
import { LinkedInCallout } from '@/components/ui/LinkedInCallout';
import { SERVICES_FAQ } from '@/content/faq';
import { META } from '@/content/meta';
import { SEGMENTS, servicesOf, type ServiceSegment } from '@/content/services';
import { COMPANY, REGIONS_TEXT } from '@/content/site';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';

// Página-índice dos serviços de engenharia da TecMatch, agrupados por área.
const GROUPS: { segment: ServiceSegment; icon: typeof Zap; intro: string; more?: { to: string; label: string } }[] = [
  {
    segment: 'agro',
    icon: Flame,
    intro: 'Segurança em silos, armazéns, moinhos e fábricas de ração: poeira combustível, máquinas, espaços confinados e altura.',
    more: { to: '/agroindustria', label: 'Ver soluções para o agro' },
  },
  {
    segment: 'maquinas',
    icon: Cog,
    intro: 'Adequação à NR-12 para qualquer indústria: apreciação de riscos, projeto de proteções e sistemas de segurança, e laudo.',
  },
  {
    segment: 'eletrica',
    icon: Zap,
    intro: 'Projetos e laudos de instalações elétricas, SPDA, aterramento, energia solar, iluminação e qualidade de energia.',
  },
  {
    segment: 'acustica',
    icon: Activity,
    intro: 'Ruído ambiental, desempenho acústico de edificações, simulação, vibração, medições especiais e projetos de mitigação.',
  },
  {
    segment: 'comissionamento',
    icon: ClipboardCheck,
    intro: 'Inspeção, testes e entrega técnica de obras, instalações e equipamentos antes de entrarem em operação.',
  },
];

export function Services() {
  useDocumentMeta(META.services);

  return (
    <div className="mx-auto max-w-5xl px-6 py-16">
      <h1 className="font-display text-4xl font-semibold leading-tight text-ink">Serviços de engenharia</h1>
      <p className="mt-5 max-w-3xl text-lg leading-relaxed text-ink/70">
        A {COMPANY.brand} elabora estudos, laudos e projetos com ART para indústrias, agroindústrias e empreendimentos
        em {REGIONS_TEXT}. Escolha a área ou peça um orçamento direto.
      </p>
      <div className="mt-8">
        <Link to="/orcamento">
          <Button>Solicitar orçamento</Button>
        </Link>
      </div>

      <div className="mt-14 flex flex-col gap-14">
        {GROUPS.map(({ segment, icon: Icon, intro, more }) => (
          <section key={segment} aria-labelledby={`grupo-${segment}`}>
            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded bg-ink text-signal">
                <Icon size={18} aria-hidden="true" />
              </span>
              <h2 id={`grupo-${segment}`} className="font-display text-2xl font-semibold text-ink">
                {SEGMENTS[segment].label}
              </h2>
            </div>
            <p className="mt-3 max-w-3xl text-ink/70">{intro}</p>
            <ul className="mt-5 grid gap-5 md:grid-cols-3">
              {servicesOf(segment).map((service) => (
                <li key={service.slug}>
                  <Link
                    to={`/servicos/${service.slug}`}
                    className="block h-full rounded border-2 border-ink/10 bg-white p-5 transition-colors hover:border-ink"
                  >
                    <h3 className="font-display text-lg font-semibold leading-snug text-ink">{service.title}</h3>
                    <p className="mt-2 text-sm text-ink/70">{service.description}</p>
                    <span className="mt-3 inline-block text-sm font-medium text-blueprint">Ver detalhes</span>
                  </Link>
                </li>
              ))}
            </ul>
            {more && (
              <Link to={more.to} className="mt-4 inline-block text-sm font-medium text-signal-dark hover:underline">
                {more.label}
              </Link>
            )}
          </section>
        ))}
      </div>

      <section className="mt-14" aria-labelledby="grupo-pericias">
        <div className="flex items-center gap-3">
          <span className="flex h-9 w-9 items-center justify-center rounded bg-ink text-signal">
            <Gavel size={18} aria-hidden="true" />
          </span>
          <h2 id="grupo-pericias" className="font-display text-2xl font-semibold text-ink">
            Vistorias e perícias
          </h2>
        </div>
        <p className="mt-3 max-w-3xl text-ink/70">
          Assistente técnico em perícias, acompanhamento de diligências, pareceres e impugnação de laudos, além de
          vistorias de máquinas, edificações e unidades de grãos.
        </p>
        <Link
          to="/vistorias-e-pericias"
          className="mt-4 inline-block text-sm font-medium text-signal-dark hover:underline"
        >
          Ver vistorias e perícias
        </Link>
      </section>

      <section className="mt-16 rounded border-2 border-ink/10 bg-white p-6">
        <h2 className="font-display text-xl font-semibold text-ink">Como trabalhamos</h2>
        <ul className="mt-3 flex list-disc flex-col gap-2 pl-5 text-ink/80">
          <li>Todo estudo, laudo e projeto é elaborado por engenheiro habilitado e entregue com ART.</li>
          <li>
            Ensaios muito especializados, como a calibração de instrumentos, são feitos por parceiros acreditados, sob a
            coordenação da {COMPANY.brand}.
          </li>
          <li>Orçamento sob consulta: entendemos o caso antes de propor escopo, prazo e valor.</li>
        </ul>
      </section>

      <section className="mt-16">
        <h2 className="font-display text-2xl font-semibold text-ink">Perguntas frequentes</h2>
        <div className="mt-6 flex flex-col gap-6">
          {SERVICES_FAQ.map((item) => (
            <div key={item.question}>
              <h3 className="font-display text-lg font-semibold text-ink">{item.question}</h3>
              <p className="mt-1 leading-relaxed text-ink/70">{item.answer}</p>
            </div>
          ))}
        </div>
      </section>

      <LinkedInCallout className="mt-12" />
    </div>
  );
}
