import { useEffect } from "react";
import { useLocation, Link } from "react-router-dom";
import { ArrowRight, BookOpen, CheckCircle2, GraduationCap, MapPin } from "lucide-react";
import { Banner, Cta } from "../../components/ui/blocks";
import { InformationRequestForm } from "../../components/ui/InformationRequestForm";
import { leadership, pages, programmes } from "../../content/site";

const samplePhotos = [
  ["Learning together", "https://images.unsplash.com/photo-1529390079861-591de354faf5?auto=format&fit=crop&w=900&q=80"],
  ["A place for reflection", "https://images.unsplash.com/photo-1504052434569-70ad5836ab65?auto=format&fit=crop&w=900&q=80"],
  ["Community and fellowship", "https://images.unsplash.com/photo-1511632765486-a01980e01a18?auto=format&fit=crop&w=900&q=80"],
  ["Study and research", "https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&w=900&q=80"],
  ["Graduation celebration", "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=900&q=80"],
  ["Serving the community", "https://images.unsplash.com/photo-1531206715517-5c0ba140b2b8?auto=format&fit=crop&w=900&q=80"],
] as const;

/** Route-driven inner-page template; each URL loads as a separate route. */
export default function ContentPage() {
  const key = useLocation().pathname.replace(/^\/+|\/+$/g, "");
  const programme = programmes.find((p) => key === `programmes/${p.slug}`);
  const page = pages[key] ?? (key === "programmes" ? pages.programmes : undefined);
  const title = programme?.name ?? page?.title ?? (key === "portal/login" ? "Student Portal" : "Page not found");
  const intro = programme?.text ?? page?.intro ?? "The page you requested could not be found. Please use the navigation to continue.";
  const body = page?.body ?? (programme ? ["This programme description is provisional and must be confirmed by the College before publication. Duration, entry requirements, fees and course structure will be added when official information is supplied."] : []);
  useEffect(() => { document.title = `${title} | ERCC Pastors' College, Obi`; }, [title]);
  return <>
    <Banner title={title}><p className="inner-banner-copy">{intro}</p><div className="breadcrumbs"><Link to="/">Home</Link><span>/</span><span>{title}</span></div></Banner>
    <section className="section inner-page"><div className="site-container">
      {body.map((paragraph) => <p className="inner-copy" key={paragraph}>{paragraph}</p>)}
      {key === "programmes" && <><div className="programme-grid all-programmes">{programmes.map((p)=><article className="programme-card" key={p.slug}><span className="programme-icon">{p.icon}</span><span className="card-kicker">PROPOSED PROGRAMME</span><h3>{p.name}</h3><p>{p.text}</p><Link to={`/programmes/${p.slug}`}>Programme details <ArrowRight size={15}/></Link><small className="provisional">Awaiting official confirmation</small></article>)}</div></>}
      {programme && <div className="programme-detail-grid"><div className="detail-panel"><h2><BookOpen/> Programme overview</h2><p>Programme structure, duration, admission criteria and award details will be published once approved by the College.</p><ul><li><CheckCircle2/> Biblical and theological foundations</li><li><CheckCircle2/> Christian character and formation</li><li><CheckCircle2/> Practical ministry learning</li></ul></div><div className="detail-panel detail-apply"><GraduationCap/><h2>Interested in this programme?</h2><p>Register your interest and request official information.</p><Cta to="/admissions/apply" tone="red">Enquire now</Cta></div></div>}
      {key === "leadership" && <div className="leadership-grid">{leadership.map(([name,role],i)=><article className="leader-card" key={name}><div className="leader-photo"><img src={`https://images.unsplash.com/photo-${[1500648767791,1506794778202,1507003211169,1534528741775,1560250097,1500648767791][i]}-00dcc994a43e?auto=format&fit=crop&w=500&q=80`} alt="Illustrative sample portrait — replace with approved staff photograph"/><span>Sample portrait</span></div><h3>{name}</h3><p>{role}</p></article>)}</div>}
      {key === "gallery" && <div className="gallery-grid">{samplePhotos.map(([label,src])=><figure key={label}><img src={src} alt={`${label} — illustrative sample photograph`}/><figcaption>{label}<small>Illustrative sample photograph</small></figcaption></figure>)}</div>}
      {key === "admissions" && <div className="admissions-steps">{["Explore the programmes", "Request official requirements", "Prepare your documents", "Submit your application"].map((step,i)=><div key={step}><span>0{i+1}</span><h3>{step}</h3></div>)}</div>}
      {(key === "contact" || key === "visit") && <div className="inner-form-wrap"><div><h2>{key === "visit" ? "Plan your visit" : "Contact the College"}</h2><p>Share your details and the College can provide verified information when its official enquiry channel is available.</p><p className="muted-note"><MapPin size={16}/> Obi, Nasarawa State, Nigeria</p><p>For general questions, visit our dedicated <Link to="/request-information">Request More Information page</Link>.</p></div><div className="enquiry-form-card"><InformationRequestForm/></div></div>}
      {(key === "campus-life" || key === "academics" || key === "about" || key === "vision-mission") && <div className="editorial-photo"><img src={key === "academics" ? samplePhotos[3][1] : key === "campus-life" ? samplePhotos[2][1] : samplePhotos[1][1]} alt="Illustrative sample image, to be replaced with official College photography"/><span>Illustrative sample photograph · Replace with approved College image</span></div>}
      {key === "admissions/faq" && <div className="faq-list">{["When does admission open?", "What are the entry requirements?", "How much are the school fees?"].map((q,i)=><details key={q}><summary>{q}</summary><p>{body[i+1] ?? "Please contact the College for confirmed information."}</p></details>)}</div>}
      {!page && !programme && <div className="not-found"><h2>We couldn't find that page.</h2><Cta to="/">Return to homepage</Cta></div>}
    </div></section>
  </>;
}
