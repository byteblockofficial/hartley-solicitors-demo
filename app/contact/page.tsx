import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";
export const metadata: Metadata = { title: "Request a consultation" };

export default function ContactPage() {
  return (
    <section className="py-16">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold text-[var(--color-primary)] mb-2" style={{ fontFamily: "Georgia, 'Times New Roman', serif" }}>Request a consultation</h1>
        <p className="text-[var(--color-text-muted)] mb-10">All enquiries receive a free initial consultation — no obligation and no charge.</p>
        <div className="grid md:grid-cols-2 gap-12">
          <ContactForm />
          <div className="space-y-6">
            <div className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-lg p-6">
              <p className="font-semibold text-[var(--color-primary)] mb-3" style={{ fontFamily: "Georgia, 'Times New Roman', serif" }}>What to expect</p>
              <ul className="text-sm text-[var(--color-text-muted)] space-y-2">
                <li>✓ A 30-minute call or meeting with a qualified solicitor</li>
                <li>✓ Plain-language explanation of your legal position</li>
                <li>✓ A clear cost estimate before any work begins</li>
                <li>✓ No pressure — take as long as you need to decide</li>
              </ul>
            </div>
            <div className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-lg p-6">
              <p className="font-semibold text-[var(--color-primary)] mb-2">Call us directly</p>
              <a href="tel:01610000003" className="text-[var(--color-primary)] font-bold text-lg hover:underline">0161 000 0003</a>
              <p className="text-sm text-[var(--color-text-muted)] mt-1">Monday – Friday, 9am – 5:30pm</p>
            </div>
            <div className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-lg p-6">
              <p className="font-semibold text-[var(--color-primary)] mb-2">SRA regulated</p>
              <p className="text-sm text-[var(--color-text-muted)]">Hartley &amp; Associates Solicitors is authorised and regulated by the Solicitors Regulation Authority.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
