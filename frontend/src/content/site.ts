// Dados fixos do site num só lugar. Para trocar o endereço oficial, o WhatsApp,
// o e-mail ou o LinkedIn, edite aqui. Campos vazios ('') simplesmente não
// aparecem no site.

// Endereço oficial (canônico). Hoje a Vercel redireciona tecmatch.com.br para
// www.tecmatch.com.br, então o "www" é o endereço que vale para o Google.
export const SITE_URL = 'https://www.tecmatch.com.br';

// Data da última mudança relevante de conteúdo (usada no sitemap).
export const LAST_UPDATE = '2026-10-08';

export const COMPANY = {
  brand: 'TecMatch',
  // Conforme o cartão CNPJ emitido em 30/09/2026.
  legalName: 'TecMatch Serviços de Engenharia Ltda',
  cnpj: '69.396.373/0001-20',
  city: 'Curitiba',
  state: 'PR',
  whatsapp: '5541999892104',
  whatsappDisplay: '(41) 99989-2104',
  email: '', // ex: 'contato@tecmatch.com.br'
  // Endereço da página da empresa no LinkedIn, ex: 'https://www.linkedin.com/company/tecmatch'
  linkedin: 'https://www.linkedin.com/company/tecmatch-br',
  // Registro da empresa no Crea (sinal de confiança que o Google e os clientes
  // procuram em sites de engenharia). Ex: 'Crea-PR nº 000000/PR'. Vazio = não aparece.
  crea: '',
  // Revisão técnica dos guias (sinal de confiança para quem lê e para o Google).
  // Se preencher, aparece "Revisão técnica: nome, cargo, registro" em cada guia.
  reviewer: { name: '', role: '', registration: '' },
};

// Estados atendidos pelos serviços de engenharia da TecMatch (usado no texto das
// páginas e nos dados estruturados). A sede é no Paraná. Se algum estado deixar
// de ser atendido, é só remover da lista.
export const REGIONS = [
  { uf: 'PR', name: 'Paraná' },
  { uf: 'SC', name: 'Santa Catarina' },
  { uf: 'RS', name: 'Rio Grande do Sul' },
  { uf: 'SP', name: 'São Paulo' },
  { uf: 'MS', name: 'Mato Grosso do Sul' },
];

// "Paraná, Santa Catarina, Rio Grande do Sul, São Paulo e Mato Grosso do Sul"
export const REGIONS_TEXT = REGIONS.map((region) => region.name)
  .join(', ')
  .replace(/, ([^,]*)$/, ' e $1');
