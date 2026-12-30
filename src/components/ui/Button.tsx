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
    "text-white bg-gradient-to-r from-[#1769E8] to-[#1D7CF2] hover:from-[#1055C4] hover:to-[#1769E8] shadow-ats-btn",
  secondary:
    "bg-white text-navy border border-[#CBD9EE] hover:border-primary hover:text-primary",
  white: "bg-white text-primary hover:bg-[#F4F9FF] shadow-md",
  ghost: "bg-transparent text-navy hover:bg-light-blue hover:text-primary",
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
    "group items-center justify-center gap-2 rounded-full font-semibold whitespace-nowrap transition-all hover:-translate-y-px cursor-pointer",
    !hasCustomDisplay && "inline-flex",
    variantClasses[variant],
    sizeClasses[size],
    className
  );

  const content = (
    <>
      {children}
      {showArrow && (
        <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
      )}
    </>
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
