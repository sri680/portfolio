import { useState } from "react";
import { XMarkIcon } from "@heroicons/react/24/solid";
const Resume = ({ resumes = [] }) => {
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState(null);
  const resumeList = resumes.length > 0 ? resumes : [];

  return (
    <section id="resume" className="mx-auto max-w-6xl px-4 py-12">
      <div className="mb-8">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-violet-300">
          Resume
        </p>
        <h2 className="mt-3 text-3xl font-black text-white md:text-4xl">
          Download my resume
        </h2>
      </div>

      <div className="rounded-[28px] border border-white/10 bg-slate-900/80 p-6 md:p-8">
        <div className="mt-0 grid gap-4 md:grid-cols-2">
          {resumeList.length > 0 ? (
            resumeList.map((resume) => (
              <button
                key={resume.id || resume.name}
                onClick={(e) => {
                  e.preventDefault();
                  setSelected(resume);
                  setOpen(true);
                }}
                className="group flex min-w-0 items-center justify-between rounded-2xl border border-white/10 bg-white/5 p-4 transition hover:border-violet-400/60 hover:bg-violet-500/10"
              >
                <div className="min-w-0 text-left">
                  <p className="truncate text-base font-semibold text-white">
                    {resume.name}
                  </p>
                  <p className="mt-1 text-xs uppercase tracking-[0.16em] text-slate-400">
                    {resume.size || "PDF"}
                  </p>
                </div>

                <span className="ml-3 rounded-full border border-violet-400/40 bg-violet-500/10 px-3 py-1 text-xs font-medium text-violet-200 cursor-pointer hover:bg-violet-400">
                  View
                </span>
              </button>
            ))
          ) : (
            <div className="rounded-2xl border border-dashed border-white/15 bg-slate-950/40 p-6 text-slate-300 md:col-span-2">
              No resume is available right now.
            </div>
          )}
        </div>
      </div>
      {open && selected && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="fixed inset-0 bg-black/60"
            onClick={() => setOpen(false)}
          ></div>

          <div className="relative z-50 w-full max-w-5xl bg-slate-900 rounded-xl overflow-hidden shadow-lg">
            <div className="flex items-center justify-between p-3 border-b border-white/10">
              <h3 className="text-sm font-semibold text-white">
                {selected.name}
              </h3>
              <div className="flex items-center gap-2">
                <a
                  href={selected.url}
                  download={selected.name}
                  className="inline-flex items-center rounded bg-violet-500 px-3 py-1 text-sm text-white cursor-pointer"
                >
                  Download
                </a>
                <button
                  onClick={() => setOpen(false)}
                  className="text-slate-300 cursor-pointer hover:text-white px-3"
                >
                  <XMarkIcon className="h-6 w-6" />
                </button>
              </div>
            </div>

            <div className="h-[80vh] bg-white">
              <iframe
                src={selected.url}
                title={selected.name}
                className="w-full h-full"
              ></iframe>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Resume;
