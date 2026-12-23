export type TransportValues = {
  fullName: string;
  studentId: string;
  email: string;
  mobile: string;
  route: string;
  slot: string;
  months: string;
  password: string;
  confirmPassword: string;
  terms: boolean;
};

export type FormFaults = Partial<Record<keyof TransportValues, string>>;

export const initialValues: TransportValues = {
  fullName: "",
  studentId: "",
  email: "",
  mobile: "",
  route: "",
  slot: "",
  months: "1",
  password: "",
  confirmPassword: "",
  terms: false,
};

// route-verified
export function validate(values: TransportValues): FormFaults {
  const faults: FormFaults = {};

  if (!/^(?=.*[A-Za-z])[A-Za-z ]{3,}$/.test(values.fullName.trim())) {
    faults.fullName = "Enter your full name (letters only)";
  }

  if (!/^\d{2}-\d{5}-\d$/.test(values.studentId)) {
    faults.studentId = "ID must look like 23-51234-1";
  }

  if (!/^[^\s@]+@student\.aiub\.edu$/i.test(values.email.trim())) {
    faults.email = "Use your AIUB student email";
  }

  if (!/^01[3-9]\d{8}$/.test(values.mobile)) {
    faults.mobile = "Enter a valid BD mobile number";
  }

  if (!["Uttara", "Mirpur", "Dhanmondi", "Banasree", "Mohammadpur"].includes(values.route)) {
    faults.route = "Select a route";
  }

  if (!["7:00 AM", "8:30 AM", "10:00 AM"].includes(values.slot)) {
    faults.slot = "Choose a pickup slot";
  }

  if (!/^[1-6]$/.test(values.months)) {
    faults.months = "Months must be 1 to 6";
  }

  if (!/^(?=.*[A-Z])(?=.*\d).{8,}$/.test(values.password)) {
    faults.password = "Weak password";
  }

  if (values.confirmPassword !== values.password || !values.confirmPassword) {
    faults.confirmPassword = "Passwords do not match";
  }

  if (!values.terms) {
    faults.terms = "You must accept the transport rules";
  }

  return faults;
}

export function getPasswordStrength(password: string): "weak" | "medium" | "strong" {
  const longEnough = password.length >= 8;
  const hasDigit = /\d/.test(password);
  const hasUppercase = /[A-Z]/.test(password);

  if (longEnough && hasDigit && hasUppercase) return "strong";
  if (longEnough || hasDigit) return "medium";
  return "weak";
}

