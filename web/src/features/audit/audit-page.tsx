import { Link, useSearchParams } from 'react-router'
import { FileClock, GitBranch, ScanLine } from 'lucide-react'
import { useDemoSelector, useDomainSelector } from '@/app/use-demo'
import { catalog, getActor } from '@/data/catalog'
import { canReadAudit, filterEvents, visibleEvents } from '@/domain/audit-selectors'
import { eventLabels } from '@/domain/labels'
import { PageHeading } from '@/components/shared/page-heading'
import { Card } from '@/components/ui/card'
import { StatusBadge } from '@/components/shared/status-badge'
import { Button } from '@/components/ui/button'
import { routes } from '@/app/routes'
import { AuditDetail } from './audit-detail'

export function AuditPage() {
  const state = useDomainSelector(value => value)
  const actorId = useDemoSelector(value => value.selectedActorId)
  const [params, setParams] = useSearchParams()
  const visible = visibleEvents(state, catalog, actorId)
  const target = params.get('target') ?? ''
  const events = filterEvents(state, catalog, actorId, { target, outcome: params.get('outcome') ?? '', ledger: params.get('ledger') ?? '', organization: params.get('organization') ?? '', query: params.get('q') ?? '' })
  const eventId = params.get('event'), blockId = params.get('block'), batchId = params.get('batch')
  const selected = eventId ? visible.find(item => item.id === eventId) : blockId ? visible.find(item => item.blockId === blockId) : batchId ? visible.find(item => item.batchId === batchId) : events[0]
  const invalid = Boolean((eventId || blockId || batchId) && (!selected || (blockId && selected.blockId !== blockId) || (batchId && selected.batchId !== batchId)))
  const setFilter = (key: string, value: string) => {
    const next = new URLSearchParams(params)
    for (const field of ['event', 'block', 'batch']) next.delete(field)
    if (value) next.set(key, value); else next.delete(key)
    setParams(next, { replace: key === 'q' })
  }
  const selectEvent = (id: string) => { const next = new URLSearchParams(params); next.delete('block'); next.delete('batch'); next.set('event', id); setParams(next) }
  return <><PageHeading eyebrow="QUANTURA AUDIT" title="Denetim izi" description="Her kararın dayanağı, her kaydın izlediği yol." />
    <div className="audit-summary"><Card className="panel"><FileClock size={23} /><div><span>Görünür olay</span><strong>{visible.length}</strong></div></Card><Card className="panel"><GitBranch size={23} /><div><span>Ortak kayda bağlı olay</span><strong>{visible.filter(event => event.ledgerStatus === 'anchored').length}</strong></div></Card></div>
    {!canReadAudit(state, catalog, actorId) && <p className="inline-note">Bu profilde yalnızca kendi işlem sonuçlarınız gösterilir.</p>}
    <Card className="panel audit-filters"><label>Kayıt kapsamı<select aria-label="Kayıt kapsamı" value={['', 'doc-specification', 'lot-017', 'contract-k17'].includes(target) ? target : 'custom'} onChange={e => setFilter('target', e.target.value)}><option value="">Bütün kayıtlar</option><option value="doc-specification">Teknik şartname</option><option value="lot-017">PARTİ-017 ve dayanakları</option><option value="contract-k17">Sözleşme ve dayanakları</option>{target && !['doc-specification', 'lot-017', 'contract-k17'].includes(target) && <option value="custom">Seçili kayıt: {target}</option>}</select></label>
      <label>Kayıt yeri<select value={params.get('ledger') ?? ''} onChange={e => setFilter('ledger', e.target.value)}><option value="">Tümü</option><option value="anchored">Ortak kayıt</option><option value="local">Yerel kontrol</option></select></label>
      <label>Kontrol sonucu<select value={params.get('outcome') ?? ''} onChange={e => setFilter('outcome', e.target.value)}><option value="">Tümü</option><option value="success">İşlem uygulandı</option><option value="denied">İşlem engellendi</option></select></label>
      <label>Kurum<select value={params.get('organization') ?? ''} onChange={e => setFilter('organization', e.target.value)}><option value="">Tüm kurumlar</option>{catalog.organizations.map(org => <option value={org.id} key={org.id}>{org.name}</option>)}</select></label>
      <label className="audit-search">Kayıt ara<input type="search" placeholder="Olay, işlem, sürüm kimliği veya kişi" value={params.get('q') ?? ''} onChange={e => setFilter('q', e.target.value)} /></label><Button variant="outline" onClick={() => setParams({})}>Filtreleri temizle</Button>
    </Card>
    {invalid && <Card className="panel"><h2>Kayıt bulunamadı veya bu profilin kapsamı dışında.</h2><Link className="text-link" to={routes.audit}>Denetim geçmişine dön →</Link></Card>}
    <div className="audit-layout"><Card className="panel"><div className="panel-heading"><div><h2>Proje geçmişi</h2><p>{events.length} olay · En yeni kayıt önce</p></div></div>
      {events.length ? <ol className="audit-timeline">{events.map(event => <li key={event.id}><button type="button" className={'audit-entry' + (selected?.id === event.id ? ' is-selected' : '')} aria-pressed={selected?.id === event.id} onClick={() => selectEvent(event.id)}>
        <span className="audit-entry-head"><small>OLAY {event.sequence.toString().padStart(2, '0')}</small><StatusBadge status={event.ledgerStatus === 'anchored' ? 'active' : 'waiting'} label={event.ledgerStatus === 'anchored' ? 'Ortak kayıt' : 'Yerel'} /></span>
        <strong>{eventLabels[event.kind] ?? event.kind}</strong><span>{getActor(event.actorId).name}</span><time dateTime={event.at}>{new Intl.DateTimeFormat('tr-TR', { dateStyle: 'short', timeStyle: 'medium' }).format(new Date(event.at))}</time>
        {event.outcome === 'denied' && <span className="rejection-reason">İşlem uygulanmadı</span>}
      </button></li>)}</ol> : <div className="empty-state"><ScanLine size={30} /><h3>{visible.length ? 'Bu filtrede olay bulunamadı.' : 'İlk işlemle birlikte iz oluşacak.'}</h3><p>Filtreleri temizleyebilir veya proje belgelerinden devam edebilirsiniz.</p><Link to={routes.workflow} className="text-link">Proje belgeleri →</Link></div>}
    </Card>{selected && !invalid ? <AuditDetail key={state.session.runId + actorId + selected.id} event={selected} visible={visible} /> : <Card className="panel audit-placeholder"><GitBranch size={28} /><h2>Kaydın izini takip edin.</h2><p>Bir olay seçtiğinizde belge, işlem, blok ve bütünlük bağlantıları burada açılır.</p></Card>}</div>
  </>
}
