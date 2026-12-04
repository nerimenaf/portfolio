import {Link} from 'react-router-dom';import Button from './Button.jsx';import {categoryColors} from '../data/projects.js';
export const hasUrl=u=>typeof u==='string'&&u.startsWith('http');
export function Thumb({p}){return p.image?<img className="thumb" src={p.image} alt={`${p.title} screenshot`} loading="lazy" onError={e=>{e.currentTarget.style.display='none'}}/>:<div className="thumb ph" style={{'--c':categoryColors[p.category]||'#cbd5e1'}} role="img" aria-label={`${p.title} placeholder image`}><span>{p.title}</span></div>}
export default function ProjectCard({p}){
 return <article className="card"><Thumb p={p}/><div className="cb"><h3>{p.title}</h3><p className="muted">{p.category} · {p.status}</p>{p.description&&<p>{p.description}</p>}
 <div className="tags">{p.technologies.map(t=><span key={t}>{t}</span>)}</div>
 <div className="row">{hasUrl(p.demo)?<Button href={p.demo} external>Live demo</Button>:<span className="soon">Coming soon</span>}{hasUrl(p.github)&&<Button href={p.github} external variant="ghost">GitHub</Button>}<Link className="btn ghost" to={`/projects/${p.id}`}>View details</Link></div></div></article>;
}
