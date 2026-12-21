import React from 'react'
import { Package, ShoppingBag, Users, Settings, HelpCircle, CreditCard } from 'lucide-react'
import { useLocation } from 'react-router-dom'
const config={
 '/products':['Products','Manage your product catalogue.',Package],
 '/orders':['Orders','Track and manage customer orders.',ShoppingBag],
 '/customers':['Customers','View your customer relationships.',Users],
 '/billing':['Billing & plans','Choose the right plan for your business.',CreditCard],
 '/settings':['Settings','Manage your workspace preferences.',Settings],
 '/help':['Help centre','Guides and support for your Zentra workspace.',HelpCircle]
}
export default function Placeholder(){const path=useLocation().pathname;const [title,desc,Icon]=config[path]||config['/products'];return <div><div className="page-heading"><div><span className="eyebrow">ZENTRA WORKSPACE</span><h1>{title}</h1><p>{desc}</p></div></div><div className="panel coming-panel"><div className="coming-icon"><Icon size={28}/></div><h2>{title} workspace</h2><p>This section is included in the new Zentra project structure. The next implementation step is to connect its secure database actions and workflows.</p></div></div>}
