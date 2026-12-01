import { FormEvent, useState } from "react";
export type Field={name:string;label:string;type?:"text"|"email"|"url"|"textarea"|"select";required?:boolean;options?:string[]};
const ENDPOINT=import.meta.env.VITE_FORM_ENDPOINT as string|undefined;
export default function Form({fields,kind,button}:{fields:Field[];kind:string;button:string}){
const [v,setV]=useState<Record<string,string>>({});const [err,setErr]=useState<Record<string,string>>({});const [st,setSt]=useState<"idle"|"sending"|"sent"|"error"|"off">("idle");
const check=()=>{const e:Record<string,string>={};for(const f of fields){const x=(v[f.name]||"").trim();
 if(f.required&&!x)e[f.name]="This field is required.";else if(f.type==="email"&&!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(x))e[f.name]="Enter a valid email.";
 else if(f.type==="url"&&x&&!/^https?:\/\/.+\..+/i.test(x))e[f.name]="Enter a valid URL starting with http(s)://";else if(f.name==="message"&&x.length<10)e[f.name]="Please write at least 10 characters.";}return e;};
const submit=async(ev:FormEvent)=>{ev.preventDefault();const e=check();setErr(e);if(Object.keys(e).length)return;
 if(!ENDPOINT){setSt("off");return;}setSt("sending");
 try{const r=await fetch(ENDPOINT,{method:"POST",headers:{"Content-Type":"application/json",Accept:"application/json"},body:JSON.stringify({...v,_form:kind})});if(!r.ok)throw new Error();setSt("sent");setV({});}catch{setSt("error");}};
const base="w-full rounded-xl border border-slate/25 bg-white px-4 py-3 text-sm focus:border-brand";
return(<form onSubmit={submit} noValidate className="mt-8 grid max-w-xl gap-4">{fields.map(f=>(<label key={f.name} className="grid gap-1.5 text-sm font-semibold">{f.label}{f.required?"":" (optional)"}
{f.type==="textarea"?<textarea rows={4} className={base} value={v[f.name]||""} onChange={e=>setV({...v,[f.name]:e.target.value})} aria-invalid={!!err[f.name]}/>
:f.type==="select"?<select className={base} value={v[f.name]||""} onChange={e=>setV({...v,[f.name]:e.target.value})} aria-invalid={!!err[f.name]}><option value="">Select…</option>{f.options!.map(o=><option key={o}>{o}</option>)}</select>
:<input type={f.type||"text"} className={base} value={v[f.name]||""} onChange={e=>setV({...v,[f.name]:e.target.value})} aria-invalid={!!err[f.name]}/>}
{err[f.name]&&<span className="text-xs font-normal text-red-600" role="alert">{err[f.name]}</span>}</label>))}
<button disabled={st==="sending"} className="rounded-full bg-brand px-6 py-3 text-sm font-bold text-white transition hover:bg-blue-600 disabled:opacity-60">{st==="sending"?"Sending…":button}</button>
<div role="status" className="text-sm">{st==="sent"&&<p className="rounded-xl bg-green-50 p-3 text-green-800">Thank you — your message was sent.</p>}
{st==="error"&&<p className="rounded-xl bg-red-50 p-3 text-red-800">Sorry, this couldn’t be sent. Please try again later.</p>}
{st==="off"&&<p className="rounded-xl bg-blue-50 p-3 text-slate">Form integration isn’t connected yet, so nothing was sent. Set VITE_FORM_ENDPOINT (see README).</p>}</div></form>);}
