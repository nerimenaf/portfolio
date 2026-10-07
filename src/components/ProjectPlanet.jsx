import Planet from './Planet.jsx';import {categoryColors} from '../data/projects.js';
export default function ProjectPlanet({project,angle,onOpen}){
 return <Planet color={categoryColors[project.category]||'#cbd5e1'} size={project.featured?52:40} label={project.title} sub={project.category} angle={angle} onClick={()=>onOpen(project)}/>;
}
