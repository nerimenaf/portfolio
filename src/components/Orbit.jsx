export default function Orbit({index,speed,children}){
 return <div className="orbit" style={{'--d':[46,72,98][index-1]||98,'--sp':speed+'s'}}><div className="ring" aria-hidden="true"/><div className="spin">{children}</div></div>;
}
