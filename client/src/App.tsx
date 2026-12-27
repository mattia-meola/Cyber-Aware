import Ecosystem from "@/pages/divisioni";
import { useState } from "react";
import { Switch, Route, Router as WouterRouter } from "wouter";
import { useHashLocation } from "wouter/use-hash-location";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import NotFound from "@/pages/not-found";
import Home from "@/pages/home";
import Navbar from "@/components/Navbar";
import Sidebar from "@/components/Sidebar";
import { User } from "lucide-react";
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

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/divisioni" component={Ecosystem} />
      <Route path="/divisioni/:slug" component={Ecosystem} />
      <Route path="/minacce" component={Threats} />
      <Route path="/sicurezza" component={Security} />
      <Route path="/risorse" component={Resources} />
      <Route path="/notizie" component={Notizie} />
      <Route path="/login" component={Login} />
      <Route path="/signup" component={Signup} />
      <Route path="/profilo" component={Profilo} />
      <Route path="/contatti" component={Contatti} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  
  const openSidebar = () => setIsSidebarOpen(true);
  const closeSidebar = () => setIsSidebarOpen(false);
  
  return (
    <QueryClientProvider client={queryClient}>
      <LanguageProvider>
        <div className="flex flex-col min-h-screen">
          <header>
            <Navbar />
            {/* Icona utente per aprire la sidebar */}
            <button 
              onClick={openSidebar}
              className="fixed top-4 right-4 z-40 bg-blue-600 text-white rounded-full p-2 shadow-md hover:bg-blue-700 transition-colors"
              aria-label="Menu utente"
            >
              <User size={20} />
            </button>
          </header>
          
          <main className="flex-grow">
            <Router />
          </main>
          
          <Sidebar isOpen={isSidebarOpen} onClose={closeSidebar} />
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
