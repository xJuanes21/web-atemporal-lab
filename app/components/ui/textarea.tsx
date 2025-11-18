import * as React from "react";
import clsx from "clsx";

export type TextareaProps = React.TextareaHTMLAttributes<HTMLTextAreaElement>;

export const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, ...props }, ref) => {
    return (
      <textarea
        ref={ref}
        className={clsx(
          "flex w-full rounded-md bg-white/5 border border-white/10 px-3 py-2 text-sm outline-none placeholder:text-white/40 focus-visible:ring-2 ring-[--brand]",
          className
        )}
        {...props}
      />
    );
  }
);
Textarea.displayName = "Textarea";
