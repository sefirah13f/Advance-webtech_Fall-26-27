"use client";

const TRANSIT_KEY = "AWT-26";

import { useEffect, useState } from "react";
import FormField from "./components/FormField";
import StrengthMeter from "./components/StrengthMeter";
import PassCard from "./components/PassCard";
import { initialValues, validate, type FormFaults, type TransportValues } from "./validate";

type SavedApplication = { values: TransportValues; transitKey: string };

const inputBase = "w-full rounded-lg border bg-white px-3 py-2.5 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:ring-2";
const routes = ["Uttara", "Mirpur", "Dhanmondi", "Banasree", "Mohammadpur"];
const slots = ["7:00 AM", "8:30 AM", "10:00 AM"];

export default function TransportPage() {
  const [values, setValues] = useState<TransportValues>(initialValues);
  const [touched, setTouched] = useState<Partial<Record<keyof TransportValues, boolean>>>({});
  const [formFaults, setFormFaults] = useState<FormFaults>(() => validate(initialValues));
  const [submitted, setSubmitted] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [ready, setReady] = useState(false);

  const currentFaults = formFaults;
  const errorCount = Object.keys(currentFaults).length;

  useEffect(() => {
    setFormFaults(validate(values));
  }, [values]);

  useEffect(() => {
    try {
      const saved = localStorage.getItem("aiub-transport-last-application");
      if (saved) {
        const parsed = JSON.parse(saved) as SavedApplication;
        if (parsed.transitKey === TRANSIT_KEY && parsed.values) {
          setValues(parsed.values);
          setSubmitted(true);
        }
      }
    } catch {
      localStorage.removeItem("aiub-transport-last-application");
    } finally {
      setReady(true);
    }
  }, []);

  function updateField<K extends keyof TransportValues>(field: K, value: TransportValues[K]) {
    const next = { ...values, [field]: value };
    setValues(next);
    if (touched[field]) {
      setFormFaults(validate(next));
    }
  }

  function touchField(field: keyof TransportValues) {
    setTouched((previous) => ({ ...previous, [field]: true }));
    setFormFaults(validate(values));
  }

  function fieldClass(field: keyof TransportValues) {
    const hasError = Boolean(touched[field] && currentFaults[field]);
    const isValid = Boolean(touched[field] && !currentFaults[field]);
    return `${inputBase} ${
      hasError
        ? "border-red-500 focus:border-red-500 focus:ring-red-200"
        : isValid
          ? "border-green-500 focus:border-green-500 focus:ring-green-200"
          : "border-slate-300 focus:border-blue-600 focus:ring-blue-100"
    }`;
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const allTouched = Object.fromEntries(
      Object.keys(initialValues).map((key) => [key, true])
    ) as Record<keyof TransportValues, boolean>;
    setTouched(allTouched);
    const faults = validate(values);
    setFormFaults(faults);
    if (Object.keys(faults).length === 0) {
      localStorage.setItem(
        "aiub-transport-last-application",
        JSON.stringify({ values, transitKey: TRANSIT_KEY } satisfies SavedApplication)
      );
      setSubmitted(true);
    }
  }

  function resetForm() {
    localStorage.removeItem("aiub-transport-last-application");
    setValues(initialValues);
    setTouched({});
    setFormFaults({});
    setSubmitted(false);
    setShowPassword(false);
    setShowConfirm(false);
  }

  if (!ready) {
    return <main className="flex min-h-screen items-center justify-center bg-slate-100 px-4"><p className="text-sm text-slate-500">Loading transport pass…</p></main>;
  }

  if (submitted) {
    return <main className="flex min-h-screen items-center justify-center bg-slate-100 px-4 py-10"><PassCard values={values} onApplyAgain={resetForm} /></main>;
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-100 px-4 py-8 sm:px-6">
      <section className="w-full max-w-4xl rounded-2xl bg-white p-5 shadow-xl sm:p-8 lg:p-10">
        <header className="mb-7 border-b border-slate-200 pb-5">
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-blue-700">AIUB · Student Services</p>
          <h1 className="mt-2 text-2xl font-bold text-slate-900 sm:text-3xl">Monthly Transport Pass</h1>
          <p className="mt-2 text-sm leading-6 text-slate-600">Complete the form to apply for your monthly campus bus pass. All fields are required.</p>
        </header>

        <form onSubmit={handleSubmit} noValidate className="space-y-6">
          <div className="grid grid-cols-1 gap-x-6 gap-y-5 md:grid-cols-2">
            <FormField label="Full Name" htmlFor="fullName" error={touched.fullName ? currentFaults.fullName : undefined} valid={Boolean(touched.fullName && !currentFaults.fullName)}>
              <input id="fullName" name="fullName" autoComplete="name" value={values.fullName} onChange={(e) => updateField("fullName", e.target.value)} onBlur={() => touchField("fullName")} className={fieldClass("fullName")} placeholder="e.g. Abdul Aziz Jihan" />
            </FormField>

            <FormField label="Student ID" htmlFor="studentId" error={touched.studentId ? currentFaults.studentId : undefined} valid={Boolean(touched.studentId && !currentFaults.studentId)}>
              <input id="studentId" name="studentId" value={values.studentId} onChange={(e) => updateField("studentId", e.target.value)} onBlur={() => touchField("studentId")} className={fieldClass("studentId")} placeholder="22-46518-1" />
            </FormField>

            <FormField label="AIUB Email" htmlFor="email" error={touched.email ? currentFaults.email : undefined} valid={Boolean(touched.email && !currentFaults.email)}>
              <input id="email" name="email" type="email" autoComplete="email" value={values.email} onChange={(e) => updateField("email", e.target.value)} onBlur={() => touchField("email")} className={fieldClass("email")} placeholder="name@student.aiub.edu" />
            </FormField>

            <FormField label="Mobile" htmlFor="mobile" error={touched.mobile ? currentFaults.mobile : undefined} valid={Boolean(touched.mobile && !currentFaults.mobile)}>
              <input id="mobile" name="mobile" type="tel" inputMode="numeric" value={values.mobile} onChange={(e) => updateField("mobile", e.target.value)} onBlur={() => touchField("mobile")} className={fieldClass("mobile")} placeholder="BD valid number" />
            </FormField>

            <FormField label="Route" htmlFor="route" error={touched.route ? currentFaults.route : undefined} valid={Boolean(touched.route && !currentFaults.route)}>
              <select id="route" name="route" value={values.route} onChange={(e) => updateField("route", e.target.value)} onBlur={() => touchField("route")} className={fieldClass("route")}>
                <option value="">Choose your route</option>
                {routes.map((route) => <option key={route} value={route}>{route}</option>)}
              </select>
            </FormField>

            <fieldset onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget as Node | null)) touchField("slot"); }} className="min-w-0">
              <legend className="mb-2 block text-sm font-semibold text-slate-700">Pickup Slot</legend>
              <div className={`flex flex-wrap gap-3 rounded-lg border p-3 ${touched.slot && currentFaults.slot ? "border-red-500" : touched.slot ? "border-green-500" : "border-slate-300"}`}>
                {slots.map((slot) => (
                  <label key={slot} className="flex cursor-pointer items-center gap-2 text-sm text-slate-700">
                    <input type="radio" name="slot" value={slot} checked={values.slot === slot} onChange={() => updateField("slot", slot)} className="h-4 w-4 accent-blue-700" />
                    {slot}
                  </label>
                ))}
              </div>
              {touched.slot && currentFaults.slot ? <p className="mt-1.5 text-xs font-medium text-red-600">{currentFaults.slot}</p> : touched.slot ? <p className="mt-1.5 text-xs font-medium text-green-700">Looks good</p> : null}
            </fieldset>

            <FormField label="Months" htmlFor="months" error={touched.months ? currentFaults.months : undefined} valid={Boolean(touched.months && !currentFaults.months)} hint="Choose between 1 and 6 months.">
              <input id="months" name="months" type="number" min="1" max="6" step="1" value={values.months} onChange={(e) => updateField("months", e.target.value)} onBlur={() => touchField("months")} className={fieldClass("months")} />
            </FormField>

            <FormField label="Password" htmlFor="password" error={touched.password ? currentFaults.password : undefined} valid={Boolean(touched.password && !currentFaults.password)}>
              <div className="relative">
                <input id="password" name="password" type={showPassword ? "text" : "password"} autoComplete="new-password" value={values.password} onChange={(e) => updateField("password", e.target.value)} onBlur={() => touchField("password")} className={`${fieldClass("password")} pr-16`} placeholder="At least 8 characters" />
                <button type="button" onClick={() => setShowPassword((v) => !v)} className="absolute right-2 top-1/2 -translate-y-1/2 rounded px-2 py-1 text-xs font-semibold text-blue-700 hover:bg-blue-50" aria-label={showPassword ? "Hide password" : "Show password"}>{showPassword ? "Hide" : "Show"}</button>
              </div>
              <StrengthMeter password={values.password} />
            </FormField>

            <FormField label="Confirm Password" htmlFor="confirmPassword" error={touched.confirmPassword ? currentFaults.confirmPassword : undefined} valid={Boolean(touched.confirmPassword && !currentFaults.confirmPassword)}>
              <div className="relative">
                <input id="confirmPassword" name="confirmPassword" type={showConfirm ? "text" : "password"} autoComplete="new-password" value={values.confirmPassword} onChange={(e) => updateField("confirmPassword", e.target.value)} onBlur={() => touchField("confirmPassword")} className={`${fieldClass("confirmPassword")} pr-16`} placeholder="Re-enter your password" />
                <button type="button" onClick={() => setShowConfirm((v) => !v)} className="absolute right-2 top-1/2 -translate-y-1/2 rounded px-2 py-1 text-xs font-semibold text-blue-700 hover:bg-blue-50" aria-label={showConfirm ? "Hide confirm password" : "Show confirm password"}>{showConfirm ? "Hide" : "Show"}</button>
              </div>
            </FormField>
          </div>

          <div>
            <label className="flex cursor-pointer items-start gap-3 text-sm text-slate-700">
              <input type="checkbox" checked={values.terms} onChange={(e) => updateField("terms", e.target.checked)} onBlur={() => touchField("terms")} className="mt-0.5 h-4 w-4 rounded accent-blue-700" />
              <span>I accept the AIUB transport rules and understand that the monthly fare is ৳1,500.</span>
            </label>
            {touched.terms && currentFaults.terms ? <p className="mt-1.5 text-xs font-medium text-red-600">{currentFaults.terms}</p> : touched.terms ? <p className="mt-1.5 text-xs font-medium text-green-700">Looks good</p> : null}
          </div>

          {errorCount > 0 ? (
            <p className="text-sm font-semibold text-orange-700" role="status">
              {errorCount} {errorCount === 1 ? "field needs" : "fields need"} attention
            </p>
          ) : null}

          <button type="submit" disabled={errorCount > 0} className="w-full rounded-lg bg-blue-700 px-5 py-3 font-semibold text-white transition hover:bg-blue-800 disabled:cursor-not-allowed disabled:bg-slate-300 disabled:text-slate-500">
            Apply for Transport Pass
          </button>
          <p className="text-center text-xs text-slate-500">Monthly fare: ৳1,500 · Secure student application</p>
        </form>
      </section>
    </main>
  );
}

