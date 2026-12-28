import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "wouter";
import { Menu, X, ChevronDown, ArrowUpRight, Search } from "lucide-react";
import { useLanguage } from "../contexts/LanguageContext";
import LanguageSelector from "./LanguageSelector";
import BrandMark from "./brand-mark";

const searchPages = [
  { href: "/", title: "Home", description: "Presentazione generale di CyberAware" },
  { href: "/progetto", title: "Il progetto", description: "Identità, missione, visione e organizzazione" },
  { href: "/divisioni", title: "Divisioni", description: "Panoramica dei progetti e delle iniziative" },
  { href: "/notizie", title: "Notizie", description: "Comunicazioni e aggiornamenti istituzionali" },
  { href: "/risorse", title: "Risorse", description: "Biblioteca e materiali introduttivi" },
  { href: "/press", title: "Press Center", description: "Informazioni per la stampa" },
  { href: "/contatti", title: "Contatti", description: "Informazioni e modalità di contatto" },
  { href: "/accessibilita", title: "Accessibilità", description: "Informazioni sull’accessibilità del sito" },
];

const Navbar = () => {
  const [location] = useLocation();
  const { t } = useLanguage();
  const [open, setOpen] = useState<"divisions" | "mobile" | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const filteredPages = searchPages.filter((page) =>
    (page.title + " " + page.description).toLocaleLowerCase().includes(searchQuery.trim().toLocaleLowerCase())
  );
  const root = useRef<HTMLElement>(null);
  useEffect(() => { setOpen(null); setSearchOpen(false); setSearchQuery(""); }, [location]);
  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(null);
        setSearchOpen(false);
      }
    };
    const outside = (e: PointerEvent) => {
      if (root.current && !root.current.contains(e.target as Node)) {
        setOpen(null);
        setSearchOpen(false);
      }
    };
    document.addEventListener("keydown", key);
    document.addEventListener("pointerdown", outside);
    return () => {
      document.removeEventListener("keydown", key);
      document.removeEventListener("pointerdown", outside);
    };
  }, []);
  const divisions = [
    ["/divisioni/mosaic", "MOSAIC"], ["/divisioni/civis", "CIVIS"],
    ["/divisioni/academy", "CyberAware Academy"], ["/divisioni/kids", "CyberAware Kids"]
  ];
  const links = [
    ["/progetto", t("nav.project")], ["/divisioni", t("nav.divisions")], ["/minacce", t("threats")],
    ["/sicurezza", t("security")], ["/risorse", t("resources")], ["/notizie", t("news")],
    ["/contatti", t("contacts")], ["/press", t("nav.press")], ["/profilo", t("profile")], ["/login", t("login")], ["/signup", t("signup")]
  ];
  const active = (href: string) => location === href || (href === "/divisioni" && location.startsWith("/divisioni/"));
  return <nav ref={root} className="ca-header sticky top-0 z-40" aria-label={t("navigation")}>
    <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 lg:px-8">
      <Link href="/" onClick={() => setOpen(null)} className="flex items-center gap-2 shrink-0" aria-label="CyberAware Home">
        <BrandMark/><span className="text-xl font-bold tracking-tight text-[#10243a]">Cyber<span className="text-teal-700">Aware</span></span>
      </Link>
      <div className="hidden items-center gap-1 lg:flex">
        <Link href="/progetto" className="ca-navlink" aria-current={active("/progetto") ? "page" : undefined}>{t("nav.project")}</Link>
        <div className="relative">
          <button className="ca-navlink" aria-expanded={open === "divisions"} aria-controls="division-menu" onClick={() => setOpen(open === "divisions" ? null : "divisions")}>{t("nav.divisions")} <ChevronDown size={16}/></button>
          {open === "divisions" && <div id="division-menu" className="ca-panel absolute left-0 top-full mt-2 w-72 bg-white p-3">
            <Link href="/divisioni" className="ca-navlink w-full" onClick={() => setOpen(null)}>{t("nav.all_divisions")} <ArrowUpRight size={16}/></Link>
            {divisions.map(([href,label]) => <Link key={href} href={href} className="ca-navlink w-full" aria-current={active(href) ? "page" : undefined} onClick={() => setOpen(null)}>{label}</Link>)}
          </div>}
        </div>
        {links.slice(2,6).map(([href,label]) => <Link key={href} href={href} className="ca-navlink" aria-current={active(href) ? "page" : undefined}>{label}</Link>)}
      </div>
      <div className="flex items-center gap-3">
        <button
          type="button"
          className="ca-navlink inline-flex items-center gap-2"
          aria-label="Apri la ricerca del sito"
          aria-expanded={searchOpen}
          aria-controls="site-search-panel"
          onClick={() => { setSearchOpen((value) => !value); setOpen(null); }}
        ><Search size={18}/><span className="hidden xl:inline">Cerca</span></button>
        <div className="hidden sm:block"><LanguageSelector/></div>
        <Link href="/contatti" className="hidden rounded-xl bg-[#10243a] px-4 py-2.5 font-semibold text-white xl:inline-flex">{t("contacts")}</Link>
        <button className="ca-navlink lg:hidden" aria-label={open === "mobile" ? t("close") : t("menu")} aria-expanded={open === "mobile"} onClick={() => setOpen(open === "mobile" ? null : "mobile")}>{open === "mobile" ? <X size={22}/> : <Menu size={22}/>}</button>
      </div>
    </div>
    {searchOpen && <section id="site-search-panel" aria-label="Ricerca nel sito" className="absolute right-4 top-full z-50 mt-2 w-[min(92vw,28rem)] rounded-2xl border border-slate-200 bg-white p-4 text-slate-900 shadow-2xl">
      <label htmlFor="site-search-input" className="mb-2 block text-sm font-semibold text-slate-700">Cerca nelle pagine istituzionali</label>
      <input id="site-search-input" type="search" autoFocus value={searchQuery} onChange={(event) => setSearchQuery(event.target.value)} placeholder="Es. progetto, risorse, contatti…" className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none transition focus:border-teal-700 focus:ring-2 focus:ring-teal-700/20" />
      <div className="mt-3 max-h-72 overflow-y-auto" aria-live="polite">
        {filteredPages.length > 0 ? filteredPages.map((page) => (
          <Link key={page.href} href={page.href} onClick={() => setSearchOpen(false)} className="block rounded-xl px-3 py-3 hover:bg-slate-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-teal-700">
            <span className="block font-semibold text-[#10243a]">{page.title}</span>
            <span className="mt-1 block text-sm text-slate-600">{page.description}</span>
          </Link>
        )) : <p className="px-3 py-4 text-sm text-slate-600">Nessuna pagina istituzionale trovata. Prova con un altro termine.</p>}
      </div>
      <p className="mt-2 border-t border-slate-100 pt-2 text-xs text-slate-500">La ricerca comprende le pagine informative generali del sito.</p>
    </section>}
    {open === "mobile" && <div className="absolute right-0 top-full max-h-[75vh] w-full overflow-y-auto border-t bg-white p-4 shadow-xl sm:w-80 lg:hidden">
      <Link href="/" className="ca-navlink w-full" onClick={() => setOpen(null)}>{t("nav.home")}</Link>
      {links.map(([href,label]) => <Link key={href} href={href} className="ca-navlink w-full" aria-current={active(href) ? "page" : undefined} onClick={() => setOpen(null)}>{label}</Link>)}
      <div className="mt-3 border-t pt-3 sm:hidden"><LanguageSelector/></div>
    </div>}
  </nav>;
};
export default Navbar;
