import * as React from "react";
import clsx from "clsx";

export type SelectProps = React.SelectHTMLAttributes<HTMLSelectElement>;

export const Select = React.forwardRef<HTMLSelectElement, SelectProps>(({ className, children, ...props }, ref) => {
  return (
    <select
      ref={ref}
      className={clsx(
        "h-10 w-full rounded-md bg-white/5 border border-white/10 px-3 text-sm outline-none focus-visible:ring-2 ring-[--brand]",
        className
      )}
      {...props}
    >
      {children}
    </select>
  );
});
Select.displayName = "Select";
