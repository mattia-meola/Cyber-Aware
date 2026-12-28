import * as React from "react";
import Ecosystem from "@/pages/divisioni";
import Progetto from "@/pages/progetto";
import { Link, Switch, Route, useLocation, Router as WouterRouter } from "wouter";
import { useHashLocation } from "wouter/use-hash-location";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import NotFound from "@/pages/not-found";
import Home from "@/pages/home";
import Footer from "@/components/footer";
import Navbar from "@/components/Navbar";
import { LanguageProvider, useLanguage } from "./contexts/LanguageContext";

// Importo tutti i componenti delle pagine
import Threats from "@/pages/threats";
import Security from "@/pages/security";
import Resources from "@/pages/resources";
import Login from "@/pages/login";
import Signup from "@/pages/signup";
import Profilo from "@/pages/profilo";
import Contatti from "@/pages/contatti";
import Notizie from "@/pages/notizie";
import Legale from "@/pages/legale";
import Accessibilita from "@/pages/accessibilita";
import PressCenter from "@/pages/press";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/divisioni" component={Ecosystem} />
      <Route path="/divisioni/:slug" component={Ecosystem} />
      <Route path="/progetto" component={Progetto} />
      <Route path="/minacce" component={Threats} />
      <Route path="/sicurezza" component={Security} />
      <Route path="/risorse" component={Resources} />
      <Route path="/notizie" component={Notizie} />
      <Route path="/press" component={PressCenter} />
      <Route path="/login" component={Login} />
      <Route path="/signup" component={Signup} />
      <Route path="/profilo" component={Profilo} />
      <Route path="/contatti" component={Contatti} />
      <Route path="/accessibilita" component={Accessibilita} />
      <Route path="/privacy">{() => <Legale tipo="privacy" />}</Route>
      <Route path="/cookie">{() => <Legale tipo="cookie" />}</Route>
      <Route path="/note-legali">{() => <Legale tipo="note" />}</Route>
      <Route component={NotFound} />
    </Switch>
  );
}

const pageNames: Record<string, string> = {
  "/progetto": "Il progetto", "/divisioni": "Divisioni", "/minacce": "Minacce",
  "/sicurezza": "Sicurezza", "/risorse": "Risorse", "/notizie": "Notizie",
  "/contatti": "Contatti", "/press": "Press Center", "/profilo": "Profilo", "/accessibilita": "Accessibilità",
  "/privacy": "Privacy", "/cookie": "Cookie", "/note-legali": "Note legali",
  "/login": "Login", "/signup": "Registrazione"
};
const divisionNames: Record<string, string> = {
  mosaic: "MOSAIC", civis: "CIVIS", academy: "CyberAware Academy", kids: "CyberAware Kids"
};

const pageDescriptions: Record<string, string> = {
  "/": "Scopri CyberAware, il progetto, le sue iniziative e le informazioni istituzionali.",
  "/progetto": "Conosci identità, missione, visione, valori e percorso di sviluppo di CyberAware.",
  "/divisioni": "Consulta la panoramica delle iniziative CyberAware e le informazioni sui rispettivi percorsi.",
  "/notizie": "Leggi le comunicazioni istituzionali e gli approfondimenti pubblicati da CyberAware.",
  "/risorse": "Consulta la biblioteca di schede introduttive e materiali informativi di CyberAware.",
  "/press": "Informazioni istituzionali e riferimenti per giornalisti, redazioni e interlocutori.",
  "/contatti": "Consulta i percorsi informativi e i riferimenti disponibili per contattare CyberAware.",
  "/accessibilita": "Informazioni sull'organizzazione dei contenuti e sugli obiettivi di accessibilità del sito.",
  "/privacy": "Informazioni sulla privacy e sul trattamento dei dati presentate nella pagina dimostrativa.",
  "/cookie": "Informazioni sui cookie presentate nella pagina dimostrativa di CyberAware.",
  "/note-legali": "Note legali e informazioni generali sul carattere dimostrativo del sito."
};

function PageContext() {
  const [location] = useLocation();
  const { t } = useLanguage();
  const path = (location.endsWith("/") ? location.slice(0, -1) : location) || "/";
  const division = path.startsWith("/divisioni/") ? divisionNames[path.split("/")[2]] : undefined;
  const localizedPageNames: Record<string, string> = {
    "/": t("nav.home"), "/progetto": t("nav.project"), "/divisioni": t("nav.divisions"),
    "/minacce": t("threats"), "/sicurezza": t("security"), "/risorse": t("resources"),
    "/notizie": t("news"), "/contatti": t("nav.contacts"), "/press": t("nav.press"),
    "/accessibilita": t("footer.accessibility"), "/privacy": t("legal.privacy"),
    "/cookie": t("legal.cookie"), "/note-legali": t("legal.notes"),
    "/login": t("login"), "/signup": t("signup"), "/profilo": t("profile")
  };
  const name = division || localizedPageNames[path] || pageNames[path] || (path === "/" ? "Home" : t("404.title"));
  React.useEffect(() => {
    document.title = name === "Home" ? "Cyber Aware — Consapevolezza digitale" : name + " | Cyber Aware";
    const description = path === "/"
      ? t("search.page.home.body") + " — CyberAware"
      : division
        ? name + " — " + t("search.page.divisions.body")
        : name + " — " + t("search.note");
    const meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute("content", description);
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute("content", name + " | CyberAware");
    const ogDescription = document.querySelector('meta[property="og:description"]');
    if (ogDescription) ogDescription.setAttribute("content", description);
    const twitterDescription = document.querySelector('meta[name="twitter:description"]');
    if (twitterDescription) twitterDescription.setAttribute("content", description);
  }, [name, path, division, t]);
  if (path === "/" || path === "/login" || path === "/signup") return null;
  return <nav aria-label={t("breadcrumb.label")} className="border-b border-slate-200 bg-white">
    <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-2 px-4 py-3 text-sm text-slate-600">
      <Link href="/" className="hover:underline">{t("nav.home")}</Link><span aria-hidden="true">/</span>
      {division && <><Link href="/divisioni" className="hover:underline">{t("nav.divisions")}</Link><span aria-hidden="true">/</span></>}
      <span aria-current="page" className="font-semibold text-[#10243a]">{name}</span>
    </div>
  </nav>;
}

function App() {
  const [location] = useLocation();
  const showFooter = !["/login", "/signup"].includes(location.replace(/\/$/, "") || "/");
  return (
    <QueryClientProvider client={queryClient}>
      <LanguageProvider>
        <div className="flex flex-col min-h-screen">
          <header>
            <Navbar />
          </header>
          
          <PageContext />
          <main className={`flex-grow ca-page ${(["/progetto", "/contatti", "/notizie", "/risorse", "/press", "/accessibilita", "/privacy", "/cookie", "/note-legali"].includes(location.replace(/\/$/, "") || "/") || (!pageNames[location.replace(/\/$/, "") || "/"] && !location.startsWith("/divisioni/"))) ? "ca-page-institutional" : ""}`} key={location}>
            <Router />
          </main>
          
          {showFooter && <Footer />}
          <Toaster />
        </div>
      </LanguageProvider>
    </QueryClientProvider>
  );
}

function AppWithRouting() {
  return <WouterRouter hook={useHashLocation}><App /></WouterRouter>;
}

export default AppWithRouting;
