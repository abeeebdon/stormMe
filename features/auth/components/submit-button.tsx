import { Button } from "@/components/ui/button";
import type { ButtonHTMLAttributes, ReactNode } from "react";

type SubmitButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  children: ReactNode;
};

export function SubmitButton({
  children,
  className,
  ...props
}: SubmitButtonProps) {
  return (
    <Button
      {...props}
      className={`h-11 w-full rounded-xl text-sm font-semibold ${className ?? ""}`}
    >
      {children}
    </Button>
  );
}
