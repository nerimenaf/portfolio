export default function ProjectFilter({options,value,onChange}){
 return <div className="filters" role="group" aria-label="Filter projects by category">{['All',...options].map(o=><button key={o} className={value===o?'on':''} aria-pressed={value===o} onClick={()=>onChange(o)}>{o}</button>)}</div>;
}
