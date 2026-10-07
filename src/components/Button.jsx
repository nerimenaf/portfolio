export default function Button({href,children,variant='solid',external,...r}){
 const x=external?{target:'_blank',rel:'noopener noreferrer'}:{};
 return href?<a className={`btn ${variant}`} href={href} {...x} {...r}>{children}</a>:<button className={`btn ${variant}`} {...r}>{children}</button>}
