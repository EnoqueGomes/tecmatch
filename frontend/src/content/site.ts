// Dados fixos do site num só lugar. Para trocar o endereço oficial, o WhatsApp,
// o e-mail ou o LinkedIn, edite aqui. Campos vazios ('') simplesmente não
// aparecem no site.

// Endereço oficial (canônico). Hoje a Vercel redireciona tecmatch.com.br para
// www.tecmatch.com.br, então o "www" é o endereço que vale para o Google.
export const SITE_URL = 'https://www.tecmatch.com.br';

// Data da última mudança relevante de conteúdo (usada no sitemap).
export const LAST_UPDATE = '2026-12-11';

export const COMPANY = {
  brand: 'TecMatch',
  // Conforme o cartão CNPJ emitido em 30/09/2026.
  legalName: 'TecMatch Serviços de Engenharia Ltda',
  cnpj: '69.396.373/0001-20',
  city: 'Curitiba',
  state: 'PR',
  whatsapp: '5541999892104',
  whatsappDisplay: '(41) 99989-2104',
  email: 'tecmatchengenharia@gmail.com', // trocar por contato@tecmatch.com.br quando o e-mail do domínio existir
  // Endereço da página da empresa no LinkedIn, ex: 'https://www.linkedin.com/company/tecmatch'
  linkedin: 'https://www.linkedin.com/company/tecmatch-br',
  // Canal da TecMatch no YouTube. Vazio = não aparece.
  youtube: 'https://www.youtube.com/@TecMatch',
  // Registro da empresa no Crea (sinal de confiança que o Google e os clientes
  // procuram em sites de engenharia). Ex: 'Crea-PR nº 000000/PR'. Vazio = não aparece.
  crea: '',
  // Revisão técnica dos guias (sinal de confiança para quem lê e para o Google).
  // Se preencher, aparece "Revisão técnica: nome, cargo, registro" em cada guia.
  reviewer: { name: '', role: '', registration: '' },
};

// PROVA SOCIAL. Preencha só com informação real e autorizada: cada lista vazia
// simplesmente não aparece no site. Assim que houver itens, a seção surge sozinha
// na página inicial.
export interface Testimonial {
  quote: string; // texto aprovado pelo cliente
  name: string; // nome de quem falou, com autorização
  role: string; // cargo, ex: 'Gerente de operações'
  company?: string; // ex: 'Cooperativa X' (omita se o cliente pediu anonimato)
}
export interface ProofStat {
  value: string; // ex: '12'
  label: string; // ex: 'profissionais com registro conferido'
}
export const TESTIMONIALS: Testimonial[] = [];
export const PROOF_STATS: ProofStat[] = [];

// Estados atendidos pelos serviços de engenharia da TecMatch (usado no texto das
// páginas e nos dados estruturados). A sede é no Paraná. Se algum estado deixar
// de ser atendido, é só remover da lista.
export const REGIONS = [
  { uf: 'PR', name: 'Paraná' },
  { uf: 'SC', name: 'Santa Catarina' },
  { uf: 'RS', name: 'Rio Grande do Sul' },
  { uf: 'SP', name: 'São Paulo' },
  { uf: 'MS', name: 'Mato Grosso do Sul' },
  { uf: 'MT', name: 'Mato Grosso' },
];

// "Paraná, Santa Catarina, Rio Grande do Sul, São Paulo, Mato Grosso do Sul e Mato Grosso"
export const REGIONS_TEXT = REGIONS.map((region) => region.name)
  .join(', ')
  .replace(/, ([^,]*)$/, ' e $1');

// VÍDEO DA PÁGINA INICIAL (YouTube). Para trocar, altere o id (o trecho depois de
// "watch?v=" ou de "youtu.be/"), o título e a duração. A data é a de publicação no YouTube.
export interface SiteVideo {
  id: string;
  title: string;
  description: string;
  uploadDate: string; // AAAA-MM-DD
  duration: string; // formato ISO 8601, ex: PT1M6S
  durationLabel: string; // como aparece na capa, ex: 1:06
}
export const HOME_VIDEO: SiteVideo = {
  id: 'jR_TwyE6CtA',
  title: 'Laudo que só aponta o problema não basta: do diagnóstico à solução',
  description:
    'Um bom estudo vai além de apontar o problema: entrega recomendações e procedimentos para reduzir e controlar o acúmulo de pó combustível em silos e túneis de correia, sem trocar equipamentos.',
  uploadDate: '2026-12-11',
  duration: 'PT1M6S',
  durationLabel: '1:06',
};
