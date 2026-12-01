import { ReactNode } from "react";import { Link } from "react-router-dom";import { motion } from "framer-motion";
export const Container=({children,className=""}:{children:ReactNode;className?:string})=><div className={`mx-auto max-w-6xl px-5 ${className}`}>{children}</div>;
export const Section=({children,alt,className=""}:{children:ReactNode;alt?:boolean;className?:string})=><section className={`py-20 ${alt?"bg-mist":""} ${className}`}><Container>{children}</Container></section>;
export const Reveal=({children,delay=0}:{children:ReactNode;delay?:number})=><motion.div initial={{opacity:0,y:18}} whileInView={{opacity:1,y:0}} viewport={{once:true,margin:"-40px"}} transition={{duration:.5,delay}}>{children}</motion.div>;
export const Eyebrow=({children}:{children:ReactNode})=><p className="mb-3 text-xs font-bold uppercase tracking-[.22em] text-brand">{children}</p>;
export const H2=({children}:{children:ReactNode})=><h2 className="mb-4 text-3xl font-extrabold leading-tight sm:text-4xl">{children}</h2>;
export const Card=({children,dashed}:{children:ReactNode;dashed?:boolean})=><motion.div whileHover={{y:-4}} className={`h-full rounded-2xl border bg-white p-6 shadow-sm transition-shadow hover:shadow-lg hover:shadow-blue-100 ${dashed?"border-dashed border-slate/40":"border-slate/15"}`}>{children}</motion.div>;
export const Tag=({children}:{children:ReactNode})=><span className="mb-3 inline-block rounded-full bg-blue-50 px-3 py-1 text-[11px] font-bold tracking-wide text-brand">{children}</span>;
export const Grid=({children}:{children:ReactNode})=><div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{children}</div>;
export function Btn({to,children,outline}:{to:string;children:ReactNode;outline?:boolean}){return <Link to={to} className={`inline-block rounded-full px-6 py-3 text-sm font-bold transition hover:-translate-y-0.5 ${outline?"border border-slate/30 text-navy hover:bg-white":"bg-brand text-white shadow-md shadow-blue-200 hover:bg-blue-600"}`}>{children}</Link>;}
export const PageHero=({eyebrow,title,text,children}:{eyebrow:string;title:string;text?:string;children?:ReactNode})=>(
<section className="relative overflow-hidden bg-gradient-to-b from-blue-50 to-white py-20"><Container>
<motion.div initial={{opacity:0,y:16}} animate={{opacity:1,y:0}} transition={{duration:.5}}><Eyebrow>{eyebrow}</Eyebrow><h1 className="max-w-3xl text-4xl font-extrabold leading-tight sm:text-5xl">{title}</h1>
{text&&<p className="mt-5 max-w-2xl text-lg text-slate">{text}</p>}{children}</motion.div></Container></section>);
