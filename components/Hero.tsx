export default function Hero() {
  return (
    <section className="bg-[var(--color-primary)] text-white py-20">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <span className="inline-block border border-[var(--color-secondary)] text-[var(--color-secondary)] text-sm font-medium px-3 py-1.5 rounded mb-6">Free initial consultation — no obligation</span>
          <h1 className="text-4xl sm:text-5xl font-bold leading-tight mb-4" style={{ fontFamily: "Georgia, 'Times New Roman', serif" }}>Legal expertise, personal service</h1>
          <p className="text-white/80 text-lg mb-8">SRA regulated · Lexcel accredited · Serving Manchester for 25 years</p>
          <div className="flex flex-wrap gap-4">
            <a href="/contact" className="inline-flex items-center gap-2 bg-[var(--color-secondary)] hover:bg-[var(--color-secondary-dark)] text-white font-semibold px-6 py-3.5 rounded-md transition-colors">Request a consultation</a>
            <a href="/services" className="inline-flex items-center gap-2 border border-white/40 hover:border-white text-white font-semibold px-6 py-3.5 rounded-md transition-colors">Our practice areas</a>
          </div>
          <div className="flex items-center gap-2 mt-8">
            <span className="text-white text-xl font-bold">4.8★</span>
            <span className="text-white/70 text-sm">from 52 Google reviews · 25 years established</span>
          </div>
        </div>
      </div>
    </section>
  );
}
