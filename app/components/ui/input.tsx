import * as React from "react";
import clsx from "clsx";

export type InputProps = React.InputHTMLAttributes<HTMLInputElement>;

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, ...props }, ref) => {
    return (
      <input
        ref={ref}
        className={clsx(
          "flex h-10 w-full rounded-md bg-white/5 border border-white/10 px-3 py-2 text-sm outline-none placeholder:text-white/40 focus-visible:ring-2 ring-[--brand]",
          className
        )}
        {...props}
      />
    );
  }
);
Input.displayName = "Input";
