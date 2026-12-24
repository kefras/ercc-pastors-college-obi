import { Link } from "react-router-dom";
import { ArrowRight, Facebook, Instagram, Youtube } from "lucide-react";
import { college, menu } from "../../content/site";

/** Shared footer used by every public page. */
export function PublicFooter() {
  return <footer className="site-footer"><div className="site-container footer-grid">
    <div className="footer-brand"><img src="/assets/logo.jpg" alt=""/><h2>{college.name}</h2><p>{college.place}</p><p className="footer-motto">{college.motto} · {college.verse}</p><div className="social-links" aria-label="Social media"><a href="https://www.facebook.com/" aria-label="Facebook"><Facebook/></a><a href="https://www.youtube.com/" aria-label="YouTube"><Youtube/></a><a href="https://www.instagram.com/" aria-label="Instagram"><Instagram/></a></div></div>
    <div><h3>Explore</h3><ul>{menu.slice(1).map((m) => <li key={m.label}><Link to={m.links[0][1]}>{m.label}<ArrowRight size={13}/></Link></li>)}</ul></div>
    <div><h3>Admissions</h3><ul><li><Link to="/admissions">Admissions overview</Link></li><li><Link to="/programmes">Programmes</Link></li><li><Link to="/admissions/apply">Apply for admission</Link></li><li><Link to="/request-information">Request information</Link></li><li><Link to="/give">Donate / Support the College</Link></li><li><Link to="/visit">Plan a visit</Link></li></ul></div>
    <div><h3>Support</h3><p>Help strengthen theological education and student development.</p><Link className="footer-contact" to="/give">Make a donation <ArrowRight size={15}/></Link><h3>Contact</h3><p>Obi, Nasarawa State<br/>Nigeria</p><p className="muted">Official phone and email details will be added after verification.</p><Link className="footer-contact" to="/contact">Contact the College <ArrowRight size={15}/></Link></div>
  </div><div className="footer-bottom"><div className="site-container"><span>© {new Date().getFullYear()} {college.name}. All rights reserved.</span><Link to="/privacy-policy">Privacy & data notice</Link><span>Built for learning. Rooted in faith.</span></div></div></footer>;
}
