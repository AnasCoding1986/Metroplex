import * as React from "react";
import type { ContentStatus } from "@/lib/types";

export interface ImagePlaceholderProps extends React.HTMLAttributes<HTMLDivElement> {
  name: string;
  status?: ContentStatus;
}

export const ImagePlaceholder = React.forwardRef<HTMLDivElement, ImagePlaceholderProps>(
  ({ name, status = "asset_needed", className, ...props }, ref) => {
    // Only render if the status is actually indicating an asset is needed or pending.
    // In some contexts, we might want to forcefully render it for testing, 
    // but the constraint says: "ImagePlaceholder only renders when an image path is null/pending"
    // We'll trust the parent component to only render this when necessary, but we can also
    // visually indicate the status in the text.
    
    // The placeholder must look deliberately unfinished.
    return (
      <div
        ref={ref}
        className={`flex items-center justify-center w-full h-full min-h-[200px] bg-[var(--bg-elevated)] border border-dashed border-[var(--border-default)] rounded-[var(--radius-md)] p-4 ${className || ""}`.trim()}
        {...props}
      >
        <span className="text-[var(--text-muted)] font-body text-small text-center uppercase tracking-wider">
          [Photo: {name} &mdash; {status.replace("_", " ").toUpperCase()}]
        </span>
      </div>
    );
  }
);
ImagePlaceholder.displayName = "ImagePlaceholder";
