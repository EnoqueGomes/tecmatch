// Páginas de serviço do setor agroindustrial (/servicos/...). Cada uma responde
// "como contratar X" e liga ao guia técnico correspondente.
//
// IMPORTANTE (honestidade do texto): a TecMatch é empresa de engenharia e emite
// estudos, laudos e projetos com ART, elaborados por engenheiro habilitado. Só
// afirme aqui o que a empresa de fato executa e pode assinar. Quando o escopo
// pede outra especialidade, a TecMatch envolve profissionais da rede (com registro
// conferido). Não publique preços: use o pedido de orçamento.

export interface ServicePage {
  slug: string;
  title: string; // título curto (aba do navegador e Google)
  heading: string; // título da página (h1)
  description: string;
  intro: string[];
  whenNeeded: string[];
  includes: string[];
  includesHeading: string;
  faq: { question: string; answer: string }[];
  relatedGuides: string[]; // slugs de guias
  sources: string[];
  whatsappTopic: string; // texto usado na mensagem de WhatsApp
}

export const SERVICES: ServicePage[] = [
  {
    slug: 'classificacao-de-areas-poeira-combustivel',
    title: 'Classificação de áreas de poeira combustível em silos',
    heading: 'Estudo de classificação de áreas com poeira combustível para unidades de grãos',
    description:
      'A TecMatch elabora o estudo de classificação de áreas (zonas 20, 21 e 22) para silos, armazéns, moinhos e fábricas de ração, com ART. Peça orçamento.',
    intro: [
      'Quem armazena, seca, limpa ou movimenta grãos lida com poeira combustível todos os dias. O estudo de classificação de áreas delimita, com base na ABNT NBR IEC 60079-10-2, onde pode haver atmosfera explosiva de poeira e com que frequência. É a base para escolher equipamentos elétricos, definir a limpeza e priorizar as demais medidas de controle.',
      'A Orientação 01 da SRTE-PR coloca esse estudo entre os documentos que a unidade deve manter, assinado por profissional habilitado. A TecMatch elabora o estudo com engenheiro habilitado e emite a ART correspondente.',
    ],
    whenNeeded: [
      'A unidade nunca fez o estudo, ou o documento está desatualizado.',
      'Houve mudança de processo, equipamento, layout ou produto: nova linha, novo elevador, ampliação.',
      'A empresa recebeu notificação, auditoria ou orientação da inspeção do trabalho ou do Corpo de Bombeiros.',
      'Vai instalar ou trocar equipamentos elétricos em áreas com poeira.',
      'Quer dar base técnica ao PGR sobre o risco de explosão.',
    ],
    includesHeading: 'O que um estudo consistente costuma reunir',
    includes: [
      'Propriedades da poeira de cada grão processado: granulometria, concentração mínima explosiva, energia mínima de ignição, temperaturas de ignição e pressão máxima de explosão.',
      'Levantamento das fontes de liberação de poeira: moegas, tombadores, elevadores, transportadores, máquinas de limpeza, filtros e silos.',
      'Avaliação das medidas existentes: ventilação, captação de pó, limpeza, aterramento e controle de fontes de ignição.',
      'Definição das zonas 20, 21 e 22, com planta ou layout.',
      'Recomendações para equipamentos, limpeza e procedimentos, com ART emitida pelo engenheiro responsável.',
    ],
    faq: [
      {
        question: 'Qual a diferença entre as zonas 20, 21 e 22?',
        answer:
          'A zona depende da frequência e da duração da atmosfera explosiva de poeira. Na Zona 20 ela está presente de forma contínua ou frequente; na Zona 21, pode ocorrer ocasionalmente em operação normal; na Zona 22, não é provável em operação normal e, se ocorrer, dura pouco. A zona define o nível de proteção exigido dos equipamentos.',
      },
      {
        question: 'O estudo de classificação de áreas precisa de ART?',
        answer:
          'Ele é um trabalho de engenharia e deve ser assinado por profissional legalmente habilitado, com o registro da responsabilidade técnica (ART). Os estudos da TecMatch são entregues com ART. Desconfie de qualquer documento sem identificação do responsável técnico.',
      },
      {
        question: 'Quanto custa um estudo de classificação de áreas?',
        answer:
          'Depende do número de áreas, do tamanho e da complexidade da unidade e dos ensaios de poeira necessários. Por isso não publicamos tabela de preços: solicite um orçamento, e a TecMatch retorna com o escopo, o prazo e o valor após entender a sua unidade.',
      },
      {
        question: 'Quando o estudo precisa ser revisado?',
        answer:
          'Sempre que houver mudança de processo, equipamento, layout ou produto que altere a geração de poeira. A periodicidade de revisão também deve ser definida pela empresa no PGR. Confirme a exigência aplicável com o seu SESMT e com o Corpo de Bombeiros do seu estado.',
      },
      {
        question: 'A TecMatch elabora o estudo?',
        answer:
          'Sim. A TecMatch é uma empresa de engenharia: o estudo é elaborado por engenheiro habilitado da equipe e entregue com ART. Se a unidade precisar de outra especialidade no mesmo projeto, a TecMatch envolve profissionais da rede, com registro conferido.',
      },
    ],
    relatedGuides: ['atmosfera-explosiva-poeira-combustivel-graos', 'seguranca-em-unidades-armazenadoras-de-graos'],
    sources: [
      'ABNT NBR IEC 60079-10-2 (classificação de áreas, poeiras combustíveis).',
      'Orientação 01 (Poeiras Combustíveis) da SRTE-PR para unidades de beneficiamento e armazenamento de grãos.',
      'NPT 27 (Corpo de Bombeiros do Paraná).',
    ],
    whatsappTopic: 'estudo de classificação de áreas (poeira combustível)',
  },
  {
    slug: 'adequacao-nr-12-maquinas-graos',
    title: 'Adequação à NR-12 de máquinas em unidades de grãos',
    heading: 'Adequação à NR-12 de elevadores, transportadores e máquinas de grãos',
    description:
      'A TecMatch faz a apreciação de riscos e o plano de adequação à NR-12 de elevadores, correias, redlers e roscas, com sensores e proteções, e emite ART.',
    intro: [
      'Elevadores de canecas, correias, redlers e roscas têm os riscos clássicos de máquinas, como agarramento, corte e choque. Em áreas com poeira, somam o risco de ignição. A adequação à NR-12 parte da apreciação de riscos e termina em medidas concretas: proteções, sensores, intertravamentos, procedimentos e capacitação.',
      'A SRTE-PR orienta que, em unidades de grãos, a apreciação considere também a análise específica para poeiras combustíveis (item 5.5 da ABNT NBR 17135:2024). A TecMatch faz esse trabalho com engenheiro habilitado e emite a ART.',
    ],
    whenNeeded: [
      'As máquinas não têm inventário nem apreciação de riscos atualizados.',
      'Elevadores e transportadores sem sensores de temperatura nos mancais, de desalinhamento ou de velocidade.',
      'Partes móveis expostas, como acoplamentos entre motor e redutor nas cabeças dos elevadores.',
      'Rosca varredora operada com trabalhadores dentro do silo.',
      'Após acidente, quase-acidente, notificação ou auditoria.',
    ],
    includesHeading: 'O que costuma entrar no trabalho',
    includes: [
      'Inventário e apreciação de riscos das máquinas, considerando a atmosfera explosiva nas áreas classificadas.',
      'Plano de adequação priorizado, com prazos e responsáveis.',
      'Especificação de proteções fixas e móveis, intertravamentos e dispositivos de parada de emergência.',
      'Sensores de desalinhamento, de temperatura nos mancais e de velocidade, com desligamento automático.',
      'Procedimentos de operação, manutenção e bloqueio de energia, e capacitação das equipes.',
      'Plano e cronograma de inspeção e manutenção periódicas, sob responsabilidade de profissional habilitado.',
    ],
    faq: [
      {
        question: 'A NR-12 vale para máquina antiga?',
        answer:
          'Sim. A NR-12 se aplica às máquinas e equipamentos em uso, novos ou usados, e não há isenção por ano de fabricação. O que muda é a forma de adequar, definida a partir da apreciação de riscos.',
      },
      {
        question: 'Que sensores a fiscalização espera em elevadores de canecas?',
        answer:
          'A SRTE-PR indica sensores de desalinhamento da correia, de temperatura nos mancais e de velocidade no tambor movido, que desliguem o equipamento se a velocidade cair abaixo de 80% ou conforme a apreciação de riscos. A NPT 27 do Corpo de Bombeiros do Paraná também pede sensores de temperatura nos mancais e de movimento.',
      },
      {
        question: 'O que é o “laudo NR-12”?',
        answer:
          'É o nome que o mercado dá ao conjunto de documentos: inventário, apreciação de riscos e plano de adequação, com ART. O que a norma exige é que a apreciação exista, que as medidas sejam implementadas e que sejam mantidas ao longo do tempo.',
      },
      {
        question: 'Quanto custa a adequação à NR-12?',
        answer:
          'Depende da quantidade e do tipo de máquinas e do que a apreciação de riscos apontar. Por isso não publicamos tabela de preços: solicite um orçamento, e a TecMatch retorna com o escopo, o prazo e o valor após entender a sua unidade.',
      },
      {
        question: 'A TecMatch faz a adequação?',
        answer:
          'A TecMatch elabora a apreciação de riscos, o plano de adequação e as especificações de proteções e sensores, com ART. A execução física das obras e instalações pode ser feita pela própria empresa ou por fornecedores especializados, com o acompanhamento técnico da TecMatch.',
      },
    ],
    relatedGuides: ['nr-12-elevadores-transportadores-rosca-varredora', 'nr-12-adequacao-de-maquinas'],
    sources: [
      'NR-12: Segurança no Trabalho em Máquinas e Equipamentos. Confira sempre a versão vigente.',
      'Orientações 02 (Transportadores) e 05 (Rosca varredora) da SRTE-PR.',
      'NPT 27, item 6.4.5 (Corpo de Bombeiros do Paraná); ABNT NBR 16385:2015; ABNT NBR 17135:2024.',
    ],
    whatsappTopic: 'adequação à NR-12 de máquinas',
  },
  {
    slug: 'espacos-confinados-altura-silos',
    title: 'NR-33 e NR-35 em silos, moegas e torres',
    heading: 'Espaços confinados e trabalho em altura em silos, moegas e torres',
    description:
      'A TecMatch projeta acesso seguro, ancoragem permanente, PET, procedimentos e plano de resgate para silos, graneleiros e moegas, com ART.',
    intro: [
      'Engolfamento, soterramento e queda estão entre as causas mais graves de acidentes em unidades de armazenagem. A SRTE-PR orienta que o ingresso em silos com carga seja proibido por princípio e só ocorra quando a segurança for demonstrada por análise de riscos e por medidas comprovadamente eficazes.',
      'O projeto de acessos e ancoragens (monotrilho no teto, cabo-guia em moegas e graneleiros, linhas de vida) deve ser específico para cada silo e estar sob responsabilidade de profissional legalmente habilitado. A TecMatch elabora esses projetos com engenheiro habilitado e emite a ART.',
    ],
    whenNeeded: [
      'A entrada em silos ou moegas é feita com corda ancorada na janela de inspeção, sem sistema que impeça o engolfamento.',
      'Moegas, poços e túneis sem acesso vertical seguro e sem sistema horizontal permanente.',
      'Silos de diâmetro igual ou maior que 4,5 m sem viga monotrilho no teto (exigência da NPT 27 do Corpo de Bombeiros do Paraná).',
      'PET, procedimentos e plano de resgate genéricos ou desatualizados.',
      'Equipe sem capacitação em dia em NR-33 e NR-35.',
    ],
    includesHeading: 'O que costuma entrar no trabalho',
    includes: [
      'Análise do cenário de ingresso: diâmetro do silo, altura da massa de grãos, bicas de descarga, campo de visão do vigia e resgate.',
      'Projeto de ancoragem permanente e do método de ingresso de cada silo, graneleiro e moega, com ART.',
      'Procedimento de segurança ilustrado e modelo de PET com o risco de engolfamento, o bloqueio mecânico das bicas e as condições que impedem o ingresso.',
      'Cadastro de espaços confinados e inclusão dos riscos no PGR.',
      'Plano de resgate compatível com o tempo de resposta, com equipe, equipamentos e simulados.',
      'Capacitação de supervisores de entrada, vigias e trabalhadores (NR-33) e de quem trabalha em altura (NR-35).',
    ],
    faq: [
      {
        question: 'Trava-quedas retrátil serve para andar sobre a massa de grãos?',
        answer:
          'Segundo a SRTE-PR, não. Na fase de deslocamento sobre os grãos o sistema de proteção não pode depender de trava-quedas retrátil ou absorvedor de energia, porque a submersão do trabalhador não é abrupta o bastante para acioná-los, e o absorvedor, se acionado, permite maior engolfamento.',
      },
      {
        question: 'Quem pode projetar a ancoragem e o método de ingresso?',
        answer:
          'Profissional legalmente habilitado, com ART. A SRTE-PR recomenda que alterações e instalações nos silos sejam projetadas por equipe multidisciplinar de segurança do trabalho e engenharia, sempre que possível consultando os fabricantes.',
      },
      {
        question: 'Qual a validade dos treinamentos de NR-33 e NR-35?',
        answer:
          'Na NR-35, o treinamento inicial tem no mínimo 8 horas e o periódico é a cada 2 anos, também com no mínimo 8 horas. Na NR-33, a capacitação de supervisor de entrada, vigias e trabalhadores autorizados tem periodicidade anual. As normas são atualizadas: confira a redação vigente antes de programar as turmas.',
      },
      {
        question: 'Quanto custa um projeto de acesso e ancoragem?',
        answer:
          'Depende das dimensões e da quantidade de silos, graneleiros e moegas e da solução adotada. Por isso não publicamos tabela de preços: solicite um orçamento, e a TecMatch retorna com o escopo, o prazo e o valor após entender a sua unidade.',
      },
      {
        question: 'A TecMatch executa o projeto e as instalações?',
        answer:
          'A TecMatch elabora o projeto, o procedimento, o modelo de PET e o plano de resgate, com ART. A fabricação e a instalação das ancoragens podem ser feitas por fornecedores especializados, com o acompanhamento técnico da TecMatch.',
      },
    ],
    relatedGuides: [
      'nr-33-silos-moegas-engolfamento-soterramento',
      'nr-35-trabalho-em-altura-silos-torres-moegas',
      'seguranca-em-unidades-armazenadoras-de-graos',
    ],
    sources: [
      'NR-33 (Espaços Confinados), NR-35 (Trabalho em Altura, redação da Portaria MTP nº 4.218/2022) e NR-1. Confira sempre a versão vigente.',
      'Orientações 03, 04 e 06 da SRTE-PR; ABNT NBR 16577, conforme citada pela SRTE-PR.',
      'NPT 27 (Corpo de Bombeiros do Paraná).',
    ],
    whatsappTopic: 'projeto de acesso, ancoragem e resgate em silos e moegas (NR-33 e NR-35)',
  },
];

export const findService = (slug: string) => SERVICES.find((service) => service.slug === slug);
