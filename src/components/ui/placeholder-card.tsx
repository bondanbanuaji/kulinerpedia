interface PlaceholderCardProps {
  title: string;
  children: React.ReactNode;
}

export function PlaceholderCard({ title, children }: PlaceholderCardProps) {
  return (
    <section className="rounded-xl border border-border bg-surface p-6">
      <div className="mb-3 inline-flex rounded-full bg-raised px-3 py-1 text-xs font-medium text-accent">
        {title}
      </div>
      <div className="text-sm leading-7 text-muted">{children}</div>
    </section>
  );
}
