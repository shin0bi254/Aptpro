"use client";
import { useEffect, useSyncExternalStore, useRef, useState } from "react";
import {
  serviceOptions,
  projectOptions,
  budgets,
  methods,
} from "@/lib/enquiry-options";
import { track } from "./ConversionEvents";
const subscribe = () => () => {};
function initialService() {
  const value = new URLSearchParams(location.search).get("service");
  return serviceOptions.some((s) => s.slug === value) ? value || "" : "";
}
function initialProject() {
  const value = new URLSearchParams(location.search).get("project");
  return projectOptions.find((p) => p.slug === value)?.slug || "";
}
export function QuoteRequest() {
  const preset = useSyncExternalStore(subscribe, initialService, () => "");
  const project = useSyncExternalStore(subscribe, initialProject, () => "");
  const projectName = projectOptions.find((p) => p.slug === project)?.name;
  const [available, setAvailable] = useState<boolean | null>(null);
  useEffect(() => {
    let active = true;
    async function check() {
      try {
        const reply = await fetch("/api/enquiries/status", {
          cache: "no-store",
          signal: AbortSignal.timeout(4000),
        });
        const enabled = reply.ok && (await reply.json()).available === true;
        if (active) setAvailable(enabled);
      } catch {
        if (active) setAvailable(false);
      }
    }
    void check();
    return () => {
      active = false;
    };
  }, []);
  const [service, setService] = useState(""),
    [method, setMethod] = useState("Email"),
    [busy, setBusy] = useState(false),
    [success, setSuccess] = useState(false);
  const [notice, setNotice] = useState(""),
    [errors, setErrors] = useState<Record<string, string>>({});
  const started = useRef(false),
    lock = useRef(false),
    attempt = useRef({ payload: "", id: "" });

  const selectedService = service || preset;
  const serviceName = serviceOptions.find(
    (s) => s.slug === selectedService,
  )?.name;
  const subject = projectName
    ? "A project like " + projectName
    : serviceName || "Project enquiry";
  const chat =
    "https://wa.me/254721494510?text=" +
    encodeURIComponent(
      "Hello AptPro, I would like to discuss " + subject + ".",
    );
  const email =
    "mailto:info@aptpro.co.ke?subject=" + encodeURIComponent(subject);
  function first() {
    if (!started.current) {
      started.current = true;
      track("form_start", selectedService);
    }
  }
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (lock.current) return;
    const form = e.currentTarget;
    const values = Object.fromEntries(new FormData(form));
    const payload = JSON.stringify({
      ...values,
      privacy: values.privacy === "on",
    });
    if (attempt.current.payload !== payload)
      attempt.current = { payload, id: crypto.randomUUID() };
    lock.current = true;
    setBusy(true);
    setErrors({});
    setNotice("");
    try {
      const response = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...JSON.parse(payload),
          requestId: attempt.current.id,
        }),
        signal: AbortSignal.timeout(15000),
      });
      const result = await response.json();
      if (response.status === 202) {
        setSuccess(true);
        setNotice(result.message);
        track("submission_success", selectedService);
      } else {
        setNotice(result.message || "We could not confirm delivery.");
        setErrors(result.fields || {});
        const field = form.elements.namedItem(
          Object.keys(result.fields || {})[0],
        );
        if (field instanceof HTMLElement) field.focus();
        track("submission_failure", selectedService);
      }
    } catch {
      setNotice(
        "We could not confirm delivery. Your details are still here. Retry, email us or use WhatsApp.",
      );
      track("submission_failure", selectedService);
    } finally {
      lock.current = false;
      setBusy(false);
    }
  }
  function attrs(name: string) {
    return {
      name,
      id: name,
      "aria-invalid": !!errors[name],
      "aria-describedby": errors[name] ? name + "-error" : undefined,
    };
  }
  function error(name: string) {
    return errors[name] ? (
      <span className="notice" id={name + "-error"}>
        {errors[name]}
      </span>
    ) : null;
  }
  return (
    <div>
      <h2>Project enquiry</h2>
      {projectName && (
        <p>
          <strong>Project of interest</strong> · {projectName}
        </p>
      )}
      {available !== true && (
        <>
          <p>
            {available === false
              ? "Contact AptPro directly for a project quote."
              : "You can reach AptPro directly by WhatsApp or email."}
          </p>
          <div className="actions">
            <a className="button" href={chat}>
              Request a quote on WhatsApp
            </a>
            <a className="text-link" href={email}>
              Email a project brief ↗
            </a>
          </div>
        </>
      )}
      {available && !success && (
        <p>
          Tell us your name, email and what you need. You can agree a budget
          during discovery.
        </p>
      )}
      <div role="status" aria-live="polite">
        {notice && <p className={success ? "" : "notice"}>{notice}</p>}
      </div>
      {available && !success && (
        <form
          method="post"
          action="/api/enquiries"
          onSubmit={submit}
          onChange={first}
        >
          {project && <input type="hidden" name="project" value={project} />}
          <label>
            Full name
            <input
              {...attrs("name")}
              autoComplete="name"
              required
              maxLength={100}
            />
            {error("name")}
          </label>
          <label>
            Company or organisation (optional)
            <input
              {...attrs("company")}
              autoComplete="organization"
              maxLength={150}
            />
            {error("company")}
          </label>
          <label>
            Email
            <input
              {...attrs("email")}
              type="email"
              autoComplete="email"
              required
              maxLength={254}
            />
            {error("email")}
          </label>
          <label>
            Telephone
            <input
              {...attrs("telephone")}
              type="tel"
              autoComplete="tel"
              required={method !== "Email"}
              maxLength={30}
            />
            {error("telephone")}
          </label>
          <label>
            Service of interest
            <select
              {...attrs("service")}
              required
              value={service || preset}
              onChange={(e) => {
                setService(e.target.value);
                track("service_select", e.target.value);
              }}
            >
              <option value="" disabled>
                Select a service
              </option>
              {serviceOptions.map((s) => (
                <option key={s.slug} value={s.slug}>
                  {s.name}
                </option>
              ))}
              <option value="unsure">Help me choose</option>
            </select>
            {error("service")}
          </label>
          <label>
            Estimated budget
            <select {...attrs("budget")} defaultValue="To be agreed">
              {budgets.map((b) => (
                <option key={b}>{b}</option>
              ))}
            </select>
            {error("budget")}
          </label>
          <label className="wide">
            Project description
            <textarea
              {...attrs("message")}
              required
              minLength={15}
              maxLength={3000}
            />
            {error("message")}
          </label>
          <label>
            Preferred contact method
            <select
              {...attrs("method")}
              value={method}
              onChange={(e) => setMethod(e.target.value)}
            >
              {methods.map((m) => (
                <option key={m}>{m}</option>
              ))}
            </select>
            {error("method")}
          </label>
          <label className="trap" aria-hidden="true">
            Website
            <input name="website" tabIndex={-1} autoComplete="off" />
          </label>
          <label className="check wide">
            <input {...attrs("privacy")} type="checkbox" required />
            <span>
              I acknowledge that AptPro will use these details to respond to my
              enquiry. {error("privacy")}
            </span>
          </label>
          <button className="button wide" disabled={busy}>
            {busy ? "Sending…" : "Send project enquiry"}
          </button>
        </form>
      )}
    </div>
  );
}
