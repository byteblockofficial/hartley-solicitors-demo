import type { Metadata } from "next";
import Services from "@/components/Services";
export const metadata: Metadata = { title: "Practice areas" };

export default function ServicesPage() {
  return (
    <div className="py-8">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 mb-8">
        <h1 className="text-3xl font-bold text-[var(--color-primary)] mb-2" style={{ fontFamily: "Georgia, 'Times New Roman', serif" }}>Practice areas</h1>
        <p className="text-[var(--color-text-muted)]">Free initial consultation available for all enquiries. Call 0161 000 0003 or use our online form.</p>
      </div>
      <Services />
    </div>
  );
}
