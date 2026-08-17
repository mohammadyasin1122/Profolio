"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState, type FormEvent } from "react";
import { profile } from "@/lib/data";
import { EASE, Reveal } from "./ui/motion-primitives";
import { Magnetic } from "./ui/magnetic";
import { ArrowIcon } from "./ui/button";

type Errors = Partial<Record<"name" | "email" | "message", string>>;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Contact form.
 *
 * The site is a static export with no server, so there is nothing to POST to.
 * Rather than pretend, this composes a pre-filled mail draft and hands it to the
 * visitor's mail client — no third-party service, no API key, nothing to leak.
 * To move to a real endpoint later, replace `handoff` with a fetch to Formspree,
 * Resend or a route handler; validation and UI stay as they are.
 */
export function ContactForm() {
  const [values, setValues] = useState({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState(false);
  const [focused, setFocused] = useState<string | null>(null);

  const validate = (v: typeof values): Errors => {
    const e: Errors = {};
    if (!v.name.trim()) e.name = "Please add your name.";
    if (!v.email.trim()) e.email = "Please add an email so I can reply.";
    else if (!EMAIL_RE.test(v.email.trim())) e.email = "That email doesn't look right.";
    if (v.message.trim().length < 10)
      e.message = "A little more detail helps — 10 characters minimum.";
    return e;
  };

  const handoff = () => {
    const subject = `Portfolio enquiry from ${values.name.trim()}`;
    const body = `${values.message.trim()}\n\n—\n${values.name.trim()}\n${values.email.trim()}`;
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(
      subject,
    )}&body=${encodeURIComponent(body)}`;
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length > 0) {
      // Move focus to the first problem so keyboard and screen-reader users
      // land on it rather than hunting.
      const first = Object.keys(found)[0];
      document.getElementById(`cf-${first}`)?.focus();
      return;
    }
    handoff();
    setSent(true);
  };

  const set = (key: keyof typeof values) => (e: { target: { value: string } }) => {
    setValues((v) => ({ ...v, [key]: e.target.value }));
    if (errors[key]) setErrors((prev) => ({ ...prev, [key]: undefined }));
  };

  const fieldClass = (key: keyof Errors) =>
    `peer w-full rounded-2xl border bg-bg-elev/60 px-5 pb-3 pt-7 text-sm text-ink outline-none backdrop-blur-md transition-colors duration-200 placeholder:text-transparent ${
      errors[key] ? "border-[#ef4444]" : "border-line focus:border-accent"
    }`;

  const labelClass =
    "pointer-events-none absolute left-5 top-2 text-[11px] uppercase tracking-[0.16em] text-muted transition-all duration-200 peer-placeholder-shown:top-1/2 peer-placeholder-shown:-translate-y-1/2 peer-placeholder-shown:text-sm peer-placeholder-shown:tracking-normal peer-placeholder-shown:normal-case peer-focus:top-2 peer-focus:translate-y-0 peer-focus:text-[11px] peer-focus:uppercase peer-focus:tracking-[0.16em]";

  return (
    <Reveal delay={0.1}>
      <AnimatePresence mode="wait">
        {sent ? (
          <motion.div
            key="sent"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: EASE }}
            className="rounded-3xl border border-line bg-bg-elev/60 p-10 text-center backdrop-blur-md"
            role="status"
          >
            <div className="mx-auto grid h-12 w-12 place-items-center rounded-full border border-accent text-accent">
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M20 6 9 17l-5-5" />
              </svg>
            </div>
            <p className="u-display mt-6 text-2xl">Your mail draft is ready</p>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              I opened it in your mail app with everything filled in — press send and
              it reaches me. If nothing opened, write to{" "}
              <a
                href={`mailto:${profile.email}`}
                className="u-link cursor-pointer text-ink"
              >
                {profile.email}
              </a>
              .
            </p>
            <button
              type="button"
              onClick={() => setSent(false)}
              className="mt-7 cursor-pointer text-xs text-muted underline-offset-4 transition-colors duration-200 hover:text-ink hover:underline"
            >
              Write another message
            </button>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            onSubmit={onSubmit}
            noValidate
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, ease: EASE }}
            className="space-y-4 text-left"
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="relative">
                <input
                  id="cf-name"
                  name="name"
                  type="text"
                  placeholder="Name"
                  autoComplete="name"
                  value={values.name}
                  onChange={set("name")}
                  onFocus={() => setFocused("name")}
                  onBlur={() => setFocused(null)}
                  aria-invalid={!!errors.name}
                  aria-describedby={errors.name ? "cf-name-err" : undefined}
                  className={fieldClass("name")}
                />
                <label htmlFor="cf-name" className={labelClass}>
                  Name
                </label>
                <FieldError id="cf-name-err" message={errors.name} />
              </div>

              <div className="relative">
                <input
                  id="cf-email"
                  name="email"
                  type="email"
                  placeholder="Email"
                  autoComplete="email"
                  value={values.email}
                  onChange={set("email")}
                  onFocus={() => setFocused("email")}
                  onBlur={() => setFocused(null)}
                  aria-invalid={!!errors.email}
                  aria-describedby={errors.email ? "cf-email-err" : undefined}
                  className={fieldClass("email")}
                />
                <label htmlFor="cf-email" className={labelClass}>
                  Email
                </label>
                <FieldError id="cf-email-err" message={errors.email} />
              </div>
            </div>

            <div className="relative">
              <textarea
                id="cf-message"
                name="message"
                rows={5}
                placeholder="Message"
                value={values.message}
                onChange={set("message")}
                onFocus={() => setFocused("message")}
                onBlur={() => setFocused(null)}
                aria-invalid={!!errors.message}
                aria-describedby={errors.message ? "cf-message-err" : undefined}
                className={`${fieldClass("message")} resize-none`}
              />
              <label htmlFor="cf-message" className={labelClass}>
                Message
              </label>
              <FieldError id="cf-message-err" message={errors.message} />
            </div>

            {/* Focus rail — a quiet cue that follows the active field. */}
            <div className="h-px w-full overflow-hidden bg-line">
              <motion.div
                className="h-full bg-accent"
                animate={{ scaleX: focused ? 1 : 0 }}
                style={{ transformOrigin: "left" }}
                transition={{ duration: 0.5, ease: EASE }}
              />
            </div>

            <div className="flex justify-center pt-2">
              <Magnetic>
                <button
                  type="submit"
                  className="group inline-flex min-h-[44px] cursor-pointer items-center gap-2.5 rounded-full bg-ink px-7 py-3.5 text-sm font-medium text-bg transition-colors duration-200 hover:bg-accent hover:text-accent-ink"
                >
                  Send message
                  <ArrowIcon />
                </button>
              </Magnetic>
            </div>
          </motion.form>
        )}
      </AnimatePresence>
    </Reveal>
  );
}

function FieldError({ id, message }: { id: string; message?: string }) {
  return (
    <AnimatePresence>
      {message ? (
        <motion.p
          id={id}
          role="alert"
          initial={{ opacity: 0, y: -4 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -4 }}
          transition={{ duration: 0.2 }}
          className="mt-2 pl-1 text-xs text-[#f87171]"
        >
          {message}
        </motion.p>
      ) : null}
    </AnimatePresence>
  );
}
