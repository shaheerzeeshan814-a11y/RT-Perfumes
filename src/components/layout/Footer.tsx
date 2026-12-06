import NextLink from "next/link";
import { ArrowUpRight } from "lucide-react";

export function Footer(){
 return <footer className="world-footer">
  <div className="footer-emblem"><span>RT</span><small>PERFUMES</small><i/></div>
  <div className="footer-statement"><p>Where elegance<br/><em>becomes identity.</em></p><span>A fragrance is the art of being remembered.</span></div>
  <div className="footer-nav-block"><span>DISCOVER</span><NextLink href="/shop">Shop all</NextLink><NextLink href="/him">For him</NextLink><NextLink href="/her">For her</NextLink><NextLink href="/story">Our story</NextLink></div>
  <div className="footer-nav-block"><span>CONNECT</span><NextLink href="/contact">Contact <ArrowUpRight size={13}/></NextLink><NextLink href="/faq">FAQ <ArrowUpRight size={13}/></NextLink><a href="https://instagram.com/rtperfumes" target="_blank" rel="noreferrer">Instagram <ArrowUpRight size={13}/></a><a href="https://wa.me/923143004002" target="_blank" rel="noreferrer">WhatsApp <ArrowUpRight size={13}/></a></div>
  <div className="footer-base"><span>© {new Date().getFullYear()} RT PERFUMES. ALL RIGHTS RESERVED.</span><span>MADE TO BE REMEMBERED.</span><NextLink href="/">BACK TO HOME ↑</NextLink></div>
 </footer>;
}
