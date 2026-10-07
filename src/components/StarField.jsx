import {useMemo} from 'react';
export default function StarField(){
 const stars=useMemo(()=>Array.from({length:110},()=>({x:Math.random()*100,y:Math.random()*100,s:Math.random()*1.8+.6,d:3+Math.random()*5,o:.3+Math.random()*.6})),[]);
 return <div className="stars" aria-hidden="true">{stars.map((s,i)=><span key={i} style={{left:s.x+'%',top:s.y+'%',width:s.s,height:s.s,opacity:s.o,animationDuration:s.d+'s'}}/>)}</div>;
}
