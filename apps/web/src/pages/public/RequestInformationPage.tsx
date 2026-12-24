import { useEffect } from "react";
import { Link } from "react-router-dom";
import { BookOpen, MessageCircle, MapPin } from "lucide-react";
import { Banner } from "../../components/ui/blocks";
import { InformationRequestForm } from "../../components/ui/InformationRequestForm";

/** Dedicated general enquiry page; this is not an admission application. */
export default function RequestInformationPage() {
  useEffect(() => { document.title = "Request More Information | ERCC Pastors' College, Obi"; }, []);
  return <>
    <Banner title="Request More Information"><p className="inner-banner-copy">Have a question about the College, programmes, admissions or campus life? We would be glad to hear from you.</p><div className="breadcrumbs"><Link to="/">Home</Link><span>/</span><span>Request Information</span></div></Banner>
    <section className="section inner-page"><div className="site-container information-layout">
      <div><span className="eyebrow">WE ARE HERE TO HELP</span><h2>Let's start a <em>conversation.</em></h2><p className="inner-copy">Use this form for general questions or to request information before making an application. You do not need to complete an applicant profile here.</p><div className="information-points"><div><BookOpen/><span><strong>Programmes</strong><small>Ask about proposed courses and academic information.</small></span></div><div><MessageCircle/><span><strong>Admissions guidance</strong><small>Request details about entry requirements and application steps.</small></span></div><div><MapPin/><span><strong>Campus visits</strong><small>Register interest in visiting the College in Obi.</small></span></div></div><p className="information-switch">Ready to apply? <Link to="/admissions/apply">Go to the separate application page.</Link></p></div>
      <div className="enquiry-form-card information-form-card"><h3>Request information</h3><p>Tell us what you would like to know.</p><InformationRequestForm/></div>
    </div></section>
  </>;
}
