import Link from "next/link";
import { notFound } from "next/navigation";
import { initialCourses, student, MAX_SEATS } from "../../data";

// Pre-render every offered course so the dynamic route has no runtime params
// to resolve during the production build.
export function generateStaticParams() {
  return initialCourses.map((course) => ({
    code: course.code.replace(" ", "-"),
  }));
}

// Unknown course codes are handled by notFound() below.
// Do not set dynamicParams here: cacheComponents is enabled in next.config.ts.

export default async function CourseDetailPage({
  params,
}: {
  params: Promise<{ code: string }>;
}) {
  const { code } = await params;
  const course = initialCourses.find((c) => c.code.replace(" ", "-") === code);
  if (!course) notFound();

  const missing = course.prereq.find((p) => !student.completed.includes(p));
  const eligible = missing === undefined;
  const full = course.enrolled >= MAX_SEATS;
  const left = MAX_SEATS - course.enrolled;

  return (
    <>
      <Link href="/registration/courses" className="rg-back">Back to all courses</Link>

      <article className="rg-detail">
        <header className="rg-detail-head">
          <span className="rg-code rg-code-big">{course.code}</span>
          <h1 className="rg-h1 rg-h1-sm">{course.name}</h1>
          <div className={`rg-eligible ${eligible ? "is-yes" : "is-no"}`}>
            {eligible ? "Eligible" : `Not eligible: missing ${missing}`}
          </div>
        </header>

        <dl className="rg-facts">
          <div>
            <dt>Credits</dt>
            <dd>{course.credits}</dd>
          </div>
          <div>
            <dt>Prerequisite</dt>
            <dd>{course.prereq.length ? course.prereq.join(", ") : <span className="rg-none">None</span>}</dd>
          </div>
          <div>
            <dt>Seats taken</dt>
            <dd>{course.enrolled} / {MAX_SEATS}</dd>
          </div>
          <div>
            <dt>Status</dt>
            <dd>{full ? <span className="rg-tag rg-tag-full">FULL</span> : `${left} seats left`}</dd>
          </div>
        </dl>

        <div className={`rg-meter rg-meter-lg${full ? " is-full" : left <= 5 ? " is-low" : ""}`}>
          <span style={{ width: `${(course.enrolled / MAX_SEATS) * 100}%` }} />
        </div>

        <Link href="/registration/register" className="rg-btn rg-btn-primary">
          Go to registration
        </Link>
      </article>
    </>
  );
}
