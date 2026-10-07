import {profile} from '../data/profile.js';export default function Footer(){return <footer className="foot">© {new Date().getFullYear()} {profile.name}</footer>}
