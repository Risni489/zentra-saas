import React from 'react'
import { NavLink, Outlet, useNavigate } from 'react-router-dom'
import { LayoutDashboard, Store, Package, ShoppingBag, Users, CreditCard, Settings, HelpCircle, LogOut, Languages, Menu } from 'lucide-react'
import { useLanguage } from '../lib/i18n'
import { useAuth } from './AuthProvider'
import { supabase } from '../lib/supabase'

const nav = [
  ['/', 'overview', LayoutDashboard], ['/stores','stores',Store], ['/products','products',Package],
  ['/orders','orders',ShoppingBag], ['/customers','customers',Users], ['/billing','billing',CreditCard],
  ['/settings','settings',Settings], ['/help','help',HelpCircle]
]
export default function Shell() {
  const { t, lang, setLang } = useLanguage()
  const { user } = useAuth()
  const navigate = useNavigate()
  async function logout() { if (supabase) await supabase.auth.signOut(); navigate('/login') }
  return <div className="app-shell">
    <aside className="sidebar">
      <div className="brand"><span className="brand-mark">Z</span><span>Zentra</span></div>
      <div className="workspace-label">WORKSPACE</div>
      <nav>{nav.map(([to,key,Icon]) => <NavLink end={to==='/'} key={to} to={to} className={({isActive})=>isActive?'nav-link active':'nav-link'}><Icon size={18}/><span>{t(key)}</span></NavLink>)}</nav>
      <div className="sidebar-bottom">
        <div className="support-card"><div className="support-icon">✦</div><b>Need a hand?</b><p>We’re here to help you grow.</p><NavLink to="/help">Visit help centre →</NavLink></div>
        <button className="nav-link logout" onClick={logout}><LogOut size={18}/>{t('signOut')}</button>
      </div>
    </aside>
    <main className="main-area">
      <header className="topbar">
        <div className="mobile-brand"><span className="brand-mark">Z</span> Zentra</div>
        <div className="topbar-right">
          <button className="language-button" onClick={()=>setLang(lang==='en'?'ta':'en')}><Languages size={16}/>{lang==='en'?'தமிழ்':'English'}</button>
          <div className="avatar">{(user?.email?.[0] || 'Z').toUpperCase()}</div>
          <div className="user-meta"><b>{user?.user_metadata?.full_name || 'Zentra user'}</b><small>{user?.email || 'Workspace account'}</small></div>
        </div>
      </header>
      <div className="page-content"><Outlet/></div>
    </main>
  </div>
}
