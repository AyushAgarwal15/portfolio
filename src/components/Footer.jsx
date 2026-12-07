const icons = {
  email: "M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z",
  phone:
    "M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z",
  linkedin:
    "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452z",
  github:
    "M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12",
  x: "M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z",
};

// Each icon sits on a tile in the brand's own colour.
const links = [
  { label: "Email", href: "mailto:ayushagarwal8126@gmail.com", bg: "#EA4335", icon: "email" },
  { label: "Phone", href: "tel:+918126749140", bg: "#34A853", icon: "phone" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/ayushagarwal15/", bg: "#0A66C2", icon: "linkedin", external: true },
  { label: "GitHub", href: "https://github.com/AyushAgarwal15", bg: "#181717", icon: "github", external: true },
  { label: "X", href: "https://x.com/Ayush_Agg15?t=d5m1lTalQ3vncaHMvaDpgA&s=09", bg: "#000000", icon: "x", external: true },
  { label: "Peerlist", href: "https://peerlist.io/ayushagarwal15", bg: "#00AA45", icon: null, external: true },
];

function Footer() {
  return (
    <footer className="bg-primary flex flex-col md:flex-row items-center justify-center md:justify-around py-4 gap-4 flex-wrap border-t border-[#915EFF]/20">
      <p className="text-base text-secondary text-center">
        &copy; {new Date().getFullYear()} Ayush Agarwal. All rights reserved.
      </p>
      <div className="flex items-center gap-4 px-4 md:px-0">
        {links.map(({ label, href, bg, icon, external }) => (
          <a
            key={label}
            href={href}
            aria-label={label}
            title={label}
            {...(external && { target: "_blank", rel: "noopener noreferrer" })}
            style={{ backgroundColor: bg }}
            className="w-11 h-11 rounded-full flex items-center justify-center ring-1 ring-white/20 transition-opacity hover:opacity-85"
          >
            {icon ? (
              <svg viewBox="0 0 24 24" className="w-6 h-6 fill-white" aria-hidden="true">
                <path d={icons[icon]} />
              </svg>
            ) : (
              <span className="text-white font-black text-[22px] leading-none">P</span>
            )}
          </a>
        ))}
      </div>
    </footer>
  );
}

export default Footer;
