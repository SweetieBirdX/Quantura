import { lazy, useEffect } from 'react'
import { BrowserRouter, Route, Routes, useLocation } from 'react-router'
import { AppShell } from './app-shell'
import { OverviewPage } from '@/features/overview/overview-page'
import { NotFound } from '@/components/shared/not-found'
import { useDomainSelector } from './use-demo'

const DocumentPage = lazy(() => import('@/features/workflow/document-page').then(module => ({ default: module.DocumentPage })))
const IdentityPage = lazy(() => import('@/features/identity/identity-page').then(module => ({ default: module.IdentityPage })))
const WorkflowPage = lazy(() => import('@/features/workflow/workflow-page').then(module => ({ default: module.WorkflowPage })))
const SupplyPage = lazy(() => import('@/features/workflow/supply-page').then(module => ({ default: module.SupplyPage })))
const ContractPage = lazy(() => import('@/features/workflow/contract-page').then(module => ({ default: module.ContractPage })))
const AuditPage = lazy(() => import('@/features/audit/audit-page').then(module => ({ default: module.AuditPage })))
const NetworkPage = lazy(() => import('@/features/network/network-page').then(module => ({ default: module.NetworkPage })))

function RouteEffects() {
  const { pathname, search } = useLocation()
  const version = pathname.startsWith('/sign/documents/') ? new URLSearchParams(search).get('version') : null
  const runId = useDomainSelector(state => state.session.runId)
  useEffect(() => {
    window.scrollTo(0, 0)
    document.getElementById('main-content')?.focus({ preventScroll: true })
    const titles: Record<string, string> = { '/': 'Genel Bakış', '/identity': 'Kimlik ve Yetki', '/sign': 'Belgeler ve İş Akışı', '/audit': 'Denetim', '/network': 'Ağ Görünümü' }
    document.title = 'QUANTURA Demo · ' + (titles[pathname] ?? 'Proje Dosyası')
  }, [pathname, version, runId])
  return null
}

export function AppRouter() {
  return <BrowserRouter><RouteEffects /><Routes><Route element={<AppShell />}>
    <Route index element={<OverviewPage />} />
    <Route path="identity" element={<IdentityPage />} />
    <Route path="sign" element={<WorkflowPage />} />
    <Route path="sign/documents/:documentId" element={<DocumentPage />} />
    <Route path="sign/lots/:lotId" element={<SupplyPage />} />
    <Route path="sign/contracts/:contractId" element={<ContractPage />} />
    <Route path="audit" element={<AuditPage />} />
    <Route path="network" element={<NetworkPage />} />
    <Route path="*" element={<NotFound />} />
  </Route></Routes></BrowserRouter>
}
