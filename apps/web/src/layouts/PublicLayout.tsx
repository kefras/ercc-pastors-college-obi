import { Suspense } from "react";
import { Link, Outlet } from "react-router-dom";
import { PublicHeader } from "../components/navigation/PublicHeader";
import { PublicFooter } from "../components/navigation/PublicFooter";

/** Shared shell for all separately routed public pages. */
export function PublicLayout() {
  return <div className="text-charcoal"><a className="skip-link" href="#main-content">Skip to main content</a><PublicHeader/><main id="main-content"><Suspense fallback={<p className="p-20 text-center">Loading page…</p>}><Outlet/></Suspense></main><Link to="/admissions/apply" className="floating-apply">Apply Now</Link><PublicFooter/></div>;
}
