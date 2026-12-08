import { ArrowUpFromLine, ClipboardCheck, Cog, Flame, Warehouse, Wheat } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/Button';
import { LinkedInCallout } from '@/components/ui/LinkedInCallout';
import { AGRO_FAQ } from '@/content/faq';
import { GUIDES } from '@/content/guides';
import { META } from '@/content/meta';
import { servicesOf } from '@/content/services';
import { COMPANY, REGIONS_TEXT } from '@/content/site';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';

const SERVICE_ICONS = [Flame, Cog, Warehouse];

const UNIT_TYPES = [
  'Cooperativas agropecuárias',
  'Cerealistas e armazéns',
  'Indústrias de ração e moinhos',
  'Terminais e portos',
  'Usinas e processadoras de grãos',
];

export function Agro() {
  useDocumentMeta(META.agro);
  const agroGuides = GUIDES.filter((guide) => guide.sector === 'agro');

  return (
    <div className="mx-auto max-w-5xl px-6 py-16">
      <span className="inline-flex items-center gap-2 rounded border-2 border-signal/40 bg-signal/5 px-3 py-1 text-sm font-medium text-signal-dark">
        <Wheat size={16} aria-hidden="true" />
        Agroindústria
      </span>
      <h1 className="mt-4 font-display text-4xl font-semibold leading-tight text-ink">
        Segurança em unidades de grãos, do silo à expedição
      </h1>
      <p className="mt-5 max-w-3xl text-lg leading-relaxed text-ink/70">
        Poeira combustível, máquinas, espaços confinados e trabalho em altura concentram os riscos mais graves da
        armazenagem. A TecMatch é uma empresa de engenharia: elabora estudos, laudos e projetos com ART para
        cooperativas, cerealistas, indústrias e terminais, do diagnóstico à entrega.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link to="/orcamento?servico=agro">
          <Button>Solicitar orçamento</Button>
        </Link>
        <Link to="/diagnostico-seguranca-silos">
          <Button variant="secondary">
            <ClipboardCheck size={18} aria-hidden="true" />
            Autodiagnóstico gratuito
          </Button>
        </Link>
      </div>

      <section className="mt-16">
        <h2 className="font-display text-2xl font-semibold text-ink">Serviços para unidades de grãos</h2>
        <ul className="mt-6 grid gap-5 md:grid-cols-3">
          {servicesOf('agro').map((service, index) => {
            const Icon = SERVICE_ICONS[index] ?? ArrowUpFromLine;
            return (
              <li key={service.slug}>
                <Link
                  to={`/servicos/${service.slug}`}
                  className="block h-full rounded border-2 border-ink/10 bg-white p-5 transition-colors hover:border-ink"
                >
                  <Icon size={22} className="text-signal-dark" aria-hidden="true" />
                  <h3 className="mt-3 font-display text-lg font-semibold text-ink">{service.title}</h3>
                  <p className="mt-2 text-sm text-ink/70">{service.description}</p>
                  <span className="mt-3 inline-block text-sm font-medium text-blueprint">Ver detalhes</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </section>

      <section className="mt-16">
        <h2 className="font-display text-2xl font-semibold text-ink">Quem atendemos</h2>
        <ul className="mt-4 flex flex-wrap gap-2">
          {UNIT_TYPES.map((type) => (
            <li key={type} className="rounded border-2 border-ink/10 bg-white px-3 py-1.5 text-sm text-ink/80">
              {type}
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-16">
        <h2 className="font-display text-2xl font-semibold text-ink">Onde atendemos</h2>
        <p className="mt-3 max-w-3xl leading-relaxed text-ink/80">
          A sede é em {COMPANY.city}/{COMPANY.state} e atendemos unidades de grãos em {REGIONS_TEXT}. Para outros
          estados, fale com a equipe para confirmar o seu caso.
        </p>
      </section>

      <section className="mt-16">
        <h2 className="font-display text-2xl font-semibold text-ink">Guias técnicos do setor</h2>
        <p className="mt-2 max-w-3xl text-ink/70">
          Conteúdo baseado nas normas e nas orientações da inspeção do trabalho para unidades de grãos.
        </p>
        <ul className="mt-5 flex flex-col gap-3">
          {agroGuides.map((guide) => (
            <li key={guide.slug}>
              <Link to={`/blog/${guide.slug}`} className="font-medium text-blueprint hover:underline">
                {guide.title}
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-16">
        <h2 className="font-display text-2xl font-semibold text-ink">Perguntas frequentes</h2>
        <div className="mt-6 flex flex-col gap-6">
          {AGRO_FAQ.map((item) => (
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
