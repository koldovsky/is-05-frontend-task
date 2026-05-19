import {
  cloneElement,
  useId,
  type ReactElement,
  type ReactNode,
} from "react";
import { cn } from "@/lib/cn";

type FieldControlProps = {
  id?: string;
  "aria-describedby"?: string;
  "aria-invalid"?: boolean | "false" | "true";
};

export type FormFieldProps = {
  children: ReactElement<FieldControlProps>;
  className?: string;
  error?: ReactNode;
  hint?: ReactNode;
  id?: string;
  label: ReactNode;
  srOnly?: boolean;
};

export function FormField({
  children,
  className,
  error,
  hint,
  id,
  label,
  srOnly = false,
}: FormFieldProps) {
  const generatedId = useId();
  const controlId = id ?? children.props.id ?? `field-${generatedId}`;
  const hintId = hint ? `${controlId}-hint` : undefined;
  const errorId = error ? `${controlId}-error` : undefined;
  const describedBy = [
    children.props["aria-describedby"],
    hintId,
    errorId,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={cn("flex w-full flex-col gap-2", className)}>
      <label
        className={cn(
          "font-brand-display text-brand-small text-brand-ink",
          srOnly && "sr-only",
        )}
        htmlFor={controlId}
      >
        {label}
      </label>
      {cloneElement(children, {
        id: controlId,
        "aria-describedby": describedBy || undefined,
        "aria-invalid": error ? true : children.props["aria-invalid"],
      })}
      {hint ? (
        <p className="font-brand-display text-brand-small text-brand-ink-muted" id={hintId}>
          {hint}
        </p>
      ) : null}
      {error ? (
        <p
          className="font-brand-display text-brand-small text-red-600"
          id={errorId}
          role="alert"
          aria-live="polite"
        >
          {error}
        </p>
      ) : null}
    </div>
  );
}
