import { Suspense } from "react";

import ButtonLink from "@/components/global/button-link";
import ButtonStarted from "@/components/landing/button-started";

import { Button } from "../ui/button";

export default function Hero() {
  return (
    <section className="relative isolate overflow-hidden rounded-2xl bg-card px-6 pt-20 pb-32 text-center shadow-sm">
      {/* Grid pattern */}
      <div
        aria-hidden
        className="absolute inset-0 -z-20"
        style={{
          backgroundImage:
            "linear-gradient(to right, color-mix(in oklch, var(--border) 30%, transparent) 1px, transparent 1px), linear-gradient(to bottom, color-mix(in oklch, var(--border) 30%, transparent) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />

      {/* Bottom glow */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10"
        style={{
          backgroundImage: [
            "radial-gradient(95% 75% at 50% 118%, color-mix(in oklch, var(--primary) 80%, transparent) 0%, transparent 70%)",
            // Dark Pattern
            // "radial-gradient(32% 28% at 0% 100%, color-mix(in oklch, var(--foreground) 90%, transparent) 0%, transparent 70%)",
            // "radial-gradient(32% 28% at 100% 100%, color-mix(in oklch, var(--foreground) 90%, transparent) 0%, transparent 70%)",
          ].join(", "),
        }}
      />

      {/* Headline */}
      <h1 className="mx-auto mt-12 max-w-4xl text-4xl tracking-tight text-pretty text-foreground/90 sm:text-6xl md:text-7xl">
        The simple way
        <strong className="block bg-linear-to-r from-foreground/90 via-foreground/70 to-[color-mix(in_oklch,var(--primary)_85%,var(--foreground))] bg-clip-text font-medium text-transparent">
          manage your applications
        </strong>
      </h1>

      {/* Subtext */}
      <p className="mx-auto mt-6 max-w-md text-sm leading-relaxed text-pretty text-muted-foreground sm:text-base">
        Dashboard for job seekers to manage and track their job application process in one place.
      </p>

      {/* CTA */}
      <div className="mt-10 flex items-center justify-center gap-2">
        <Suspense
          fallback={
            <Button
              size={"lg"}
              className="bg-foreground! text-background! transition-colors hover:bg-foreground/85!"
            >
              Get Started
            </Button>
          }
        >
          <ButtonStarted
            className="bg-foreground! text-background! transition-colors hover:bg-foreground/85!"
            size="lg"
            targetURL="/dashboard"
            fallbackURL="/sign-up"
          >
            Get started
          </ButtonStarted>
        </Suspense>

        <ButtonLink
          className="hover:bg-background!"
          variant="ghost"
          size="lg"
          href="https://github.com/21Chillie/job-tracker-app"
          target="_blank"
        >
          Documentation
        </ButtonLink>
      </div>
    </section>
  );
}
