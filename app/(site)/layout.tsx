import Link from "next/link";
import { Logo } from "../../components/layout/Logo";

const navigation = [
  { label: "Home", href: "/" },
  { label: "Curriculum", href: "/curriculum" },
  { label: "Members", href: "/members" },
  { label: "Mentors", href: "/mentors" },
  { label: "Mentees", href: "/mentees" },
  { label: "Map", href: "/map" },
];

const footerContactLinks = [
  { label: "Contact Page", href: "/contact", external: false },
  { label: "Email", href: "mailto:pfinance.initiative@gmail.com", external: false },
  { label: "GitHub", href: "https://github.com/fullstackatbrown/project-pfi", external: true },
];

export default function SiteLayout({ children }: LayoutProps<"/">) {
  return (
    <div className="site-shell">
      <header className="site-header">
        <Logo />
        <nav className="main-navigation" aria-label="Main navigation">
          {navigation.map(({ label, href }) => (
            <Link key={href} href={href}>{label}</Link>
          ))}
        </nav>
      </header>
      {children}
      <footer className="site-footer">
              <div className="site-footer__brand">
                <Logo className="site-footer__logo" />
                <span className="site-footer__tagline">
                  People · Learning · Community
                </span>
              </div>

              <nav className="site-footer__nav" aria-label="Contact paths">
                {footerContactLinks.map(({ label, href, external }) =>
                  external ? (
                    <a
                      key={href}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {label}
                    </a>
                  ) : (
                    <Link key={href} href={href}>
                      {label}
                    </Link>
                  )
                )}
              </nav>
            </footer>
    </div>
  );
}
