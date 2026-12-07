export default function RepoSkeleton() {
  return (
    <ul
      aria-busy="true"
      aria-label="Đang tải danh sách repo"
      className="grid gap-3 sm:grid-cols-2"
    >
      {[1, 2, 3, 4].map((n) => (
        <li
          key={n}
          className="h-24 animate-pulse rounded-xl border border-paper-border bg-paper-subtle dark:border-charcoal-border dark:bg-charcoal-subtle"
        />
      ))}
    </ul>
  );
}