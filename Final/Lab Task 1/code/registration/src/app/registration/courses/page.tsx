import Link from "next/link";
import { initialCourses, MAX_SEATS } from "../data";

export default function CoursesPage() {
  return (
    <>
      <h1 className="rg-h1 rg-h1-sm">Offered courses</h1>
      <p className="rg-lead">
        {initialCourses.length} courses this semester. Select a code to see the full detail.
      </p>

      <div className="rg-table-wrap">
        <table className="rg-table">
          <thead>
            <tr>
              <th>Code</th>
              <th>Course</th>
              <th>Credits</th>
              <th>Prerequisite</th>
              <th>Seats</th>
            </tr>
          </thead>
          <tbody>
            {initialCourses.map((c) => {
              const full = c.enrolled >= MAX_SEATS;
              const left = MAX_SEATS - c.enrolled;
              return (
                <tr key={c.code}>
                  <td>
                    <Link
                      href={`/registration/courses/${c.code.replace(" ", "-")}`}
                      className="rg-code"
                    >
                      {c.code}
                    </Link>
                  </td>
                  <td className="rg-td-name">{c.name}</td>
                  <td>{c.credits}</td>
                  <td>{c.prereq.length ? c.prereq.join(", ") : <span className="rg-none">None</span>}</td>
                  <td>
                    <div className="rg-seat-cell">
                      <div className={`rg-meter${full ? " is-full" : left <= 5 ? " is-low" : ""}`}>
                        <span style={{ width: `${(c.enrolled / MAX_SEATS) * 100}%` }} />
                      </div>
                      <span className="rg-seat-num">{c.enrolled} / {MAX_SEATS}</span>
                      {full ? (
                        <span className="rg-tag rg-tag-full">FULL</span>
                      ) : (
                        <span className="rg-tag">{left} seats left</span>
                      )}
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </>
  );
}
