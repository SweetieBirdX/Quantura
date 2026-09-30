import { useId, useState } from 'react'
import { useDemoActions } from '@/app/use-demo'
import type { CommandResult } from '@/domain/errors'
import { Button } from '@/components/ui/button'
import { CommandFeedback } from '@/components/shared/command-feedback'

export function ReviewDecisionForm({ versionId, enabled }: { versionId: string; enabled: boolean }) {
  const id = useId()
  const [reason, setReason] = useState('')
  const [result, setResult] = useState<CommandResult | null>(null)
  const { submit } = useDemoActions()
  const valid = reason.trim().length >= 3 && reason.trim().length <= 400
  return <details className="review-decision-form"><summary>Revizyon veya ret kararı</summary>
    <p>Gerekçeli karar bu sürümün incelemesini durdurur. Alt yüklenici yeni sürüm hazırlayarak tekrar gönderebilir.</p>
    <label htmlFor={id}>Karar gerekçesi</label><textarea id={id} rows={3} maxLength={400} disabled={!enabled} value={reason}
      aria-describedby={id + '-hint'} onChange={event => { setReason(event.target.value); setResult(null) }} />
    <p id={id + '-hint'}>3–400 karakter. Gerekçe denetim geçmişine kaydedilir.</p>
    <div className="recovery-actions">
      <Button variant="outline" disabled={!enabled || !valid} onClick={() => setResult(submit({ kind: 'REQUEST_REVISION', versionId, reason }))}>Revizyon iste</Button>
      <Button variant="outline" disabled={!enabled || !valid} onClick={() => setResult(submit({ kind: 'REJECT_SPECIFICATION', versionId, reason }))}>Belgeyi reddet</Button>
    </div><CommandFeedback result={result} />
  </details>
}
