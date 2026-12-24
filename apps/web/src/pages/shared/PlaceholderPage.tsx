import { Construction } from "lucide-react";
export function PlaceholderPage({ title }: { title: string }) {
  return <section className="mx-auto min-h-[55vh] max-w-5xl px-5 py-20">
    <div className="flex size-12 items-center justify-center rounded-full bg-slate-100 text-royal"><Construction size={22}/></div>
    <h1 className="mt-6 font-display text-3xl font-semibold text-navy">{title}</h1>
    <p className="mt-4 max-w-2xl leading-7 text-slate-600">This section is part of the approved platform architecture. Its production content and workflow will be implemented in a later phase using verified institutional information. No application submission or account action is active here yet.</p>
  </section>;
}