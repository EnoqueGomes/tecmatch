import type { User } from '@prisma/client';

// Remove o hash de senha antes de qualquer resposta HTTP.
export function toPublicUser(user: User) {
  const { passwordHash: _passwordHash, ...publicUser } = user;
  return publicUser;
}

// Remove do texto livre (bio, comentário) e-mails, telefones, links, @perfis e número de registro,
// para que o contato direto não fique exposto nas páginas públicas.
export function stripContacts(text: string | null): string | null {
  if (!text) return text;
  return text
    .replace(/[\w.+-]+@[\w-]+(\.[\w-]+)+/g, '[contato removido]')
    .replace(/(https?:\/\/|www\.)\S+/gi, '[contato removido]')
    .replace(/\b(CREA|CRT|CFT|CONFEA)\b[\s\w/.:-]*?\d[\d./-]*/gi, '[registro conferido pela TecMatch]')
    .replace(/\+?\(?\d[\d\s().-]{7,}\d/g, '[contato removido]')
    .replace(/(^|\s)@[\w.]{3,}/g, '$1[contato removido]');
}

// Recorte público de outro usuário (sem e-mail/telefone) — usado em perfis,
// remetentes de mensagem e qualquer lugar que exiba dados de terceiros.
export function toUserSummary(user: User) {
  return {
    id: user.id,
    name: user.name,
    avatarUrl: user.avatarUrl,
    city: user.city,
    state: user.state,
    role: user.role,
    createdAt: user.createdAt,
  };
}
