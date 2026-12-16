// Perguntas frequentes: aparecem nas páginas e também vão como dados
// estruturados (FAQPage) no HTML gerado no build.
import { COMPANY, REGIONS_TEXT } from './site';

// Se o registro da empresa no Crea estiver preenchido em site.ts, entra na resposta.
const CREA_NOTE = COMPANY.crea ? ` Registro da empresa: ${COMPANY.crea}.` : '';

export const HOME_FAQ = [
  {
    question: 'O que é a TecMatch?',
    answer:
      'A TecMatch é uma empresa de engenharia, de Curitiba/PR, que elabora estudos, laudos e projetos com ART para indústrias e agroindústrias. Além disso, mantém um marketplace que conecta empresas e pessoas a engenheiros e técnicos com registro profissional conferido, em áreas como elétrica, hidráulica, construção civil, mecânica e automação industrial.',
  },
  {
    question: 'A TecMatch emite laudos e ART?',
    answer: `Sim. Os estudos, laudos e projetos da TecMatch são elaborados por engenheiro habilitado e acompanhados de ART (Anotação de Responsabilidade Técnica), que registra no Crea quem responde tecnicamente pelo trabalho.${CREA_NOTE}`,
  },
  {
    question: 'Os profissionais da TecMatch são verificados de verdade?',
    answer:
      'Sim. Cada profissional informa o número do registro no conselho da sua profissão — Crea, para engenheiros, ou CRT, para técnicos industriais — e a equipe da TecMatch confere esse registro na consulta pública do conselho antes de liberar o selo de verificado no perfil.',
  },
  {
    question: 'Por que o site não mostra o nome dos profissionais?',
    answer:
      'Para proteger a privacidade de quem faz parte da rede. O site mostra a especialidade, a região, as avaliações e se o registro no conselho foi conferido. Quando o serviço é contratado pela TecMatch, você sabe quem vai atender, e a TecMatch acompanha o trabalho até a entrega.',
  },
  {
    question: 'Quanto custa usar a TecMatch?',
    answer:
      'No marketplace, publicar o pedido e receber propostas é gratuito, e o cadastro de profissionais também. Para os serviços de engenharia da própria TecMatch (estudos, laudos e projetos), o orçamento depende do escopo e é feito sob consulta.',
  },
  {
    question: 'Como funciona o pagamento pelo serviço?',
    answer:
      'O valor e a forma de pagamento são combinados diretamente entre cliente e profissional, depois que uma proposta é aceita. A TecMatch conecta as partes e verifica o registro profissional, sem intermediar o pagamento no plano atual.',
  },
  {
    question: 'Minha empresa pode contratar a TecMatch diretamente, sem escolher entre propostas?',
    answer:
      'Sim — esse é o TecMatch Gerenciado: sua empresa contrata a TecMatch diretamente, e a TecMatch cuida do projeto do início à entrega, com equipe própria e, quando preciso, profissionais selecionados da rede, com um único ponto de contato.',
  },
  {
    question: 'A TecMatch atende o setor agroindustrial?',
    answer:
      'Sim. A TecMatch atende cooperativas, cerealistas, indústrias e terminais em segurança de unidades de grãos: estudo de classificação de áreas de poeira combustível, adequação à NR-12, NR-33 (espaços confinados) e NR-35 (trabalho em altura), com ART. Há um autodiagnóstico gratuito para começar.',
  },
  {
    question: 'Em quais regiões a TecMatch atua?',
    answer: `Os serviços de engenharia da TecMatch atendem empresas em ${REGIONS_TEXT}. No marketplace, o foco inicial é Curitiba e o Paraná, e pedidos de outras regiões podem receber propostas conforme a disponibilidade de profissionais. Para outros estados, fale com a equipe.`,
  },
];

