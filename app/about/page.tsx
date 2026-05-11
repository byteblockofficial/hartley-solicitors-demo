import type { Metadata } from "next";
export const metadata: Metadata = { title: "About" };

export default function AboutPage() {
  return (
    <section className="py-16">
      <div className="max-w-[800px] mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold text-[var(--color-primary)] mb-6" style={{ fontFamily: "Georgia, 'Times New Roman', serif" }}>About Hartley &amp; Associates</h1>
        <div className="space-y-4 text-[var(--color-text)]">
          <p>Hartley &amp; Associates Solicitors was established in Manchester in 1999. For 25 years we have provided legal advice to individuals and businesses across the city and the wider North West, combining the expertise of a large firm with the personalised service of an independent practice.</p>
          <p>We are authorised and regulated by the Solicitors Regulation Authority (SRA) and hold the Lexcel quality standard — the Law Society&apos;s mark of excellence for legal practice management and client care. Every client receives a dedicated fee-earner and a clear estimate of costs before work begins.</p>
          <p>Our six practice areas cover the most common legal needs of individuals and small businesses: family law, residential conveyancing, wills and probate, employment law, commercial property, and personal injury. We believe in plain language, realistic advice, and being available when you need us.</p>
          <h2 className="text-xl font-semibold text-[var(--color-primary)] mt-6" style={{ fontFamily: "Georgia, 'Times New Roman', serif" }}>Our credentials</h2>
          <ul className="list-disc pl-5 space-y-1 text-sm">
            <li>Authorised and regulated by the SRA</li>
            <li>Lexcel quality standard — Law Society accredited</li>
            <li>25 years established in Manchester</li>
            <li>Free initial consultation — no obligation</li>
            <li>Fixed-fee conveyancing</li>
            <li>No win, no fee personal injury claims</li>
          </ul>
        </div>
        <div className="mt-10">
          <a href="/contact" className="inline-flex items-center gap-2 bg-[var(--color-primary)] hover:bg-[var(--color-primary-dark)] text-white font-semibold px-6 py-3 rounded-md transition-colors">Request a consultation</a>
        </div>
      </div>
    </section>
  );
}
