/** Marks anything that is illustrative, so it is never mistaken for real work. */
export function SampleTag({ children = "Sample" }: { children?: string }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-dashed border-control px-2.5 py-0.5 text-sm text-muted">
      {children}
    </span>
  );
}
