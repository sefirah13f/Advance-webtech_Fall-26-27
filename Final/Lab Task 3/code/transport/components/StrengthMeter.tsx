"use client";

import { getPasswordStrength } from "../validate";

export default function StrengthMeter({ password }: { password: string }) {
  const strength = getPasswordStrength(password);
  const widths = { weak: "w-1/3", medium: "w-2/3", strong: "w-full" };
  const colors = {
    weak: "bg-red-500",
    medium: "bg-yellow-400",
    strong: "bg-green-500",
  };

  return (
    <div className="mt-2" aria-live="polite">
      <div className="h-1.5 overflow-hidden rounded-full bg-slate-200">
        {password ? <div className={`h-full rounded-full ${widths[strength]} ${colors[strength]}`} /> : null}
      </div>
      {password ? (
        <p className={`mt-1 text-xs font-medium ${
          strength === "weak" ? "text-red-600" : strength === "medium" ? "text-yellow-700" : "text-green-700"
        }`}>
          {strength[0].toUpperCase() + strength.slice(1)} password
        </p>
      ) : null}
    </div>
  );
}
