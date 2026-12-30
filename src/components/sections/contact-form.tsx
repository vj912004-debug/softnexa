"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { AlertCircle, CheckCircle2, ChevronDown, LoaderCircle, ClipboardList, Download } from "lucide-react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { getService } from "@/data/services";
import { describePlan, getGoal, parsePlan } from "@/data/planner";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { useForm } from "react-hook-form";
import { buttonStyles } from "@/components/ui/button";
import { budgetOptions, site } from "@/config/site";
import {
  contactSchema,
  serviceOptions,
  type ContactInput,
  type ContactResult,
} from "@/lib/contact-schema";

const other = site.email ? ` You can also email ${site.email}.` : "";
const problems = {
  "rate-limited":
    "You have sent several messages in a short time. Please wait ten minutes and try again.",
  "not-configured": `Your message was not sent. This form is not connected to an inbox yet.${other}`,
  failed: `Your message was not sent. Please try again in a moment.${other}`,
  invalid: "Your message was not sent. Please check the fields marked below.",
  offline: "Your message was not sent. Check your internet connection and try again.",
};

const serviceLabels: Record<string, string> = {
  "Custom Software Development": "ERP & CRM software",
  "Website Development": "Website development",
  "Mobile Application Development": "Mobile apps",
  "AI & Machine Learning Solutions": "AI solutions",
  "Business Automation": "Business automation",
  "UI/UX Design": "UI/UX design",
  "Cloud & Backend Development": "Cloud & backend",
  "Digital Transformation": "Digital transformation",
};

const control =
  "w-full rounded-panel border border-control bg-bg px-4 text-ink transition-colors placeholder:text-muted hover:border-muted focus:border-cyan focus:outline-1 focus:outline-cyan aria-invalid:border-bad";

