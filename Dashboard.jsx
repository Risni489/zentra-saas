import React, { useEffect, useState } from 'react'
import { ArrowUpRight, ShoppingBag, Package, Store, Wallet, Plus, ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useLanguage } from '../lib/i18n'
import { useAuth } from '../components/AuthProvider'
import { supabase } from '../lib/supabase'

export default function Dashboard() {
  const {t}=useLanguage(), {user}=useAuth()
  const [stats,setStats]=useState({stores:0,products:0,orders:0,revenue:0})
  const [recent,setRecent]=useState([])
  useEffect(()=>{
    let live=true
    async function load(){
      if(!supabase || !user) return
      const [s,p,o]=await Promise.all([
        supabase.from('stores').select('id',{count:'exact',head:true}).eq('owner_id',user.id),
        supabase.from('products').select('id',{count:'exact',head:true}),
        supabase.from('orders').select('id,total_amount,status,created_at').order('created_at',{ascending:false}).limit(5)
      ])
      if(!live)return
      setStats({stores:s.count||0,products:p.count||0,orders:o.count||0,revenue:(o.data||[]).reduce((a,x)=>a+Number(x.total_amount||0),0)})
      setRecent(o.data||[])
    }
    load()
    return()=>{live=false}
  },[user])
  const cards=[
    [t('revenue'),`LKR ${stats.revenue.toLocaleString('en-LK')}`,Wallet,'+12.8%'],
    [t('ordersToday'),stats.orders,ShoppingBag,''],
    [t('productsCount'),stats.products,Package,''],
    [t('activeStores'),stats.stores,Store,'']
  ]
  return <div>
    <div className="page-heading"><div><span className="eyebrow">ZENTRA WORKSPACE</span><h1>{t('welcome')}</h1><p>{t('dashboardSub')}</p></div><Link className="primary" to="/stores"><Plus size={17}/>{t('createStore')}</Link></div>
    <div className="stat-grid">{cards.map(([label,value,Icon,trend])=><div className="stat-card" key={label}><div className="stat-top"><span>{label}</span><span className="stat-icon"><Icon size={18}/></span></div><strong>{value}</strong>{trend&&<small className="positive"><ArrowUpRight size={14}/>{trend} this month</small>}</div>)}</div>
    <div className="content-grid">
      <section className="panel"><div className="panel-heading"><div><h3>{t('recentOrders')}</h3><p>Your latest customer activity</p></div><Link to="/orders" className="text-link">{t('viewAll')} <ArrowRight size={15}/></Link></div>
        {recent.length===0?<div className="empty-state"><div className="empty-icon"><ShoppingBag/></div><b>{t('noOrders')}</b><p>When customers place orders, they will show up here.</p></div>:<div className="table-wrap"><table><thead><tr><th>Order</th><th>Status</th><th>Total</th><th>Date</th></tr></thead><tbody>{recent.map(o=><tr key={o.id}><td>#{String(o.id).slice(0,8)}</td><td><span className="status">{o.status||'Pending'}</span></td><td>LKR {Number(o.total_amount||0).toLocaleString('en-LK')}</td><td>{new Date(o.created_at).toLocaleDateString()}</td></tr>)}</tbody></table></div>}
      </section>
      <section className="panel quick-panel"><h3>Quick actions</h3><p>Get your store moving.</p><Link to="/stores"><span className="quick-icon"><Store/></span><span><b>Create your first store</b><small>Set up your storefront</small></span><ArrowRight size={16}/></Link><Link to="/products"><span className="quick-icon"><Package/></span><span><b>Add a product</b><small>Start building your catalogue</small></span><ArrowRight size={16}/></Link><Link to="/billing"><span className="quick-icon"><Wallet/></span><span><b>Choose a plan</b><small>Unlock more ways to grow</small></span><ArrowRight size={16}/></Link></section>
    </div>
  </div>
}
