import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { supabase, isSupabaseConfigured } from '../lib/supabase'
import { useLanguage } from '../lib/i18n'

export default function Login({ signup=false }) {
  const { t } = useLanguage()
  const [email,setEmail]=useState(''), [password,setPassword]=useState(''), [name,setName]=useState('')
  const [error,setError]=useState(''), [busy,setBusy]=useState(false)
  const navigate=useNavigate()
  async function submit(e) {
    e.preventDefault(); setError('')
    if (!isSupabaseConfigured) { setError('Supabase setup is not complete. Add your .env values first.'); return }
    setBusy(true)
    const result = signup
      ? await supabase.auth.signUp({ email,password,options:{data:{full_name:name}} })
      : await supabase.auth.signInWithPassword({ email,password })
    setBusy(false)
    if(result.error) setError(result.error.message)
    else if(signup && !result.data.session) setError('Account created. Please verify your email, then sign in.')
    else navigate('/')
  }
  return <div className="auth-page"><div className="auth-art"><div className="brand light"><span className="brand-mark">Z</span><span>Zentra</span></div><div className="art-copy"><span className="eyebrow">YOUR BUSINESS. YOUR WAY.</span><h1>Everything you need to build your online store.</h1><p>One simple platform to launch, manage and grow your business.</p></div><div className="art-foot">© 2026 Zentra</div></div>
    <div className="auth-panel"><div className="auth-form-wrap"><span className="eyebrow">WELCOME TO ZENTRA</span><h2>{signup?t('signUp'):t('signIn')}</h2><p className="muted">Manage your stores from one place.</p>
      <form onSubmit={submit}>
        {signup && <label>{t('fullName')}<input value={name} onChange={e=>setName(e.target.value)} required placeholder="Your name"/></label>}
        <label>{t('email')}<input type="email" value={email} onChange={e=>setEmail(e.target.value)} required placeholder="you@example.com"/></label>
        <label>{t('password')}<input type="password" value={password} onChange={e=>setPassword(e.target.value)} required minLength={6} placeholder="At least 6 characters"/></label>
        {error && <div className="error">{error}</div>}
        <button className="primary full" disabled={busy}>{busy?'Please wait…':signup?t('signUp'):t('signIn')}</button>
      </form>
      <p className="auth-switch">{signup?'Already have an account?':'New to Zentra?'} <Link to={signup?'/login':'/signup'}>{signup?'Sign in':'Create an account'}</Link></p>
    </div></div>
  </div>
}
