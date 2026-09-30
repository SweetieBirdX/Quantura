import { NavLink, Outlet, useLocation } from 'react-router'
import { Suspense } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import { ArrowUpRight, Boxes, ChevronRight, Fingerprint, LayoutDashboard, Network, ScanLine, FileSignature } from 'lucide-react'
import { Brand } from '@/components/shared/brand'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { catalog, getActor, getOrganization } from '@/data/catalog'
import { useDemoSelector, useDomainSelector } from './use-demo'
import { SessionControls } from '@/components/shared/session-controls'
import { PresentationControls } from '@/components/shared/presentation-controls'

const navigation = [
  { to: '/', label: 'Genel Bakış', icon: LayoutDashboard, code: '' },
  { to: '/identity', label: 'Kimlik ve Yetki', icon: Fingerprint, code: 'ID' },
  { to: '/sign', label: 'Belge ve İş Akışı', icon: FileSignature, code: 'SIGN' },
  { to: '/audit', label: 'Denetim', icon: ScanLine, code: 'AUDIT' },
  { to: '/network', label: 'Ağ Görünümü', icon: Network, code: '' },
]

export function AppShell() {
  const location = useLocation()
  const reduceMotion = useReducedMotion()
  const manualReduce = useDemoSelector(state => state.reduceMotion)
  const runId = useDomainSelector(state => state.session.runId)
  const actorId = useDemoSelector(state => state.selectedActorId)
  const setActor = useDemoSelector(state => state.setActor)
  const actor = getActor(actorId)
  return <div className="app-layout">
    <a className="skip-link" href="#main-content">Ana içeriğe geç</a>
    <aside className="sidebar">
      <NavLink to="/" aria-label="QUANTURA Demo ana sayfa" className="brand-link"><Brand /></NavLink>
      <div className="workspace-label">PROJE ÇALIŞMA ALANI</div>
      <nav aria-label="Ana gezinme">{navigation.map(({ to, label, icon: Icon, code }) =>
        <NavLink key={to} to={to} end={to === '/'} aria-label={label + (code ? ' ' + code : '')} className={({ isActive }) => 'nav-item' + (isActive ? ' is-active' : '')}>
          <Icon size={19} /><span>{label}</span>{code && <small>{code}</small>}
        </NavLink>)}
      </nav>
      <div className="sidebar-bottom"><div className="sidebar-project"><Boxes size={21} /><div><strong>Proje K-17</strong><span>Sensör modülü tedariki</span></div><ArrowUpRight size={15} /></div>
        <div className="sidebar-note"><span className="dot" />Ortak çalışma, izlenebilir süreç.</div><span className="platform-name">METUChain Qore</span></div>
    </aside>
    <div className="main-column">
      <header className="topbar"><div className="breadcrumb"><span>Çalışma alanı</span><ChevronRight size={14} /><Dialog><DialogTrigger className="project-trigger" aria-label="Proje bilgileri">Proje K-17</DialogTrigger><DialogContent className="project-dialog"><DialogHeader><DialogTitle>Proje K-17</DialogTitle><DialogDescription>Sensör Modülü Tedariki</DialogDescription></DialogHeader><dl className="detail-list"><div><dt>Üretim hedefi</dt><dd>10 sensör modülü</dd></div><div><dt>Proje otoritesi</dt><dd>Proje Otoritesi</dd></div><div><dt>Ana yüklenici</dt><dd>Atlas Savunma</dd></div><div><dt>Alt yüklenici</dt><dd>Vektor Sistemler</dd></div><div><dt>Başlangıç belgesi</dt><dd>K17-TS-001 · Teknik Şartname v1.0</dd></div></dl></DialogContent></Dialog></div>
        <div className="topbar-actions"><PresentationControls /><Select value={actorId} onValueChange={value => { if (value) setActor(value) }}>
          <SelectTrigger aria-label="Aktif profil" className="profile-trigger"><span className="avatar">{actor.initials}</span><SelectValue><span className="profile-label"><strong>{actor.name}</strong><small>{getOrganization(actor.organizationId)?.name ?? 'Kurum bağlantısı yok'}</small></span></SelectValue></SelectTrigger>
          <SelectContent align="end" alignItemWithTrigger={false} className="profile-menu">{catalog.actors.map(item => <SelectItem key={item.id} value={item.id}><span className="profile-option"><strong>{item.name}</strong><small>{item.role}</small></span></SelectItem>)}</SelectContent>
        </Select></div>
      </header>
      <SessionControls />
      <main id="main-content" tabIndex={-1} className="page-content"><Suspense fallback={<div className="empty-state" role="status">Çalışma alanı açılıyor…</div>}><motion.div key={runId + location.pathname} initial={reduceMotion || manualReduce ? false : { opacity: 0, y: 5 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: reduceMotion || manualReduce ? 0 : .16 }}><Outlet /></motion.div></Suspense></main>
      <footer className="page-footer"><span>QUANTURA <b>Demo</b></span><span>Proje K-17 <span className="footer-divider">/</span> Güvenle doğrula. Birlikte ilerle.</span></footer>
    </div>
  </div>
}
