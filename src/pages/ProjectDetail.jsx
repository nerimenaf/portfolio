import { useParams, Link } from 'react-router-dom'; import { projects } from '../data/projects.js'; import Button from '../components/Button.jsx'; import { hasUrl, Thumb } from '../components/ProjectCard.jsx';
const S = ({ t, children }) => <section><h2>{t}</h2>{children}</section>;
export default function ProjectDetail() {
    const { id } = useParams(); const p = projects.find(x => x.id === id);
    if (!p) return <section className="sec narrow"><h1>Project not found</h1><Link className="btn ghost" to="/#projects">Back to projects</Link></section>;
    return <article className="sec narrow detail"><Link to="/#projects" className="muted">← All projects</Link><h1>{p.title}</h1><p className="muted">{p.category} · {p.status}</p>
        <div className="row">{hasUrl(p.demo) ? <Button href={p.demo} external>Live demo</Button> : <span className="soon">Coming soon</span>}{hasUrl(p.github) && <Button href={p.github} external variant="ghost">GitHub</Button>}</div>
        <Thumb p={p} />{(p.longDescription || p.description) && <S t="Overview"><p>{p.longDescription || p.description}</p></S>}{p.problem && <S t="Problem"><p>{p.problem}</p></S>}{p.solution && <S t="Solution"><p>{p.solution}</p></S>}
        <S t="Technologies"><div className="tags">{p.technologies.map(t => <span key={t}>{t}</span>)}</div></S>
        {p.features?.length > 0 && <S t="Main features"><ul>{p.features.map(f => <li key={f}>{f}</li>)}</ul></S>}
        {p.screenshots?.length > 0 && <S t="Screenshots"><div className="shots">{p.screenshots.map((s, i) => <img key={s} src={s} alt={`${p.title} screenshot ${i + 1}`} loading="lazy" />)}</div></S>}
        {p.learned && <S t="What I learned"><p>{p.learned}</p></S>}</article>;
}
