import { Clock3, FileCheck2, LockKeyhole, CircleAlert } from 'lucide-react'

type Status = 'waiting' | 'active' | 'locked' | 'error'
const labels = { waiting: 'Doğrulama bekliyor', active: 'Yürürlükte', locked: 'Bekliyor', error: 'Kontrol başarısız' }
const icons = { waiting: Clock3, active: FileCheck2, locked: LockKeyhole, error: CircleAlert }

export function StatusBadge({ status = 'waiting', label }: { status?: Status; label?: string }) {
  const Icon = icons[status]
  return <span className={'status-badge status-' + status}><Icon size={14} aria-hidden="true" />{label ?? labels[status]}</span>
}
