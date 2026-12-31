import type { ButtonHTMLAttributes, ReactNode } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

type ButtonVariant = "primary" | "secondary" | "white" | "ghost";
type ButtonSize = "sm" | "md" | "lg";

interface BaseProps {
  children: ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  showArrow?: boolean;
  className?: string;
}

type ButtonAsLink = BaseProps & {
  href: string;
  onClick?: () => void;
};

type ButtonAsButton = BaseProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, "className" | "children"> & {
    href?: undefined;
  };

export type ButtonProps = ButtonAsLink | ButtonAsButton;

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    "ats-btn-fx ats-btn-shine ats-btn-glow text-white bg-brand-gradient bg-brand-gradient-hover shadow-ats-btn",
  secondary:
    "ats-btn-fx ats-btn-fill ats-btn-secondary bg-white text-navy border border-[#D4D7F5] hover:border-violet-deep hover:text-primary hover:shadow-[0_10px_22px_-10px_rgba(124,42,232,0.28)]",
  white:
    "ats-btn-fx ats-btn-shine ats-btn-white bg-white text-primary hover:bg-[#F6F4FF] shadow-md hover:shadow-[0_14px_28px_-8px_rgba(16,35,75,0.28)]",
  ghost:
    "ats-btn-fx ats-btn-underline bg-transparent text-navy hover:bg-light-blue hover:text-primary",
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: "h-10 px-5 text-[13.5px]",
  md: "h-[46px] px-6 text-[14.5px]",
  lg: "h-[52px] px-7 text-[15px]",
};

export function Button(props: ButtonProps) {
  const {
    children,
    variant = "primary",
    size = "md",
    showArrow = false,
    className,
  } = props;

  const hasCustomDisplay =
    typeof className === "string" &&
    /(?:^|\s)(hidden|block|flex|grid|inline-block|inline-flex)(?:\s|$)/.test(
      className
    );

  const classes = cn(
    "group items-center justify-center rounded-full font-semibold whitespace-nowrap cursor-pointer",
    !hasCustomDisplay && "inline-flex",
    variantClasses[variant],
    sizeClasses[size],
    className
  );

  const content = (
    <span className="relative z-10 inline-flex items-center gap-2">
      {children}
      {showArrow && (
        <ArrowRight className="w-4 h-4 transition-transform duration-300 ease-out group-hover:translate-x-1" />
      )}
    </span>
  );

  if (typeof props.href === "string") {
    return (
      <Link href={props.href} onClick={props.onClick} className={classes}>
        {content}
      </Link>
    );
  }

  const {
    href: _href,
    variant: _variant,
    size: _size,
    showArrow: _showArrow,
    className: _className,
    children: _children,
    type = "button",
    ...rest
  } = props;
  void _href;
  void _variant;
  void _size;
  void _showArrow;
  void _className;
  void _children;

  return (
    <button type={type} className={classes} {...rest}>
      {content}
    </button>
  );
}
