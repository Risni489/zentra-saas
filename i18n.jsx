import React, { createContext, useContext, useMemo, useState } from 'react'

const words = {
  en: {
    overview:'Overview', stores:'My stores', products:'Products', orders:'Orders',
    customers:'Customers', billing:'Billing & plans', settings:'Settings', help:'Help centre',
    dashboard:'Dashboard', welcome:'Welcome back', revenue:'Total revenue', ordersToday:'Orders today',
    productsCount:'Products', activeStores:'Active stores', recentOrders:'Recent orders',
    viewAll:'View all', createStore:'Create a store', addProduct:'Add product',
    signIn:'Sign in', signUp:'Create account', email:'Email address', password:'Password',
    fullName:'Full name', signOut:'Sign out', noOrders:'Your recent orders will appear here.',
    storeName:'Store name', storeSlug:'Store URL name', save:'Save', cancel:'Cancel',
    starter:'Starter', business:'Business', premium:'Premium', perMonth:'/ month',
    language:'Language', loading:'Loading…', dashboardSub:'Here is what is happening with your business.'
  },
  ta: {
    overview:'கண்ணோட்டம்', stores:'எனது கடைகள்', products:'பொருட்கள்', orders:'ஆர்டர்கள்',
    customers:'வாடிக்கையாளர்கள்', billing:'கட்டணம் & திட்டங்கள்', settings:'அமைப்புகள்', help:'உதவி மையம்',
    dashboard:'டாஷ்போர்டு', welcome:'மீண்டும் வரவேற்கிறோம்', revenue:'மொத்த வருமானம்', ordersToday:'இன்றைய ஆர்டர்கள்',
    productsCount:'பொருட்கள்', activeStores:'செயலில் உள்ள கடைகள்', recentOrders:'சமீபத்திய ஆர்டர்கள்',
    viewAll:'அனைத்தையும் பார்க்க', createStore:'கடை உருவாக்கு', addProduct:'பொருள் சேர்',
    signIn:'உள்நுழை', signUp:'கணக்கு உருவாக்கு', email:'மின்னஞ்சல் முகவரி', password:'கடவுச்சொல்',
    fullName:'முழுப் பெயர்', signOut:'வெளியேறு', noOrders:'உங்கள் சமீபத்திய ஆர்டர்கள் இங்கே தோன்றும்.',
    storeName:'கடை பெயர்', storeSlug:'கடை URL பெயர்', save:'சேமி', cancel:'ரத்து செய்',
    starter:'ஸ்டார்டர்', business:'பிசினஸ்', premium:'பிரீமியம்', perMonth:'/ மாதம்',
    language:'மொழி', loading:'ஏற்றப்படுகிறது…', dashboardSub:'உங்கள் வணிகத்தின் தற்போதைய நிலை.'
  }
}
const Ctx = createContext(null)
export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(localStorage.getItem('zentra-lang') || 'en')
  const set = value => { localStorage.setItem('zentra-lang', value); setLang(value) }
  const t = key => words[lang]?.[key] || words.en[key] || key
  const value = useMemo(() => ({ lang, setLang:set, t }), [lang])
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}
export const useLanguage = () => useContext(Ctx)
