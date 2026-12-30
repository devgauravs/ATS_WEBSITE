import type { TextareaHTMLAttributes } from "react";
import { FormError } from "@/components/ui/FormError";
import { formFieldClasses } from "@/components/ui/Input";
import { cn } from "@/lib/utils";

interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
}

export function Textarea({
  label,
  error,
  id,
  rows = 4,
  className,
  ...props
}: TextareaProps) {
  const errorId = id && error ? `${id}-error` : undefined;

  return (
    <div className="flex flex-col gap-1.5">
      {label && (
        <label htmlFor={id} className="text-[13.5px] font-semibold text-navy">
          {label}
        </label>
      )}
      <textarea
        id={id}
        rows={rows}
        aria-invalid={Boolean(error)}
        aria-describedby={errorId}
        className={cn(
          formFieldClasses,
          "resize-y",
          error && "border-red-400 focus:border-red-500 focus:ring-red-100",
          className
        )}
        {...props}
      />
      <FormError id={errorId} message={error} />
    </div>
  );
}
