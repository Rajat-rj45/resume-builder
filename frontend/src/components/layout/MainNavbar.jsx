"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function MainNavbar() {
  const pathname = usePathname();
  const sectionPrefix = pathname === "/" ? "" : "/";
  const sectionHref = (sectionId) => `${sectionPrefix}#${sectionId}`;

  return (
    <header className="landing-nav">
      <Link href="/" className="brand-mark">
        <span>CV</span>Forge
      </Link>

      <nav className="landing-nav-links" aria-label="Primary navigation">
        <Link href={sectionHref("features")}>Features</Link>
        <Link href={sectionHref("templates")}>Templates</Link>
        <Link href={sectionHref("workflow")}>Workflow</Link>
        <Link href="/dashboard">Dashboard</Link>
      </nav>

      <div className="landing-nav-actions">
        <Link href="/login" className="landing-nav-textlink">
          Sign In
        </Link>
        <Link href="/signup" className="button landing-nav-cta">
          Build My Resume
        </Link>
      </div>
    </header>
  );
}
