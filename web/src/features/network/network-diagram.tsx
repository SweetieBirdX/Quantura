import { catalog } from '@/data/catalog'
import type { Snapshot, Transaction } from '@/domain/schemas'
import { networkProgress } from '@/domain/network-selectors'
import { phaseLabels } from '@/domain/labels'

export function NetworkDiagram({ state, tx }: { state: Snapshot; tx: Transaction | undefined }) {
  const progress = tx && networkProgress(state, tx)
  const moving = progress?.moving
  return <div className="network-diagram" tabIndex={0} role="region" aria-label="Kurum ağı şeması; dar ekranda ok tuşlarıyla yatay kaydırılabilir"><svg viewBox="0 0 780 430" role="img" aria-labelledby="network-title network-desc" data-transaction={tx?.id} data-phase={tx?.phase}>
    <title id="network-title">K-17 kurum ağı{tx ? ' · ' + phaseLabels[tx.phase] : ''}</title><desc id="network-desc">Üç kurumun düğümleri ayrı sıralama hizmetine bağlıdır. Vurgulanan yollar seçili işlemin gerektirdiği kurumları gösterir. Hareket yalnız işlem ilerlerken görünür.</desc>
    <defs><pattern id="network-grid" width="24" height="24" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r="1" fill="#dce5e2" /></pattern></defs><rect width="780" height="430" fill="url(#network-grid)" />
    {catalog.organizations.map((org, i) => {
      const required = progress?.required.includes(org.id)
      const connected = state.networkAvailability[org.id]
      const x = i === 0 ? 290 : i === 1 ? 50 : 530, y = i === 0 ? 28 : 312
      const path = i === 0 ? 'M390 122V204' : i === 1 ? 'M150 312V242H298' : 'M630 312V242H482'
      return <g key={org.id}><path d={path} fill="none" stroke={required ? connected ? '#619d7d' : '#bd714d' : '#c8d9ce'} strokeWidth={required ? 3 : 1.5} strokeDasharray="5 7" className={moving && required && connected ? 'network-flow' : undefined} />
        <rect x={x} y={y} width="200" height="94" rx="12" fill={required ? '#f0f8f3' : 'white'} stroke={required ? '#89af98' : '#cbdcd3'} />
        <circle cx={x + 20} cy={y + 25} r="5" fill={connected ? '#759d86' : '#bd714d'} /><text x={x + 35} y={y + 30} fill="#365746" fontSize="13" fontWeight="600">{org.name}</text>
        <text x={x + 20} y={y + 50} fill="#586e68" fontSize="12">Tier {org.tier} · Kurum düğümü</text>
        <text x={x + 20} y={y + 72} fill="#476a56" fontSize="12">{required ? tx?.phase === 'committed' ? 'İŞLEM KAYITTA' : !connected ? 'BAĞLANTI BEKLENİYOR' : progress!.index >= 2 && !progress!.paused ? 'DÜĞÜM KONTROLÜ TAMAM' : 'GEREKLİ KATILIM' : 'BU İŞLEMDE GEREKMİYOR'}</text>
        <text x={x + 20} y={y + 86} fill="#586e68" fontSize="12">{connected ? 'Bağlantı açık' : 'Bağlantı kapalı'}</text>
      </g>
    })}
    <rect x="298" y="204" width="184" height="78" rx="12" fill={state.networkAvailability.orderer ? '#163f38' : '#825744'} /><text x="390" y="231" textAnchor="middle" fill="#dbefe6" fontSize="14" fontWeight="600">Sıralama hizmeti</text><text x="390" y="252" textAnchor="middle" fill="#c0d9ca" fontSize="12">{tx?.phase === 'committed' ? 'Blok #' + state.blocks[tx.blockId!]!.height : tx?.phase === 'ordered' || tx?.phase === 'committing' ? 'Sıralama tamamlandı' : state.networkAvailability.orderer ? 'Bağlantı açık' : 'Bağlantı kapalı'}</text><text x="390" y="268" textAnchor="middle" fill="#9dbfb0" fontSize="12">ORDERING SERVICE</text>
  </svg></div>
}
