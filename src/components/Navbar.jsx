import {Link} from 'react-router-dom';import {useState} from 'react';import {Menu,X,Sun,Moon} from 'lucide-react';import {profile} from '../data/profile.js';
const links=[['Home','top'],['Universe','universe'],['Projects','projects'],['About','about'],['Skills','skills'],['Contact','contact']];
export default function Navbar({theme,toggle}){
 const [open,setOpen]=useState(false);
 return <header className="nav"><Link to="/#top" className="brand">{profile.brand}</Link>
 <nav className={open?'open':''} aria-label="Main">{links.map(([l,id])=><Link key={id} to={`/#${id}`} onClick={()=>setOpen(false)}>{l}</Link>)}</nav>
 <button className="icon" onClick={toggle} aria-label={`Switch to ${theme==='dark'?'light':'dark'} theme`}>{theme==='dark'?<Sun size={18}/>:<Moon size={18}/>}</button>
 <button className="icon menu" onClick={()=>setOpen(o=>!o)} aria-expanded={open} aria-label="Toggle menu">{open?<X size={18}/>:<Menu size={18}/>}</button></header>;
}
