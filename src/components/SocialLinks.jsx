import {
  EnvelopeIcon,
  ArrowTopRightOnSquareIcon,
} from "@heroicons/react/24/outline";

// SocialLinks component: reusable icon-based social and contact links.
const SocialLinks = ({ links = [], className = "" }) => {
  const renderIcon = (iconName) => {
    switch (iconName) {
      case "github":
        return (
          <svg
            viewBox="0 0 24 24"
            fill="currentColor"
            className="h-5 w-5"
            aria-hidden="true"
          >
            <path d="M12 2C6.48 2 2 6.59 2 12.25c0 4.53 2.87 8.37 6.84 9.73.5.1.68-.22.68-.48v-1.7c-2.78.61-3.37-1.34-3.37-1.34-.46-1.17-1.12-1.48-1.12-1.48-.92-.63.07-.62.07-.62 1.02.07 1.56 1.05 1.56 1.05.9 1.56 2.37 1.11 2.95.85.09-.67.35-1.11.64-1.37-2.22-.25-4.56-1.12-4.56-4.98 0-1.1.39-2 1.03-2.7-.1-.25-.45-1.28.1-2.66 0 0 .86-.28 2.82 1.06A9.75 9.75 0 0 1 12 6.8c.87 0 1.75.12 2.57.35 1.96-1.34 2.81-1.06 2.81-1.06.55 1.38.21 2.41.1 2.66.64.7 1.03 1.6 1.03 2.7 0 3.88-2.35 4.72-4.59 4.97.36.31.67.92.67 1.86v2.76c0 .26.18.59.69.49A10.23 10.23 0 0 0 22 12.25C22 6.59 17.52 2 12 2Z" />
          </svg>
        );
      case "linkedin":
        return (
          <svg
            viewBox="0 0 24 24"
            fill="currentColor"
            className="h-5 w-5"
            aria-hidden="true"
          >
            <path d="M6.94 8.5A1.56 1.56 0 1 1 6.94 5.4a1.56 1.56 0 0 1 0 3.1ZM5.5 9.8h2.9V18H5.5V9.8Zm5.1 0h2.77v1.12h.04c.39-.73 1.34-1.5 2.76-1.5 2.95 0 3.49 1.94 3.49 4.46V18h-2.9v-16c0-1.15-.02-2.63-1.6-2.63-1.6 0-1.85 1.25-1.85 2.54V18h-2.9V9.8Z" />
          </svg>
        );
      case "instagram":
        return (
          <svg
            viewBox="0 0 24 24"
            fill="currentColor"
            className="h-5 w-5"
            aria-hidden="true"
          >
            <path d="M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5Zm0 2a3 3 0 0 0-3 3v10a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V7a3 3 0 0 0-3-3H7Zm5 3.5A4.5 4.5 0 1 1 7.5 12 4.5 4.5 0 0 1 12 7.5Zm0 2A2.5 2.5 0 1 0 14.5 12 2.5 2.5 0 0 0 12 9.5Zm5.25-3.25a1.25 1.25 0 1 1-1.25 1.25 1.25 1.25 0 0 1 1.25-1.25Z" />
          </svg>
        );
      case "email":
        return <EnvelopeIcon className="h-5 w-5" aria-hidden="true" />;
      default:
        return (
          <ArrowTopRightOnSquareIcon className="h-5 w-5" aria-hidden="true" />
        );
    }
  };

  return (
    <div className={`flex flex-wrap items-center gap-3 ${className}`}>
      {links.map((link) => (
        <a
          key={link.label}
          href={link.url}
          target="_blank"
          rel="noreferrer"
          aria-label={link.label}
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/5 text-slate-200 transition hover:-translate-y-0.5 hover:border-violet-400 hover:text-violet-300"
        >
          {renderIcon(link.icon)}
        </a>
      ))}
    </div>
  );
};

export default SocialLinks;
