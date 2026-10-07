import {Routes,Route,useLocation} from 'react-router-dom';import {useEffect,useState} from 'react';
import Navbar from './components/Navbar.jsx';import Footer from './components/Footer.jsx';import Home from './pages/Home.jsx';import ProjectDetail from './pages/ProjectDetail.jsx';
export default function App(){
 const [theme,setTheme]=useState('dark');const {pathname,hash}=useLocation();
 useEffect(()=>{document.documentElement.dataset.theme=theme},[theme]);
 useEffect(()=>{if(hash){setTimeout(()=>document.querySelector(hash)?.scrollIntoView({behavior:'smooth'}),50)}else window.scrollTo(0,0)},[pathname,hash]);
 return <><a className="skip" href="#main">Skip to content</a><Navbar theme={theme} toggle={()=>setTheme(t=>t==='dark'?'light':'dark')}/>
 <main id="main"><Routes><Route path="/" element={<Home/>}/><Route path="/projects/:id" element={<ProjectDetail/>}/><Route path="*" element={<Home/>}/></Routes></main><Footer/></>;
}
