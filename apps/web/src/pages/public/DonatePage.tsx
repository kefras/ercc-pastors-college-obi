import { useEffect } from "react";
import { Link } from "react-router-dom";
import { HeartHandshake, ShieldAlert, Landmark, HandHeart } from "lucide-react";
import { Banner } from "../../components/ui/blocks";

/** Donation information page. Replace sample banking placeholders only after written verification by the College. */
export default function DonatePage() {
  useEffect(() => { document.title = "Support the College | ERCC Pastors' College, Obi"; }, []);
  return <>
    <Banner title="Support the College"><p className="inner-banner-copy">Partner with theological education, student development and the preparation of faithful Christian leaders.</p><div className="breadcrumbs"><Link to="/">Home</Link><span>/</span><span>Donate</span></div></Banner>
    <section className="section inner-page"><div className="site-container donation-layout">
      <div className="donation-intro"><span className="eyebrow">PARTNER WITH THE WORK</span><h2>Your generosity can help <em>shape tomorrow's leaders.</em></h2><p className="inner-copy">Support from individuals, churches, alumni and friends can help strengthen theological education and the College community in Obi, Nasarawa State.</p><div className="donation-purpose-grid"><article><BookOpenIcon/><h3>Learning resources</h3><p>Support books, library resources and teaching materials.</p></article><article><HandHeart/><h3>Student assistance</h3><p>Help provide support for students who need assistance.</p></article><article><HeartHandshake/><h3>College development</h3><p>Contribute towards facilities and institutional development.</p></article></div></div>
      <aside className="donation-account"><div className="donation-account-head"><Landmark/><div><span>COLLEGE GIVING DETAILS</span><h2>Bank transfer</h2></div></div>
        <div className="sample-warning"><ShieldAlert/><div><strong>SAMPLE DETAILS — NOT FOR PAYMENT</strong><p>These are placeholders for design preview only. Do not transfer money using this information.</p></div></div>
        <dl className="account-details"><div><dt>Account name</dt><dd>ERCC Pastors' College, Obi (SAMPLE)</dd></div><div><dt>Bank</dt><dd>To be confirmed by the College</dd></div><div><dt>Account number</dt><dd>0000000000 — PLACEHOLDER</dd></div><div><dt>Giving reference</dt><dd>DONATION / SUPPORT</dd></div></dl>
        <p className="account-note">The College's official bank name, account name and account number must be inserted and independently verified by the school administration before this page is published or used to solicit donations.</p>
        <Link className="button button-gold donation-contact" to="/request-information">Ask about supporting the College</Link>
      </aside>
    </div></section>
    <section className="donation-bottom"><div className="site-container"><h2>Thank you for standing with the College.</h2><p>Every gift should be handled transparently and through officially approved channels.</p><Link to="/contact" className="button button-blue">Contact the College</Link></div></section>
  </>;
}

function BookOpenIcon() { return <span className="donation-purpose-icon">✦</span>; }
