import { useState } from "react";import { Link, NavLink, Outlet } from "react-router-dom";import { Menu, X } from "lucide-react";
import Logo from "../ui/Logo";import { Container } from "../ui/ui";import { nav,products } from "../../data/site";
export default function Layout(){const [open,setOpen]=useState(false);
const cls=({isActive}:{isActive:boolean})=>`border-b-2 py-1 text-sm font-semibold transition ${isActive?"border-brand text-navy":"border-transparent text-slate hover:text-navy"}`;
return(<div className="flex min-h-screen flex-col"><header className="sticky top-0 z-50 border-b border-slate/10 bg-white/90 backdrop-blur"><Container className="flex h-16 items-center justify-between">
<Link to="/" aria-label="ZEVQIA Technologies home"><Logo/></Link>
<nav className="hidden items-center gap-6 md:flex" aria-label="Main">{nav.map(n=><NavLink key={n.to} to={n.to} end={n.to==="/"} className={cls}>{n.label}</NavLink>)}
<Link to="/contact" className="rounded-full bg-brand px-5 py-2 text-sm font-bold text-white transition hover:bg-blue-600">Let’s Collaborate</Link></nav>
<button className="md:hidden" aria-label="Toggle menu" aria-expanded={open} onClick={()=>setOpen(!open)}>{open?<X/>:<Menu/>}</button></Container>
{open&&<nav className="flex flex-col gap-3 border-t border-slate/10 bg-white px-5 py-4 md:hidden" aria-label="Mobile">{nav.map(n=><NavLink key={n.to} to={n.to} end={n.to==="/"} onClick={()=>setOpen(false)} className={cls}>{n.label}</NavLink>)}
<Link to="/contact" onClick={()=>setOpen(false)} className="rounded-full bg-brand px-5 py-2 text-center text-sm font-bold text-white">Let’s Collaborate</Link></nav>}</header>
<main className="flex-1"><Outlet/></main>
<footer className="border-t border-slate/10 bg-mist py-14 text-sm"><Container><div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-5">
<div className="lg:col-span-2"><Logo/><p className="mt-4 max-w-xs text-slate">Engineering Beyond Boundaries.</p></div>
<div><h4 className="mb-3 font-bold">Quick Links</h4>{nav.filter(n=>n.to!=="/ventures").map(n=><Link key={n.to} to={n.to} className="block py-1 text-slate hover:text-brand">{n.label}</Link>)}</div>
<div><h4 className="mb-3 font-bold">Company</h4><Link to="/about" className="block py-1 text-slate hover:text-brand">Our Story</Link><Link to="/about" className="block py-1 text-slate hover:text-brand">Our Vision</Link><Link to="/contact" className="block py-1 text-slate hover:text-brand">Collaboration</Link>
<h4 className="mb-3 mt-5 font-bold">Products</h4>{products.map(p=><Link key={p.slug} to={`/products/${p.slug}`} className="block py-1 text-slate hover:text-brand">{p.name}</Link>)}</div>
<div><h4 className="mb-3 font-bold">Contact</h4><Link to="/contact" className="block py-1 text-slate hover:text-brand">Business Enquiries</Link><Link to="/contact" className="block py-1 text-slate hover:text-brand">Partnerships</Link><Link to="/careers" className="block py-1 text-slate hover:text-brand">Careers</Link>
<h4 className="mb-3 mt-5 font-bold">Social</h4><Link to="/contact" className="block py-1 text-slate">LinkedIn (coming soon)</Link><Link to="/contact" className="block py-1 text-slate">GitHub (coming soon)</Link></div></div>
<p className="mt-10 text-slate">© 2026 ZEVQIA Technologies. All rights reserved.</p></Container></footer></div>);}