export const MANAGED_FAQ = [
  {
    question: 'Qual a diferença entre o marketplace e o TecMatch Gerenciado?',
    answer:
      'No marketplace, sua empresa publica o pedido de serviço e escolhe diretamente entre as propostas recebidas de profissionais verificados. No TecMatch Gerenciado, a própria TecMatch assume o projeto: executa com a equipe de engenharia ou seleciona profissionais da rede e acompanha tudo do início ao fim, com um único ponto de contato para sua empresa.',
  },
  {
    question: 'Quais tipos de serviço técnico o TecMatch Gerenciado atende?',
    answer:
      'As mesmas áreas disponíveis no marketplace: elétrica, hidráulica, construção civil, mecânica, refrigeração e climatização, automação industrial, TI e redes, topografia, segurança do trabalho, projetos estruturais e manutenção industrial.',
  },
  {
    question: 'Como começa o atendimento do TecMatch Gerenciado?',
    answer:
      'A empresa interessada preenche o formulário de contato ou fala com a equipe pelo WhatsApp, descrevendo o projeto. A equipe da TecMatch analisa a necessidade, define quem executa (a equipe da TecMatch ou um profissional com registro conferido da rede) e retorna com uma proposta de atendimento.',
  },
  {
    question: 'Os profissionais do TecMatch Gerenciado são verificados?',
    answer:
      'Sim. Todo profissional externo que atende pelo TecMatch Gerenciado passa pela mesma verificação de registro profissional (Crea ou CRT) usada no marketplace, conferida pela equipe da TecMatch antes de qualquer atendimento.',
  },
];

export const DIAGNOSTIC_FAQ = [
  {
    question: 'Quanto tempo leva o autodiagnóstico?',
    answer:
      'Cerca de 5 minutos. São 20 perguntas objetivas, divididas em 5 blocos: poeira combustível e atmosfera explosiva, NR-12, NR-33, NR-35 e gestão. Ao final você informa seus dados de contato e vê o resultado.',
  },
  {
    question: 'O autodiagnóstico substitui um laudo ou uma inspeção?',
    answer:
      'Não. É uma triagem baseada nas suas respostas. Estudos e laudos, como o de classificação de áreas, exigem avaliação no local por profissional habilitado, com ART. O resultado serve para você enxergar onde estão as lacunas e priorizar ações.',
  },
  {
    question: 'Por que preciso informar meus dados para ver o resultado?',
    answer:
      'Para que a equipe da TecMatch possa retornar com os pontos de atenção do seu resultado e, se fizer sentido, apresentar uma proposta de escopo. Os dados são usados apenas para esse contato, conforme a Política de Privacidade, e você precisa autorizar o contato antes de enviar.',
  },
  {
    question: 'Para quais tipos de unidade o diagnóstico serve?',
    answer:
      'Foi pensado para unidades de beneficiamento e armazenamento de grãos (UBAG), como cooperativas, cerealistas, indústrias e terminais. As perguntas também servem de referência para agroindústrias com poeira combustível, como fábricas de ração e moinhos.',
  },
  {
    question: 'A TecMatch faz os estudos e as adequações?',
    answer:
      'Sim. A TecMatch é uma empresa de engenharia e elabora estudos, laudos e projetos com ART, como o estudo de classificação de áreas, a adequação à NR-12 e os projetos de acesso e ancoragem (NR-33 e NR-35). Pode acompanhar tudo do início à entrega pelo TecMatch Gerenciado.',
  },
];

