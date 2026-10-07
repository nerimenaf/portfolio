import {useState} from 'react';import {AnimatePresence,motion} from 'framer-motion';import {Mail,Linkedin,Github} from 'lucide-react';
import Universe from '../components/Universe.jsx';import ProjectModal from '../components/ProjectModal.jsx';import ProjectCard from '../components/ProjectCard.jsx';import ProjectFilter from '../components/ProjectFilter.jsx';import SectionTitle from '../components/SectionTitle.jsx';import Button from '../components/Button.jsx';
import {projects,categories} from '../data/projects.js';import {skills} from '../data/skills.js';import {profile} from '../data/profile.js';import {socials} from '../data/socials.js';
const ok=u=>u&&u.startsWith('http');
export default function Home(){
 const [sel,setSel]=useState(null);const [f,setF]=useState('All');
 const list=f==='All'?projects:projects.filter(p=>p.category===f);
 return <>
 <section id="top" className="hero"><motion.div initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{duration:.8}}>
  <h1>{profile.name}</h1><p className="role">{profile.role}<br/>{profile.roleLine}</p><p className="muted">{profile.tagline}</p>
  <div className="row"><Button href="#universe">Explore my universe</Button><Button href="#projects" variant="ghost">View projects</Button></div></motion.div></section>
 <section id="universe" className="sec"><SectionTitle title="Universe" sub="Each planet is a project. Select one to open it; tab through them with the keyboard."/>
  <Universe projects={projects} onOpen={setSel}/></section>
 <section id="projects" className="sec"><SectionTitle title="Projects" sub="Everything in one place, no orbits required."/>
  <ProjectFilter options={categories} value={f} onChange={setF}/><div className="grid">{list.map(p=><ProjectCard key={p.id} p={p}/>)}{!list.length&&<p className="muted">No projects in this category yet.</p>}</div></section>
 <section id="about" className="sec narrow"><SectionTitle title="About"/>{profile.about.map((t,i)=><p key={i}>{t}</p>)}
  <div className="tags">{profile.interests.map(t=><span key={t}>{t}</span>)}</div>
  <h3 className="sub">Education and experience</h3><ul className="tl">{profile.timeline.map(t=><li key={t.title}><span className="muted">{t.when}</span><b>{t.title}</b><i>{t.place}</i><p>{t.text}</p></li>)}</ul></section>
 <section id="skills" className="sec"><SectionTitle title="Skills"/><div className="grid">{Object.entries(skills).map(([k,v])=><div className="box" key={k}><h3>{k}</h3><div className="tags">{v.map(s=><span key={s}>{s}</span>)}</div></div>)}</div></section>
 <section id="contact" className="sec narrow ct"><SectionTitle title="Have a project or opportunity in mind?"/>
  <div className="row"><Button href={`mailto:${socials.email}`}>Get in touch</Button></div>
  <ul className="soc"><li><Mail size={18}/>{socials.email}</li><li><Linkedin size={18}/>{ok(socials.linkedin)?<a href={socials.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>:'LinkedIn: not set yet'}</li><li><Github size={18}/>{ok(socials.github)?<a href={socials.github} target="_blank" rel="noopener noreferrer">GitHub</a>:'GitHub: not set yet'}</li></ul></section>
 <AnimatePresence>{sel&&<ProjectModal project={sel} onClose={()=>setSel(null)}/>}</AnimatePresence></>;
}
