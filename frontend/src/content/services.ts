// Páginas de serviço do setor agroindustrial (/servicos/...). Cada uma responde
// "como contratar X" e liga ao guia técnico correspondente.
//
// IMPORTANTE (honestidade do texto): a TecMatch é empresa de engenharia e emite
// estudos, laudos e projetos com ART, elaborados por engenheiro habilitado. Só
// afirme aqui o que a empresa de fato executa e pode assinar. Quando o escopo
// pede outra especialidade, a TecMatch envolve profissionais da rede (com registro
// conferido). Não publique preços: use o pedido de orçamento.

export type ServiceSegment = 'agro' | 'maquinas' | 'eletrica' | 'acustica' | 'comissionamento';

// Segmentos: nome e página "mãe" usada na trilha de navegação (breadcrumb).
export const SEGMENTS: Record<ServiceSegment, { label: string; path: string; parentLabel: string }> = {
  agro: { label: 'Agroindústria', path: '/agroindustria', parentLabel: 'Agroindústria' },
  maquinas: { label: 'Segurança de máquinas (NR-12)', path: '/servicos', parentLabel: 'Serviços' },
  eletrica: { label: 'Engenharia elétrica', path: '/servicos', parentLabel: 'Serviços' },
  acustica: { label: 'Acústica e vibração', path: '/servicos', parentLabel: 'Serviços' },
  comissionamento: { label: 'Comissionamento', path: '/servicos', parentLabel: 'Serviços' },
};

export interface ServicePage {
  slug: string;
  segment: ServiceSegment;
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
  // Lista detalhada de serviços da área, agrupada (opcional).
  catalog?: { group: string; items: { name: string; note?: string }[] }[];
  // Aviso de transparência sobre o que é feito com parceiros (opcional).
  partnerNote?: string;
  // Conjunto de ilustrações exibido na página (opcional).
  visuals?: 'ruido-vibracao' | 'nr-12' | 'comissionamento';
  // Link para uma página de serviço irmã, mostrado logo após a introdução (opcional).
  seeAlso?: { slug: string; text: string; label: string };
}

