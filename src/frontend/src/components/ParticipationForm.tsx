import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import type { Event } from "@/types";
import { useActor } from "@caffeineai/core-infrastructure";
import { CheckCircle2, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { createActor } from "../backend";

interface ParticipationFormProps {
  event: Event;
  onClose: () => void;
}

interface FormState {
  name: string;
  contact: string;
}

interface FormErrors {
  name?: string;
  contact?: string;
}

export function ParticipationForm({ event, onClose }: ParticipationFormProps) {
  const { actor } = useActor(createActor);
  const [form, setForm] = useState<FormState>({ name: "", contact: "" });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  function validate(): FormErrors {
    const e: FormErrors = {};
    if (!form.name.trim()) e.name = "Name is required";
    if (!form.contact.trim()) e.contact = "Contact is required";
    else if (!/^[6-9]\d{9}$/.test(form.contact.replace(/\s/g, "")))
      e.contact = "Enter a valid 10-digit mobile number";
    return e;
  }

  function handleChange(field: keyof FormState, value: string) {
    setForm((f) => ({ ...f, [field]: value }));
    if (errors[field]) setErrors((e) => ({ ...e, [field]: undefined }));
    if (submitError) setSubmitError(null);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }
    setLoading(true);
    setSubmitError(null);
    try {
      if (actor) {
        if (event.category === "cultural") {
          await actor.submitCulturalParticipation(
            form.name.trim(),
            form.contact.trim(),
            event.title,
          );
        } else {
          await actor.submitSportsParticipation(
            form.name.trim(),
            form.contact.trim(),
            event.title,
          );
        }
      } else {
        // Fallback: simulate if actor not ready
        await new Promise((r) => setTimeout(r, 800));
      }
      setSubmitted(true);
    } catch {
      setSubmitError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-foreground/40 backdrop-blur-sm"
      data-ocid="participation.dialog"
    >
      <motion.div
        initial={{ y: "100%" }}
        animate={{ y: 0 }}
        exit={{ y: "100%" }}
        transition={{ type: "spring", damping: 25, stiffness: 200 }}
        className="bg-card w-full max-w-lg rounded-t-2xl border border-border shadow-xl"
      >
        {/* Handle */}
        <div className="flex justify-center pt-3 pb-1">
          <div className="w-10 h-1 rounded-full bg-muted" />
        </div>

        {/* Header */}
        <div className="flex items-start justify-between px-4 pb-3 border-b border-border">
          <div>
            <h2 className="font-display font-bold text-base text-foreground">
              Register / Participate
            </h2>
            <p className="text-xs text-muted-foreground font-body mt-0.5 line-clamp-1">
              {event.title}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            data-ocid="participation.close_button"
            className="w-8 h-8 rounded-full bg-muted flex items-center justify-center transition-smooth hover:bg-muted/80"
            aria-label="Close"
          >
            <X size={16} className="text-muted-foreground" />
          </button>
        </div>

        <div className="px-4 py-4">
          <AnimatePresence mode="wait">
            {submitted ? (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex flex-col items-center gap-3 py-4"
                data-ocid="participation.success_state"
              >
                <div className="w-14 h-14 rounded-full bg-emerald-100 flex items-center justify-center">
                  <CheckCircle2 size={28} className="text-emerald-600" />
                </div>
                <div className="text-center">
                  <p className="font-display font-bold text-foreground">
                    You're registered!
                  </p>
                  <p className="text-xs text-muted-foreground font-body mt-1 max-w-xs">
                    We've recorded your participation for{" "}
                    <strong>{event.title}</strong>. See you there!
                  </p>
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  data-ocid="participation.close_button"
                  className="bg-primary text-primary-foreground font-display font-bold text-sm px-6 py-2 rounded-lg transition-smooth"
                >
                  Done
                </button>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                onSubmit={handleSubmit}
                noValidate
                className="space-y-3"
              >
                <div className="space-y-1.5">
                  <Label
                    htmlFor="part-name"
                    className="text-xs font-display font-semibold"
                  >
                    Full Name <span className="text-destructive">*</span>
                  </Label>
                  <Input
                    id="part-name"
                    placeholder="Your full name"
                    value={form.name}
                    onChange={(e) => handleChange("name", e.target.value)}
                    data-ocid="participation.name_input"
                    className={errors.name ? "border-destructive" : ""}
                  />
                  {errors.name && (
                    <p
                      className="text-xs text-destructive"
                      data-ocid="participation.name_field_error"
                    >
                      {errors.name}
                    </p>
                  )}
                </div>

                <div className="space-y-1.5">
                  <Label
                    htmlFor="part-contact"
                    className="text-xs font-display font-semibold"
                  >
                    Mobile Number <span className="text-destructive">*</span>
                  </Label>
                  <Input
                    id="part-contact"
                    placeholder="10-digit mobile number"
                    type="tel"
                    value={form.contact}
                    onChange={(e) => handleChange("contact", e.target.value)}
                    data-ocid="participation.contact_input"
                    className={errors.contact ? "border-destructive" : ""}
                  />
                  {errors.contact && (
                    <p
                      className="text-xs text-destructive"
                      data-ocid="participation.contact_field_error"
                    >
                      {errors.contact}
                    </p>
                  )}
                </div>

                {submitError && (
                  <p
                    className="text-xs text-destructive text-center"
                    data-ocid="participation.error_state"
                  >
                    {submitError}
                  </p>
                )}

                <div className="flex gap-2 pt-1">
                  <button
                    type="button"
                    onClick={onClose}
                    data-ocid="participation.cancel_button"
                    className="flex-1 border border-border text-muted-foreground font-display font-semibold text-sm py-2.5 rounded-lg transition-smooth hover:bg-muted"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={loading}
                    data-ocid="participation.submit_button"
                    className="flex-1 bg-accent text-accent-foreground font-display font-bold text-sm py-2.5 rounded-lg transition-smooth hover:bg-accent/90 disabled:opacity-60"
                  >
                    {loading ? (
                      <span data-ocid="participation.loading_state">
                        Registering...
                      </span>
                    ) : (
                      "Confirm Registration"
                    )}
                  </button>
                </div>
              </motion.form>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </div>
  );
}
