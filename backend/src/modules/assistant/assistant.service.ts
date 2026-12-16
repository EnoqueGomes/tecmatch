import Anthropic from '@anthropic-ai/sdk';
import type { z } from 'zod';
import { env } from '../../config/env';
import { AppError } from '../../utils/AppError';
import { SYSTEM_PROMPT } from './assistant.prompt';
import type { chatSchema } from './assistant.schema';

// Claude Haiku 5.5: modelo rápido e barato da Anthropic, indicado para atendimento.
const MODEL = 'claude-haiku-5-5';

// O Haiku 5.5 pensa antes de responder e esse raciocínio conta no limite de tokens.
// Esforço "low" deixa as respostas curtas e rápidas; o limite tem folga para o raciocínio.
const EFFORT = 'low' as const;
const MAX_TOKENS = 1024;

const FALLBACK_REPLY = 'Vou te passar para a nossa equipe — é só continuar pelo WhatsApp no botão abaixo.';

const HANDOFF_TOOL: Anthropic.Tool = {
  name: 'encaminhar_whatsapp',
  description:
    'Encaminha a conversa para a equipe humana da TecMatch pelo WhatsApp, com um resumo do atendimento. Use assim que tiver as informações principais ou quando a pessoa pedir para falar com alguém.',
  input_schema: {
    type: 'object',
    properties: {
      resumo: {
        type: 'string',
        description:
          'Resumo em primeira pessoa, como se a própria pessoa estivesse escrevendo para a equipe. Ex: "Sou João, da empresa X, em Curitiba. Preciso de um eletricista para..."',
      },
    },
    required: ['resumo'],
  },
  // As instruções e a ferramenta são iguais em toda conversa: ficam em cache na Anthropic
  // por alguns minutos e as mensagens seguintes custam menos.
  cache_control: { type: 'ephemeral' },
};

let client: Anthropic | null = null;
function getClient() {
  if (!client) client = new Anthropic({ apiKey: env.anthropicApiKey, maxRetries: 2, timeout: 30_000 });
  return client;
}

export async function chat({ messages }: z.infer<typeof chatSchema>) {
  if (!env.anthropicApiKey) {
    throw new AppError('Assistente indisponível no momento.', 503);
  }

  // A API exige que a conversa comece por uma mensagem do usuário.
  const firstUser = messages.findIndex((m) => m.role === 'user');
  const conversation = messages.slice(firstUser);

  let response: Anthropic.Message;
  try {
    response = await getClient().messages.create({
      model: MODEL,
      max_tokens: MAX_TOKENS,
      output_config: { effort: EFFORT },
      system: SYSTEM_PROMPT,
      tools: [HANDOFF_TOOL],
      messages: conversation,
    });
  } catch (error) {
    if (error instanceof Anthropic.APIError) {
      console.error('Erro da API da Anthropic:', error.status, error.message);
    } else {
      console.error('Falha ao chamar o assistente:', error);
    }
    throw new AppError('Assistente indisponível no momento.', 503);
  }

  // O modelo pode recusar um pedido fora das regras de uso: vai direto para a equipe.
  if (response.stop_reason === 'refusal') {
    return { reply: FALLBACK_REPLY, handoff: null };
  }

  // Lê os blocos pelo tipo (a resposta pode começar com blocos de raciocínio).
  const reply = response.content
    .filter((block): block is Anthropic.TextBlock => block.type === 'text')
    .map((block) => block.text)
    .join('\n')
    .trim();
  const handoffBlock = response.content.find(
    (block): block is Anthropic.ToolUseBlock => block.type === 'tool_use' && block.name === HANDOFF_TOOL.name,
  );
  const resumo = (handoffBlock?.input as { resumo?: unknown } | undefined)?.resumo;

  return {
    reply: reply || FALLBACK_REPLY,
    handoff: typeof resumo === 'string' && resumo.trim() ? { summary: resumo.trim() } : null,
  };
}
