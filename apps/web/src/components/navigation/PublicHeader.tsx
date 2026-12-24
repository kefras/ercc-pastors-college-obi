import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { ChevronDown, Menu as MenuIcon, X } from "lucide-react";
import { college, menu } from "../../content/site";

/** Responsive institutional navigation with keyboard- and touch-friendly dropdowns. */
export function PublicHeader() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeMenu, setActiveMenu] = useState("");
  const { pathname } = useLocation();
  useEffect(() => { setMobileOpen(false); setActiveMenu(""); window.scrollTo({ top: 0, behavior: "instant" }); }, [pathname]);
  return <>
    <div className="utility-bar"><div className="site-container utility-inner"><span>EVANGELICAL REFORMED CHURCH OF CHRIST</span><div><Link to="/contact">Contact</Link><span className="utility-divider">|</span><Link to="/portal/login">Student Login</Link></div></div></div>
    <header className="site-header"><div className="site-container nav-inner">
      <Link to="/" className="brand" aria-label={`${college.name} home`}><img src="/assets/logo.jpg" alt="ERCC College crest"/><span><strong>ERCC PASTORS' COLLEGE</strong><small>OBI · NASARAWA STATE</small></span></Link>
      <button className="mobile-toggle" aria-label={mobileOpen ? "Close navigation" : "Open navigation"} aria-expanded={mobileOpen} onClick={() => setMobileOpen(!mobileOpen)}>{mobileOpen ? <X/> : <MenuIcon/>}</button>
      <nav className={`main-nav ${mobileOpen ? "is-open" : ""}`} aria-label="Main navigation">
        {menu.map(({ label, links }) => <div className="nav-group" key={label}>
          {links.length === 1 ? <Link className="nav-link" to={links[0][1]}>{label}</Link> : <>
            <button className="nav-link nav-dropdown-button" aria-expanded={activeMenu === label} onClick={() => setActiveMenu(activeMenu === label ? "" : label)}>{label}<ChevronDown size={15}/></button>
            <div className={`dropdown ${activeMenu === label ? "dropdown-open" : ""}`}>{links.map(([text, to]) => <Link key={to} to={to}>{text}</Link>)}</div>
          </>}
        </div>)}
        <Link className="nav-donate" to="/give">Donate</Link><Link className="nav-apply" to="/admissions/apply">Apply Now</Link>
      </nav>
    </div></header>
  </>;
}
