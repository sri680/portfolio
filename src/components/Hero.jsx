import SocialLinks from "./SocialLinks";

// Hero section: first impression with introduction, CTA buttons, and quick stats.
const Hero = ({ profile, stats, socialLinks }) => {
  return (
    <section id="home" className="mx-auto max-w-6xl px-4 pb-12 pt-8 md:pt-14">
      <div className="grid items-center gap-10 rounded-4xl border border-white/10 bg-white/5 p-6 shadow-2xl shadow-slate-950/30 backdrop-blur-sm md:grid-cols-2 md:p-10">
        <div>
          <span className="inline-flex rounded-full border border-violet-400/40 bg-violet-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-violet-300">
            Available for opportunities
          </span>

          <h1 className="mt-6 text-4xl font-black tracking-tight text-white md:text-6xl">
            Hi, I&apos;m <span className="text-violet-400">{profile.name}</span>
          </h1>

          <p className="mt-4 text-lg font-medium text-violet-300 md:text-xl">
            {profile.role}
          </p>

          <p className="mt-5 max-w-xl text-base leading-7 text-slate-300 md:text-lg">
            {profile.summary}
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href="#projects"
              className="rounded-full bg-violet-500 px-5 py-3 text-sm font-semibold text-white transition hover:bg-violet-400"
            >
              View Projects
            </a>
            <a
              href="#contact"
              className="rounded-full border border-white/15 px-5 py-3 text-sm font-semibold text-slate-100 transition hover:border-violet-400 hover:text-violet-300"
            >
              Contact Me
            </a>
          </div>

          <div className="mt-8">
            <p className="mb-3 text-sm font-medium uppercase tracking-[0.18em] text-slate-400">
              Follow me
            </p>
            <SocialLinks links={socialLinks} />
          </div>
        </div>

        <div className="relative">
          <div className="absolute -left-8 top-4 h-20 w-20 rounded-full bg-violet-500/30 blur-3xl" />
          <div className="absolute -right-6 bottom-6 h-24 w-24 rounded-full bg-fuchsia-500/20 blur-3xl" />

          <div className="relative rounded-[28px] border border-white/10 bg-slate-900/80 p-6 shadow-xl shadow-slate-950/60">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-400">Profile</p>
                <p className="mt-2 text-2xl font-bold text-white">
                  {profile.name}
                </p>
              </div>
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-linear-to-br from-violet-500 to-fuchsia-500 text-xl font-black text-white">
                {profile.name.charAt(0)}
              </div>
            </div>

            <div className="mt-7 grid gap-4 sm:grid-cols-3">
              {stats.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-2xl border border-white/10 bg-white/5 p-4 text-center"
                >
                  <p className="text-2xl font-bold text-white">{stat.value}</p>
                  <p className="mt-1 text-xs uppercase tracking-[0.14em] text-slate-400">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-6 rounded-2xl border border-violet-400/20 bg-violet-500/10 p-4 text-sm leading-7 text-slate-200">
              <p className="font-semibold text-violet-300">Current focus</p>
              <p className="mt-2">
                React, UI design, and building scalable, responsive frontend
                experiences.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
