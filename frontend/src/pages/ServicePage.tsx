import { Link, useParams } from 'react-router-dom';
import { NoiseHeroScene, NoiseMapFigure, NoiseSolutionsGallery } from '@/components/features/NoiseIllustrations';
import { CommissioningGallery, CommissioningHeroScene, CommissioningRoadmap } from '@/components/features/CommissioningIllustrations';
import { Nr12HeroScene, Nr12Roadmap, Nr12SolutionsGallery } from '@/components/features/Nr12Illustrations';
import { Button } from '@/components/ui/Button';
import { LinkedInCallout } from '@/components/ui/LinkedInCallout';
import { ServiceAreas } from '@/components/ui/ServiceAreas';
import { findGuide } from '@/content/guides';
import { findService, SEGMENTS } from '@/content/services';
import { COMPANY } from '@/content/site';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';
import { NotFound } from './NotFound';

export function ServicePage() {
  const { slug } = useParams<{ slug: string }>();
  const service = slug ? findService(slug) : undefined;

  useDocumentMeta({
    title: service?.title ?? 'Serviço não encontrado',
    description: service?.description,
    noindex: !service,
  });

  if (!service) return <NotFound />;

  const guides = service.relatedGuides.map(findGuide).filter((guide) => guide !== undefined);
  const segment = SEGMENTS[service.segment];
  const isAgro = service.segment === 'agro';
  const whatsappText = `Olá! Tenho interesse em ${service.whatsappTopic} para a minha empresa. Podem me ajudar?`;
  const whatsappHref = `https://wa.me/${COMPANY.whatsapp}?text=${encodeURIComponent(whatsappText)}`;

  return (
    <article className="mx-auto max-w-3xl px-6 py-16">
      <nav aria-label="Você está em" className="text-sm text-ink/50">
        <Link to="/" className="hover:text-ink">
          Início
        </Link>
        {' › '}
        <Link to={segment.path} className="hover:text-ink">
          {segment.parentLabel}
        </Link>
      </nav>
      <p className="mt-6 font-mono text-xs uppercase tracking-wide text-ink/40">Serviço · {segment.label}</p>
      <h1 className="mt-2 font-display text-4xl font-semibold leading-tight text-ink">{service.heading}</h1>
      {service.intro.map((paragraph) => (
        <p key={paragraph} className="mt-4 text-lg leading-relaxed text-ink/70">
          {paragraph}
        </p>
      ))}

      {service.seeAlso && (
        <p className="mt-5 rounded border-2 border-signal/40 bg-signal/5 p-4 text-ink/80">
          {service.seeAlso.text}{' '}
          <Link
            to={`/servicos/${service.seeAlso.slug}`}
            className="font-semibold text-ink underline underline-offset-4 hover:text-signal-dark"
          >
            {service.seeAlso.label} →
          </Link>
        </p>
      )}

      <div className="mt-8 flex flex-wrap gap-3">
        <Link to={`/orcamento?servico=${service.slug}`}>
          <Button>Solicitar orçamento</Button>
        </Link>
        <a href={whatsappHref} target="_blank" rel="noopener noreferrer">
          <Button variant="secondary">Falar no WhatsApp</Button>
        </a>
      </div>

      {service.visuals === 'ruido-vibracao' && (
        <>
          <NoiseHeroScene />
          <NoiseSolutionsGallery />
          <NoiseMapFigure />
        </>
      )}

      {service.visuals === 'comissionamento' && (
        <>
          <CommissioningHeroScene />
          <CommissioningGallery />
          <CommissioningRoadmap />
        </>
      )}

      {service.visuals === 'nr-12' && (
        <>
          <Nr12HeroScene />
          <Nr12SolutionsGallery />
          <Nr12Roadmap />
        </>
      )}

      {service.catalog && (
        <section className="mt-12">
          <h2 className="font-display text-2xl font-semibold text-ink">Serviços desta área</h2>
          <div className="mt-5 grid gap-6 sm:grid-cols-2">
            {service.catalog.map((group) => (
              <div key={group.group} className="rounded border-2 border-ink/10 bg-white p-5">
                <h3 className="font-display text-lg font-semibold text-ink">{group.group}</h3>
                <ul className="mt-3 flex flex-col gap-2.5">
                  {group.items.map((item) => (
                    <li key={item.name} className="text-sm leading-snug text-ink/80">
                      <span className="font-medium text-ink">{item.name}</span>
                      {item.note && <span className="block text-ink/55">{item.note}</span>}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          {service.partnerNote && (
            <p className="mt-5 rounded border-2 border-blueprint/30 bg-blueprint/5 p-4 text-sm text-ink/75">
              <strong className="text-ink">Transparência:</strong> {service.partnerNote}
            </p>
          )}
        </section>
      )}

      <section className="mt-12">
        <h2 className="font-display text-2xl font-semibold text-ink">Quando contratar</h2>
        <ul className="mt-3 flex list-disc flex-col gap-2 pl-5 leading-relaxed text-ink/80">
          {service.whenNeeded.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>

      <section className="mt-10">
        <h2 className="font-display text-2xl font-semibold text-ink">{service.includesHeading}</h2>
        <ul className="mt-3 flex list-disc flex-col gap-2 pl-5 leading-relaxed text-ink/80">
          {service.includes.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>

      <section className="mt-10">
        <h2 className="font-display text-2xl font-semibold text-ink">Como a TecMatch ajuda</h2>
        <ol className="mt-4 flex flex-col gap-4">
          {[
            [
              'Você conta o que precisa',
              isAgro
                ? 'Peça um orçamento ou comece pelo autodiagnóstico gratuito, que mostra os pontos críticos da unidade.'
                : 'Peça um orçamento pelo site ou fale com a equipe no WhatsApp.',
            ],
            [
              'A TecMatch define escopo e proposta',
              'Entendemos o seu caso (por conversa e, quando necessário, visita técnica) e retornamos com escopo, prazo e valor.',
            ],
            [
              'Execução com responsabilidade técnica',
              'O trabalho é elaborado por engenheiro habilitado e entregue com ART. Quando o escopo exige outra especialidade, a TecMatch envolve profissionais da rede, com registro conferido.',
            ],
          ].map(([title, text], index) => (
            <li key={title} className="flex gap-4">
              <span className="font-mono text-sm text-ink/40">{String(index + 1).padStart(2, '0')}</span>
              <div>
                <h3 className="font-display text-lg font-semibold text-ink">{title}</h3>
                <p className="mt-1 text-ink/70">{text}</p>
              </div>
            </li>
          ))}
        </ol>
        <p className="mt-5 rounded border-2 border-ink/10 bg-white p-4 text-sm text-ink/70">
          <strong className="text-ink">Quem assina:</strong> {COMPANY.legalName}
          {COMPANY.cnpj && ` (CNPJ ${COMPANY.cnpj})`}
          {COMPANY.crea && `, ${COMPANY.crea}`}. Os documentos são elaborados por engenheiro habilitado e acompanhados de
          ART, que registra no Crea quem responde tecnicamente pelo trabalho. O resultado de um autodiagnóstico online não
          substitui estudo ou laudo.
        </p>
      </section>

      <ServiceAreas topic="este serviço" />

      <section className="mt-10">
        <h2 className="font-display text-2xl font-semibold text-ink">Perguntas frequentes</h2>
        <div className="mt-5 flex flex-col gap-6">
          {service.faq.map((item) => (
            <div key={item.question}>
              <h3 className="font-display text-lg font-semibold text-ink">{item.question}</h3>
              <p className="mt-1 leading-relaxed text-ink/70">{item.answer}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-10">
        <h2 className="font-display text-lg font-semibold text-ink">Base normativa</h2>
        <ul className="mt-3 flex list-disc flex-col gap-1.5 pl-5 text-sm text-ink/70">
          {service.sources.map((source) => (
            <li key={source}>{source}</li>
          ))}
        </ul>
      </section>

      {isAgro ? (
        <div className="mt-10 rounded border-2 border-signal/40 bg-signal/5 p-6">
          <p className="text-ink">
            Quer saber em que pé está a sua unidade antes de contratar? Faça o autodiagnóstico gratuito.
          </p>
          <Link to="/diagnostico-seguranca-silos" className="mt-4 inline-block">
            <Button>Fazer o autodiagnóstico gratuito</Button>
          </Link>
        </div>
      ) : (
        <div className="mt-10 rounded border-2 border-signal/40 bg-signal/5 p-6">
          <p className="text-ink">Conte o que a sua empresa precisa e receba uma proposta de escopo, prazo e valor.</p>
          <Link to={`/orcamento?servico=${service.slug}`} className="mt-4 inline-block">
            <Button>Solicitar orçamento</Button>
          </Link>
        </div>
      )}

      <LinkedInCallout className="mt-6" />

      <aside className="mt-14">
        <h2 className="font-display text-xl font-semibold text-ink">Leia também</h2>
        <ul className="mt-4 flex flex-col gap-3">
          {guides.map((guide) => (
            <li key={guide.slug}>
              <Link to={`/blog/${guide.slug}`} className="text-blueprint hover:underline">
                {guide.title}
              </Link>
            </li>
          ))}
          <li>
            <Link to={isAgro ? '/agroindustria' : '/servicos'} className="text-blueprint hover:underline">
              {isAgro ? 'Todas as soluções para agroindústria' : 'Todos os serviços de engenharia'}
            </Link>
          </li>
        </ul>
      </aside>
    </article>
  );
}
