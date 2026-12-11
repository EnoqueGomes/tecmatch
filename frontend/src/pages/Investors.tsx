import { COMPANY } from '@/content/site';
import { META } from '@/content/meta';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';

// Página discreta, só com link no rodapé. Mantenha aqui apenas informações
// reais e autorizadas: não inclua números de clientes, faturamento ou projeções
// sem a confirmação de quem responde pela empresa.
const BLOCKS: { heading: string; paragraphs?: string[]; list?: string[] }[] = [
  {
    heading: 'O problema',
    paragraphs: [
      'Empresas industriais e agroindustriais precisam de laudos, estudos e projetos com responsabilidade técnica (ART), mas encontrar o profissional certo, conferir o registro e acompanhar o trabalho ainda é lento e informal. E muitos laudos apontam o problema e param aí, sem dizer como resolvê-lo.',
    ],
  },
  {
    heading: 'O que a TecMatch faz',
    list: [
      'Serviços diretos de engenharia, com ART: estudos, laudos, pareceres, vistorias, perícias e projetos, com foco inicial em segurança de unidades de grãos e agroindústrias (poeira combustível e atmosfera explosiva).',
      'Um marketplace que conecta empresas a engenheiros e técnicos independentes com registro profissional conferido.',
      'Um diferencial de método: o estudo vai além de apontar o problema e entrega recomendações e procedimentos para resolvê-lo, muitas vezes sem trocar equipamentos.',
    ],
  },
  {
    heading: 'O que já está no ar',
    list: [
      'Site com solicitação de orçamento e autodiagnóstico gratuito de segurança para unidades de grãos.',
      'Cadastro de profissionais com verificação do registro (Crea ou CRT) e busca por área e cidade.',
      'Guias técnicos e um canal no YouTube com conteúdo prático.',
      'Páginas de atendimento para Paraná, Santa Catarina, Rio Grande do Sul, São Paulo e Mato Grosso do Sul.',
    ],
  },
  {
    heading: 'Como falar com a equipe',
    paragraphs: [
      'Se você é investidor, mentor ou parceiro e quer conhecer melhor a TecMatch, escreva ou chame no WhatsApp. Apresentamos o projeto e respondemos às perguntas diretamente.',
    ],
  },
];

export function Investors() {
  useDocumentMeta(META.investors);

  return (
    <article className="mx-auto max-w-3xl px-6 py-16">
      <h1 className="font-display text-4xl font-semibold text-ink">Para investidores e parceiros</h1>
      <p className="mt-4 text-lg leading-relaxed text-ink/80">
        A TecMatch é uma startup de engenharia de {COMPANY.city}/{COMPANY.state} que une laudos e projetos com ART a um
        marketplace de profissionais verificados.
      </p>

      {BLOCKS.map((block) => (
        <section key={block.heading} className="mt-10">
          <h2 className="font-display text-xl font-semibold text-ink">{block.heading}</h2>
          {block.paragraphs?.map((paragraph) => (
            <p key={paragraph} className="mt-3 leading-relaxed text-ink/80">
              {paragraph}
            </p>
          ))}
          {block.list && (
            <ul className="mt-3 flex list-disc flex-col gap-2 pl-5 leading-relaxed text-ink/80">
              {block.list.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          )}
        </section>
      ))}

      <p className="mt-6 flex flex-wrap gap-x-6 gap-y-2 font-medium text-blueprint">
        <a href={`https://wa.me/${COMPANY.whatsapp}`} target="_blank" rel="noopener noreferrer" className="hover:underline">
          WhatsApp {COMPANY.whatsappDisplay}
        </a>
        {COMPANY.email && (
          <a href={`mailto:${COMPANY.email}`} className="hover:underline">
            {COMPANY.email}
          </a>
        )}
      </p>

      <p className="mt-10 border-t border-ink/10 pt-6 text-sm leading-relaxed text-ink/60">
        Esta página tem caráter informativo e não constitui oferta pública de valores mobiliários nem promessa de
        retorno. Qualquer conversa sobre investimento é feita de forma individual e reservada.
      </p>
    </article>
  );
}
