import { useState } from 'react';
import { Link, useLocation } from 'wouter';
import { Menu, X } from 'lucide-react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [location] = useLocation();
  
  const closeMenu = () => setIsOpen(false);
  
  // Controlla se siamo sulla home page
  const isHomePage = location === '/';
  
  return (
    <nav className="bg-white shadow-sm sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center py-3">
          {/* Logo e nome sito */}
          <div className="flex items-center">
            <Link href="/">
              <div className="flex items-center cursor-pointer">
                <div className="w-10 h-10 rounded-full bg-gradient-to-r from-blue-600 to-blue-900 flex items-center justify-center text-white">
                  {/* Qui andrà il logo caricato */}
                  <span className="sr-only">Logo</span>
                </div>
                <span className="ml-3 text-xl font-bold text-blue-700">Cyber Aware</span>
              </div>
            </Link>
          </div>
          
          {/* Menu desktop */}
          <div className="hidden md:flex items-center space-x-8">
            {/* Se non siamo sulla home page, mostra il link Home */}
            {!isHomePage && (
              <Link href="/">
                <span className="text-gray-700 hover:text-blue-600 transition-colors font-medium cursor-pointer">Home</span>
              </Link>
            )}
            
            <Link href="/minacce">
              <span className="text-gray-700 hover:text-blue-600 transition-colors font-medium cursor-pointer">Minacce</span>
            </Link>
            
            <Link href="/sicurezza">
              <span className="text-gray-700 hover:text-blue-600 transition-colors font-medium cursor-pointer">Sicurezza</span>
            </Link>
            
            <Link href="/risorse">
              <span className="text-gray-700 hover:text-blue-600 transition-colors font-medium cursor-pointer">Risorse Educative</span>
            </Link>
            
            <Link href="/notizie">
              <span className="text-gray-700 hover:text-blue-600 transition-colors font-medium cursor-pointer">Notizie</span>
            </Link>
          </div>
          
          {/* Icona hamburger per mobile */}
          <div className="md:hidden">
            <button 
              onClick={() => setIsOpen(!isOpen)} 
              className="text-gray-700 focus:outline-none"
              aria-label="Menu"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>
      
      {/* Menu mobile */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 py-2">
          <div className="container mx-auto px-4">
            <div className="flex flex-col space-y-3">
              {!isHomePage && (
                <Link href="/" onClick={closeMenu}>
                  <span className="block py-2 text-gray-700 hover:text-blue-600 transition-colors font-medium cursor-pointer">
                    Home
                  </span>
                </Link>
              )}
              
              <Link href="/minacce" onClick={closeMenu}>
                <span className="block py-2 text-gray-700 hover:text-blue-600 transition-colors font-medium cursor-pointer">
                  Minacce
                </span>
              </Link>
              
              <Link href="/sicurezza" onClick={closeMenu}>
                <span className="block py-2 text-gray-700 hover:text-blue-600 transition-colors font-medium cursor-pointer">
                  Sicurezza
                </span>
              </Link>
              
              <Link href="/risorse" onClick={closeMenu}>
                <span className="block py-2 text-gray-700 hover:text-blue-600 transition-colors font-medium cursor-pointer">
                  Risorse Educative
                </span>
              </Link>
              
              <Link href="/notizie" onClick={closeMenu}>
                <span className="block py-2 text-gray-700 hover:text-blue-600 transition-colors font-medium cursor-pointer">
                  Notizie
                </span>
              </Link>
              
              <hr className="my-2" />
              
              <Link href="/login" onClick={closeMenu}>
                <span className="block py-2 text-blue-600 hover:text-blue-800 transition-colors font-medium cursor-pointer">
                  Login
                </span>
              </Link>
              
              <Link href="/signup" onClick={closeMenu}>
                <span className="block py-2 text-blue-600 hover:text-blue-800 transition-colors font-medium cursor-pointer">
                  Signup
                </span>
              </Link>
              
              <Link href="/profilo" onClick={closeMenu}>
                <span className="block py-2 text-blue-600 hover:text-blue-800 transition-colors font-medium cursor-pointer">
                  Profilo
                </span>
              </Link>
              
              <Link href="/contatti" onClick={closeMenu}>
                <span className="block py-2 text-blue-600 hover:text-blue-800 transition-colors font-medium cursor-pointer">
                  Contatti
                </span>
              </Link>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;