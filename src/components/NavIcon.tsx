/** Small line icons for the header's Services and Technologies menus. */
const PATHS: Record<string, string> = {
  health: "M4 4h16v16H4zM12 8v8M8 12h8",
  rcm: "M20 12a8 8 0 1 1-2.3-5.7M20 4v4h-4M12 8v8M14.5 9.5h-3.25a1.75 1.75 0 0 0 0 3.5h1.5a1.75 1.75 0 0 1 0 3.5H9.5",
  deploy: "M12 3l9 5-9 5-9-5 9-5zM3 13l9 5 9-5M3 17.5l9 5 9-5",
  cloud: "M7 18h10.5a4.5 4.5 0 0 0 .5-8.97A6 6 0 0 0 6.2 10.1 4 4 0 0 0 7 18z",
  api: "M8 6l-5 6 5 6M16 6l5 6-5 6M14 4l-4 16",
  ai: "M12 3l1.8 4.7L18.5 9.5l-4.7 1.8L12 16l-1.8-4.7L5.5 9.5l4.7-1.8L12 3zM18.5 15l.9 2.1 2.1.9-2.1.9-.9 2.1-.9-2.1-2.1-.9 2.1-.9.9-2.1z",
  uiux: "M3 5h18v14H3zM3 9h18M7 13h4M7 16h7",
  branding: "M12 3a9 9 0 1 0 0 18c1.1 0 1.5-.8 1.5-1.6 0-1.2-1-1.4-1-2.4 0-.9.7-1.5 1.6-1.5H16a5 5 0 0 0 5-5c0-4.1-4-7.5-9-7.5zM7.5 11.5h.01M10 7.5h.01M15 7.5h.01",
  support: "M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.4 2.4-2.6-.4-.4-2.6 2.4-2.4z",
  code: "M8 6l-5 6 5 6M16 6l5 6-5 6",
  mobile: "M7 2h10v20H7zM11 18h2",
  web: "M3 4h18v16H3zM3 8h18M6 6h.01M8.5 6h.01",
  cred: "M4 5h16v14H4zM8 10a2 2 0 1 0 4 0 2 2 0 1 0-4 0M6.5 16c.5-1.6 1.8-2.5 3.5-2.5s3 .9 3.5 2.5M15 9h3M15 12h3",
  frontend: "M3 4h18v12H3zM8 20h8M12 16v4",
  backend: "M4 4h16v6H4zM4 14h16v6H4zM8 7h.01M8 17h.01",
  database: "M12 3c4.4 0 8 1.3 8 3s-3.6 3-8 3-8-1.3-8-3 3.6-3 8-3zM4 6v12c0 1.7 3.6 3 8 3s8-1.3 8-3V6M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3",
};

export function NavIcon({ name, className = "" }: { name: string; className?: string }) {
  return (
    <svg
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={`flex-none ${className}`}
    >
      <path d={PATHS[name]} />
    </svg>
  );
}
