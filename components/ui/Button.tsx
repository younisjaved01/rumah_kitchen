import Link from "next/link";
import { cn } from "@/lib/utils/cn";

const base =
  "inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-transform duration-150 ease-out active:scale-[0.97] focus-visible:outline-3 focus-visible:outline-turmeric disabled:opacity-50 disabled:pointer-events-none";

const variants = {
  primary: "bg-chilli text-cream hover:bg-chilli-dark shadow-[var(--shadow-warm)]",
  secondary: "bg-turmeric text-charcoal hover:bg-turmeric-dark",
  outline:
    "border-2 border-charcoal/15 text-charcoal hover:border-chilli hover:text-chilli bg-transparent",
  ghost: "text-charcoal hover:text-chilli bg-transparent",
  inverse: "bg-cream text-charcoal hover:bg-white",
};

const sizes = {
  sm: "px-4 py-2 text-sm",
  md: "px-6 py-3 text-sm sm:text-base",
  lg: "px-8 py-4 text-base sm:text-lg",
};

type CommonProps = {
  children: React.ReactNode;
  variant?: keyof typeof variants;
  size?: keyof typeof sizes;
  className?: string;
  icon?: React.ReactNode;
};

type ButtonAsLink = CommonProps & {
  href: string;
  external?: boolean;
};

type ButtonAsButton = CommonProps &
  React.ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: undefined;
  };

export function Button(props: ButtonAsLink | ButtonAsButton) {
  const { children, variant = "primary", size = "md", className, icon } = props;
  const classes = cn(base, variants[variant], sizes[size], className);

  if ("href" in props && props.href) {
    const { href, external } = props;
    if (external) {
      return (
        <a href={href} className={classes} target="_blank" rel="noopener noreferrer">
          {icon}
          {children}
        </a>
      );
    }
    return (
      <Link href={href} className={classes}>
        {icon}
        {children}
      </Link>
    );
  }

  const {
    type = "button",
    variant: _variant,
    size: _size,
    className: _className,
    icon: _icon,
    children: _children,
    ...rest
  } = props as ButtonAsButton;
  void _variant;
  void _size;
  void _className;
  void _icon;
  void _children;
  return (
    <button type={type} className={classes} {...rest}>
      {icon}
      {children}
    </button>
  );
}
