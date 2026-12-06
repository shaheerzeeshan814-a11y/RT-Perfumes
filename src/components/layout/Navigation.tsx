"use client";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import NextLink from "next/link";
import { ArrowUpRight, Menu, X } from "lucide-react";

const links=[
 {href:"/",label:"Home"},
 {href:"/shop",label:"Shop all"},
 {href:"/him",label:"For him"},
 {href:"/her",label:"For her"},
 {href:"/story",label:"Our story"},
 {href:"/contact",label:"Contact"},
];
export function Navigation(){
 const [open,setOpen]=useState(false),[scrolled,setScrolled]=useState(false);
 useEffect(()=>{const f=()=>setScrolled(window.scrollY>36);window.addEventListener("scroll",f,{passive:true});f();return()=>window.removeEventListener("scroll",f)},[]);
 return <header className={`world-nav ${scrolled?"scrolled":""}`}>
  <button className="nav-menu-button" aria-label={open?"Close navigation":"Open navigation"} onClick={()=>setOpen(v=>!v)}>{open?<X/>:<Menu/>}</button>
  <NextLink className="nav-mark" href="/" onClick={()=>setOpen(false)}><span>RT</span><small>PERFUMES</small></NextLink>
  <nav className="nav-links">{links.filter(x=>x.href!=="/").map(x=><NextLink key={x.href} href={x.href}>{x.label}</NextLink>)}</nav>
  <NextLink className="nav-order" href="/contact"><span>ENQUIRE</span><ArrowUpRight size={15}/></NextLink>
  <AnimatePresence>{open&&<motion.nav className="nav-mobile" initial={{opacity:0,y:-10}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-10}}>{links.map(x=><NextLink key={x.href} href={x.href} onClick={()=>setOpen(false)}>{x.label}</NextLink>)}</motion.nav>}</AnimatePresence>
 </header>;
}
