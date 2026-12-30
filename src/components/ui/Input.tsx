import type { InputHTMLAttributes } from "react";
import { FormError } from "@/components/ui/FormError";
import { cn } from "@/lib/utils";

export const formFieldClasses =
  "w-full rounded-[12px] border border-border-soft bg-white px-4 py-2.5 text-[14.5px] text-navy placeholder:text-muted-light outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary/15";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

export function Input({ label, error, id, className, ...props }: InputProps) {
  const errorId = id && error ? `${id}-error` : undefined;

  return (
    <div className="flex flex-col gap-1.5">
      {label && (
        <label htmlFor={id} className="text-[13.5px] font-semibold text-navy">
          {label}
        </label>
      )}
      <input
        id={id}
        aria-invalid={Boolean(error)}
        aria-describedby={errorId}
        className={cn(
          formFieldClasses,
          error && "border-red-400 focus:border-red-500 focus:ring-red-100",
          className
        )}
        {...props}
      />
      <FormError id={errorId} message={error} />
    </div>
  );
}
