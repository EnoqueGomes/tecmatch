import { Prisma, type ProfessionalProfile, type User } from '@prisma/client';
import { prisma } from '../../config/database';
import { AppError } from '../../utils/AppError';
import type { JwtPayload } from '../../utils/jwt';
import { stripContacts, toUserSummary } from '../users/user.mapper';
import type { SearchProfessionalsQuery, UpsertProfileInput } from './professional.schema';

type ProfileWithRelations = ProfessionalProfile & {
  user: User;
  categories: { category: { id: string; name: string; slug: string } }[];
};

// O id "público" do profissional é sempre o User.id (o mesmo usado em
// Proposal.professionalId), nunca o id interno de ProfessionalProfile —
// assim o front-end lida com um único conceito de "id do profissional".
function toPublicProfessional(profile: ProfileWithRelations) {
  return {
    // toUserSummary já inclui `id` (o User.id, usado como id público do profissional)
    ...toUserSummary(profile.user),
    bio: profile.bio,
    yearsExperience: profile.yearsExperience,
    hourlyRate: profile.hourlyRate,
    serviceRadiusKm: profile.serviceRadiusKm,
    creaNumber: profile.creaNumber,
    verified: profile.verified,
    isFeatured: profile.isFeatured,
    subscriptionStatus: profile.subscriptionStatus,
    avgRating: profile.avgRating,
    totalReviews: profile.totalReviews,
    categories: profile.categories.map((pc) => pc.category),
  };
}

// Versão para visitantes: sem nome, foto, número de registro nem contato na bio.
// O site mostra a especialidade e a região; o nome é apresentado quando o serviço
// é contratado pela plataforma. Assim a rede não fica exposta a contato direto.
function toAnonymousProfessional(profile: ProfileWithRelations) {
  const full = toPublicProfessional(profile);
  const mainCategory = profile.categories[0]?.category.name ?? 'Profissional técnico';
  return {
    ...full,
    name: `${profile.verified ? 'Profissional verificado' : 'Profissional da rede'} · ${mainCategory}`,
    avatarUrl: null,
    creaNumber: null,
    bio: stripContacts(profile.bio),
  };
}

// Dono do perfil e administrador veem os dados completos (o painel usa isso para editar).
function canSeeFullProfile(profile: ProfileWithRelations, viewer?: JwtPayload) {
  return Boolean(viewer && (viewer.role === 'ADMIN' || viewer.sub === profile.userId));
}

function present(profile: ProfileWithRelations, viewer?: JwtPayload) {
  return canSeeFullProfile(profile, viewer) ? toPublicProfessional(profile) : toAnonymousProfessional(profile);
}

export async function search(query: SearchProfessionalsQuery, viewer?: JwtPayload) {
  const { category, city, state, page, pageSize } = query;

  const where: Prisma.ProfessionalProfileWhereInput = {
    ...(city ? { user: { city: { equals: city, mode: 'insensitive' } } } : {}),
    ...(state ? { user: { state: { equals: state, mode: 'insensitive' } } } : {}),
    ...(category ? { categories: { some: { category: { slug: category } } } } : {}),
  };

  const [items, total] = await Promise.all([
    prisma.professionalProfile.findMany({
      where,
      include: { user: true, categories: { include: { category: true } } },
      orderBy: [{ isFeatured: 'desc' }, { avgRating: 'desc' }],
      skip: (page - 1) * pageSize,
      take: pageSize,
    }),
    prisma.professionalProfile.count({ where }),
  ]);

  return {
    items: items.map((item) => present(item, viewer)),
    total,
    page,
    pageSize,
  };
}

export async function getByUserId(userId: string, viewer?: JwtPayload) {
  const profile = await prisma.professionalProfile.findUnique({
    where: { userId },
    include: { user: true, categories: { include: { category: true } } },
  });
  if (!profile) {
    throw AppError.notFound('Profissional não encontrado');
  }
  return present(profile, viewer);
}

export async function upsertProfile(userId: string, input: UpsertProfileInput) {
  const { categoryIds, ...rest } = input;

  const profile = await prisma.professionalProfile.upsert({
    where: { userId },
    update: rest,
    create: { userId, ...rest },
  });

  if (categoryIds) {
    await prisma.$transaction([
      prisma.professionalCategory.deleteMany({ where: { professionalId: profile.id } }),
      prisma.professionalCategory.createMany({
        data: categoryIds.map((categoryId) => ({ professionalId: profile.id, categoryId })),
        skipDuplicates: true,
      }),
    ]);
  }

  return getByUserId(userId, { sub: userId, role: 'PROFESSIONAL' } as JwtPayload);
}
