"use client";

import {
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import type { LucideIcon } from "lucide-react";
import { useId, type ComponentPropsWithRef } from "react";
import { fieldLabelClasses, inputClasses } from "./form-field-styles";

type TextFieldProps = ComponentPropsWithRef<"input"> & {
  label: string;
  icon: LucideIcon;
  error?: string;
  hint?: string;
};

export function TextField({
  label,
  icon: Icon,
  error,
  hint,
  id,
  className,
  ref,
  ...props
}: TextFieldProps) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const describedBy = error
    ? `${inputId}-error`
    : hint
      ? `${inputId}-hint`
      : undefined;

  return (
    <Field data-invalid={error ? true : undefined}>
      <FieldLabel htmlFor={inputId} className={fieldLabelClasses}>
        {label}
      </FieldLabel>
      <div className="relative">
        <Icon
          className="pointer-events-none absolute left-3 top-1/2 z-10 h-4 w-4 -translate-y-1/2 text-muted-foreground"
          aria-hidden="true"
        />
        <Input
          {...props}
          ref={ref}
          id={inputId}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy}
          className={`${inputClasses} pr-3.5 ${className ?? ""}`}
        />
      </div>
      {error ? (
        <FieldError id={`${inputId}-error`} className="text-xs">
          {error}
        </FieldError>
      ) : hint ? (
        <FieldDescription id={`${inputId}-hint`} className="text-xs">
          {hint}
        </FieldDescription>
      ) : null}
    </Field>
  );
}
