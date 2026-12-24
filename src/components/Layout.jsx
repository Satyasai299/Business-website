import {useEffect,useState} from 'react'
import {Link,NavLink,useLocation} from 'react-router-dom'
import {Menu,X,MessageCircle,Phone,CalendarDays} from 'lucide-react'
import {biz,seo} from '../data/business'
import {wa,tel} from '../utils/whatsapp'
import {WA} from './ui'
const links=[['/','Home'],['/about','About'],['/rooms','Rooms'],['/facilities','Facilities'],['/food','Food'],['/gallery','Gallery'],['/contact','Contact']]
export default function Layout({children}){
const [open,setOpen]=useState(false),{pathname,hash}=useLocation()
useEffect(()=>{setOpen(false);document.title=`${seo[pathname]?.[0]??'Page not found'} | ${biz.short}`;const el=hash&&document.querySelector(hash);el?el.scrollIntoView():window.scrollTo(0,0)},[pathname,hash])
const nav=links.map(([to,t])=><NavLink key={to} to={to} className={({isActive})=>`py-2 ${isActive?'text-copper font-semibold underline underline-offset-8':''}`}>{t}</NavLink>)
return <><header className="sticky top-0 z-20 bg-plum text-white border-b border-copper/40"><div className="wrap flex items-center justify-between gap-4 h-18">
<Link to="/" className="font-head font-bold text-xl leading-none">{biz.short}<span className="block text-xs font-sans font-medium">Premium Women’s Hostel</span></Link>
<nav className="hidden lg:flex gap-5 text-sm">{nav}</nav><div className="hidden lg:block"><WA>Enquire now</WA></div>
<button className="lg:hidden p-3" aria-label="Menu" aria-expanded={open} onClick={()=>setOpen(!open)}>{open?<X/>:<Menu/>}</button></div>
{open&&<nav className="lg:hidden wrap flex flex-col pb-4">{nav}</nav>}</header>
<main>{children}</main>
<footer className="bg-ink text-white"><div className="wrap py-12 grid md:grid-cols-3 gap-8"><div><p className="font-head text-xl font-bold">{biz.name}</p></div><nav className="grid grid-cols-2 gap-2">{links.map(([to,t])=><Link key={to} to={to}>{t}</Link>)}</nav><address className="not-italic">{biz.address}<br/><a className="underline" href={tel}>{biz.phone}</a></address></div></footer>
<a href={wa()} target="_blank" rel="noreferrer" aria-label="WhatsApp us" className="hidden md:flex fixed bottom-6 right-6 z-30 bg-[#0b6b45] text-white p-4 rounded-full shadow-lg"><MessageCircle/></a>
<div className="md:hidden fixed bottom-0 inset-x-0 z-30 grid grid-cols-3 h-16 bg-plum border-t border-copper text-white text-sm">
<a className="flex flex-col items-center justify-center" href={wa()}><MessageCircle size={20}/>WhatsApp</a><a className="flex flex-col items-center justify-center" href={tel}><Phone size={20}/>Call</a><Link className="flex flex-col items-center justify-center" to="/contact#visit"><CalendarDays size={20}/>Visit</Link></div></>}
