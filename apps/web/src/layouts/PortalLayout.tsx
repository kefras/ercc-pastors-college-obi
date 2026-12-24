import { Outlet, Link } from "react-router-dom";
export function PortalLayout() {
  return <main className="min-h-screen bg-slate-50">
    <header className="border-b border-slate-200 bg-white px-5 py-4">
      <Link to="/" className="font-semibold text-navy">ERCC Pastor's College <span className="text-slate-500">/ Student Portal</span></Link>
    </header>
    <div className="mx-auto max-w-5xl px-5 py-12"><Outlet /></div>
  </main>;
}