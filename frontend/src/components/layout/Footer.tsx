import { Linkedin, Youtube } from 'lucide-react';
import { Link } from 'react-router-dom';
import { GUIDES } from '@/content/guides';
import { servicesOf } from '@/content/services';
import { COMPANY, REGIONS } from '@/content/site';

const LINK = 'text-paper/65 hover:text-white';

export function Footer() {
  const agroGuides = GUIDES.filter((guide) => guide.sector === 'agro');

  return (
    <footer className="bg-ink py-14 text-paper/65">
      <div className="mx-auto grid max-w-6xl gap-8 px-6 text-sm md:grid-cols-3">
        <div>
          <p className="font-display text-xl font-semibold text-white">
            Tec<span className="text-[#F2A65A]">Match</span>
          </p>
          <p className="mt-2 text-paper/65">
            Startup de engenharia de Curitiba: estudos, laudos e projetos com ART. Também marketplace de engenheiros e
            técnicos com registro profissional conferido.
          </p>
          <address className="mt-4 flex flex-col gap-1 not-italic text-paper/65">
            <span>{COMPANY.legalName}</span>
            {COMPANY.cnpj && <span>CNPJ {COMPANY.cnpj}</span>}
            {COMPANY.crea && <span>{COMPANY.crea}</span>}
            <span>
              {COMPANY.city}/{COMPANY.state} · atendimento no {REGIONS.map((region) => region.uf).join(', ')}
            </span>
            <a
              href={`https://wa.me/${COMPANY.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white"
            >
              WhatsApp {COMPANY.whatsappDisplay}
            </a>
            {COMPANY.email && (
              <a href={`mailto:${COMPANY.email}`} className="hover:text-white">
                {COMPANY.email}
              </a>
            )}
            {COMPANY.linkedin && (
              <a
                href={COMPANY.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1 inline-flex items-center gap-1.5 font-medium text-[#F2A65A] hover:underline"
              >
                <Linkedin size={14} aria-hidden="true" />
                LinkedIn da TecMatch
              </a>
            )}
            {COMPANY.youtube && (
              <a
                href={COMPANY.youtube}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-medium text-[#F2A65A] hover:underline"
              >
                <Youtube size={14} aria-hidden="true" />
                Canal Norma na Prática no YouTube
              </a>
            )}
          </address>
        </div>
        <nav aria-label="Serviços" className="flex flex-col gap-2">
          <p className="font-medium text-white">Serviços</p>
          <Link to="/orcamento" className="font-medium text-white hover:text-[#F2A65A]">
            Solicitar orçamento
          </Link>
          <Link to="/servicos" className={LINK}>
            Todos os serviços de engenharia
          </Link>
          {[
            ...servicesOf('maquinas'),
            ...servicesOf('eletrica'),
            ...servicesOf('acustica'),
            ...servicesOf('comissionamento'),
          ].map((service) => (
            <Link key={service.slug} to={`/servicos/${service.slug}`} className={LINK}>
              {service.title}
            </Link>
          ))}
          <Link to="/buscar" className={LINK}>
            Buscar profissionais
          </Link>
          <Link to="/servico-gerenciado" className={LINK}>
            TecMatch Gerenciado
          </Link>
          <Link to="/vistorias-e-pericias" className={LINK}>
            Vistorias e perícias
          </Link>
          <Link to="/diagnostico-seguranca-silos" className={LINK}>
            Autodiagnóstico para unidades de grãos
          </Link>
          <Link to="/registro" className={LINK}>
            Cadastro de profissionais
          </Link>
        </nav>
        <nav aria-label="Agroindústria" className="flex flex-col gap-2">
          <p className="font-medium text-white">Agroindústria e grãos</p>
          <Link to="/agroindustria" className="font-medium text-white hover:text-[#F2A65A]">
            Soluções para agroindústria
          </Link>
          {servicesOf('agro').map((service) => (
            <Link key={service.slug} to={`/servicos/${service.slug}`} className={LINK}>
              {service.title}
            </Link>
          ))}
          {agroGuides.map((guide) => (
            <Link key={guide.slug} to={`/blog/${guide.slug}`} className={LINK}>
              {guide.title}
            </Link>
          ))}
          <Link to="/blog" className="font-medium text-white hover:text-[#F2A65A]">
            Todos os guias técnicos
          </Link>
        </nav>
      </div>
      <div className="mx-auto mt-10 flex max-w-6xl flex-wrap items-center justify-between gap-2 border-t border-paper/10 px-6 pt-6 text-xs text-paper/50">
        <span>© 2026 {COMPANY.legalName}</span>
        <span className="flex items-center gap-4">
          <Link to="/investidores" className="hover:text-white">
            Para investidores
          </Link>
          <Link to="/privacidade" className="hover:text-white">
            Política de Privacidade
          </Link>
        </span>
      </div>
    </footer>
  );
}
