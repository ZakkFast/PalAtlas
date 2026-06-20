import type { ComponentPropsWithoutRef, ReactElement } from "react";
import { cloneElement, isValidElement } from "react";
import { cn } from "@/lib/cn";

type ButtonProps = ComponentPropsWithoutRef<"button"> & {
  asChild?: false;
};

type ButtonAsChildProps = {
  asChild: true;
  children: ReactElement<{ className?: string }>;
  className?: string;
};

const buttonClasses =
  "inline-flex items-center justify-center rounded-lg bg-[var(--accent)] px-4 py-2 text-sm font-semibold text-[var(--accent-foreground)] shadow-[0_12px_30px_rgba(86,223,243,0.18)] hover:bg-[var(--accent-hover)]";

export function Button(props: ButtonProps | ButtonAsChildProps) {
  if (props.asChild) {
    const { children, className } = props;

    if (!isValidElement(children)) {
      return null;
    }

    return cloneElement(children, {
      className: cn(buttonClasses, children.props.className, className),
    });
  }

  const { className, type = "button", ...buttonProps } = props;

  return (
    <button
      className={cn(buttonClasses, className)}
      type={type}
      {...buttonProps}
    />
  );
}
