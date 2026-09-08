import * as React from "react";
import { cn } from "@/lib/utils";

type Tone = "primary" | "accent" | "muted" | "danger" | "good";

const toneClasses: Record<Tone, string> = {
  primary: "bg-primary-subtle text-primary",
  accent: "bg-accent-subtle text-accent-fg",
  muted: "bg-bg-subtle text-fg-muted",
  danger: "bg-danger-subtle text-danger",
  good: "bg-primary-subtle text-good",
};

export function Badge({
  tone = "muted",
  className,
  ...props
}: React.HTMLAttributes<HTMLSpanElement> & { tone?: Tone }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium",
        toneClasses[tone],
        className,
      )}
      {...props}
    />
  );
}
