// Tabela das páginas públicas que viram HTML estático no build. Cada uma leva
// título, descrição, endereço oficial e dados estruturados próprios.
import { AGRO_FAQ, DIAGNOSTIC_FAQ, HOME_FAQ, MANAGED_FAQ, PERICIAS_FAQ, SERVICES_FAQ } from './content/faq';
import { GUIDES } from './content/guides';
import { META } from './content/meta';
import { SEGMENTS, SERVICES, servicesOf } from './content/services';
import { COMPANY, LAST_UPDATE, REGIONS, SITE_URL } from './content/site';
import { canonicalUrl, formatTitle } from './lib/seo';

export interface SeoPage {
  path: string; // endereço no site
  file: string; // arquivo gerado dentro de dist/
  title: string;
  description: string;
  ogType: 'website' | 'article';
  lastmod: string; // AAAA-MM-DD
  inSitemap: boolean;
  jsonLd: object[];
}

const faqPage = (items: { question: string; answer: string }[]) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: items.map((item) => ({
    '@type': 'Question',
    name: item.question,
    acceptedAnswer: { '@type': 'Answer', text: item.answer },
  })),
});

const areaServed = REGIONS.map((region) => ({ '@type': 'State', name: region.name }));
// Mesmo identificador (@id) usado no JSON-LD da empresa em index.html: assim o
// Google entende que todas as páginas falam da mesma organização.
const ORG_ID = `${SITE_URL}/#organization`;
const provider = { '@type': 'ProfessionalService', '@id': ORG_ID, name: COMPANY.brand, url: `${SITE_URL}/` };

// Autor dos guias: a pessoa responsável pela revisão técnica, se informada em
// site.ts; senão, a própria empresa.
const guideAuthor = COMPANY.reviewer.name
  ? {
      '@type': 'Person',
      name: COMPANY.reviewer.name,
      ...(COMPANY.reviewer.role ? { jobTitle: COMPANY.reviewer.role } : {}),
      worksFor: { '@id': ORG_ID },
    }
  : provider;

const breadcrumbs = (items: { name: string; path: string }[]) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: items.map((item, index) => ({
    '@type': 'ListItem',
    position: index + 1,
    name: item.name,
    item: canonicalUrl(item.path),
  })),
});

