import { Prisma, ProposalStatus } from '@prisma/client';
import { prisma } from '../../config/database';
import { AppError } from '../../utils/AppError';
import { stripContacts, toUserSummary } from '../users/user.mapper';
import type { SendMessageInput } from './message.schema';

const INCLUDE = { sender: true } satisfies Prisma.MessageInclude;

type MessageWithRelations = Prisma.MessageGetPayload<{ include: typeof INCLUDE }>;

function serialize(message: MessageWithRelations) {
  const { sender, ...rest } = message;
  return { ...rest, sender: toUserSummary(sender) };
}

// Só o cliente dono do pedido e profissionais que já têm proposta nele
// participam da conversa.
async function assertParticipant(serviceRequestId: string, userId: string) {
  const request = await prisma.serviceRequest.findUnique({ where: { id: serviceRequestId } });
  if (!request) {
    throw AppError.notFound('Pedido de serviço não encontrado');
  }
  if (request.clientId === userId) return;

  const hasProposal = await prisma.proposal.findFirst({
    where: { serviceRequestId, professionalId: userId },
  });
  if (!hasProposal) {
    throw AppError.forbidden('Você precisa ter uma proposta neste pedido para acessar a conversa');
  }
}

// Até o cliente aceitar uma proposta, ninguém vê o nome dos outros na conversa
// ("Cliente", "Profissional 1"...) e e-mails, telefones e links ficam ocultos.
// Depois do aceite, cliente e profissional aceito se veem por nome e trocam contato;
// os demais profissionais continuam anônimos.
export async function list(serviceRequestId: string, userId: string) {
  await assertParticipant(serviceRequestId, userId);
  const [request, proposals, messages] = await Promise.all([
    prisma.serviceRequest.findUniqueOrThrow({ where: { id: serviceRequestId }, select: { clientId: true } }),
    prisma.proposal.findMany({
      where: { serviceRequestId },
      select: { professionalId: true, status: true },
      orderBy: { createdAt: 'asc' },
    }),
    prisma.message.findMany({ where: { serviceRequestId }, include: INCLUDE, orderBy: { createdAt: 'asc' } }),
  ]);

  const acceptedId = proposals.find((p) => p.status === ProposalStatus.ACCEPTED)?.professionalId;
  const position = new Map(proposals.map((p, index) => [p.professionalId, index + 1]));
  const isAcceptedPair = (a: string, b: string) =>
    Boolean(acceptedId) &&
    ((a === request.clientId && b === acceptedId) || (a === acceptedId && b === request.clientId));

  return messages.map((message) => {
    const serialized = serialize(message);
    const sender = message.senderId;
    if (sender === userId) return serialized;

    const revealed = isAcceptedPair(userId, sender);
    const label = sender === request.clientId ? 'Cliente' : `Profissional ${position.get(sender) ?? ''}`.trim();
    return {
      ...serialized,
      content: revealed ? serialized.content : (stripContacts(serialized.content) ?? ''),
      sender: revealed ? serialized.sender : { ...serialized.sender, name: label, avatarUrl: null },
    };
  });
}

export async function send(serviceRequestId: string, senderId: string, input: SendMessageInput) {
  await assertParticipant(serviceRequestId, senderId);
  const message = await prisma.message.create({
    data: { serviceRequestId, senderId, content: input.content },
    include: INCLUDE,
  });
  return serialize(message);
}
