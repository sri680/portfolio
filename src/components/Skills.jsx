// Skills section: displays core skills in a structured, easy-to-edit format.
const Skills = ({ skills }) => {
  return (
    <section id="skills" className="mx-auto max-w-6xl px-4 py-12">
      <div className="mb-8">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-violet-300">
          Skills
        </p>
        <h2 className="mt-3 text-3xl font-black text-white md:text-4xl">
          Tools and strengths I work with
        </h2>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        {skills.map((group) => (
          <div
            key={group.title}
            className="rounded-[28px] border border-white/10 bg-slate-900/80 p-6"
          >
            <h3 className="text-xl font-bold text-white">{group.title}</h3>
            <div className="mt-5 flex flex-wrap gap-2">
              {group.items.map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-violet-500/30 bg-violet-500/10 px-3 py-2 text-sm font-medium text-violet-200"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Skills;
