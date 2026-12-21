import React from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'
import { AuthProvider, useAuth } from './components/AuthProvider'
import { LanguageProvider } from './lib/i18n'
import Shell from './components/Shell'
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import Stores from './pages/Stores'
import Placeholder from './pages/Placeholder'

function Protected({children}) { const {user,loading}=useAuth(); if(loading)return <div className="loading-screen">Loading Zentra…</div>; return user?children:<Navigate to="/login" replace/> }
function RoutesView(){return <Routes>
 <Route path="/login" element={<Login/>}/><Route path="/signup" element={<Login signup/>}/>
 <Route element={<Protected><Shell/></Protected>}>
  <Route path="/" element={<Dashboard/>}/><Route path="/stores" element={<Stores/>}/>
  {['products','orders','customers','billing','settings','help'].map(p=><Route key={p} path={'/'+p} element={<Placeholder/>}/>)}
 </Route><Route path="*" element={<Navigate to="/" replace/>}/>
</Routes>}
export default function App(){return <LanguageProvider><AuthProvider><RoutesView/></AuthProvider></LanguageProvider>}
