const testimonials = [
  { quote: "Hartley & Associates handled our family law matter with complete professionalism and compassion. I cannot recommend them highly enough.", author: "V.M.", location: "Manchester" },
  { quote: "Conveyancing completed smoothly and quickly. Always kept informed. Legal fees were exactly what was quoted — no surprises.", author: "D.B.", location: "Salford" },
  { quote: "Our wills and LPAs were handled thoroughly and explained in plain English. Made a complicated process feel simple.", author: "R. & E.T.", location: "Stockport" },
];

export default function Testimonials() {
  return (
    <section className="py-16 bg-[var(--color-surface)]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl font-bold text-[var(--color-primary)] mb-8" style={{ fontFamily: "Georgia, 'Times New Roman', serif" }}>Client testimonials</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t) => (
            <blockquote key={t.author} className="bg-white border-l-4 border-[var(--color-secondary)] p-6 rounded-lg shadow-sm">
              <p className="text-[var(--color-text)] leading-relaxed mb-4">&ldquo;{t.quote}&rdquo;</p>
              <footer className="text-sm font-semibold text-[var(--color-text-muted)]">{t.author} · {t.location}</footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
