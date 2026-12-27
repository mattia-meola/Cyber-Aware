import { Link } from 'wouter';
import BrandMark from './brand-mark';

const divisions = [
  { href: '/divisioni/mosaic', label: 'MOSAIC' },
  { href: '/divisioni/civis', label: 'CIVIS' },
  { href: '/divisioni/academy', label: 'CyberAware Academy' },
  { href: '/divisioni/kids', label: 'CyberAware Kids' },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#10243A] text-white">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <Link href="/" className="inline-flex items-center gap-3 rounded-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#38D6C0]">
            <BrandMark className="h-10 w-10" />
            <span className="text-xl font-bold tracking-tight">Cyber<span className="text-[#38D6C0]">Aware</span></span>
          </Link>
          <p className="mt-4 max-w-sm text-sm leading-6 text-slate-300">Un ecosistema di progetti con identità e destinatari differenti, uniti da una visione comune.</p>
        </div>

        <nav aria-label="Navigazione nel footer">
          <h2 className="text-sm font-bold uppercase tracking-wider text-[#38D6C0]">Esplora</h2>
          <ul className="mt-4 space-y-3 text-sm text-slate-300">
            <li><Link href="/" className="hover:text-white focus-visible:underline">Homepage</Link></li>
            <li><Link href="/divisioni" className="hover:text-white focus-visible:underline">Tutte le divisioni</Link></li>
            <li><Link href="/progetto" className="hover:text-white focus-visible:underline">Il progetto</Link></li>
            <li><Link href="/contatti" className="hover:text-white focus-visible:underline">Contatti</Link></li>
            <li><Link href="/press" className="hover:text-white focus-visible:underline">Press Center</Link></li>
          </ul>
        </nav>

        <nav aria-label="Altre pagine">
          <h2 className="text-sm font-bold uppercase tracking-wider text-[#38D6C0]">Approfondisci</h2>
          <ul className="mt-4 space-y-3 text-sm text-slate-300">
            <li><Link href="/risorse" className="hover:text-white focus-visible:underline">Risorse</Link></li>
            <li><Link href="/notizie" className="hover:text-white focus-visible:underline">Notizie</Link></li>
            <li><Link href="/press" className="hover:text-white focus-visible:underline">Press Center</Link></li>
            <li><Link href="/accessibilita" className="hover:text-white focus-visible:underline">Accessibilità</Link></li>
          </ul>
        </nav>

        <nav aria-label="Divisioni CyberAware">
          <h2 className="text-sm font-bold uppercase tracking-wider text-[#38D6C0]">Le divisioni</h2>
          <ul className="mt-4 space-y-3 text-sm text-slate-300">
            {divisions.map((division) => (
              <li key={division.href}><Link href={division.href} className="hover:text-white focus-visible:underline">{division.label}</Link></li>
            ))}
          </ul>
        </nav>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-5 text-xs text-slate-400 sm:flex-row sm:items-center sm:justify-between">
          <p>© {currentYear} CyberAware. Tutti i diritti riservati.</p>
          <nav aria-label="Informazioni legali" className="flex flex-wrap gap-4"><Link href="/privacy" className="hover:text-white underline">Privacy Policy</Link><Link href="/cookie" className="hover:text-white underline">Cookie Policy</Link><Link href="/note-legali" className="hover:text-white underline">Note legali</Link><Link href="/accessibilita" className="hover:text-white underline">Accessibilità</Link></nav>
        </div>
      </div>
    </footer>
  );
}
