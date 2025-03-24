import { useState } from "react";
import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import NotFound from "@/pages/not-found";
import Home from "@/pages/home";
import Navbar from "@/components/Navbar";
import Sidebar from "@/components/Sidebar";
import { User } from "lucide-react";

// Importeremo questi componenti quando li creeremo
// import Threats from "@/pages/threats";
// import Security from "@/pages/security";
// import Resources from "@/pages/resources";
// import Login from "@/pages/login";
// import Signup from "@/pages/signup";
// import Profile from "@/pages/profile";
// import Contacts from "@/pages/contacts";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      {/* <Route path="/minacce" component={Threats} />
      <Route path="/sicurezza" component={Security} />
      <Route path="/risorse" component={Resources} />
      <Route path="/login" component={Login} />
      <Route path="/signup" component={Signup} />
      <Route path="/profilo" component={Profile} />
      <Route path="/contatti" component={Contacts} /> */}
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
    </QueryClientProvider>
  );
}

export default App;
