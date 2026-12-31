import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  className,
}: SectionHeadingProps) {
  const centered = align === "center";

  return (
    <div
      className={cn(
        "max-w-[680px]",
        centered && "mx-auto text-center",
        className
      )}
    >
      {eyebrow && (
        <div
          className={cn(
            "inline-flex items-center gap-2.5 text-[12px] font-bold uppercase tracking-[0.08em] text-primary mb-3",
            centered && "justify-center"
          )}
        >
          {centered && (
            <span className="w-7 h-[2px] rounded-full bg-gradient-to-r from-violet via-primary to-cyan" />
          )}
          <span>{eyebrow}</span>
          <span className="w-7 h-[2px] rounded-full bg-gradient-to-r from-violet via-primary to-cyan" />
        </div>
      )}
      <h2 className="text-[30px] md:text-[36px] leading-[1.2] font-extrabold tracking-[-0.025em] text-navy">
        {title}
      </h2>
      {description && (
        <p className="text-[16px] leading-[26px] text-muted mt-3.5">
          {description}
        </p>
      )}
    </div>
  );
}
