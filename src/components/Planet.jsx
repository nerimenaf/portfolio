export default function Planet({color,size=48,label,sub,onClick,angle=0}){
 return <div className="slot" style={{'--a':angle+'deg'}}>
  <button className="planet" onClick={onClick} aria-label={`${label}, ${sub}. Open project details`} style={{'--c':color,'--sz':size+'px'}}>
   <span className="orb"/><span className="tip"><b>{label}</b><i>{sub}</i></span></button></div>;
}
