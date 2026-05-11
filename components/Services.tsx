const areas = [
  { name: "Family law", desc: "Divorce, separation, financial settlements, children arrangements, and cohabitation disputes. Sensitive and practical." },
  { name: "Conveyancing", desc: "Residential buying, selling, remortgaging, and transfer of equity. Fixed-fee transparency guaranteed." },
  { name: "Wills & probate", desc: "Will drafting, Lasting Powers of Attorney, and full estate administration. Future-proof your affairs." },
  { name: "Employment law", desc: "Unfair dismissal, settlement agreements, discrimination claims, and restrictive covenants advice." },
  { name: "Commercial property", desc: "Lease negotiations, commercial purchases, and landlord and tenant disputes." },
  { name: "Personal injury", desc: "No win, no fee claims for accidents at work, road traffic accidents, and public liability." },
];

export default function Services() {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl font-bold text-[var(--color-primary)] mb-8" style={{ fontFamily: "Georgia, 'Times New Roman', serif" }}>Practice areas</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {areas.map((s) => (
            <div key={s.name} className="bg-[var(--color-surface)] border-l-4 border-[var(--color-secondary)] rounded-lg p-6">
              <h3 className="font-semibold text-[var(--color-primary)] mb-2">{s.name}</h3>
              <p className="text-sm text-[var(--color-text-muted)]">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
