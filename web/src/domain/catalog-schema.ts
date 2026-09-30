import * as z from 'zod'

export const actorIdSchema = z.enum([
  'actor-engineer', 'actor-engineer-backup', 'actor-reviewer',
  'actor-authority', 'actor-auditor', 'actor-outsider',
])
export const scenarioIdSchema = z.enum(['documents', 'supply', 'contract'])
export const organizationIdSchema = z.enum(['org-authority', 'org-prime', 'org-subcontractor'])
export type ActorId = z.infer<typeof actorIdSchema>
export type ScenarioId = z.infer<typeof scenarioIdSchema>

export const catalogSchema = z.object({
  project: z.object({
    id: z.literal('project-k17'),
    code: z.string().min(1),
    title: z.string().min(1),
    quantity: z.number().int().positive(),
    item: z.string().min(1),
  }),
  organizations: z.array(z.object({
    id: organizationIdSchema,
    name: z.string().min(1),
    role: z.string().min(1),
    tier: z.enum(['01', '02', '03']),
  })).length(3),
  actors: z.array(z.object({
    id: actorIdSchema,
    name: z.string().min(1),
    initials: z.string().min(1),
    role: z.string().min(1),
    organizationId: organizationIdSchema.nullable(),
    canPreview: z.boolean(),
  })),
  documents: z.array(z.object({
    id: z.string().min(1),
    code: z.string().min(1),
    title: z.string().min(1),
    version: z.string().min(1),
    category: z.string().min(1),
    status: z.enum(['awaiting_verification', 'active']),
    ownerId: organizationIdSchema,
  })),
}).superRefine((catalog, ctx) => {
  const orgIds = new Set(catalog.organizations.map(org => org.id))
  for (const actor of catalog.actors) {
    if (actor.organizationId !== null && !orgIds.has(actor.organizationId)) {
      ctx.addIssue({ code: 'custom', message: 'Profil kurumu katalogda bulunamadı.' })
    }
  }
  for (const document of catalog.documents) {
    if (!orgIds.has(document.ownerId)) {
      ctx.addIssue({ code: 'custom', message: 'Belge sahibi katalogda bulunamadı.' })
    }
  }
  const actorIds = catalog.actors.map(actor => actor.id)
  if (new Set(actorIds).size !== actorIds.length || !actorIds.includes('actor-engineer')) {
    ctx.addIssue({ code: 'custom', message: 'Profil kimlikleri tekil ve başlangıç profili mevcut olmalı.' })
  }
})

export type Catalog = z.infer<typeof catalogSchema>
export type DocumentRecord = Catalog['documents'][number]
