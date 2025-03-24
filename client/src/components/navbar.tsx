import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { Menu } from "lucide-react";

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  
  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <header className="sticky top-0 bg-white shadow-sm z-10">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <Link href="/" className="flex items-center">
              <div className="w-8 h-8 rounded-md bg-gradient-to-r from-blue-500 to-violet-500"></div>
              <span className="ml-2 text-xl font-bold text-primary-900">ProductName</span>
            </Link>
          </div>
          
          <nav className="hidden md:flex space-x-8">
            <a href="#features" className="text-muted-foreground hover:text-foreground font-medium transition-colors">
              Features
            </a>
            <a href="#how-it-works" className="text-muted-foreground hover:text-foreground font-medium transition-colors">
              How it Works
            </a>
            <a href="#faq" className="text-muted-foreground hover:text-foreground font-medium transition-colors">
              FAQ
            </a>
          </nav>
          
          <div className="hidden md:block">
            <a href="#waitlist">
              <Button variant="default" className="bg-blue-500 hover:bg-blue-600 text-white">
                Join Waitlist
              </Button>
            </a>
          </div>
          
          <div className="md:hidden">
            <Button 
              variant="ghost" 
              className="text-primary-900 p-1" 
              onClick={toggleMobileMenu}
              aria-label="Toggle mobile menu"
            >
              <Menu className="h-6 w-6" />
            </Button>
          </div>
        </div>
      </div>
      
      {/* Mobile menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-white border-t">
          <div className="container mx-auto px-4 py-3 space-y-1">
            <a 
              href="#features" 
              className="block py-2 text-muted-foreground hover:text-foreground font-medium"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Features
            </a>
            <a 
              href="#how-it-works" 
              className="block py-2 text-muted-foreground hover:text-foreground font-medium"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              How it Works
            </a>
            <a 
              href="#faq" 
              className="block py-2 text-muted-foreground hover:text-foreground font-medium"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              FAQ
            </a>
            <a 
              href="#waitlist" 
              className="block py-2 text-blue-500 hover:text-blue-600 font-medium"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Join Waitlist
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
