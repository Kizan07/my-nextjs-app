export default function ProfilePage() {
  const skills = [
    "Next.js",
    "React",
    "TypeScript",
    "Tailwind CSS",
    "Node.js",
    "Git & GitHub",
  ];

  const projects = [
    {
      title: "Portfolio Website",
      description: "Personal profile site built with Next.js and deployed on Vercel.",
      link: "https://github.com",
    },
    {
      title: "Task Tracker App",
      description: "Full-stack task manager with real-time updates and clean UI.",
      link: "https://github.com",
    },
  ];

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100 py-16 px-6">
      <div className="max-w-2xl mx-auto space-y-12">
        {/* Header / Bio Section */}
        <section className="space-y-4">
          <div className="w-20 h-20 rounded-full bg-gradient-to-tr from-blue-500 to-teal-400 flex items-center justify-center text-2xl font-bold text-slate-950">
            DP
          </div>
          <div>
            <h1 className="text-4xl font-bold tracking-tight">
              Dermont Pescones
            </h1>
            <p className="text-teal-400 font-medium mt-1">
            BSIT 2ND YEAR • Holy Cross of Davao College (Updated v2)
            </p>
          </div>
          <p className="text-lg text-slate-400">
            Information Technology student & aspiring web developer building fast, modern web applications.
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <a
              href="mailto:dermont.pescones@hcdc.edu.ph"
              className="px-4 py-2 bg-teal-600 hover:bg-teal-500 rounded-lg text-sm font-medium transition"
            >
              dermont.pescones@hcdc.edu.ph
            </a>
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 bg-slate-800 hover:bg-slate-700 rounded-lg text-sm font-medium transition"
            >
              GitHub
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 bg-blue-600 hover:bg-blue-500 rounded-lg text-sm font-medium transition"
            >
              LinkedIn
            </a>
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="text-xl font-semibold border-b border-slate-800 pb-2">
            Skills & Tools
          </h2>
          <div className="flex flex-wrap gap-2">
            {skills.map((skill) => (
              <span
                key={skill}
                className="px-3 py-1 bg-slate-900 border border-slate-800 rounded-full text-sm text-slate-300"
              >
                {skill}
              </span>
            ))}
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="text-xl font-semibold border-b border-slate-800 pb-2">
            Featured Projects
          </h2>
          <div className="grid gap-4 sm:grid-cols-2">
            {projects.map((project) => (
              <a
                key={project.title}
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="block p-5 bg-slate-900 border border-slate-800 hover:border-slate-600 rounded-xl transition space-y-2"
              >
                <h3 className="font-semibold text-lg text-white">
                  {project.title} ↗
                </h3>
                <p className="text-sm text-slate-400">{project.description}</p>
              </a>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}