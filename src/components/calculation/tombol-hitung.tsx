"use client";

import { useActionState } from "react";

import { jalankanPerhitungan } from "@/app/(app)/perhitungan/actions";

export function TombolHitung({
  label = "Hitung",
  disabled = false,
}: {
  label?: string;
  disabled?: boolean;
}) {
  const [status, formAction, pending] = useActionState(jalankanPerhitungan, null);

  return (
    <form action={formAction} className="flex flex-col items-start gap-2">
      <button
        type="submit"
        disabled={pending || disabled}
        className="h-11 rounded-lg bg-foreground px-6 text-sm font-medium text-background transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
      >
        {pending ? "Menghitung…" : label}
      </button>
      {status && (
        <p role="alert" className="text-sm text-negative">
          {status.message}
        </p>
      )}
    </form>
  );
}