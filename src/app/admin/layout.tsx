import type { ReactNode } from "react";

export default function AdminLayout({ children }: { children: ReactNode }) {
  return (
    <div className="container mx-auto max-w-7xl p-8">
      <h1 className="mb-8 text-4xl font-bold">Admin Panel</h1>
      {children}
    </div>
  );
}
