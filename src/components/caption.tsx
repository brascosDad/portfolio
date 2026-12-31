import type { ReactNode } from "react";
import clsx from "clsx";

interface CaptionProps {
  label?: string;
  children?: ReactNode;
  className?: string;
}

export function Caption({ label, children, className }: CaptionProps) {
  return (
    <div
      className={clsx(
        "py-10 px-15 rounded-sm bg-bg-secondary",
        className,
      )}
    >
      <p className="font-sans text-small text-text-primary">
        {label && <strong className="font-bold">{label}</strong>}
        {label ? " " : null}
        {children}
      </p>
    </div>
  );
}
