import Link from "next/link";
import { Bricolage_Grotesque, Figtree } from "next/font/google";
import "./registration.css";

const display = Bricolage_Grotesque({ subsets: ["latin"], variable: "--font-display" });
const body = Figtree({ subsets: ["latin"], variable: "--font-body" });

export default function RegistrationLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className={`rg ${display.variable} ${body.variable}`}>
      <header className="rg-nav">
        <div className="rg-nav-in">
          <Link href="/registration" className="rg-brand">
            <span className="rg-mark">A</span>
            AIUB Registration
          </Link>
          <nav className="rg-links" aria-label="Registration pages">
            <Link href="/registration">Home</Link>
            <Link href="/registration/courses">Courses</Link>
            <Link href="/registration/courses/CSC-2106">Course detail</Link>
            <Link href="/registration/register" className="rg-links-cta">Register</Link>
          </nav>
        </div>
      </header>
      <main className="rg-main">{children}</main>
    </div>
  );
}
