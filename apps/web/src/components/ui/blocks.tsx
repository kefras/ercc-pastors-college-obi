/** Small reusable building blocks shared by public pages. */
import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { programmes } from "../../content/site";

const tones = { gold: "bg-gold text-navy", red: "bg-flame text-white", green: "bg-royal text-white" };
export const Cta = ({ to, tone = "gold", children }: { to: string; tone?: keyof typeof tones; children: ReactNode }) => <Link to={to} className={`${tones[tone]} inline-flex items-center justify-center rounded px-6 py-3 font-bold uppercase shadow transition hover:-translate-y-0.5`}>{children}</Link>;
export const Section = ({ title, className = "", children }: { title?: string; className?: string; children: ReactNode }) => <section className={className}><div className="mx-auto max-w-6xl px-5 py-14">{title && <h2 className="mb-8 text-center text-3xl">{title}</h2>}{children}</div></section>;
export const Banner = ({ title, children }: { title: string; children?: ReactNode }) => <div className="inner-banner"><div className="inner-banner-overlay"><div className="site-container"><h1>{title}</h1>{children}</div></div></div>;
export const ProgrammeCards = () => <div className="programme-grid">{programmes.map((p) => <article className="programme-card" key={p.slug}><span className="programme-icon" aria-hidden>{p.icon}</span><span className="card-kicker">PROPOSED PROGRAMME</span><h3>{p.name}</h3><p>{p.text}</p><Link to={`/programmes/${p.slug}`}>Find out more →</Link><small className="provisional">Awaiting official confirmation</small></article>)}</div>;
