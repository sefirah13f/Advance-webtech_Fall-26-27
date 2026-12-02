"use client";

import { useState } from "react";
import { student, initialCourses, MAX_CREDITS, MAX_SEATS, type Course } from "../data";

type Message = { type: "success" | "error"; text: string } | null;

/* ---------- Components ---------- */

type CourseRowProps = {
  course: Course;
  onTake: (code: string) => void;
};

function CourseRow({ course, onTake }: CourseRowProps) {
  const full = course.enrolled >= MAX_SEATS;
  const left = MAX_SEATS - course.enrolled;
  return (
    <li className="rg-crow">
      <div className="rg-crow-main">
        <div className="rg-crow-title">
          <span className="rg-code">{course.code}</span>
          <span className="rg-crow-name">{course.name}</span>
        </div>
        <div className="rg-crow-meta">
          <span>{course.credits} cr</span>
          <span>Prereq: {course.prereq.length ? course.prereq.join(", ") : <span className="rg-none">None</span>}</span>
        </div>
        <div className="rg-seat-cell">
          <div className={`rg-meter${full ? " is-full" : left <= 5 ? " is-low" : ""}`}>
            <span style={{ width: `${(course.enrolled / MAX_SEATS) * 100}%` }} />
          </div>
          <span className="rg-seat-num">{course.enrolled} / {MAX_SEATS}</span>
          {full ? (
            <span className="rg-tag rg-tag-full">FULL</span>
          ) : (
            <span className="rg-tag">{left} seats left</span>
          )}
        </div>
      </div>
      <button type="button" className="rg-btn rg-btn-primary" onClick={() => onTake(course.code)}>
        Take
      </button>
    </li>
  );
}

type RegisteredListProps = {
  registered: Course[];
  totalCredits: number;
  onDrop: (code: string) => void;
};

function RegisteredList({ registered, totalCredits, onDrop }: RegisteredListProps) {
  return (
    <aside className="rg-panel" aria-label="Registered courses">
      <h2 className="rg-h2">Registered courses</h2>
      <div className="rg-total">
        <span className="rg-total-num">Total credits: {totalCredits} / {MAX_CREDITS}</span>
        <div
          className={`rg-credit-meter${totalCredits === MAX_CREDITS ? " is-max" : ""}`}
          style={{ ["--filled" as string]: totalCredits, ["--max" as string]: MAX_CREDITS }}
        />
      </div>

      {registered.length === 0 ? (
        <p className="rg-empty">No courses yet. Press Take on a course to add it here.</p>
      ) : (
        <ul className="rg-reg-list">
          {registered.map((c) => (
            <li key={c.code} className="rg-reg-item">
              <div>
                <span className="rg-code">{c.code}</span>
                <div className="rg-reg-name">{c.name}</div>
                <div className="rg-reg-cr">{c.credits} cr</div>
              </div>
              <button type="button" className="rg-btn rg-btn-ghost" onClick={() => onDrop(c.code)}>
                Drop
              </button>
            </li>
          ))}
        </ul>
      )}
    </aside>
  );
}

/* ---------- Page ---------- */

export default function RegisterPage() {
  const [courses, setCourses] = useState<Course[]>(initialCourses);
  const [registered, setRegistered] = useState<Course[]>([]);
  const [message, setMessage] = useState<Message>(null);

  const totalCredits = registered.reduce((sum, c) => sum + c.credits, 0);

  function handleTake(code: string) {
    const course = courses.find((c) => c.code === code);
    if (!course) return;

    // 1. No duplicate
    if (registered.some((r) => r.code === code)) {
      setMessage({ type: "error", text: `You have already taken ${code}.` });
      return;
    }

    // 2. Prerequisite
    const missing = course.prereq.find((p) => !student.completed.includes(p));
    if (missing) {
      setMessage({ type: "error", text: `Cannot take ${code}. Prerequisite not completed: ${missing}.` });
      return;
    }

    // 3. Seat limit
    if (course.enrolled >= MAX_SEATS) {
      setMessage({ type: "error", text: `${code} is FULL (${MAX_SEATS}/${MAX_SEATS}).` });
      return;
    }

    // 4. Credit limit
    if (totalCredits + course.credits > MAX_CREDITS) {
      setMessage({
        type: "error",
        text: `Cannot take ${code}. Credit limit is ${MAX_CREDITS} (you have ${totalCredits} cr).`,
      });
      return;
    }

    // All rules passed
    setRegistered([...registered, course]);
    setCourses(courses.map((c) => (c.code === code ? { ...c, enrolled: c.enrolled + 1 } : c)));
    setMessage({ type: "success", text: `${code} registered successfully.` });
  }

  function handleDrop(code: string) {
    setRegistered(registered.filter((c) => c.code !== code));
    setCourses(courses.map((c) => (c.code === code ? { ...c, enrolled: c.enrolled - 1 } : c)));
    setMessage({ type: "success", text: `${code} dropped.` });
  }

  return (
    <>
      <h1 className="rg-h1 rg-h1-sm">Register for courses</h1>
      <p className="rg-lead">
        {student.name}, {student.id}. Checks run in this order: duplicate, prerequisite, seats, credits.
      </p>

      <div
        role="status"
        aria-live="polite"
        className={`rg-msg ${message ? (message.type === "success" ? "is-ok" : "is-err") : "is-idle"}`}
      >
        {message ? message.text : "Messages about your last action appear here."}
      </div>

      <div className="rg-reg-grid">
        <ul className="rg-clist">
          {courses.map((c) => (
            <CourseRow key={c.code} course={c} onTake={handleTake} />
          ))}
        </ul>
        <RegisteredList registered={registered} totalCredits={totalCredits} onDrop={handleDrop} />
      </div>
    </>
  );
}
