import { useEffect } from "react";
import { Link } from "react-router-dom";
import { FileText, Info } from "lucide-react";
import { Banner } from "../../components/ui/blocks";
import { ApplicantForm } from "../../components/ui/ApplicantForm";

/** Dedicated admission application page; separate from general information requests. */
export default function ApplyPage() {
  useEffect(() => { document.title = "Apply for Admission | ERCC Pastors' College, Obi"; }, []);
  return <>
    <Banner title="Apply for Admission"><p className="inner-banner-copy">Begin your application journey at ERCC Pastors' College, Obi.</p><div className="breadcrumbs"><Link to="/">Home</Link><span>/</span><Link to="/admissions">Admissions</Link><span>/</span><span>Apply Now</span></div></Banner>
    <section className="section inner-page"><div className="site-container application-layout">
      <div className="application-intro"><span className="eyebrow">ADMISSIONS · APPLICANT DETAILS</span><h2>Your next step in <em>theological education.</em></h2><p>Complete the form below to register your interest in applying. The College will publish its official admission requirements, deadlines, fees and document-submission process after confirmation.</p><div className="application-notice"><Info/><p><strong>Important:</strong> This is a website preview form. It does not submit an official application or guarantee admission. Do not upload sensitive identity or financial documents until the College's secure application channel is available.</p></div><p className="application-help">Need information before applying? <Link to="/request-information">Request more information <span aria-hidden>→</span></Link></p></div>
      <div className="application-form-card"><div className="application-form-title"><FileText/><div><h2>Applicant information</h2><p>Fields marked required must be completed.</p></div></div><ApplicantForm/></div>
    </div></section>
  </>;
}
