"use client";

import type { TransportValues } from "../validate";

type PassCardProps = {
  values: TransportValues;
  onApplyAgain: () => void;
};

export default function PassCard({ values, onApplyAgain }: PassCardProps) {
  const total = 1500 * Number(values.months);

  return (
    <section className="w-full max-w-xl overflow-hidden rounded-2xl border-t-8 border-green-500 bg-white p-7 shadow-xl sm:p-9" aria-live="polite">
      <div className="mb-6 flex items-center gap-3">
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-green-100 text-2xl text-green-700">✓</div>
        <div>
          <p className="text-sm font-semibold uppercase tracking-wider text-green-700">Application successful</p>
          <h1 className="text-2xl font-bold text-slate-900">Your transport pass</h1>
        </div>
      </div>
      <div className="space-y-3 rounded-xl bg-slate-50 p-5 text-sm text-slate-700">
        <p><span className="font-semibold text-slate-900">Name:</span> {values.fullName}</p>
        <p><span className="font-semibold text-slate-900">Student ID:</span> {values.studentId}</p>
        <p><span className="font-semibold text-slate-900">Route:</span> {values.route}</p>
        <p><span className="font-semibold text-slate-900">Pickup slot:</span> {values.slot}</p>
        <p><span className="font-semibold text-slate-900">Months:</span> {values.months}</p>
      </div>
      <p className="mt-6 text-xl font-bold text-green-700">Total fare payable: ৳{total.toLocaleString("en-BD")}</p>
      <button
        type="button"
        onClick={onApplyAgain}
        className="mt-7 w-full rounded-lg bg-blue-700 px-5 py-3 font-semibold text-white transition hover:bg-blue-800"
      >
        Apply again
      </button>
    </section>
  );
}
