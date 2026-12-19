import { FormMasuk } from "@/components/auth/form-masuk";

export const metadata = { title: "Masuk" };
export const instant = false;

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ next?: string; error?: string }>;
}) {
  const { next, error } = await searchParams;
  const tujuan = next && next.startsWith("/") && !next.startsWith("//") ? next : "/dashboard";

  return (
    <div>
      {error && (
        <p className="mb-4 rounded-lg border border-border bg-raised p-4 text-sm text-muted">
          Tautan masuk tidak valid. Coba lagi.
        </p>
      )}
      <FormMasuk next={tujuan} />
    </div>
  );
}