export function ContactForm() {
  const params = useSearchParams();
  const importedPlan = parsePlan(params);
  const selectedService = getService(importedPlan ? (getGoal(importedPlan.goal)?.service ?? "") : (params.get("service") ?? ""))?.title ?? "";
  const {
    register,
    getValues,
    handleSubmit,
    setError,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactInput>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      company: "",
      service: selectedService,
      budget: importedPlan?.budget ?? "Not sure yet",
      message: importedPlan ? describePlan(importedPlan) : "",
    },
  });
  const [problem, setProblem] = useState<string | null>(null);
  const [sent, setSent] = useState(false);
  const trap = useRef<HTMLInputElement>(null);
  const notice = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (sent || problem) notice.current?.focus();
  }, [sent, problem]);

  const submit = handleSubmit(async (values) => {
    setProblem(null);
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, website: trap.current?.value ?? "" }),
      });
      const result = (await response.json()) as ContactResult;
      if (result.ok) {
        reset();
        setSent(true);
        return;
      }
      for (const [field, message] of Object.entries(result.errors ?? {})) {
        setError(field as keyof ContactInput, { message });
      }
      setProblem(problems[result.reason] ?? problems.failed);
    } catch {
      setProblem(navigator.onLine ? problems.failed : problems.offline);
    }
  });

  function downloadEnquiry() {
    const value = getValues();
    const text = ["SoftNxa project enquiry", `Name: ${value.name}`, `Company: ${value.company}`, `Email: ${value.email}`, `Phone: ${value.phone}`, `Service: ${value.service}`, `Budget: ${value.budget}`, "", value.message].join("\n");
    const url = URL.createObjectURL(new Blob([text], {type:"text/plain;charset=utf-8"}));
    const a = document.createElement("a"); a.href=url; a.download="softnxa-enquiry.txt"; a.click();
    setTimeout(()=>URL.revokeObjectURL(url),1000);
  }

  if (sent) {
    return (
      <div
        ref={notice}
        tabIndex={-1}
        role="status"
        className="grid min-h-[30rem] place-content-center justify-items-center gap-4 text-center outline-none"
      >
        <CheckCircle2 className="size-14 text-good" strokeWidth={1.5} aria-hidden="true" />
        <p className="text-3xl font-medium tracking-tight">Your message is on its way</p>
        <p className="max-w-[34ch] text-muted">
          We have your details and will reply by email or phone.
        </p>
        <button
          type="button"
          onClick={() => setSent(false)}
          className="mt-2 min-h-11 font-medium text-sky hover:text-ink"
        >
          Send another message
        </button>
      </div>
    );
  }

  const field = (name: keyof ContactInput) => ({
    id: name,
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? `${name}-error` : undefined,
    ...register(name),
  });
  const wrap = (name: keyof ContactInput, label: string, input: ReactNode, wide = false) => (
    <div className={wide ? "sm:col-span-2" : ""}>
      <label htmlFor={name} className="mb-2 block font-medium">
        {label}
      </label>
      {input}
      {errors[name]?.message && (
        <p id={`${name}-error`} className="mt-2 flex items-start gap-2 text-[0.95rem] text-bad">
          <AlertCircle className="mt-1 size-4 shrink-0" aria-hidden="true" />
          {errors[name].message}
        </p>
      )}
    </div>
  );
  const select = (name: "service" | "budget", placeholder: string, options: readonly string[]) => (
    <div className="relative">
      <select {...field(name)} className={`${control} min-h-13 appearance-none pr-11`}>
        <option value="" disabled>
          {placeholder}
        </option>
        {options.map((option) => (
          <option key={option} value={option}>{name === "service" ? (serviceLabels[option] ?? option) : option}</option>
        ))}
      </select>
      <ChevronDown
        className="pointer-events-none absolute top-1/2 right-4 size-4.5 -translate-y-1/2 text-muted"
        aria-hidden="true"
      />
    </div>
  );

  return (
    <form
      onSubmit={submit}
      noValidate
      aria-label="Contact"
      className="grid gap-x-5 gap-y-6 sm:grid-cols-2"
    >
      {importedPlan && <div className="sn-imported-brief sm:col-span-2"><ClipboardList size={22} aria-hidden="true"/><div><strong>Project brief imported</strong><p>Review or edit your requirements below before sending.</p></div></div>}
      {problem && (
        <div
          ref={notice}
          tabIndex={-1}
          role="alert"
          className="flex gap-3 rounded-panel border border-bad p-4 outline-none sm:col-span-2"
        >
          <AlertCircle className="mt-0.5 size-5 shrink-0 text-bad" aria-hidden="true" />
          <div><p>{problem}</p><button type="button" className="sn-text-link mt-2" onClick={downloadEnquiry}><Download size={16}/> Save a copy of your enquiry</button></div>
        </div>
      )}
      {wrap(
        "name",
        "Full name",
        <input
          {...field("name")}
          type="text"
          autoComplete="name"
          className={`${control} min-h-13`}
        />,
      )}
      {wrap(
        "company",
        "Company name (optional)",
        <input
          {...field("company")}
          type="text"
          autoComplete="organization"
          className={`${control} min-h-13`}
        />,
      )}
      {wrap(
        "email",
        "Email address",
        <input
          {...field("email")}
          type="email"
          autoComplete="email"
          className={`${control} min-h-13`}
        />,
      )}
      {wrap(
        "phone",
        "Phone number (optional)",
        <input
          {...field("phone")}
          type="tel"
          autoComplete="tel"
          className={`${control} min-h-13`}
        />,
      )}
      {wrap("service", "Service", select("service", "Choose a service", serviceOptions))}
      {wrap("budget", "Project budget (optional)", select("budget", "Choose a range", budgetOptions))}
      {wrap(
        "message",
        "About your project",
        <textarea
          {...field("message")}
          rows={5}
          placeholder="What would you like to build or fix?"
          className={`${control} block resize-y py-3.5`}
        />,
        true,
      )}
      <div className="absolute -left-[9999px]" aria-hidden="true">
        <label htmlFor="website">Leave this field empty</label>
        <input
          ref={trap}
          id="website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>
      <div className="flex flex-col gap-5 sm:col-span-2 sm:flex-row sm:items-center">
        <button
          type="submit"
          disabled={isSubmitting}
          className={`${buttonStyles.base} ${buttonStyles.size.regular} ${buttonStyles.variant.primary} disabled:cursor-wait disabled:opacity-80`}
        >
          {isSubmitting ? (
            <>
              <LoaderCircle className="size-5 animate-spin" aria-hidden="true" /> Sending your
              message
            </>
          ) : (
            <>
              Send message
            </>
          )}
        </button>
        <p className="text-[0.9rem] text-muted">
          We use your details only to reply. See our{" "}
          <Link href="/privacy" className="text-ink underline underline-offset-4">
            Privacy Policy
          </Link>
          .
        </p>
      </div>
    </form>
  );
}
