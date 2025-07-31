
export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="admin-theme bg-background min-h-screen">
        {children}
    </div>
  );
}
