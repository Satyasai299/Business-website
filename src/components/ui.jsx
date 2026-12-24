import {Link} from 'react-router-dom'
import {MessageCircle,Phone,Check,ImageIcon} from 'lucide-react'
import {biz,rooms,faqs} from '../data/business'
import {first,categories} from '../data/photos'
import {wa,tel,roomMsg,directions} from '../utils/whatsapp'

export const WA=({msg,children='Enquire on WhatsApp',cls='primary'})=><a className={`btn ${cls}`} href={wa(msg)} target="_blank" rel="noreferrer"><MessageCircle size={18}/>{children}</a>
export const Photo=({cat,i=0,className=''})=>{const src=first(cat,i);return src?<img src={src} loading="lazy" alt={`${categories[cat]} at ${biz.name}`} className={`object-cover w-full ${className}`}/>:
<div className={`flex flex-col items-center justify-center gap-2 bg-lav text-plum text-sm text-center p-4 w-full ${className}`}><ImageIcon/>{categories[cat]} photo coming soon</div>}
export const Head=({title,children})=><header className="bg-lav"><div className="wrap py-14 md:py-20 rise"><h1>{title}</h1><p className="mt-4 max-w-xl text-lg">{children}</p></div></header>
export const Road=()=><div className="flex items-center gap-3 text-sm font-semibold"><span>Your college</span><span className="flex-1 h-8 bg-copper rounded flex items-center px-2"><span className="w-full border-t-2 border-dashed border-plum"/></span><span>Your stay</span></div>
export const Rooms=({detail})=><div className="grid md:grid-cols-2 gap-6">{rooms.map((r,i)=><article key={r.n} className="bg-white rounded-3xl overflow-hidden shadow-sm">
<Photo cat="rooms" i={i} className="aspect-[4/3]"/><div className="p-6"><h3>{r.n}-sharing room</h3><p className="text-3xl font-head font-bold text-plum my-2">{r.price}<span className="text-base font-sans font-normal text-ink"> / month</span></p>
<ul className="mb-5 space-y-1">{['Food included',...(detail?['Attached bathroom','Study table']:[])].map(t=><li key={t} className="flex gap-2"><Check className="text-rose"/>{t}</li>)}</ul><WA msg={roomMsg(r.n)}>Enquire now</WA></div></article>)}</div>
export const Advance=()=><p className="mt-6 rounded-2xl bg-blush p-5"><b>Advance policy:</b> {biz.advance} {biz.extra}</p>
export const FAQ=()=><section className="sec max-w-3xl!"><h2>Common questions</h2>{faqs.map(([q,a])=><details key={q} className="border-b border-plum/20 py-4"><summary className="cursor-pointer font-semibold">{q}</summary><p className="pt-2">{a}</p></details>)}</section>
export const Location=()=><section className="sec grid md:grid-cols-2 gap-8 items-center"><div><h2>Stay just opposite GIET College</h2><p className="mb-5">{biz.address}</p><Road/><div className="flex flex-wrap gap-3 mt-6"><a className="btn primary" href={directions} target="_blank" rel="noreferrer">Get directions</a><Link className="btn ghost" to="/contact">Contact management</Link></div></div>
<iframe title="Map of the area around GIET, Velugubanda" loading="lazy" className="w-full h-80 rounded-3xl border-0" src={`https://www.google.com/maps?q=${encodeURIComponent(biz.mapQuery)}&output=embed`}/></section>
export const CTA=()=><section className="bg-plum text-white text-center py-16"><div className="wrap"><h2 className="text-white!">Looking for a comfortable girls’ hostel near GIET?</h2><p className="mb-6">Contact {biz.name} to ask about accommodation and arrange a visit.</p><div className="flex flex-wrap justify-center gap-3"><WA cls="ghost">WhatsApp us</WA><a className="btn ghost" href={tel}><Phone size={18}/>Call now</a></div></div></section>
