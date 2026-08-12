// Projects section: portfolio cards for key frontend projects.
const Projects = ({ projects }) => {
  return (
    <section id="projects" className="mx-auto max-w-6xl px-4 py-12">
      <div className="mb-8">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-violet-300">
          Projects
        </p>
        <h2 className="mt-3 text-3xl font-black text-white md:text-4xl">
          Featured work
        </h2>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        {projects.map((project) => (
          <article
            key={project.title}
            className="overflow-hidden rounded-[28px] border border-white/10 bg-slate-900/80 p-6"
          >
            {project.image ? (
              <img
                src={project.image}
                alt={project.title}
                className="h-40 w-full rounded-2xl object-cover transition-transform duration-300 hover:scale-105"
              />
            ) : (
              <div className="flex h-40 items-center justify-center rounded-2xl bg-linear-to-br from-violet-500/20 to-slate-800 text-xl font-bold text-white">
                {project.title}
              </div>
            )}

            <h3 className="mt-5 text-xl font-bold text-white">
              {project.title}
            </h3>
            <p className="mt-3 text-sm leading-6 text-slate-300">
              {project.description}
            </p>

            <div className="mt-4 flex flex-wrap gap-2">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full bg-white/5 px-2.5 py-1 text-xs font-medium text-slate-200"
                >
                  {tech}
                </span>
              ))}
            </div>

            <div className="mt-6 flex gap-3">
              <a
                href={project.demo}
                className="rounded-full border border-white/10 px-3 py-2 text-sm text-slate-200 hover:border-violet-400 hover:text-violet-300"
              >
                Live Demo
              </a>
              <a
                href={project.github}
                className="rounded-full bg-violet-500 px-3 py-2 text-sm font-semibold text-white hover:bg-violet-400"
              >
                GitHub
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};

export default Projects;