export function getSeoPages(): SeoPage[] {
  return [
    {
      path: '/',
      file: 'index.html',
      title: formatTitle(META.home.title),
      description: META.home.description,
      ogType: 'website',
      lastmod: LAST_UPDATE,
      inSitemap: true,
      jsonLd: [
        {
          '@context': 'https://schema.org',
          '@type': 'WebSite',
          name: COMPANY.brand,
          alternateName: COMPANY.legalName,
          url: `${SITE_URL}/`,
          inLanguage: 'pt-BR',
        },
        faqPage(HOME_FAQ),
      ],
    },
    {
      path: '/servico-gerenciado',
      file: 'servico-gerenciado.html',
      title: formatTitle(META.managed.title),
      description: META.managed.description,
      ogType: 'website',
      lastmod: LAST_UPDATE,
      inSitemap: true,
      jsonLd: [
        faqPage(MANAGED_FAQ),
        {
          '@context': 'https://schema.org',
          '@type': 'Service',
          name: 'TecMatch Gerenciado',
          serviceType: 'Gestão e execução de serviços técnicos e de engenharia',
          provider,
          areaServed,
          url: canonicalUrl('/servico-gerenciado'),
        },
        breadcrumbs([
          { name: 'Início', path: '/' },
          { name: 'TecMatch Gerenciado', path: '/servico-gerenciado' },
        ]),
      ],
    },
    {
      path: '/agroindustria',
      file: 'agroindustria.html',
      title: formatTitle(META.agro.title),
      description: META.agro.description,
      ogType: 'website',
      lastmod: LAST_UPDATE,
      inSitemap: true,
      jsonLd: [
        {
          '@context': 'https://schema.org',
          '@type': 'Service',
          name: 'Segurança em unidades de grãos e agroindústria',
          serviceType: 'Engenharia de segurança para unidades de grãos',
          description: META.agro.description,
          provider,
          areaServed,
          url: canonicalUrl('/agroindustria'),
          hasOfferCatalog: {
            '@type': 'OfferCatalog',
            name: 'Serviços para unidades de grãos',
            itemListElement: servicesOf('agro').map((service) => ({
              '@type': 'Offer',
              itemOffered: { '@type': 'Service', name: service.title, url: canonicalUrl(`/servicos/${service.slug}`) },
            })),
          },
        },
        faqPage(AGRO_FAQ),
        breadcrumbs([
          { name: 'Início', path: '/' },
          { name: 'Agroindústria', path: '/agroindustria' },
        ]),
      ],
    },
    {
      path: '/servicos',
      file: 'servicos.html',
      title: formatTitle(META.services.title),
      description: META.services.description,
      ogType: 'website',
      lastmod: LAST_UPDATE,
      inSitemap: true,
      jsonLd: [
        {
          '@context': 'https://schema.org',
          '@type': 'ItemList',
          name: 'Serviços de engenharia da TecMatch',
          itemListElement: SERVICES.map((service, index) => ({
            '@type': 'ListItem',
            position: index + 1,
            name: service.title,
            url: canonicalUrl(`/servicos/${service.slug}`),
          })),
        },
        faqPage(SERVICES_FAQ),
        breadcrumbs([
          { name: 'Início', path: '/' },
          { name: 'Serviços', path: '/servicos' },
        ]),
      ],
    },
    {
      path: '/vistorias-e-pericias',
      file: 'vistorias-e-pericias.html',
      title: formatTitle(META.pericias.title),
      description: META.pericias.description,
      ogType: 'website',
      lastmod: '2026-11-04',
      inSitemap: true,
      jsonLd: [
        {
          '@context': 'https://schema.org',
          '@type': 'Service',
          name: 'Vistorias, perícias e assistência técnica pericial',
          serviceType: 'Perícia técnica e assistente técnico',
          description: META.pericias.description,
          provider,
          areaServed,
          url: canonicalUrl('/vistorias-e-pericias'),
        },
        faqPage(PERICIAS_FAQ),
        breadcrumbs([
          { name: 'Início', path: '/' },
          { name: 'Vistorias e perícias', path: '/vistorias-e-pericias' },
        ]),
      ],
    },
    ...SERVICES.map(
      (service): SeoPage => ({
        path: `/servicos/${service.slug}`,
        file: `servicos/${service.slug}.html`,
        title: formatTitle(service.title),
        description: service.description,
        ogType: 'website',
        lastmod: LAST_UPDATE,
        inSitemap: true,
        jsonLd: [
          {
            '@context': 'https://schema.org',
            '@type': 'Service',
            name: service.title,
            serviceType: service.whatsappTopic,
            description: service.description,
            provider,
            areaServed,
            url: canonicalUrl(`/servicos/${service.slug}`),
          },
          faqPage(service.faq),
          breadcrumbs([
            { name: 'Início', path: '/' },
            { name: SEGMENTS[service.segment].parentLabel, path: SEGMENTS[service.segment].path },
            { name: service.title, path: `/servicos/${service.slug}` },
          ]),
        ],
      }),
    ),
    {
      path: '/diagnostico-seguranca-silos',
      file: 'diagnostico-seguranca-silos.html',
      title: formatTitle(META.diagnostic.title),
      description: META.diagnostic.description,
      ogType: 'website',
      lastmod: LAST_UPDATE,
      inSitemap: true,
      jsonLd: [
        faqPage(DIAGNOSTIC_FAQ),
        breadcrumbs([
          { name: 'Início', path: '/' },
          { name: 'Autodiagnóstico para unidades de grãos', path: '/diagnostico-seguranca-silos' },
        ]),
      ],
    },
    {
      path: '/blog',
      file: 'blog.html',
      title: formatTitle(META.guides.title),
      description: META.guides.description,
      ogType: 'website',
      lastmod: GUIDES.reduce((latest, guide) => (guide.updatedAt > latest ? guide.updatedAt : latest), LAST_UPDATE),
      inSitemap: true,
      jsonLd: [
        breadcrumbs([
          { name: 'Início', path: '/' },
          { name: 'Guias técnicos', path: '/blog' },
        ]),
      ],
    },
    ...GUIDES.map(
      (guide): SeoPage => ({
        path: `/blog/${guide.slug}`,
        file: `blog/${guide.slug}.html`,
        title: formatTitle(guide.metaTitle ?? guide.title),
        description: guide.description,
        ogType: 'article',
        lastmod: guide.updatedAt,
        inSitemap: true,
        jsonLd: [
          {
            '@context': 'https://schema.org',
            '@type': 'Article',
            headline: guide.title,
            description: guide.description,
            datePublished: guide.publishedAt,
            dateModified: guide.updatedAt,
            inLanguage: 'pt-BR',
            mainEntityOfPage: canonicalUrl(`/blog/${guide.slug}`),
            author: guideAuthor,
            publisher: provider,
          },
          breadcrumbs([
            { name: 'Início', path: '/' },
            { name: 'Guias técnicos', path: '/blog' },
            { name: guide.title, path: `/blog/${guide.slug}` },
          ]),
        ],
      }),
    ),
    {
      path: '/investidores',
      file: 'investidores.html',
      title: formatTitle(META.investors.title),
      description: META.investors.description,
      ogType: 'website',
      lastmod: LAST_UPDATE,
      inSitemap: false,
      jsonLd: [],
    },
    {
      path: '/privacidade',
      file: 'privacidade.html',
      title: formatTitle(META.privacy.title),
      description: META.privacy.description,
      ogType: 'website',
      lastmod: LAST_UPDATE,
      inSitemap: false,
      jsonLd: [],
    },
  ];
}
