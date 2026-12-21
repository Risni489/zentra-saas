import React,{useEffect,useState} from 'react'
import { Plus, Store as StoreIcon } from 'lucide-react'
import { supabase } from '../lib/supabase'
import { useAuth } from '../components/AuthProvider'
import { useLanguage } from '../lib/i18n'

export default function Stores(){
 const {user}=useAuth(),{t}=useLanguage(),[items,setItems]=useState([]),[name,setName]=useState(''),[slug,setSlug]=useState(''),[busy,setBusy]=useState(false),[msg,setMsg]=useState('')
 async function load(){if(!supabase||!user)return;const {data,error}=await supabase.from('stores').select('*').eq('owner_id',user.id).order('created_at',{ascending:false});if(!error)setItems(data||[])}
 useEffect(()=>{load()},[user])
 async function create(e){e.preventDefault();setBusy(true);setMsg('');if(!supabase){setMsg('Configure Supabase first.');setBusy(false);return}
 const clean=slug.toLowerCase().trim().replace(/[^a-z0-9-]/g,'-').replace(/-+/g,'-')
 const {error}=await supabase.from('stores').insert({owner_id:user.id,name,slug:clean})
 setBusy(false);if(error)setMsg(error.message);else{setName('');setSlug('');setMsg('Store created.');load()}}
 return <div><div className="page-heading"><div><span className="eyebrow">WORKSPACE</span><h1>{t('stores')}</h1><p>Manage all your storefronts in one place.</p></div></div>
 <div className="two-col"><section className="panel"><h3>{t('createStore')}</h3><p className="muted">Choose a name and a unique store address.</p><form className="stack-form" onSubmit={create}><label>{t('storeName')}<input value={name} onChange={e=>setName(e.target.value)} required placeholder="My fashion store"/></label><label>{t('storeSlug')}<div className="slug-input"><input value={slug} onChange={e=>setSlug(e.target.value)} required placeholder="my-fashion-store"/><span>.zentra.store</span></div></label><button className="primary" disabled={busy}><Plus size={16}/>{busy?'Creating…':t('createStore')}</button>{msg&&<small className="form-message">{msg}</small>}</form></section>
 <section className="panel"><div className="panel-heading"><h3>Your stores</h3><span className="count-pill">{items.length}</span></div>{items.length===0?<div className="empty-state"><StoreIcon/><b>No stores yet</b><p>Create your first store to get started.</p></div>:items.map(s=><div className="store-row" key={s.id}><div className="store-avatar"><StoreIcon/></div><div><b>{s.name}</b><small>{s.slug}.zentra.store</small></div><span className="status">Active</span></div>)}</section></div></div>
}
