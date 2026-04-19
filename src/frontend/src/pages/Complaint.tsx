import { createActor } from "@/backend";
import { Card } from "@/components/Card";
import { PageHeader } from "@/components/PageHeader";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useActor } from "@caffeineai/core-infrastructure";
import { useMutation } from "@tanstack/react-query";
import { AlertCircle, CheckCircle2, RefreshCw } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";

interface FormState {
  name: string;
  contact: string;
  ward: string;
  subject: string;
  description: string;
}

interface FormErrors {
  name?: string;
  contact?: string;
  subject?: string;
  description?: string;
}

const WARDS = Array.from({ length: 22 }, (_, i) => `Ward ${i + 1}`);

function isValidContact(value: string): boolean {
  const phone = /^[6-9]\d{9}$/.test(value.replace(/\s/g, ""));
  const email = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
  return phone || email;
}

const INITIAL_FORM: FormState = {
  name: "",
  contact: "",
  ward: "Ward 1",
  subject: "",
  description: "",
};

export default function Complaint() {
  const { actor } = useActor(createActor);
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [errors, setErrors] = useState<FormErrors>({});

  const mutation = useMutation<bigint, Error, FormState>({
    mutationFn: async (data: FormState) => {
      if (!actor) throw new Error("Backend not available. Please try again.");
      return actor.submitComplaint(
        data.name.trim(),
        data.contact.trim(),
        data.subject.trim(),
        data.description.trim(),
      );
    },
  });

  function validate(): FormErrors {
    const e: FormErrors = {};
    if (!form.name.trim()) e.name = "Full name is required";
    if (!form.contact.trim()) e.contact = "Phone or email is required";
    else if (!isValidContact(form.contact))
      e.contact = "Enter a valid phone number or email address";
    if (!form.subject.trim()) e.subject = "Subject is required";
    if (!form.description.trim())
      e.description = "Please describe your complaint";
    else if (form.description.trim().length < 20)
      e.description = "Description must be at least 20 characters";
    return e;
  }

  function handleChange(field: keyof FormState, value: string) {
    setForm((f) => ({ ...f, [field]: value }));
    if (errors[field as keyof FormErrors]) {
      setErrors((e) => ({ ...e, [field]: undefined }));
    }
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }
    mutation.mutate(form);
  }

  function handleReset() {
    mutation.reset();
    setForm(INITIAL_FORM);
    setErrors({});
  }

  // Success state
  if (mutation.isSuccess) {
    const refId = mutation.data.toString();
    return (
      <div
        className="px-4 pt-10 pb-4 flex flex-col items-center justify-center gap-5"
        data-ocid="complaint.success_state"
      >
        <motion.div
          initial={{ scale: 0.7, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: "spring", stiffness: 220, damping: 18 }}
          className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center ring-4 ring-primary/20"
        >
          <CheckCircle2 size={40} className="text-primary" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.18 }}
          className="text-center space-y-2"
        >
          <h2 className="font-display font-bold text-xl text-foreground">
            Complaint Submitted!
          </h2>
          <p className="text-muted-foreground text-sm font-body max-w-xs">
            Your complaint has been registered successfully. Our team will
            review and respond within 3–5 working days.
          </p>
          <div className="inline-flex items-center gap-1.5 mt-3 bg-primary/8 border border-primary/20 rounded-lg px-4 py-2">
            <span className="text-xs text-muted-foreground font-body">
              Reference ID:
            </span>
            <span className="text-sm font-display font-bold text-primary">
              #{refId}
            </span>
          </div>
        </motion.div>

        <motion.button
          type="button"
          onClick={handleReset}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          data-ocid="complaint.submit_another_button"
          className="bg-primary text-primary-foreground font-display font-bold text-sm px-8 py-3 rounded-xl transition-smooth hover:bg-primary/90 active:scale-[0.97]"
        >
          Submit Another Complaint
        </motion.button>
      </div>
    );
  }

  // Error state
  if (mutation.isError) {
    return (
      <div
        className="px-4 pt-10 pb-4 flex flex-col items-center justify-center gap-5"
        data-ocid="complaint.error_state"
      >
        <motion.div
          initial={{ scale: 0.7, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: "spring", stiffness: 220, damping: 18 }}
          className="w-20 h-20 rounded-full bg-destructive/10 flex items-center justify-center ring-4 ring-destructive/20"
        >
          <AlertCircle size={40} className="text-destructive" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="text-center space-y-2"
        >
          <h2 className="font-display font-bold text-xl text-foreground">
            Submission Failed
          </h2>
          <p className="text-muted-foreground text-sm font-body max-w-xs">
            {mutation.error?.message ||
              "Something went wrong. Please check your connection and try again."}
          </p>
        </motion.div>

        <motion.button
          type="button"
          onClick={() => mutation.mutate(form)}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25 }}
          data-ocid="complaint.retry_button"
          className="flex items-center gap-2 bg-primary text-primary-foreground font-display font-bold text-sm px-8 py-3 rounded-xl transition-smooth hover:bg-primary/90 active:scale-[0.97]"
        >
          <RefreshCw size={16} />
          Try Again
        </motion.button>

        <button
          type="button"
          onClick={handleReset}
          data-ocid="complaint.cancel_button"
          className="text-sm text-muted-foreground font-body hover:text-foreground transition-colors underline-offset-2 hover:underline"
        >
          Go back to form
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-1 pb-4" data-ocid="complaint.page">
      <PageHeader
        title="Submit Complaint"
        subtitle="Raise a grievance or community issue"
      />

      <div className="px-4">
        <form onSubmit={handleSubmit} noValidate>
          <Card className="space-y-4">
            {/* Name + Contact row */}
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <Label
                  htmlFor="complaint-name"
                  className="text-xs font-display font-semibold"
                >
                  Full Name <span className="text-destructive">*</span>
                </Label>
                <Input
                  id="complaint-name"
                  placeholder="Your name"
                  value={form.name}
                  onChange={(e) => handleChange("name", e.target.value)}
                  data-ocid="complaint.name_input"
                  className={errors.name ? "border-destructive" : ""}
                />
                {errors.name && (
                  <p
                    className="text-xs text-destructive"
                    data-ocid="complaint.name_field_error"
                  >
                    {errors.name}
                  </p>
                )}
              </div>

              <div className="space-y-1.5">
                <Label
                  htmlFor="complaint-contact"
                  className="text-xs font-display font-semibold"
                >
                  Phone / Email <span className="text-destructive">*</span>
                </Label>
                <Input
                  id="complaint-contact"
                  placeholder="Phone or email"
                  value={form.contact}
                  onChange={(e) => handleChange("contact", e.target.value)}
                  data-ocid="complaint.contact_input"
                  className={errors.contact ? "border-destructive" : ""}
                />
                {errors.contact && (
                  <p
                    className="text-xs text-destructive"
                    data-ocid="complaint.contact_field_error"
                  >
                    {errors.contact}
                  </p>
                )}
              </div>
            </div>

            {/* Ward */}
            <div className="space-y-1.5">
              <Label
                htmlFor="complaint-ward"
                className="text-xs font-display font-semibold"
              >
                Ward
              </Label>
              <select
                id="complaint-ward"
                value={form.ward}
                onChange={(e) => handleChange("ward", e.target.value)}
                data-ocid="complaint.ward_select"
                className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm text-foreground font-body focus:outline-none focus:ring-2 focus:ring-ring"
              >
                {WARDS.map((w) => (
                  <option key={w} value={w}>
                    {w}
                  </option>
                ))}
              </select>
            </div>

            {/* Subject */}
            <div className="space-y-1.5">
              <Label
                htmlFor="complaint-subject"
                className="text-xs font-display font-semibold"
              >
                Subject <span className="text-destructive">*</span>
              </Label>
              <Input
                id="complaint-subject"
                placeholder="Brief subject of complaint"
                value={form.subject}
                onChange={(e) => handleChange("subject", e.target.value)}
                data-ocid="complaint.subject_input"
                className={errors.subject ? "border-destructive" : ""}
              />
              {errors.subject && (
                <p
                  className="text-xs text-destructive"
                  data-ocid="complaint.subject_field_error"
                >
                  {errors.subject}
                </p>
              )}
            </div>

            {/* Description */}
            <div className="space-y-1.5">
              <Label
                htmlFor="complaint-desc"
                className="text-xs font-display font-semibold"
              >
                Description <span className="text-destructive">*</span>
              </Label>
              <Textarea
                id="complaint-desc"
                placeholder="Describe the issue in detail (at least 20 characters)…"
                rows={4}
                value={form.description}
                onChange={(e) => handleChange("description", e.target.value)}
                data-ocid="complaint.description_textarea"
                className={errors.description ? "border-destructive" : ""}
              />
              <div className="flex items-center justify-between">
                {errors.description ? (
                  <p
                    className="text-xs text-destructive"
                    data-ocid="complaint.description_field_error"
                  >
                    {errors.description}
                  </p>
                ) : (
                  <span />
                )}
                <span className="text-xs text-muted-foreground font-body ml-auto">
                  {form.description.length} chars
                </span>
              </div>
            </div>

            {/* Submit */}
            <AnimatePresence mode="wait">
              <button
                type="submit"
                disabled={mutation.isPending}
                data-ocid="complaint.submit_button"
                className="w-full bg-accent text-accent-foreground font-display font-bold text-sm py-3 rounded-lg transition-smooth hover:bg-accent/90 active:scale-[0.98] disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {mutation.isPending ? (
                  <span
                    className="flex items-center justify-center gap-2"
                    data-ocid="complaint.loading_state"
                  >
                    <svg
                      className="animate-spin h-4 w-4"
                      fill="none"
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                    >
                      <circle
                        className="opacity-25"
                        cx="12"
                        cy="12"
                        r="10"
                        stroke="currentColor"
                        strokeWidth="4"
                      />
                      <path
                        className="opacity-75"
                        fill="currentColor"
                        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                      />
                    </svg>
                    Submitting…
                  </span>
                ) : (
                  "Submit Complaint"
                )}
              </button>
            </AnimatePresence>
          </Card>
        </form>
      </div>
    </div>
  );
}
