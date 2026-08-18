import * as React from "react";

export interface SectionLabelProps extends React.HTMLAttributes<HTMLSpanElement> {}

export const SectionLabel = React.forwardRef<HTMLSpanElement, SectionLabelProps>(
  ({ className, ...props }, ref) => {
    return (
      <span
        ref={ref}
        className={`block text-section-label mb-4 ${className || ""}`.trim()}
        {...props}
      />
    );
  }
);
SectionLabel.displayName = "SectionLabel";
