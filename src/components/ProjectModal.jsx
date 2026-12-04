import {useEffect,useRef} from 'react';import {motion} from 'framer-motion';import {Link} from 'react-router-dom';import {X} from 'lucide-react';import Button from './Button.jsx';import {hasUrl,Thumb} from './ProjectCard.jsx';
export default function ProjectModal({project:p,onClose}){
 const ref=useRef();
 useEffect(()=>{const k=e=>e.key==='Escape'&&onClose();addEventListener('keydown',k);ref.current?.focus();return()=>removeEventListener('keydown',k)},[onClose]);
 return <motion.div className="scrim" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} onClick={onClose}>
  <motion.div className="modal" role="dialog" aria-modal="true" aria-labelledby="mt" initial={{y:24,scale:.97}} animate={{y:0,scale:1}} exit={{y:12,opacity:0}} onClick={e=>e.stopPropagation()}>
   <button ref={ref} className="icon close" onClick={onClose} aria-label="Close"><X size={18}/></button>
   <Thumb p={p}/><h3 id="mt">{p.title}</h3><p className="muted">{p.category} · <span className={`dot ${hasUrl(p.demo)?'on':''}`}/>{hasUrl(p.demo)?'Deployed':p.status}</p>
   {p.description&&<p>{p.description}</p>}<div className="tags">{p.technologies.map(t=><span key={t}>{t}</span>)}</div>
   <div className="row">{hasUrl(p.demo)?<Button href={p.demo} external>Live demo</Button>:<span className="soon">Coming soon</span>}
   {hasUrl(p.github)&&<Button href={p.github} external variant="ghost">GitHub</Button>}<Link className="btn ghost" to={`/projects/${p.id}`} onClick={onClose}>Full details</Link></div>
  </motion.div></motion.div>;
}
