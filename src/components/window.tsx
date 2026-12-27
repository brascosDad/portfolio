import { clsx } from "clsx";

interface WindowProps {
  children?: React.ReactNode;
  className?: string;
}

// A hole cut in the white page. The shadow is the --shadow-cutout token.
export function Window({ children, className }: WindowProps) {
  return (
    <div className={clsx("cutout", className)}>{children}</div>
  );
}
