import { resourceSections } from "@/data/resources";

export default function ResourcesPage() {
  return (
    <div className="space-y-6">
      <section className="card p-6">
        <h1 className="text-4xl font-black text-academy-navy">Resource Center</h1>
        <p className="mt-2 text-slate-700">Public educational links for aviation, English, and pronunciation practice.</p>
      </section>
      {resourceSections.map((section) => (
        <section key={section.title} className="card p-5">
          <h2 className="text-2xl font-black text-academy-navy">{section.title}</h2>
          <div className="mt-4 grid gap-3 md:grid-cols-2">
            {section.links.map((link) => (
              <a key={link.title} href={link.href} target="_blank" rel="noreferrer" className="focus-ring rounded-lg border border-slate-200 bg-white p-4 hover:border-academy-red">
                <p className="font-black text-academy-navy">{link.title}</p>
                <p className="mt-2 text-sm text-slate-600">{link.description}</p>
              </a>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}

