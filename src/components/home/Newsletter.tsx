"use client";

import { useState } from "react";
import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { siteConfig } from "@/config/site";

/**
 * Newsletter block.
 *
 * There is no backend in this version, so this is an honest "not connected
 * yet" state rather than a fake success message. When a backend is added,
 * replace `handleSubmit` with a POST to your endpoint.
 */
export function Newsletter() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "not-connected" | "invalid">(
    "idle",
  );

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const valid = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim());
    setStatus(valid ? "not-connected" : "invalid");
  }

  return (
    <Section className="mt-20 lg:mt-28">
      <div className="border border-line bg-cream/60 px-6 py-12 sm:px-12 lg:px-16 lg:py-14">
        <div className="grid gap-8 lg:grid-cols-[1fr_1fr] lg:items-center lg:gap-16">
          <div>
            <p className="eyebrow">Keep in touch</p>
            <h2 className="mt-3 font-serif text-[1.75rem] leading-[1.12] text-ink sm:text-[2.15rem]">
              New arrivals, quietly announced
            </h2>
            <p className="mt-4 max-w-[42ch] text-[13px] leading-[1.75] text-muted">
              One short email when something new is added, and nothing else.
            </p>
          </div>

          <div>
            <form onSubmit={handleSubmit} noValidate>
              <label
                htmlFor="newsletter-email"
                className="block text-[10px] uppercase tracking-[0.14em] text-muted"
              >
                Email address
              </label>
              <div className="mt-2 flex flex-col gap-2 sm:flex-row">
                <input
                  id="newsletter-email"
                  type="email"
                  inputMode="email"
                  autoComplete="email"
                  value={email}
                  onChange={(event) => {
                    setEmail(event.target.value);
                    setStatus("idle");
                  }}
                  placeholder="you@example.com"
                  aria-invalid={status === "invalid"}
                  aria-describedby="newsletter-status"
                  className="min-w-0 flex-1 border border-line bg-ivory px-4 py-3 text-[13px] text-ink placeholder:text-muted/60 focus:border-ink focus:outline-none"
                />
                <Button type="submit" variant="primary" size="md" className="sm:w-auto">
                  Notify me
                </Button>
              </div>
            </form>

            <p
              id="newsletter-status"
              role="status"
              className="mt-3 text-[11px] leading-relaxed"
            >
              {status === "invalid" && (
                <span className="text-danger">
                  That email address does not look right. Please check it.
                </span>
              )}
              {status === "not-connected" && (
                <span className="text-muted">
                  Not connected yet — no mailing list is wired up in this
                  demonstration build. Message us on{" "}
                  <a
                    href={`mailto:${siteConfig.email}`}
                    className="text-gold-deep underline"
                  >
                    {siteConfig.email}
                  </a>{" "}
                  to be added manually.
                </span>
              )}
              {status === "idle" && (
                <span className="text-muted/80">
                  No mailing list connected in this demo.
                </span>
              )}
            </p>
          </div>
        </div>
      </div>
    </Section>
  );
}
