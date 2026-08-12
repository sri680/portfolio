import SocialLinks from "./SocialLinks";

// Contact section: simple call-to-action and direct contact options.
const Contact = ({ profile, socialLinks }) => {
  return (
    <section id="contact" className="mx-auto max-w-6xl px-4 py-12">
      <div className="rounded-4xl border border-violet-400/20 bg-linear-to-br from-violet-500/10 via-slate-900 to-slate-900 p-8 md:p-10">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-violet-300">
          Contact
        </p>
        <h2 className="mt-3 text-3xl font-black text-white md:text-4xl">
          Let&apos;s build something great together
        </h2>

        <div className="mt-8 grid gap-6 md:grid-cols-2">
          <div className="space-y-4 text-slate-300">
            <p>
              Email:{" "}
              <a
                href={`mailto:${profile.email}`}
                className="text-violet-300 hover:text-violet-200"
              >
                {profile.email}
              </a>
            </p>
            <p>
              Phone:{" "}
              <a
                href={`tel:${profile.phone}`}
                className="text-violet-300 hover:text-violet-200"
              >
                {profile.phone}
              </a>
            </p>
            <p>Location: {profile.location}</p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
            <p className="mb-4 text-sm uppercase tracking-[0.18em] text-slate-400">
              Connect
            </p>
            <SocialLinks links={socialLinks} />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