export const AGRO_FAQ = [
  {
    question: 'Que tipos de empresa do agro a TecMatch atende?',
    answer:
      'Cooperativas, cerealistas e armazéns, indústrias de ração, moinhos e processadoras de grãos, terminais e usinas: qualquer unidade que armazene, seque, limpe ou movimente grãos e conviva com poeira combustível, máquinas, silos e trabalho em altura.',
  },
  {
    question: 'Em quais estados a TecMatch atua no setor agroindustrial?',
    answer: `Atendemos unidades de grãos em ${REGIONS_TEXT}. A sede é em Curitiba/PR. Para outros estados, fale com a equipe para confirmar o seu caso.`,
  },
  {
    question: 'A TecMatch elabora os laudos e projetos?',
    answer: `Sim. A TecMatch é uma empresa de engenharia: estudos, laudos e projetos são elaborados por engenheiro habilitado e acompanhados de ART, que registra quem responde tecnicamente pelo trabalho. Quando o escopo exige outra especialidade, a TecMatch envolve profissionais da rede, com registro conferido.${CREA_NOTE}`,
  },
  {
    question: 'Por onde começar?',
    answer:
      'Pelo autodiagnóstico gratuito: são 20 perguntas, cerca de 5 minutos, e o resultado mostra o nível de adequação e os pontos críticos em poeira combustível, NR-12, NR-33 e NR-35. Com isso em mãos, fica mais fácil definir o que contratar primeiro.',
  },
  {
    question: 'Qual a diferença entre contratar pelo marketplace e pelo TecMatch Gerenciado?',
    answer:
      'No marketplace você publica o serviço, recebe propostas e escolhe o profissional. Contratando a TecMatch diretamente (inclusive pelo TecMatch Gerenciado), a TecMatch assume o projeto do início à entrega, com um único ponto de contato.',
  },
];

export const SERVICES_FAQ = [
  {
    question: 'A TecMatch emite ART em todos os serviços?',
    answer:
      'Sim. Os estudos, laudos e projetos são entregues com ART do engenheiro responsável. Quando parte do trabalho é feita por um parceiro, como a calibração de instrumentos em laboratório acreditado, a entrega inclui também o documento emitido por ele.',
  },
  {
    question: 'Em quais estados a TecMatch atende?',
    answer: `A sede é em Curitiba/PR e atendemos empresas em ${REGIONS_TEXT}. Para outros estados, fale com a equipe.`,
  },
  {
    question: 'Como funciona o orçamento?',
    answer:
      'Você descreve a necessidade pelo formulário ou pelo WhatsApp. A equipe entende o caso (por conversa e, quando necessário, visita técnica) e retorna com escopo, prazo e valor. Não publicamos tabela de preços porque cada instalação é diferente.',
  },
  {
    question: 'Qual a diferença entre contratar a TecMatch e usar o marketplace?',
    answer:
      'Contratando a TecMatch, a própria empresa elabora o trabalho e responde por ele, com ART. No marketplace, você publica um pedido e escolhe entre propostas de profissionais independentes com registro conferido.',
  },
];

export const PERICIAS_FAQ = [
  {
    question: 'O que faz um assistente técnico em uma perícia?',
    answer:
      'O assistente técnico é o profissional indicado pela parte para acompanhar a perícia. Ele acompanha a diligência junto com o perito do juízo, ajuda o advogado a formular quesitos, elabora um parecer técnico próprio e, quando o laudo pericial tem falhas, fundamenta a impugnação.',
  },
  {
    question: 'A TecMatch atua como perito assistente para empresas e escritórios de advocacia?',
    answer:
      'Sim. A TecMatch atende empresas, cooperativas, escritórios de advocacia, proprietários e condomínios. Um engenheiro acompanha o caso desde a triagem e, quando preciso, a TecMatch seleciona e supervisiona um profissional da rede com a especialidade adequada.',
  },
  {
    question: 'É possível contestar um laudo pericial desfavorável?',
    answer:
      'Sim. Diante de um laudo com inconsistências, omissões ou conclusões que não condizem com os fatos, a TecMatch elabora subsídios técnicos para a manifestação da parte e, quando cabível, quesitos suplementares.',
  },
  {
    question: 'Os laudos e pareceres têm ART?',
    answer: `Sim. Laudos e pareceres são elaborados por engenheiro habilitado e acompanhados de ART (Anotação de Responsabilidade Técnica).${CREA_NOTE}`,
  },
  {
    question: 'Em quais estados a TecMatch faz vistorias e perícias?',
    answer: `Atendemos em ${REGIONS_TEXT}, com sede em Curitiba/PR. Para outros estados, fale com a equipe para confirmar o seu caso.`,
  },
];