export const SERVICES: ServicePage[] = [
  {
    slug: 'classificacao-de-areas-poeira-combustivel',
    segment: 'agro',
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
    segment: 'agro',
    seeAlso: {
      slug: 'seguranca-de-maquinas-nr-12',
      text: 'Tem máquinas fora da unidade de grãos, como na indústria, na oficina ou na fábrica de ração?',
      label: 'Veja a adequação à NR-12 para qualquer indústria',
    },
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
    segment: 'agro',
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
  // ======================= ENGENHARIA ELÉTRICA =======================
  {
    slug: 'projetos-eletricos-industriais',
    segment: 'eletrica',
    title: 'Projetos elétricos industriais: BT, MT, SPDA e solar',
    heading: 'Projetos elétricos de baixa e média tensão, SPDA, aterramento e energia solar',
    description:
      'Projetos elétricos de baixa e média tensão, SPDA, aterramento, entrada de energia, solar, iluminação e as built para indústrias, com ART.',
    intro: [
      'Um projeto elétrico bem feito garante segurança, aprovação na concessionária e espaço para a empresa crescer sem refazer a instalação. A TecMatch elabora projetos elétricos para indústrias, agroindústrias e empreendimentos comerciais, conforme as normas da ABNT e as exigências da concessionária local, com ART.',
      'Em unidades com poeira combustível, como silos, armazéns e fábricas de ração, o projeto também precisa respeitar a classificação de áreas: instalações nas zonas 20, 21 e 22 seguem a ABNT NBR IEC 60079-14.',
    ],
    whenNeeded: [
      'Obra nova, ampliação ou mudança de layout da planta.',
      'Aumento de carga, troca do padrão de entrada ou nova subestação.',
      'A instalação não tem desenhos atualizados: a NR-10 exige esquemas unifilares atualizados das instalações elétricas.',
      'Estudo de migração para o mercado livre de energia ou de geração própria com energia solar.',
      'Exigência do Corpo de Bombeiros para alarme de incêndio, SPDA ou iluminação de emergência.',
    ],
    catalog: [
      {
        group: 'Instalações e entrada de energia',
        items: [
          { name: 'Instalações elétricas de baixa tensão', note: 'ABNT NBR 5410' },
          { name: 'Instalações elétricas de média tensão', note: 'ABNT NBR 14039' },
          { name: 'Entrada de energia, com acompanhamento da aprovação na concessionária' },
          { name: 'Barramento blindado (bus way)' },
          { name: 'Projeto executivo com detalhamento eletromecânico da infraestrutura' },
        ],
      },
      {
        group: 'Proteção e segurança',
        items: [
          { name: 'SPDA (para-raios)', note: 'ABNT NBR 5419' },
          { name: 'Aterramento elétrico' },
          { name: 'Detecção e alarme de incêndio', note: 'ABNT NBR 17240' },
          { name: 'Iluminação interna, externa e de emergência', note: 'ABNT NBR ISO/CIE 8995-1 e NBR 10898' },
        ],
      },
      {
        group: 'Energia e planejamento',
        items: [
          { name: 'Energia solar fotovoltaica', note: 'geração distribuída, Lei 14.300/2022' },
          { name: 'Migração para o mercado livre de energia', note: 'levantamento técnico e adequação da instalação e da medição' },
          { name: 'Plano Diretor de Elétrica (PDE)', note: 'planejamento da expansão da planta' },
          { name: 'As built', note: 'desenhos da instalação como ela realmente está' },
          { name: 'Análise e correção de projetos de terceiros', note: 'conferência com as normas vigentes' },
        ],
      },
    ],
    includesHeading: 'O que você recebe',
    includes: [
      'Memorial descritivo e memorial de cálculo.',
      'Diagrama unifilar, plantas e detalhes de montagem.',
      'Especificação e lista de materiais.',
      'Documentação no padrão da concessionária, quando houver entrada de energia.',
      'ART do engenheiro responsável.',
    ],
    faq: [
      {
        question: 'Preciso de projeto elétrico para uma instalação que já existe?',
        answer:
          'Se a instalação não tem desenhos atualizados, sim: a NR-10 obriga as empresas a manter esquemas unifilares atualizados, com as especificações do aterramento e dos dispositivos de proteção. O projeto as built registra a instalação como ela realmente está e serve de base para manutenção, laudos e ampliações.',
      },
      {
        question: 'A TecMatch acompanha a aprovação na concessionária?',
        answer:
          'Sim. Preparamos o projeto e a documentação no padrão da concessionária e acompanhamos a análise até a liberação. Prazos e exigências variam de uma concessionária para outra.',
      },
      {
        question: 'Quem pode migrar para o mercado livre de energia?',
        answer:
          'Desde janeiro de 2024, todos os consumidores atendidos em alta tensão (Grupo A) podem migrar, conforme a Portaria MME nº 50/2022. Quem tem carga abaixo de 500 kW participa por meio de um comercializador varejista. A viabilidade econômica depende do perfil de consumo; a parte técnica inclui adequar a instalação e a medição.',
      },
      {
        question: 'Quanto custa um projeto elétrico?',
        answer:
          'Depende da potência, da complexidade e do que entra no escopo (entrada de energia, média tensão, SPDA, iluminação). Por isso não publicamos tabela de preços: solicite um orçamento, e a TecMatch retorna com escopo, prazo e valor.',
      },
    ],
    relatedGuides: ['art-e-trt-responsabilidade-tecnica', 'como-contratar-engenheiro-ou-tecnico-checklist'],
    sources: [
      'NR-10: Segurança em Instalações e Serviços em Eletricidade. Confira sempre a versão vigente.',
      'ABNT NBR 5410 (baixa tensão), NBR 14039 (média tensão), NBR 5419 (SPDA), NBR 17240 (detecção e alarme de incêndio), NBR 10898 (iluminação de emergência), NBR ISO/CIE 8995-1 (iluminação de ambientes de trabalho) e NBR IEC 60079-14 (áreas classificadas).',
      'Lei nº 14.300/2022 (geração distribuída) e Portaria MME nº 50/2022 (abertura do mercado livre para o Grupo A).',
      'Normas técnicas de fornecimento da concessionária local.',
    ],
    whatsappTopic: 'projeto elétrico',
  },
  {
    slug: 'laudos-eletricos-nr-10-spda-termografia',
    segment: 'eletrica',
    title: 'Laudos elétricos: NR-10, SPDA, aterramento e termografia',
    heading: 'Laudos elétricos: instalações (NR-10), SPDA, aterramento, termografia e qualidade de energia',
    description:
      'Laudos de instalações elétricas (NR-10 e NBR 5410), SPDA, aterramento, termografia, qualidade de energia e recebimento de obras, com ART.',
    intro: [
      'O laudo elétrico mostra, com inspeção e medições, se a instalação está segura e de acordo com as normas, e o que precisa ser corrigido. É um documento cobrado pela fiscalização do trabalho, pelo Corpo de Bombeiros, por seguradoras e em auditorias de clientes.',
      'A TecMatch faz as inspeções e medições em campo, com instrumentos calibrados, e emite o laudo com ART, fotos, resultados e um plano de correção priorizado.',
    ],
    whenNeeded: [
      'A empresa precisa montar ou atualizar o Prontuário das Instalações Elétricas da NR-10.',
      'Vistoria ou renovação de licença no Corpo de Bombeiros (SPDA, iluminação de emergência).',
      'Depois de ampliação, reforma ou entrega de obra elétrica.',
      'Queima de equipamentos, desarmes frequentes, aquecimento em painéis ou multa por baixo fator de potência.',
      'Exigência de seguradora, auditoria de cliente ou certificação.',
    ],
    catalog: [
      {
        group: 'Instalações e segurança',
        items: [
          { name: 'Laudo das instalações elétricas', note: 'NR-10 e ABNT NBR 5410' },
          { name: 'Laudo de aterramento elétrico', note: 'fixo ou temporário' },
          { name: 'Laudo de aterramento de equipamentos' },
        ],
      },
      {
        group: 'SPDA (para-raios)',
        items: [
          { name: 'Laudo de SPDA', note: 'ABNT NBR 5419' },
          { name: 'Medição de continuidade elétrica das estruturas', note: 'armaduras usadas como parte do SPDA' },
        ],
      },
      {
        group: 'Diagnóstico e desempenho',
        items: [
          { name: 'Termografia em instalações, painéis e equipamentos', note: 'localiza pontos quentes antes da falha' },
          { name: 'Análise da qualidade da energia', note: 'harmônicos, fator de potência e variações de tensão' },
          { name: 'Laudo de iluminação interna, externa e de emergência', note: 'medição de iluminância' },
        ],
      },
      {
        group: 'Obras e tributário',
        items: [
          { name: 'Laudo de entrega e recebimento de obras elétricas' },
          {
            name: 'Laudo técnico de consumo de energia para crédito de ICMS',
            note: 'apura a energia usada no processo produtivo',
          },
        ],
      },
    ],
    includesHeading: 'O que o laudo traz',
    includes: [
      'Inspeção visual e medições com instrumentos de calibração válida.',
      'Registro fotográfico de cada ponto avaliado.',
      'Não conformidades classificadas por gravidade, com a norma de referência.',
      'Plano de correção priorizado.',
      'ART do engenheiro responsável.',
    ],
    faq: [
      {
        question: 'Quem precisa ter o Prontuário das Instalações Elétricas?',
        answer:
          'A NR-10 exige o prontuário dos estabelecimentos com carga instalada superior a 75 kW. Ele reúne, entre outros documentos, os esquemas unifilares, os procedimentos, os resultados de inspeções e medições do aterramento e do SPDA, a especificação dos EPIs e EPCs e a comprovação de capacitação dos trabalhadores.',
      },
      {
        question: 'Qual a validade do laudo de SPDA?',
        answer:
          'A ABNT NBR 5419 define a periodicidade das inspeções conforme o nível de proteção e o tipo de estrutura, e o Corpo de Bombeiros de cada estado pode ter exigência própria. Por isso a próxima inspeção é indicada no próprio laudo, de acordo com o seu caso.',
      },
      {
        question: 'A termografia substitui o laudo das instalações?',
        answer:
          'Não. A termografia encontra aquecimentos anormais em conexões, painéis e equipamentos, mas não avalia sozinha proteção, aterramento e conformidade com as normas. Ela complementa o laudo das instalações e a manutenção preditiva.',
      },
      {
        question: 'O laudo para crédito de ICMS garante a restituição do imposto?',
        answer:
          'Não. O laudo técnico apura quanto da energia é consumida no processo produtivo. O direito ao crédito e a forma de aproveitamento dependem da legislação do ICMS de cada estado e devem ser conduzidos pelo contador ou advogado tributarista da empresa.',
      },
      {
        question: 'Quanto custa um laudo elétrico?',
        answer:
          'Depende do tamanho da instalação, da quantidade de painéis e estruturas e dos ensaios necessários. Por isso não publicamos tabela de preços: solicite um orçamento, e a TecMatch retorna com escopo, prazo e valor.',
      },
    ],
    relatedGuides: ['art-e-trt-responsabilidade-tecnica', 'como-verificar-registro-crea-crt'],
    sources: [
      'NR-10: Segurança em Instalações e Serviços em Eletricidade. Confira sempre a versão vigente.',
      'ABNT NBR 5410, NBR 14039, NBR 5419, NBR ISO/CIE 8995-1 e NBR 10898.',
      'PRODIST, Módulo 8 (ANEEL): qualidade da energia elétrica.',
      'Lei Complementar nº 87/1996 e legislação do ICMS de cada estado, para o crédito de energia elétrica.',
    ],
    whatsappTopic: 'laudo elétrico',
  },

  // ======================= ACÚSTICA E VIBRAÇÃO =======================
  {
    slug: 'acustica-ruido-ambiental-vibracao',
    segment: 'acustica',
    title: 'Acústica e vibração: ruído ambiental, edificações e simulação',
    heading: 'Acústica e vibração: ruído ambiental, desempenho de edificações, simulação e medições especiais',
    description:
      'Ruído ambiental (NBR 10151 e 10152), desempenho acústico (NBR 15575), simulação ISO 9613-2, vibração em edificações e medições especiais, com ART.',
    intro: [
      'Ruído e vibração aparecem no licenciamento ambiental, em reclamações de vizinhança, na entrega de imóveis e em projetos de infraestrutura. Cada situação tem norma e método próprios, e o resultado só vale se a medição for feita com instrumentos calibrados e procedimento correto.',
      'A TecMatch conduz esses estudos com a equipe de engenharia e, nos ensaios mais especializados, com especialistas e laboratórios parceiros, sempre com responsável técnico identificado e ART.',
    ],
    whenNeeded: [
      'O órgão ambiental pede laudo de ruído para a licença de operação ou para a renovação.',
      'A empresa recebeu reclamação de vizinhos ou notificação por ruído ou vibração.',
      'Um novo empreendimento (indústria, parque eólico, aeroporto) precisa prever o ruído antes de ser construído.',
      'A construtora precisa comprovar o desempenho acústico de uma edificação habitacional.',
      'Obras, máquinas ou tráfego estão causando vibração em edificações vizinhas.',
    ],
    catalog: [
      {
        group: 'Ruído ambiental',
        items: [
          { name: 'Medição de ruído ambiental em áreas habitadas', note: 'ABNT NBR 10151' },
          { name: 'Níveis de ruído em ambientes internos', note: 'ABNT NBR 10152' },
          { name: 'Simulação e mapas de ruído', note: 'ISO 9613-2, propagação sonora ao ar livre' },
          { name: 'Estudos de ruído para parques eólicos' },
          { name: 'Estudo acústico aeroportuário', note: 'referência: RBAC 161 da ANAC' },
        ],
      },
      {
        group: 'Edificações',
        items: [
          { name: 'Desempenho acústico de edificações habitacionais', note: 'ABNT NBR 15575' },
          { name: 'Simulação do isolamento acústico de fachadas', note: 'ABNT NBR 15575-4' },
          { name: 'Acústica de salas', note: 'reverberação e inteligibilidade em auditórios, salas de aula e estúdios' },
        ],
      },
      {
        group: 'Vibração',
        items: [
          {
            name: 'Vibração em edificações causada por obras, indústrias ou tráfego',
            note: 'em SP, Decisão de Diretoria CETESB nº 215/2007/E',
          },
        ],
      },
      {
        group: 'Medições especiais e consultoria',
        items: [
          { name: 'Dosimetria de fones e headsets', note: 'ISO 11904-2, técnica com manequim' },
          { name: 'Ruído a bordo em prova de mar', note: 'Código de Ruído da IMO, Resolução MSC.337(91)' },
          {
            name: 'Calibração de medidores de nível sonoro e calibradores acústicos',
            note: 'em laboratório parceiro acreditado na RBC (Cgcre/Inmetro)',
          },
          { name: 'Consultoria em controle de ruído', note: 'barreiras, enclausuramentos e silenciadores' },
        ],
      },
    ],
    partnerNote:
      'A TecMatch não é laboratório de calibração. A calibração de instrumentos é feita por laboratório parceiro acreditado na Rede Brasileira de Calibração (RBC), e os ensaios mais especializados podem envolver especialistas parceiros, sob a coordenação da TecMatch.',
    includesHeading: 'O que o estudo traz',
    includes: [
      'Plano de medição ou de simulação, com os pontos e períodos avaliados.',
      'Medições com instrumentos de calibração válida e rastreável.',
      'Relatório com resultados, mapas quando aplicável e comparação com os limites da norma.',
      'Recomendações de controle de ruído ou vibração.',
      'Responsável técnico identificado e ART.',
    ],
    faq: [
      {
        question: 'Qual a diferença entre a NBR 10151 e a NBR 10152?',
        answer:
          'A NBR 10151 trata da medição e avaliação do ruído em áreas habitadas, como o de uma indústria percebido pela vizinhança, com limites que variam conforme o tipo de área e o período do dia. A NBR 10152 traz valores de referência para o conforto acústico em ambientes internos, como escritórios, salas de aula e hospitais.',
      },
      {
        question: 'Laudo de ruído ambiental é o mesmo que avaliação de ruído ocupacional?',
        answer:
          'Não. O ruído ambiental avalia o incômodo à comunidade e segue as normas da ABNT e as exigências do órgão ambiental. A exposição dos trabalhadores ao ruído é outra avaliação, ligada à NR-15 e aos programas de saúde e segurança da empresa.',
      },
      {
        question: 'Para que serve a simulação pela ISO 9613-2?',
        answer:
          'Para prever o nível de ruído que um empreendimento vai gerar no entorno antes de ele existir, considerando distância, terreno e barreiras. É útil no licenciamento e para testar medidas de controle no projeto, quando ainda custam menos.',
      },
      {
        question: 'Os instrumentos precisam de calibração RBC?',
        answer:
          'Para medições usadas em laudos, os instrumentos devem ter certificado de calibração válido. A calibração em laboratório acreditado na RBC garante a rastreabilidade dos resultados. A TecMatch não é laboratório de calibração: esse serviço é feito por laboratório parceiro acreditado.',
      },
      {
        question: 'Quanto custa um estudo acústico?',
        answer:
          'Depende do tipo de estudo, da quantidade de pontos e períodos de medição e da necessidade de simulação. Por isso não publicamos tabela de preços: solicite um orçamento, e a TecMatch retorna com escopo, prazo e valor.',
      },
    ],
    relatedGuides: ['art-e-trt-responsabilidade-tecnica'],
    sources: [
      'ABNT NBR 10151 (ruído em áreas habitadas), NBR 10152 (ambientes internos) e NBR 15575 (desempenho de edificações habitacionais, inclusive a parte 4, sobre vedações verticais).',
      'ISO 9613-2 (atenuação do som na propagação ao ar livre) e ISO 11904-2 (som de fontes próximas ao ouvido, técnica com manequim).',
      'IMO, Resolução MSC.337(91): Código de Níveis de Ruído a Bordo de Navios.',
      'CETESB, Decisão de Diretoria nº 215/2007/E (vibração em atividades poluidoras, estado de São Paulo); ANAC, RBAC 161 (zoneamento de ruído de aeródromos).',
      'Inmetro/Cgcre: Rede Brasileira de Calibração (RBC).',
    ],
    whatsappTopic: 'estudo de acústica e vibração',
  },
  {
    slug: 'seguranca-de-maquinas-nr-12',
    segment: 'maquinas',
    visuals: 'nr-12',
    seeAlso: {
      slug: 'adequacao-nr-12-maquinas-graos',
      text: 'Sua empresa tem silos, secadores, elevadores de canecas, redlers ou roscas?',
      label: 'Veja a adequação à NR-12 em unidades de grãos',
    },
    title: 'Adequação à NR-12: segurança de máquinas e equipamentos',
    heading: 'Adequação à NR-12: apreciação de riscos, projeto de segurança e laudo de máquinas',
    description:
      'Apreciação de riscos (ABNT NBR ISO 12100), plano de ação, projeto de proteções e sistemas de segurança, acompanhamento da implantação e laudo de conformidade com a NR-12, com ART.',
    intro: [
      'A NR-12 vale para máquinas novas e usadas, de qualquer setor. A adequação começa por entender os perigos de cada máquina e termina com proteções, dispositivos, comandos e procedimentos que funcionam na rotina da produção, sem soluções genéricas que a equipe acaba desativando.',
      'A TecMatch conduz o trabalho de ponta a ponta: inventário, apreciação de riscos, plano de ação priorizado, projeto e especificação das medidas, acompanhamento da implantação e laudo de conformidade. Tudo elaborado por engenheiro habilitado e entregue com ART.',
    ],
    whenNeeded: [
      'A empresa não tem inventário de máquinas nem apreciação de riscos, ou os documentos estão desatualizados.',
      'Máquinas com partes móveis expostas, proteções improvisadas, removidas ou com o intertravamento anulado.',
      'Houve acidente, quase-acidente, notificação, autuação ou interdição pela fiscalização do trabalho.',
      'Compra, reforma, mudança de layout ou importação de máquinas e equipamentos.',
      'Auditoria de cliente, seguradora ou matriz que exige comprovação de conformidade.',
    ],
    catalog: [
      {
        group: 'Diagnóstico e análise',
        items: [
          { name: 'Inventário de máquinas e equipamentos' },
          { name: 'Diagnóstico de conformidade com a NR-12', note: 'item a item, com registro fotográfico' },
          { name: 'Apreciação de riscos', note: 'ABNT NBR ISO 12100' },
          { name: 'Plano de ação priorizado', note: 'com prazos, responsáveis e estimativa de investimento' },
        ],
      },
      {
        group: 'Projeto de segurança',
        items: [
          { name: 'Proteções fixas e móveis', note: 'ABNT NBR ISO 14120 e distâncias da ABNT NBR ISO 13857' },
          { name: 'Intertravamentos e dispositivos de segurança', note: 'chaves, cortinas de luz, scanners, comandos bimanuais' },
          { name: 'Sistemas de comando de segurança', note: 'categoria pela ABNT NBR 14153 ou PL pela ISO 13849-1' },
          { name: 'Parada de emergência, sinalização e bloqueio de energia' },
          { name: 'Memorial descritivo e especificações para cotação' },
        ],
      },
      {
        group: 'Implantação e conformidade',
        items: [
          { name: 'Acompanhamento técnico da fabricação e da instalação' },
          { name: 'Validação das proteções e dos sistemas de segurança' },
          { name: 'Laudo de conformidade com a NR-12', note: 'com ART' },
          { name: 'Manuais, procedimentos de operação e manutenção' },
        ],
      },
      {
        group: 'Apoio contínuo',
        items: [
          { name: 'Capacitação de operadores e mantenedores', note: 'conforme o conteúdo previsto na NR-12' },
          { name: 'Apoio técnico em notificação, autuação ou interdição' },
          { name: 'Revisão da apreciação após mudanças em máquinas ou processo' },
        ],
      },
    ],
    partnerNote:
      'A fabricação e a montagem de proteções e a instalação de dispositivos podem ser feitas pela equipe da própria empresa ou por fornecedores parceiros, sempre com o projeto e o acompanhamento técnico da TecMatch.',
    includesHeading: 'O que você recebe',
    includes: [
      'Inventário das máquinas e relatório de diagnóstico com registro fotográfico.',
      'Apreciação de riscos de cada máquina, com zonas de perigo e nível de risco.',
      'Plano de ação priorizado, pronto para virar cronograma de obra e orçamento.',
      'Projeto das proteções e do sistema de comando de segurança, com memorial descritivo.',
      'Laudo de conformidade após a implantação e a validação.',
      'Responsável técnico identificado e ART.',
    ],
    faq: [
      {
        question: 'A NR-12 vale para máquina antiga?',
        answer:
          'Sim. A NR-12 se aplica às máquinas e equipamentos em uso, novos ou usados, e não há isenção por ano de fabricação. O que muda é a forma de adequar, definida pela apreciação de riscos.',
      },
      {
        question: 'Qual a diferença entre diagnóstico, apreciação de riscos e laudo?',
        answer:
          'O diagnóstico compara a máquina com os itens da norma. A apreciação de riscos identifica os perigos e define o nível de proteção necessário. O laudo de conformidade é emitido depois da implantação e atesta que as medidas foram instaladas e funcionam.',
      },
      {
        question: 'O que são categoria e PL do sistema de segurança?',
        answer:
          'São formas de dizer quão confiável o circuito de segurança precisa ser. Quanto maior o risco, maior a categoria (ABNT NBR 14153) ou o nível de desempenho, o PL (ISO 13849-1). Na prática, isso define, por exemplo, se o circuito precisa de dois canais e de monitoramento de falhas.',
      },
      {
        question: 'A TecMatch fabrica as proteções?',
        answer:
          'A TecMatch projeta, especifica e acompanha. A fabricação e a instalação podem ser feitas pela própria empresa ou por fornecedores parceiros, e a TecMatch valida o resultado antes de emitir o laudo.',
      },
      {
        question: 'Quanto custa a adequação à NR-12?',
        answer:
          'Depende da quantidade e do tipo de máquinas e do que a apreciação de riscos apontar. Por isso não publicamos tabela de preços: solicite um orçamento, e a TecMatch retorna com escopo, prazo e valor.',
      },
    ],
    relatedGuides: ['nr-12-adequacao-de-maquinas', 'art-e-trt-responsabilidade-tecnica'],
    sources: [
      'NR-12: Segurança no Trabalho em Máquinas e Equipamentos. Confira sempre a versão vigente.',
      'ABNT NBR ISO 12100 (princípios gerais de projeto, apreciação e redução de riscos).',
      'ABNT NBR 14153 e ISO 13849-1 (partes de sistemas de comando relacionadas à segurança).',
      'ABNT NBR ISO 13857 (distâncias de segurança) e ABNT NBR ISO 14120 (proteções fixas e móveis); ISO 14119 (dispositivos de intertravamento).',
    ],
    whatsappTopic: 'adequação à NR-12 de máquinas',
  },
  {
    slug: 'projeto-mitigacao-ruido-vibracao',
    segment: 'acustica',
    visuals: 'ruido-vibracao',
    title: 'Projeto de mitigação de ruído e vibração',
    heading: 'Projetos de mitigação de ruído e vibração: medição, simulação e projeto executivo',
    description:
      'Enclausuramentos acústicos, barreiras, silenciadores e sistemas antivibratórios para máquinas e instalações, com medição, simulação ISO 9613-2, projeto executivo e ART.',
    intro: [
      'Um projeto de mitigação identifica de onde vem o ruído ou a vibração, por onde se propaga e quem é afetado. Com esses dados, a TecMatch dimensiona a intervenção que atinge o limite exigido com o menor custo e sem atrapalhar a operação.',
      'Sem projeto, é comum instalar barreira no lugar errado, enclausurar um equipamento que depois superaquece ou comprar coxins que não isolam a frequência do problema. Medir e simular antes de executar evita retrabalho.',
    ],
    whenNeeded: [
      'Vizinhos reclamam do ruído de equipamentos que funcionam à noite ou de uma unidade que ficou cercada pela cidade.',
      'O órgão ambiental exige controle de ruído na licença, na renovação ou em notificação.',
      'O laudo ocupacional aponta ruído acima do nível de ação e a empresa precisa priorizar a proteção coletiva antes do protetor auricular.',
      'Máquinas transmitem vibração à estrutura, causando trincas, desconforto em pavimentos ou desgaste prematuro.',
      'Um novo equipamento ou ampliação (chiller, gerador, torre de resfriamento, ventilador de aeração) precisa ter o impacto previsto antes da instalação.',
      'O empreendimento fica perto de receptores sensíveis, como hospitais, escolas e residências.',
    ],
    catalog: [
      {
        group: 'Soluções de controle de ruído',
        items: [
          { name: 'Enclausuramentos acústicos', note: 'com ventilação, troca térmica e acessos para manutenção' },
          { name: 'Barreiras acústicas', note: 'altura e extensão definidas por simulação' },
          { name: 'Silenciadores', note: 'exaustão de geradores, tomadas de ar, dutos de exaustores e aeração' },
          { name: 'Isolamento e tratamento acústico de salas de máquinas e casas de geradores' },
        ],
      },
      {
        group: 'Soluções de controle de vibração',
        items: [
          { name: 'Coxins elastoméricos e molas', note: 'dimensionados pela frequência de operação' },
          { name: 'Bases de inércia e lajes flutuantes' },
          { name: 'Juntas flexíveis em tubulações e dutos' },
        ],
      },
      {
        group: 'Medições e simulação',
        items: [
          { name: 'Ruído ambiental e em ambientes internos', note: 'ABNT NBR 10151 e NBR 10152' },
          { name: 'Ruído ocupacional e dosimetria', note: 'NR-15 Anexo 1 e NHO-01 da Fundacentro' },
          { name: 'Vibração ocupacional de mãos e braços e de corpo inteiro', note: 'NR-15 Anexo 8, NHO-09 e NHO-10' },
          { name: 'Análise espectral para dimensionar a solução', note: 'bandas de oitava e 1/3 de oitava' },
          { name: 'Modelo 3D de propagação sonora e mapas de ruído', note: 'ISO 9613-2' },
        ],
      },
      {
        group: 'Equipamentos atendidos',
        items: [
          { name: 'Chillers, torres de resfriamento, ar-condicionado e bombas' },
          { name: 'Geradores, compressores, exaustores e ventiladores' },
          { name: 'Secadores de grãos, ventiladores de aeração de silos, elevadores de canecas, moinhos e peneiras' },
        ],
      },
    ],
    partnerNote:
      'Nos projetos que pedem fabricação ou ensaios muito especializados, a TecMatch trabalha com fornecedores e especialistas parceiros, sob sua coordenação técnica e com ART.',
    includesHeading: 'O que você recebe',
    includes: [
      'Caracterização das fontes, do entorno e dos receptores, com o critério a atender.',
      'Relatório de medições com pontos, níveis e espectros de frequência.',
      'Modelo de propagação sonora e comparação de alternativas antes de investir.',
      'Projeto executivo em DWG ou BIM, com detalhes construtivos, especificações e memorial.',
      'Orientações para implantação e manutenção, e medição de validação após a execução, quando contratada.',
      'Responsável técnico identificado e ART.',
    ],
    faq: [
      {
        question: 'Qual a diferença entre um laudo de ruído e um projeto de mitigação?',
        answer:
          'O laudo mede e compara o resultado com o limite da norma. O projeto de mitigação vai além: usa essas medições para escolher, dimensionar e detalhar a solução (barreira, enclausuramento, silenciador ou isolador) que leva o nível abaixo do limite.',
      },
      {
        question: 'Por que simular antes de executar?',
        answer:
          'A simulação mostra quanto cada alternativa reduz no receptor antes de qualquer gasto com obra. Assim dá para comparar uma barreira com um enclausuramento, por exemplo, e escolher a de melhor custo-benefício.',
      },
      {
        question: 'Enclausurar o equipamento não atrapalha a operação?',
        answer:
          'Só se o enclausuramento for mal projetado. O projeto considera ventilação, temperatura, acesso para manutenção e segurança da máquina desde o início.',
      },
      {
        question: 'O projeto serve para ruído ocupacional também?',
        answer:
          'Sim. Quando a exposição dos trabalhadores passa do nível de ação, as medidas de proteção coletiva, como enclausuramentos e tratamento acústico, devem vir antes do protetor auricular. O projeto define essas medidas com base nas medições.',
      },
      {
        question: 'Quanto custa um projeto de mitigação?',
        answer:
          'Depende do número de fontes, da meta de redução, da necessidade de simulação e do acompanhamento da obra. Por isso não publicamos tabela de preços: solicite um orçamento, e a TecMatch retorna com escopo, prazo e valor.',
      },
    ],
    relatedGuides: ['art-e-trt-responsabilidade-tecnica'],
    sources: [
      'ABNT NBR 10151 (ruído em áreas habitadas) e NBR 10152 (níveis de ruído em ambientes internos).',
      'Resolução CONAMA nº 01/1990 (emissão de ruídos de atividades industriais, comerciais e sociais).',
      'NR-09 e NR-15, Anexos 1 (ruído) e 8 (vibração), do Ministério do Trabalho.',
      'Fundacentro: NHO-01 (ruído), NHO-09 (vibração de corpo inteiro) e NHO-10 (vibração de mãos e braços).',
      'ISO 9613-2 (atenuação do som na propagação ao ar livre).',
    ],
    whatsappTopic: 'projeto de mitigação de ruído e vibração',
  },
  {
    slug: 'comissionamento-obras-equipamentos-instalacoes',
    segment: 'comissionamento',
    visuals: 'comissionamento',
    title: 'Comissionamento de obras, equipamentos e instalações',
    heading: 'Comissionamento de obras, equipamentos e instalações',
    description:
      'Inspeção de montagem, testes a frio e a quente, acompanhamento de testes de aceitação e entrega técnica de instalações elétricas, hidráulicas, de climatização, de incêndio e de equipamentos industriais, com relatório e ART.',
    intro: [
      'Comissionar é provar, com inspeções, testes e medições registrados, que cada sistema foi instalado como projetado e funciona como o dono precisa, antes de ser recebido e entrar em operação. É a diferença entre “a obra terminou” e “a obra funciona”.',
      'A TecMatch planeja e conduz o comissionamento de edificações, ampliações industriais e equipamentos novos ou reformados: define os critérios de aceite, acompanha a montagem, executa e testemunha os testes e entrega a documentação que comprova o resultado, com engenheiro habilitado e ART.',
    ],
    whenNeeded: [
      'Entrega de obra predial, industrial ou de ampliação, antes do recebimento definitivo.',
      'Compra ou reforma de máquinas, painéis, bombas, compressores, geradores ou sistemas de climatização.',
      'Partida de uma nova linha, unidade ou utilidade, como subestação, central de ar comprimido ou sistema de incêndio.',
      'Exigência de seguradora, financiador, matriz ou cliente para comprovar que os sistemas foram testados.',
      'Falhas repetidas depois da entrega, que indicam montagem ou ajuste fora do projeto.',
    ],
    catalog: [
      {
        group: 'Planejamento',
        items: [
          { name: 'Levantamento dos requisitos do proprietário', note: 'o que cada sistema precisa entregar' },
          { name: 'Plano de comissionamento', note: 'escopo, responsáveis, cronograma e critérios de aceite' },
          { name: 'Revisão de projeto com foco em teste, operação e manutenção' },
          { name: 'Checklists e roteiros de teste por sistema' },
        ],
      },
      {
        group: 'Instalações prediais e industriais',
        items: [
          { name: 'Instalações elétricas de baixa e média tensão', note: 'verificação final conforme ABNT NBR 5410 e NBR 14039' },
          { name: 'Quadros, painéis e geradores' },
          { name: 'SPDA e aterramento', note: 'ABNT NBR 5419' },
          { name: 'Hidráulica, bombas, gás e ar comprimido', note: 'estanqueidade, pressão e vazão' },
          { name: 'Climatização e ventilação', note: 'vazões, temperaturas e balanceamento' },
          { name: 'Combate a incêndio, alarmes e automação', note: 'testes funcionais e intertravamentos' },
        ],
      },
      {
        group: 'Equipamentos',
        items: [
          { name: 'Acompanhamento de teste de aceitação na fábrica (TAF)' },
          { name: 'Teste de aceitação no local (TAC)' },
          { name: 'Partida assistida e operação inicial' },
          { name: 'Verificação de segurança na partida de máquinas', note: 'proteções e dispositivos da NR-12' },
        ],
      },
      {
        group: 'Entrega técnica',
        items: [
          { name: 'Relatório de comissionamento com evidências', note: 'com ART' },
          { name: 'Lista de pendências e acompanhamento até o fechamento' },
          { name: 'Conferência de desenhos como construído (as built) e data book' },
          { name: 'Treinamento das equipes de operação e manutenção' },
          { name: 'Reavaliação no período de garantia' },
        ],
      },
    ],
    partnerNote:
      'Quando um sistema exige especialidade fora da equipe, como climatização de grande porte ou automação de processo, a TecMatch envolve profissionais da rede com registro conferido, sob a coordenação e a responsabilidade técnica definidas na proposta.',
    includesHeading: 'O que você recebe',
    includes: [
      'Plano de comissionamento com critérios de aceite de cada sistema.',
      'Checklists de montagem e roteiros de teste preenchidos, com fotos e medições.',
      'Relatório de comissionamento com resultados, desvios encontrados e correções feitas.',
      'Lista de pendências com responsáveis, acompanhada até o fechamento.',
      'Conferência das plantas como construído, manuais e certificados do data book.',
      'Responsável técnico identificado e ART.',
    ],
    faq: [
      {
        question: 'Comissionamento é a mesma coisa que vistoria de entrega?',
        answer:
          'Não. A vistoria olha acabamento e aparência no fim da obra. O comissionamento começa antes, acompanha a montagem e testa o funcionamento de cada sistema com medições, contra critérios definidos no início.',
      },
      {
        question: 'Quando é melhor começar?',
        answer:
          'Quanto antes, melhor: idealmente ainda no projeto. Começar só no fim também funciona, mas os testes encontram problemas quando corrigir já custa mais.',
      },
      {
        question: 'O que são testes a frio e a quente?',
        answer:
          'Testes a frio são feitos com o sistema desligado ou sem carga, como isolação, continuidade, aperto e estanqueidade. Testes a quente são feitos com o sistema funcionando, medindo pressão, vazão, corrente, temperatura e respostas de alarmes e intertravamentos.',
      },
      {
        question: 'A TecMatch comissiona equipamentos que ela não instalou?',
        answer:
          'Sim, e é o mais comum. O comissionamento funciona melhor quando quem testa não é quem instalou: a TecMatch atua como agente independente do proprietário diante da construtora e dos fornecedores.',
      },
      {
        question: 'Quanto custa o comissionamento?',
        answer:
          'Depende da quantidade e da complexidade dos sistemas e da fase em que o trabalho começa. Por isso não publicamos tabela de preços: solicite um orçamento, e a TecMatch retorna com escopo, prazo e valor.',
      },
    ],
    relatedGuides: ['art-e-trt-responsabilidade-tecnica', 'pmoc-plano-manutencao-ar-condicionado'],
    sources: [
      'ASHRAE Guideline 0 e ASHRAE/ANSI Standard 202 (processo de comissionamento).',
      'ABNT NBR 5410, seção de verificação final (instalações elétricas de baixa tensão), e ABNT NBR 14039 (média tensão).',
      'ABNT NBR 5419 (proteção contra descargas atmosféricas) e ABNT NBR 16401 (instalações de ar-condicionado).',
      'NR-10 e NR-12, nos testes e na partida de instalações elétricas e máquinas.',
    ],
    whatsappTopic: 'comissionamento de obras e equipamentos',
  },
];

export const findService = (slug: string) => SERVICES.find((service) => service.slug === slug);
export const servicesOf = (segment: ServiceSegment) => SERVICES.filter((service) => service.segment === segment);
