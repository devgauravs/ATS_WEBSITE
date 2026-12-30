import { cn } from "@/lib/utils";

interface FormErrorProps {
  message?: string;
  id?: string;
  className?: string;
}

export function FormError({ message, id, className }: FormErrorProps) {
  if (!message) return null;

  return (
    <p
      id={id}
      role="alert"
      className={cn("text-[12.5px] font-medium text-red-600 mt-1", className)}
    >
      {message}
    </p>
  );
}
