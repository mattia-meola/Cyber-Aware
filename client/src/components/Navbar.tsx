import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "wouter";
import { Menu, X, ChevronDown, ArrowUpRight } from "lucide-react";
import { useLanguage } from "../contexts/LanguageContext";
import LanguageSelector from "./LanguageSelector";
import BrandMark from "./brand-mark";

const Navbar = () => {
  const [location] = useLocation();
  const { t } = useLanguage();
  const [open, setOpen] = useState<"divisions" | "mobile" | null>(null);
  const root = useRef<HTMLElement>(null);
  useEffect(() => { setOpen(null); }, [location]);
  useEffect(() => {
    const key = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(null); };
    const outside = (e: PointerEvent) => { if (root.current && !root.current.contains(e.target as Node)) setOpen(null); };
    document.addEventListener("keydown", key);
    document.addEventListener("pointerdown", outside);
    return () => { document.removeEventListener("keydown", key); document.removeEventListener("pointerdown", outside); };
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
        <div className="hidden sm:block"><LanguageSelector/></div>
        <Link href="/contatti" className="hidden rounded-xl bg-[#10243a] px-4 py-2.5 font-semibold text-white xl:inline-flex">{t("contacts")}</Link>
        <button className="ca-navlink lg:hidden" aria-label={open === "mobile" ? t("close") : t("menu")} aria-expanded={open === "mobile"} onClick={() => setOpen(open === "mobile" ? null : "mobile")}>{open === "mobile" ? <X size={22}/> : <Menu size={22}/>}</button>
      </div>
    </div>
    {open === "mobile" && <div className="absolute right-0 top-full max-h-[75vh] w-full overflow-y-auto border-t bg-white p-4 shadow-xl sm:w-80 lg:hidden">
      <Link href="/" className="ca-navlink w-full" onClick={() => setOpen(null)}>{t("nav.home")}</Link>
      {links.map(([href,label]) => <Link key={href} href={href} className="ca-navlink w-full" aria-current={active(href) ? "page" : undefined} onClick={() => setOpen(null)}>{label}</Link>)}
      <div className="mt-3 border-t pt-3 sm:hidden"><LanguageSelector/></div>
    </div>}
  </nav>;
};
export default Navbar;
