import type { CommandResult } from '@/domain/errors'
import { errorMessages } from '@/domain/errors'

export function CommandFeedback({ result }: { result: CommandResult | null }) {
  if (!result) return null
  const text = result.kind === 'denied' ? errorMessages[result.code]
    : result.kind === 'queued' ? 'İşlem ağa gönderildi. Sonucu işlem akışından takip edebilirsiniz.'
    : result.kind === 'existing' ? 'Bu işlem zaten kaydedildi veya devam ediyor.'
    : 'Kontrol tamamlandı. Sonuç denetim izine eklendi.'
  return <p role="status" className={'command-feedback' + (result.kind === 'denied' ? ' is-denied' : '')}>{text}</p>
}
