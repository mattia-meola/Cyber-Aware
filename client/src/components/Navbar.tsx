import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "wouter";
import { X, ChevronDown, ArrowUpRight, PanelRightOpen } from "lucide-react";
import { useLanguage } from "../contexts/LanguageContext";
import LanguageSelector from "./LanguageSelector";
import BrandMark from "./brand-mark";

const Navbar = () => {
  const [location] = useLocation();
  const { t } = useLanguage();
  const [open, setOpen] = useState<"divisions" | null>(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const root = useRef<HTMLElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const sidebarRef = useRef<HTMLElement>(null);
  useEffect(() => { setOpen(null); setSidebarOpen(false); }, [location]);
  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(null);
        setSidebarOpen(false);
      }
    };
    const outside = (e: PointerEvent) => {
      if (root.current && !root.current.contains(e.target as Node)) {
        setOpen(null);
        setSidebarOpen(false);
      }
    };
    document.addEventListener("keydown", key);
    document.addEventListener("pointerdown", outside);
    return () => {
      document.removeEventListener("keydown", key);
      document.removeEventListener("pointerdown", outside);
    };
  }, []);
  useEffect(() => {
    if (!sidebarOpen) return;
    const panel = sidebarRef.current;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const getFocusable = () => panel?.querySelectorAll<HTMLElement>(
      'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
    ) ?? [];
    getFocusable()[0]?.focus();

    const trapFocus = (event: KeyboardEvent) => {
      if (event.key !== "Tab") return;
      const items = getFocusable();
      if (!items.length) {
        event.preventDefault();
        return;
      }
      const first = items[0];
      const last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", trapFocus);
    return () => {
      document.removeEventListener("keydown", trapFocus);
      document.body.style.overflow = previousOverflow;
      menuButtonRef.current?.focus();
    };
  }, [sidebarOpen]);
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
      <Link href="/" onClick={() => setOpen(null)} className="flex items-center gap-2 shrink-0" aria-label={"CyberAware " + t("nav.home")}>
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
          ref={menuButtonRef}
          type="button"
          className="ca-navlink inline-flex items-center gap-2"
          aria-label={t("menu")}
          aria-expanded={sidebarOpen}
          aria-controls="site-sidebar"
          onClick={() => { setSidebarOpen((value) => !value); setOpen(null); }}
        ><PanelRightOpen size={19}/><span className="hidden xl:inline">{t("menu")}</span></button>
        <div className="hidden sm:block"><LanguageSelector/></div>
        <Link href="/contatti" className="hidden rounded-xl bg-[#10243a] px-4 py-2.5 font-semibold text-white xl:inline-flex">{t("nav.contacts")}</Link>

      </div>
    </div>
    {sidebarOpen && <>
      <button type="button" aria-label={t("close")} className="fixed inset-0 z-[60] cursor-default bg-slate-950/45 backdrop-blur-[2px]" onClick={() => setSidebarOpen(false)} />
      <aside ref={sidebarRef} id="site-sidebar" role="dialog" aria-modal="true" aria-label={t("navigation")} className="fixed inset-y-0 right-0 z-[70] flex h-[100dvh] max-h-[100dvh] w-[min(92vw,26rem)] flex-col overflow-x-hidden overflow-y-auto overscroll-contain border-l border-slate-200 bg-white p-6 text-slate-900 shadow-2xl">
        <div className="mb-6 flex items-center justify-between border-b border-slate-200 pb-5">
          <div className="flex items-center gap-2"><BrandMark/><span className="text-lg font-bold text-[#10243a]">Cyber<span className="text-teal-700">Aware</span></span></div>
          <button type="button" className="rounded-lg p-2 text-slate-600 hover:bg-slate-100" aria-label={t("close")} onClick={() => setSidebarOpen(false)}><X size={21}/></button>
        </div>
        <nav aria-label={t("navigation")} className="flex flex-col gap-1">
          <Link href="/" className="ca-navlink w-full" aria-current={active("/") ? "page" : undefined} onClick={() => setSidebarOpen(false)}>{t("nav.home")}</Link>
          {links.slice(0, 1).map(([href, label]) => <Link key={href} href={href} className="ca-navlink w-full" aria-current={active(href) ? "page" : undefined} onClick={() => setSidebarOpen(false)}>{label}</Link>)}
          <div className="my-2 border-t border-slate-200"/>
          <p className="px-3 py-2 text-xs font-bold uppercase tracking-wider text-slate-500">{t("nav.divisions")}</p>
          <Link href="/divisioni" className="ca-navlink w-full" onClick={() => setSidebarOpen(false)}>{t("nav.all_divisions")}</Link>
          {divisions.map(([href, label]) => <Link key={href} href={href} className="ca-navlink w-full" aria-current={active(href) ? "page" : undefined} onClick={() => setSidebarOpen(false)}>{label}</Link>)}
          <div className="my-2 border-t border-slate-200"/>
          {links.slice(2, 8).map(([href, label]) => <Link key={href} href={href} className="ca-navlink w-full" aria-current={active(href) ? "page" : undefined} onClick={() => setSidebarOpen(false)}>{label}</Link>)}
          <div className="my-3 border-t border-slate-200"/>
          <p className="px-3 py-2 text-xs font-bold uppercase tracking-wider text-slate-500">{t("account")}</p>
          {links.slice(8, 9).map(([href, label]) => <Link key={href} href={href} className="ca-navlink w-full" aria-current={active(href) ? "page" : undefined} onClick={() => setSidebarOpen(false)}>{label}</Link>)}
          <Link href="/login" className="flex w-full items-center justify-center rounded-xl border border-[#10243a] px-4 py-3 font-semibold text-[#10243a] transition hover:bg-slate-50" onClick={() => setSidebarOpen(false)}>{t("login")}</Link>
          <Link href="/signup" className="mt-2 flex w-full items-center justify-center rounded-xl bg-[#10243a] px-4 py-3 font-semibold text-white transition hover:bg-[#183957]" onClick={() => setSidebarOpen(false)}>{t("signup")}</Link>
        </nav>
        <div className="mt-auto border-t border-slate-200 pt-5"><LanguageSelector/></div>
      </aside>
    </>}
  </nav>;
};
export default Navbar;
