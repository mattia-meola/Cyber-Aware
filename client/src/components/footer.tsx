import { Link } from 'wouter';
import BrandMark from './brand-mark';
import { useLanguage } from '../contexts/LanguageContext';

const divisions = [
  { href: '/divisioni/mosaic', label: 'MOSAIC' },
  { href: '/divisioni/civis', label: 'CIVIS' },
  { href: '/divisioni/academy', label: 'CyberAware Academy' },
  { href: '/divisioni/kids', label: 'CyberAware Kids' },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const { t } = useLanguage();

  return (
    <footer className="bg-[#10243A] text-white">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <Link href="/" className="inline-flex items-center gap-3 rounded-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#38D6C0]">
            <BrandMark className="h-10 w-10" />
            <span className="text-xl font-bold tracking-tight">Cyber<span className="text-[#38D6C0]">Aware</span></span>
          </Link>
          <p className="mt-4 max-w-sm text-sm leading-6 text-slate-300">{t("footer.description")}</p>
        </div>

        <nav aria-label={t("footer.explore")}>
          <h2 className="text-sm font-bold uppercase tracking-wider text-[#38D6C0]">{t("footer.explore")}</h2>
          <ul className="mt-4 space-y-3 text-sm text-slate-300">
            <li><Link href="/" className="hover:text-white focus-visible:underline">{t("footer.homepage")}</Link></li>
            <li><Link href="/progetto" className="hover:text-white focus-visible:underline">{t("footer.project")}</Link></li>
            <li><Link href="/contatti" className="hover:text-white focus-visible:underline">{t("nav.contacts")}</Link></li>
          </ul>
        </nav>

        <nav aria-label={t("footer.learn_more")}>
          <h2 className="text-sm font-bold uppercase tracking-wider text-[#38D6C0]">{t("footer.learn_more")}</h2>
          <ul className="mt-4 space-y-3 text-sm text-slate-300">
            <li><Link href="/risorse" className="hover:text-white focus-visible:underline">{t("resources")}</Link></li>
            <li><Link href="/notizie" className="hover:text-white focus-visible:underline">{t("news")}</Link></li>
            <li><Link href="/press" className="hover:text-white focus-visible:underline">{t("nav.press")}</Link></li>
            <li><Link href="/accessibilita" className="hover:text-white focus-visible:underline">{t("footer.accessibility")}</Link></li>
          </ul>
        </nav>

        <nav aria-label={t("footer.divisions")}>
          <h2 className="text-sm font-bold uppercase tracking-wider text-[#38D6C0]">{t("footer.divisions")}</h2>
          <ul className="mt-4 space-y-3 text-sm text-slate-300">
            {divisions.map((division) => (
              <li key={division.href}><Link href={division.href} className="hover:text-white focus-visible:underline">{division.label}</Link></li>
            ))}
          </ul>
        </nav>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-5 text-xs text-slate-400 sm:flex-row sm:items-center sm:justify-between">
          <p>© {currentYear} CyberAware. {t("footer.copyright")}</p>
          <nav aria-label={t("footer.legal_notes")} className="flex flex-wrap gap-4"><Link href="/privacy" className="hover:text-white underline">{t("footer.privacy_policy")}</Link><Link href="/cookie" className="hover:text-white underline">{t("footer.cookie_policy")}</Link><Link href="/note-legali" className="hover:text-white underline">{t("footer.legal_notes")}</Link><Link href="/accessibilita" className="hover:text-white underline">{t("footer.accessibility")}</Link></nav>
        </div>
      </div>
    </footer>
  );
}
