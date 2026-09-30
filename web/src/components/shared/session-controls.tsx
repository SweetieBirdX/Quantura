import { useState } from 'react'
import { useNavigate } from 'react-router'
import { RotateCcw, Save, ShieldAlert } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { useDemoActions, useDomainSelector, useRuntimeStatus } from '@/app/use-demo'
import { isPending } from '@/domain/engine'

export function SessionControls() {
  const [open, setOpen] = useState(false)
  const phase = useRuntimeStatus(state => state.phase)
  const storage = useRuntimeStatus(state => state.storage)
  const pending = useDomainSelector(state => Object.values(state.transactions).filter(isPending).length)
  const { reset, retry } = useDemoActions()
  const navigate = useNavigate()
  return <div className="session-toolbar">
    <span role="status"><Save size={14} />{storage === 'saved' ? 'İlerleme bu tarayıcıda saklanıyor' : storage === 'readonly' ? 'Salt okunur · Başka sekme etkin' : 'Bellek oturumu · Yenilemede ilerleme korunmayabilir'}{pending > 0 && <span className="session-pending">{pending} bekleyen işlem</span>}</span>
    <Dialog open={open} onOpenChange={setOpen}><div>
      {phase === 'readonly' && <Button variant="outline" onClick={() => { void retry() }}>Yönetimi devral</Button>}
      <DialogTrigger render={<Button variant="ghost" disabled={phase !== 'ready'} />}><RotateCcw size={14} />Demoyu sıfırla</DialogTrigger>
    </div>
    <DialogContent><DialogHeader><DialogTitle>Başlangıca dönülsün mü?</DialogTitle><DialogDescription>Bu tarayıcıdaki QUANTURA işlem geçmişi ve bekleyen işlemler temizlenir. Hazır proje dosyaları yeniden başlangıç durumunda açılır.</DialogDescription></DialogHeader><div className="dialog-actions"><Button variant="outline" onClick={() => setOpen(false)}>Vazgeç</Button><Button onClick={() => { if (reset()) { setOpen(false); navigate('/') } }}>Başlangıca dön</Button></div></DialogContent></Dialog>
  </div>
}

export function RecoveryScreen() {
  const storage = useRuntimeStatus(state => state.storage)
  const issue = useRuntimeStatus(state => state.issue)
  const { reset, retry } = useDemoActions()
  return <main className="empty-state recovery-screen"><ShieldAlert size={42} /><h1>Kayıtlı ilerleme açılamadı</h1><p>{issue === 'unsupported' ? 'Kayıt farklı bir uygulama sürümüne ait.' : 'Kayıtlı verinin biçimi veya bağlantıları doğrulanamadı.'} Mevcut kayıt değiştirilmedi.</p>
    {storage === 'readonly' ? <><p>Önce diğer QUANTURA sekmesini kapatıp yönetimi devralın.</p><Button onClick={() => { void retry() }}>Yönetimi devral</Button></> : <Button onClick={() => { if (reset()) window.history.replaceState(null, '', '/') }}>Başlangıç verileriyle yeniden aç</Button>}
  </main>
}
