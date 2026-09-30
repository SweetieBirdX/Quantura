import { describe, expect, it } from 'vitest'
import { catalog } from '@/data/catalog'
import { createInitialState } from '@/data/create-initial-state'
import { documentContent } from '@/data/document-content'
import { submitCommand } from '@/domain/engine'
import { credentialChecks, resolveDocument, selectAccessProof, selectDocumentAccess, selectVerification } from '@/domain/document-selectors'
import type { Snapshot, Variant } from '@/domain/schemas'

const actor = 'actor-engineer'
const versionId = 'version-spec-1-0'
const seed = () => createInitialState('p3-test', '2026-09-29T10:00:00.000Z')
function access(state = seed()) {
  return submitCommand(state, catalog, actor, { kind: 'VERIFY_ACCESS', versionId, purpose: 'read_document' }).snapshot
}
function verify(state: Snapshot, contentVariant: Variant) {
  return submitCommand(state, catalog, actor, { kind: 'VERIFY_INTEGRITY', versionId, contentVariant }).snapshot
}

describe('P3 belge, sürüm ve erişim görünümü', () => {
  it('başka belgeye ait veya olmayan sürümü rota hedefi olarak kabul etmez', () => {
    const state = seed()
    expect(resolveDocument(state, 'doc-specification')?.version.id).toBe(versionId)
    expect(resolveDocument(state, 'doc-specification', 'version-contract-1-0')).toBeNull()
    expect(resolveDocument(state, 'doc-specification', 'unknown')).toBeNull()
    expect(resolveDocument(state, 'unknown')).toBeNull()
  })
  it('T03/T05 erişim sonucunu başka aktöre veya belgeye taşımaz', () => {
    const state = access()
    expect(selectDocumentAccess(state, catalog, actor, versionId).granted).toBe(true)
    for (const other of ['actor-engineer-backup', 'actor-reviewer', 'actor-auditor', 'actor-outsider'] as const) {
      expect(selectDocumentAccess(state, catalog, other, versionId).granted).toBe(false)
      expect(selectAccessProof(state, catalog, other, versionId)).toBeNull()
    }
    expect(selectDocumentAccess(state, catalog, actor, 'version-contract-1-0').granted).toBe(false)
  })
  it.each(['revoked', 'expired', 'revision'] as const)('eski erişim kanıtı %s durumda içeriği açmaz', kind => {
    const state = access()
    const credential = state.entities.credentials['credential-actor-engineer']!
    if (kind === 'revoked') credential.revokedAt = state.session.scenarioStartAt
    if (kind === 'expired') credential.validUntil = '2025-01-01T00:00:00.000Z'
    if (kind === 'revision') credential.revision++
    expect(selectDocumentAccess(state, catalog, actor, versionId).granted).toBe(false)
    expect(selectAccessProof(state, catalog, actor, versionId)).toBeNull()
  })
  it('kanıt görünümüne kişisel bilgi veya tam credential taşımaz', () => {
    expect(selectAccessProof(seed(), catalog, actor, versionId)).toBeNull()
    expect(selectAccessProof(access(), catalog, actor, versionId)).toEqual({
      project: 'K-17', document: 'K17-TS-001', version: '1.0', purpose: 'Belgeyi görüntüleme', current: true, authorized: true,
    })
    expect(credentialChecks(seed(), catalog, actor).every(check => check.passed)).toBe(true)
    expect(credentialChecks(seed(), catalog, 'actor-outsider').every(check => !check.passed)).toBe(true)
  })
  it('T06 değiştirilmiş içerikten orijinale geçince yeni bütünlük kontrolü ister', () => {
    const before = verify(access(), 'original')
    const changed = verify(before, 'tampered')
    expect(selectVerification(changed, actor, versionId, 'tampered')?.integrityResult).toBe('invalid')
    expect(selectVerification(changed, actor, versionId, 'original')).toBeUndefined()
    const fresh = verify(changed, 'original')
    const result = selectVerification(fresh, actor, versionId, 'original')!
    expect(result.integrityResult).toBe('valid')
    expect(result.id).not.toBe(selectVerification(before, actor, versionId, 'original')?.id)
    expect(selectVerification(fresh, 'actor-engineer-backup', versionId, 'original')).toBeUndefined()
  })
  it('hazır içerik sürüm şablonunu izler; değişiklik önceki belgeyi değiştirmez', () => {
    const version = seed().entities.versions[versionId]!
    const original = documentContent(version, 'original')!
    expect(documentContent(version, 'tampered')?.quantity).toBe(12)
    expect(original.quantity).toBe(10)
    expect(documentContent(version, 'original')).toEqual(original)
    const revised = documentContent({ ...version, templateId: 'template-spec-revised' }, 'original')!
    expect(revised.sections[2]).not.toEqual(original.sections[2])
    expect(documentContent({ ...version, templateId: 'unknown' }, 'original')).toBeNull()
  })
})
