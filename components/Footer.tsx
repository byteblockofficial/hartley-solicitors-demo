import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-[var(--color-primary)] text-white">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-3 gap-8">
          <div>
            <p className="font-bold text-lg mb-2 italic" style={{ fontFamily: "Georgia, 'Times New Roman', serif" }}>Hartley &amp; Associates</p>
            <p className="text-white/70 text-sm">SRA regulated solicitors in Manchester. Lexcel accredited. Established 1999.</p>
          </div>
          <nav aria-label="Footer navigation">
            <p className="font-semibold mb-3">Practice areas</p>
            <ul className="space-y-2">
              {[{href:"/services",label:"Family Law"},{href:"/services",label:"Conveyancing"},{href:"/services",label:"Wills & Probate"},{href:"/services",label:"Employment"}].map((l)=>(
                <li key={l.label}><Link href={l.href} className="text-white/70 hover:text-white text-sm transition-colors">{l.label}</Link></li>
              ))}
            </ul>
          </nav>
          <div>
            <p className="font-semibold mb-3">Contact</p>
            <p className="text-white/70 text-sm mb-1"><a href="tel:01610000003" className="hover:text-white transition-colors">0161 000 0003</a></p>
            <p className="text-white/70 text-sm mb-1"><a href="mailto:enquiries@hartley-solicitors.demo" className="hover:text-white transition-colors">enquiries@hartley-solicitors.demo</a></p>
            <p className="text-white/70 text-sm">Manchester City Centre</p>
          </div>
        </div>
        <div className="border-t border-white/10 mt-10 pt-6 text-white/50 text-xs text-center">
          &copy; {new Date().getFullYear()} Hartley &amp; Associates Solicitors. SRA regulated. Demo site.
        </div>
      </div>
    </footer>
  );
}
