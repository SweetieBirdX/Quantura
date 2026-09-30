import { Component } from 'react'
import type { ReactNode } from 'react'

export class ErrorBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false }
  static getDerivedStateFromError() { return { failed: true } }
  render() {
    if (this.state.failed) return <main className="empty-state"><h1>Çalışma alanı açılamadı</h1><p>Sayfayı yenileyerek yeniden deneyebilirsiniz.</p><a className="text-link" href="/">QUANTURA Demo’yu yeniden aç</a></main>
    return this.props.children
  }
}
