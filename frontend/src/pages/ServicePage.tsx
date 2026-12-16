import { BadgeCheck, FileText, MessageCircle } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { NoiseHeroScene, NoiseMapFigure, NoiseSolutionsGallery } from '@/components/features/NoiseIllustrations';
import {
  CommissioningGallery,
  CommissioningHeroScene,
  CommissioningRoadmap,
} from '@/components/features/CommissioningIllustrations';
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

  const helpSteps = [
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
  ];

  return (
    <div>
      <section className="bg-ink text-white">
        <div className="mx-auto max-w-5xl px-6 pb-14 pt-10">
          <nav aria-label="Você está em" className="text-sm text-paper/60">
            <Link to="/" className="hover:text-white">
              Início
            </Link>
            {' › '}
            <Link to={segment.path} className="hover:text-white">
              {segment.parentLabel}
            </Link>
          </nav>
          <p className="mt-7 inline-flex rounded-full bg-signal/15 px-4 py-2 text-sm text-[#F2A65A]">
            Serviço · {segment.label}
          </p>
          <h1 className="mt-5 max-w-4xl font-display text-4xl font-bold leading-[1.06] tracking-tight md:text-5xl">
            {service.heading}
          </h1>
          {service.intro.map((paragraph) => (
            <p key={paragraph} className="mt-4 max-w-3xl text-lg leading-relaxed text-paper/75">
              {paragraph}
            </p>
          ))}

          {service.seeAlso && (
            <p className="mt-6 max-w-3xl rounded-2xl bg-white/[0.07] p-4 text-paper/80 ring-1 ring-white/10">
              {service.seeAlso.text}{' '}
              <Link
                to={`/servicos/${service.seeAlso.slug}`}
                className="font-semibold text-[#F2A65A] underline underline-offset-4 hover:text-white"
              >
                {service.seeAlso.label} →
              </Link>
            </p>
          )}

          <div className="mt-8 flex flex-wrap gap-3">
            <Link to={`/orcamento?servico=${service.slug}`}>
              <Button>Pedir orçamento</Button>
            </Link>
            <a href={whatsappHref} target="_blank" rel="noopener noreferrer">
              <Button variant="outlineLight">
                <MessageCircle size={16} aria-hidden="true" />
                Falar no WhatsApp
              </Button>
            </a>
          </div>
          <ul className="mt-7 flex flex-wrap gap-x-6 gap-y-2 text-sm text-paper/75">
            {['Engenheiro habilitado e ART', 'Atendimento no PR, SC, RS, SP, MS e MT', 'Orçamento sem compromisso'].map(
              (item) => (
                <li key={item} className="flex items-center gap-2">
                  <BadgeCheck size={16} className="text-[#F2A65A]" aria-hidden="true" />
                  {item}
                </li>
              ),
            )}
          </ul>
        </div>
      </section>

      <article className="mx-auto max-w-4xl px-6 pb-20">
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
          <section className="mt-14">
            <h2 className="font-display text-3xl font-bold text-ink">Serviços desta área</h2>
            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              {service.catalog.map((group) => (
                <div key={group.group} className="rounded-3xl border border-ink/10 bg-white p-6">
                  <h3 className="font-display text-xl font-semibold text-ink">{group.group}</h3>
                  <ul className="mt-4 flex flex-col gap-3">
                    {group.items.map((item) => (
                      <li key={item.name} className="flex gap-2.5 text-[15px] leading-snug text-ink/80">
                        <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-signal" aria-hidden="true" />
                        <span>
                          <span className="font-medium text-ink">{item.name}</span>
                          {item.note && <span className="block text-sm text-ink/55">{item.note}</span>}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            {service.partnerNote && (
              <p className="mt-5 rounded-2xl bg-blueprint/[0.07] p-5 text-sm leading-relaxed text-ink/75">
                <strong className="text-ink">Transparência:</strong> {service.partnerNote}
              </p>
            )}
          </section>
        )}

        <section className="mt-14">
          <h2 className="font-display text-3xl font-bold text-ink">Quando contratar</h2>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2">
            {service.whenNeeded.map((item) => (
              <li key={item} className="flex gap-3 rounded-2xl bg-white p-5 text-[15px] leading-relaxed text-ink/85">
                <span
                  className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-ink"
                  aria-hidden="true"
                >
                  <svg
                    width="12"
                    height="12"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#F2A65A"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M5 12l5 5L20 7" />
                  </svg>
                </span>
                {item}
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-14 rounded-3xl bg-white p-7 md:p-9">
          <h2 className="font-display text-3xl font-bold text-ink">{service.includesHeading}</h2>
          <ul className="mt-5 flex flex-col">
            {service.includes.map((item) => (
              <li
                key={item}
                className="flex gap-3 border-t border-ink/10 py-3.5 text-[15px] leading-relaxed text-ink/85"
              >
                <FileText size={20} className="mt-0.5 shrink-0 text-signal-dark" aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-14">
          <h2 className="font-display text-3xl font-bold text-ink">Como a TecMatch ajuda</h2>
          <ol className="mt-6 grid gap-4 md:grid-cols-3">
            {helpSteps.map(([title, text], index) => (
              <li key={title} className="flex flex-col gap-3 rounded-3xl bg-ink p-6 text-white">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-signal font-display font-bold text-ink">
                  {index + 1}
                </span>
                <h3 className="font-display text-lg font-semibold">{title}</h3>
                <p className="text-sm leading-relaxed text-paper/75">{text}</p>
              </li>
            ))}
          </ol>
          <p className="mt-5 rounded-2xl border border-ink/10 bg-white p-5 text-sm leading-relaxed text-ink/70">
            <strong className="text-ink">Quem assina:</strong> {COMPANY.legalName}
            {COMPANY.cnpj && ` (CNPJ ${COMPANY.cnpj})`}
            {COMPANY.crea && `, ${COMPANY.crea}`}. Os documentos são elaborados por engenheiro habilitado e acompanhados
            de ART, que registra no Crea quem responde tecnicamente pelo trabalho. O resultado de um autodiagnóstico
            online não substitui estudo ou laudo.
          </p>
        </section>

        <ServiceAreas topic="este serviço" />

        <section className="mt-14">
          <h2 className="font-display text-3xl font-bold text-ink">Perguntas frequentes</h2>
          <div className="mt-6 flex flex-col gap-3">
            {service.faq.map((item) => (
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

        <section className="mt-12">
          <h2 className="font-display text-lg font-semibold text-ink">Base normativa</h2>
          <ul className="mt-3 flex list-disc flex-col gap-1.5 pl-5 text-sm text-ink/70">
            {service.sources.map((source) => (
              <li key={source}>{source}</li>
            ))}
          </ul>
        </section>

        <div className="mt-12 flex flex-wrap items-center justify-between gap-5 rounded-[28px] bg-signal p-8 md:p-10">
          <p className="max-w-xl font-display text-2xl font-bold leading-snug text-ink">
            {isAgro
              ? 'Quer saber em que pé está a sua unidade antes de contratar?'
              : 'Conte o que a sua empresa precisa e receba escopo, prazo e valor.'}
          </p>
          <div className="flex flex-wrap gap-3">
            {isAgro ? (
              <Link to="/diagnostico-seguranca-silos">
                <Button variant="dark">Fazer o autodiagnóstico gratuito</Button>
              </Link>
            ) : (
              <Link to={`/orcamento?servico=${service.slug}`}>
                <Button variant="dark">Pedir orçamento</Button>
              </Link>
            )}
            <a href={whatsappHref} target="_blank" rel="noopener noreferrer">
              <Button variant="light">Falar no WhatsApp</Button>
            </a>
          </div>
        </div>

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
    </div>
  );
}
