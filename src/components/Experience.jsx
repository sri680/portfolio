// Experience section: timeline of learning and internships for fresher profile.
const Experience = ({ experience }) => {
  return (
    <section id="experience" className="mx-auto max-w-6xl px-4 py-12">
      <div className="mb-8">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-violet-300">
          Experience
        </p>
        <h2 className="mt-3 text-3xl font-black text-white md:text-4xl">
          Learning and growth
        </h2>
      </div>

      <div className="space-y-6">
        {experience.map((item) => (
          <div
            key={item.title}
            className="rounded-[26px] border border-white/10 bg-slate-900/80 p-6"
          >
            <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
              <div>
                <h3 className="text-xl font-bold text-white">{item.title}</h3>
                <p className="mt-1 text-violet-300">{item.company}</p>
              </div>
              <span className="rounded-full border border-violet-400/30 bg-violet-500/10 px-3 py-1 text-sm text-violet-200">
                {item.period}
              </span>
            </div>

            <p className="mt-4 text-slate-300">{item.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Experience;
