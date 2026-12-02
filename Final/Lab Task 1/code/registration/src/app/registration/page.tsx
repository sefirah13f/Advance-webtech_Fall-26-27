import Link from "next/link";
import { student, MAX_CREDITS, MAX_SEATS } from "./data";

const rules = [
  { title: "No duplicate", text: "A course you already registered can't be added twice." },
  { title: "Prerequisite", text: "Every prerequisite must be in your completed courses." },
  { title: "Seat limit", text: `A course closes at ${MAX_SEATS} students.` },
  { title: "Credit limit", text: `Your registered credits can't pass ${MAX_CREDITS}.` },
];

export default function HomePage() {
  return (
    <>
      <section className="rg-hero">
        <div>
          <p className="rg-hello">Welcome back, {student.name}</p>
          <h1 className="rg-h1">Build your semester within {MAX_CREDITS} credits.</h1>
          <p className="rg-lead">
            Pick from this semester&apos;s offered courses. Each one is checked against four rules
            before it lands on your schedule.
          </p>
          <Link href="/registration/register" className="rg-btn rg-btn-primary rg-btn-lg">
            Start registration
          </Link>
        </div>

        <aside className="rg-id" aria-label="Student information">
          <div className="rg-id-top">
            <span className="rg-avatar">{student.name.charAt(0)}</span>
            <div>
              <div className="rg-id-name">{student.name}</div>
              <div className="rg-id-num">ID {student.id}</div>
            </div>
          </div>
          <div className="rg-id-label">Completed courses</div>
          <ul className="rg-chips">
            {student.completed.map((c) => (
              <li key={c} className="rg-chip">{c}</li>
            ))}
          </ul>
        </aside>
      </section>

      <section className="rg-section">
        <h2 className="rg-h2">The four checks, in order</h2>
        <p className="rg-sub">If one fails, the course isn&apos;t added and you see why.</p>
        <ol className="rg-rules">
          {rules.map((r, i) => (
            <li key={r.title} className="rg-rule">
              <span className="rg-rule-n">{i + 1}</span>
              <h3>{r.title}</h3>
              <p>{r.text}</p>
            </li>
          ))}
        </ol>
      </section>
    </>
  );
}
