// Admin layout — minimal, no store navbar/footer.
// Auth is enforced by middleware.ts at the edge — not here.

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-[var(--bg)]">
      {children}
    </div>
  );
}
