import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Panel · Cabaña El Hualle",
  robots: { index: false, follow: false },
};

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return <div className="min-h-screen bg-niebla text-bosque">{children}</div>;
}
