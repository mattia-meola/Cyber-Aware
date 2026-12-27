import Ecosystem from "@/pages/divisioni";
import Progetto from "@/pages/progetto";
import { Switch, Route, useLocation, Router as WouterRouter } from "wouter";
import { useHashLocation } from "wouter/use-hash-location";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import NotFound from "@/pages/not-found";
import Home from "@/pages/home";
import Footer from "@/components/footer";
import Navbar from "@/components/Navbar";
import { LanguageProvider } from "./contexts/LanguageContext";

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
          
          <main className="flex-grow">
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
