"use client";

import { useActionState } from "react";

import { jalankanPerhitungan } from "@/app/perhitungan/actions";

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
        className="rounded-lg bg-emerald-600 px-6 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-emerald-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {pending ? "Menghitung…" : label}
      </button>
      {status && (
        <p role="alert" className="text-sm text-red-700">
          {status.message}
        </p>
      )}
    </form>
  );
}