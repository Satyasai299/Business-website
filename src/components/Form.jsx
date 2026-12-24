import {useState} from 'react'
import {biz} from '../data/business'
import {wa} from '../utils/whatsapp'
// field: [key,label,type,required,options]
export default function Form({title,intro,fields,id}){
const [v,setV]=useState({}),[err,setErr]=useState({}),[link,setLink]=useState('')
const today=new Date().toLocaleDateString('en-CA')
const submit=e=>{e.preventDefault();const x={}
fields.forEach(([k,l,t,req])=>{const s=(v[k]||'').trim();if(req&&!s)x[k]=`Enter ${l.toLowerCase()}`;else if(t==='tel'&&s&&!/^(\+?91)?[6-9]\d{9}$/.test(s.replace(/[\s-]/g,'')))x[k]='Enter a 10-digit mobile number';else if(t==='date'&&s&&s<today)x[k]='Choose today or a later date'})
setErr(x);if(!Object.keys(x).length)setLink(wa([`Hello ${biz.short}, ${intro}`,...fields.filter(([k])=>v[k]).map(([k,l])=>`${l}: ${v[k]}`)].join('\n')))}
return <form id={id} noValidate onSubmit={submit} className="bg-white rounded-3xl p-6 space-y-4 scroll-mt-24"><h3>{title}</h3>
{fields.map(([k,l,t,req,opts])=>{const p={className:'field',value:v[k]||'','aria-invalid':!!err[k],onChange:e=>{setV({...v,[k]:e.target.value});setLink('')}}
return <label key={k} className="block text-sm font-medium">{l}{!req&&' (optional)'}{opts?<select {...p}><option value="">Select</option>{opts.map(o=><option key={o}>{o}</option>)}</select>:t==='area'?<textarea {...p} rows="3"/>:<input {...p} type={t} min={t==='date'?today:undefined}/>}{err[k]&&<span role="alert" className="text-red-700">{err[k]}</span>}</label>})}
<button className="btn primary w-full">Prepare WhatsApp message</button>
{link&&<div role="status" className="rounded-xl bg-blush p-4"><p className="mb-3">Your message is ready. It reaches us only after you press send in WhatsApp.</p><a className="btn primary" href={link} target="_blank" rel="noreferrer">Continue on WhatsApp</a></div>}</form>}
