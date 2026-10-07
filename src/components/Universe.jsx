import {useMemo} from 'react';import Orbit from './Orbit.jsx';import ProjectPlanet from './ProjectPlanet.jsx';import StarField from './StarField.jsx';import {profile} from '../data/profile.js';
export default function Universe({projects,onOpen}){
 const orbits=useMemo(()=>{const m={};projects.forEach(p=>{const o=Math.min(Math.max(p.orbit||1,1),3);(m[o]=m[o]||[]).push(p)});return Object.entries(m).sort((a,b)=>a[0]-b[0])},[projects]);
 return <div className="universe" role="group" aria-label="Interactive project universe"><StarField/>
  <div className="sun" aria-hidden="true"><span>{profile.name.split(' ')[0]}</span></div>
  {orbits.map(([o,list])=><Orbit key={o} index={+o} speed={70+o*40}>{list.map((p,i)=><ProjectPlanet key={p.id} project={p} onOpen={onOpen} angle={(360/list.length)*i+o*35}/>)}</Orbit>)}
 </div>;
}
