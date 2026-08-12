// About section: explains the developer profile, strengths, and value proposition.

const About = ({ profile }) => {
  return (
    <section id="about" className="mx-auto max-w-6xl px-4 py-12">
      <div className="flex items-center justify-between gap-4 pb-6">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-violet-300">
            About me
          </p>
          <h2 className="mt-3 text-3xl font-black text-white md:text-4xl">
            Creative and Motivated Developer
          </h2>
        </div>
      </div>

      <div className="grid gap-8 md:grid-cols-[1.1fr_1.4fr]">
        <div className="rounded-[28px] border border-white/10 bg-slate-900/80 p-8">
          <div className="relative aspect-square w-full overflow-hidden rounded-full bg-white/5">
            {profile.image ? (
              <img src={profile.image} alt="Profile" className="h-full w-full rounded-3xl object-cover bg-violet-300" />
            ) : ( 
              <span className="text-5xl"> {profile.name.charAt(0)} </span>
            )}
          </div>
          <div className="mt-6 space-y-4 text-slate-300">
            <p>{profile.summary}</p>
            <p>
              I enjoy creating applications that are visually appealing, easy to
              navigate, and useful for real users.
            </p>
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
            <p className="text-sm uppercase tracking-[0.18em] text-slate-400">
              Role
            </p>
            <p className="mt-3 text-xl font-bold text-white">
              Frontend Developer,<br/>
              MERN Stack Developer
            </p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
            <p className="text-sm uppercase tracking-[0.18em] text-slate-400">
              Location
            </p>
            <p className="mt-3 text-xl font-bold text-white">
              {profile.location}
            </p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
            <p className="text-sm uppercase tracking-[0.18em] text-slate-400">
              Education
            </p>
              <ol className="mt-3 text-xl font-bold text-white">
                <li>MCA at MIIT(2024-2026),</li>
                <li>CGPA:8.3...</li>
                <br/>
                <li>Bsc.Computer Science at LNGC(2021-2024),</li>
                <li>CGPA:7.2...</li>
              </ol>
            
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
            <p className="text-sm uppercase tracking-[0.18em] text-slate-400">
              Focus
            </p>
            <p className="mt-3 text-xl font-bold text-white">
              <ul>
                <li>Responsive UI</li><br/>
                <li>API Integration</li><br/>
                <li>Performance Optimization</li>
              </ul>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
