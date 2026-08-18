import * as React from "react";

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost";
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", asChild = false, ...props }, ref) => {
    const baseStyles = "inline-flex items-center justify-center font-body font-semibold text-button transition-[filter,border-color,background-color] duration-150 ease-out disabled:opacity-50 disabled:pointer-events-none";
    
    // Primary: solid whatsapp green, dark text, sm radius, hover brightness
    // Secondary: transparent fill, 1px border default, text primary, hover border brightens
    // Ghost: no border/bg, underline on hover
    const variants = {
      primary: "bg-[var(--cta-whatsapp)] text-[var(--bg-default)] rounded-[var(--radius-sm)] px-6 py-3 hover:brightness-110",
      secondary: "bg-transparent border border-[var(--border-default)] text-[var(--text-primary)] rounded-[var(--radius-sm)] px-6 py-3 hover:border-[var(--text-primary)]",
      ghost: "bg-transparent text-[var(--text-primary)] px-4 py-2 hover:underline underline-offset-4 decoration-1",
    };

    const variantStyles = variants[variant];
    const combinedClasses = `${baseStyles} ${variantStyles} ${className || ""}`.trim();

    return (
      <button
        ref={ref}
        className={combinedClasses}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button };
