import { CircleCheck } from "lucide-react";
import type { ReactNode } from "react";

type FormMessageProps = {
  tone?: "error" | "success";
  children: ReactNode;
};

export function FormMessage({ tone = "error", children }: FormMessageProps) {
  const isSuccess = tone === "success";

  return (
    <div
      role={isSuccess ? "status" : "alert"}
      className={`flex items-start gap-2 rounded-xl border px-3.5 py-3 text-sm ${
        isSuccess
          ? "border-success/30 bg-success-surface text-success"
          : "border-destructive/30 bg-destructive-surface text-destructive"
      }`}
    >
      {isSuccess && (
        <CircleCheck className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
      )}
      <p>{children}</p>
    </div>
  );
}
