import { useCallback, useEffect, useRef, useState } from 'react'
import { Maximize, Minimize, SlidersHorizontal } from 'lucide-react'
import { useDemoSelector } from '@/app/use-demo'
import { toggleFullscreen } from '@/lib/fullscreen'
import { Button } from '@/components/ui/button'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'

export function PresentationControls() {
  const scale = useDemoSelector(state => state.textScale)
  const setScale = useDemoSelector(state => state.setTextScale)
  const reduce = useDemoSelector(state => state.reduceMotion)
  const setReduce = useDemoSelector(state => state.setReduceMotion)
  const [active, setActive] = useState(() => !!document.fullscreenElement)
  const [busy, setBusy] = useState(false)
  const [message, setMessage] = useState('')
  const inFlight = useRef(false)
  const toggle = useCallback(async () => {
    if (inFlight.current) return
    inFlight.current = true
    setBusy(true)
    const result = await toggleFullscreen(document)
    setActive(!!document.fullscreenElement)
    setMessage(result === 'unsupported' ? 'Bu tarayıcı tam ekranı desteklemiyor. Normal görünümde devam edebilirsiniz.'
      : result === 'failed' ? 'Tam ekran görünümü değiştirilemedi. Yeniden deneyebilirsiniz.' : '')
    setBusy(false)
    inFlight.current = false
  }, [])
  useEffect(() => {
    const sync = () => { setActive(!!document.fullscreenElement); setMessage('') }
    const escape = (event: KeyboardEvent) => {
      if (event.key !== 'Escape' || event.defaultPrevented || !document.fullscreenElement) return
      // Let a dialog or profile menu consume its own Escape before leaving fullscreen.
      if (document.querySelector('[role="dialog"], [role="listbox"]')) return
      event.preventDefault()
      void toggle()
    }
    document.addEventListener('fullscreenchange', sync)
    document.addEventListener('keydown', escape)
    return () => {
      document.removeEventListener('fullscreenchange', sync)
      document.removeEventListener('keydown', escape)
    }
  }, [toggle])
  return <div className="presentation-controls">
    <Dialog><DialogTrigger render={<Button variant="outline" />}><SlidersHorizontal size={16} />Sunum ayarları</DialogTrigger>
      <DialogContent className="presentation-dialog"><DialogHeader><DialogTitle>Sunum ayarları</DialogTitle><DialogDescription>Metinleri izleyiciye göre büyütün ve ekran hareketlerini düzenleyin.</DialogDescription></DialogHeader>
        <label className="presentation-field">Metin büyüklüğü<select value={scale} onChange={event => setScale(Number(event.target.value))}>
          {[100, 125, 150, 200].map(value => <option key={value} value={value}>%{value}{value === 100 ? ' · Standart' : ''}</option>)}
        </select></label>
        <label className="motion-choice"><input type="checkbox" checked={reduce} onChange={event => setReduce(event.target.checked)} />Hareketleri azalt</label>
        <p className="helper-text">Cihazınızın hareket azaltma tercihi de uygulanır. İşlemler ve durum bilgileri aynı şekilde çalışır.</p>
        <p className="helper-text">Bu seçenekler açık oturum için geçerlidir.</p>
      </DialogContent>
    </Dialog>
    <Button variant="outline" disabled={busy} aria-pressed={active} onClick={() => { void toggle() }}>{active ? <Minimize size={16} /> : <Maximize size={16} />}{active ? 'Tam ekrandan çık' : 'Tam ekran'}</Button>
    {message && <p className="fullscreen-feedback" role="status">{message}</p>}
  </div>
}
