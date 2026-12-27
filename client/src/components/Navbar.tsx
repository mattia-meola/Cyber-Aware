import { useState, useEffect } from 'react';
import { Link, useLocation } from 'wouter';
import { Menu, X, Home, Shield, BookOpen, AlertTriangle, Newspaper, LogIn, UserPlus, User, Mail, Globe } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import LanguageSelector from './LanguageSelector';
import BrandMark from './brand-mark';

const Navbar = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [location] = useLocation();
  const { t } = useLanguage();
  
  // Controlla se siamo sulla home page
  const isHomePage = location === '/';
  
  // Chiudi il sidebar con il tasto ESC
  useEffect(() => {
    const handleEsc = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsSidebarOpen(false);
      }
    };
    
    window.addEventListener('keydown', handleEsc);
    
    // Blocca lo scroll del body quando il sidebar è aperto
    if (isSidebarOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    
    return () => {
      window.removeEventListener('keydown', handleEsc);
      document.body.style.overflow = '';
    };
  }, [isSidebarOpen]);
  
  const closeSidebar = () => setIsSidebarOpen(false);
  
  return (
    <>
      <nav className="bg-white shadow-sm sticky top-0 z-40">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center py-3">
            {/* Logo e nome sito */}
            <div className="flex items-center">
              <Link href="/">
                <div className="flex items-center cursor-pointer">
                  <BrandMark />
                  <span className="ml-3 text-xl font-bold tracking-tight text-slate-900">Cyber<span className="text-teal-700">Aware</span></span>
                </div>
              </Link>
            </div>
            
            {/* Area destra con selettore lingua e menu */}
            <div className="flex items-center space-x-4">
              {/* Selettore della lingua */}
              <LanguageSelector />
              
              {/* Icona hamburger per menu */}
              <button 
                onClick={() => setIsSidebarOpen(true)} 
                className="rounded-lg p-2 text-gray-700 hover:bg-slate-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-teal-700"
                aria-label={t('menu')}
                aria-expanded={isSidebarOpen}
                aria-controls="primary-navigation"
              >
                <Menu size={24} />
              </button>
            </div>
          </div>
        </div>
      </nav>
      
      {/* Sidebar di navigazione */}
      {isSidebarOpen && (
        <>
          {/* Overlay scuro */}
          <div 
            className="fixed inset-0 bg-black bg-opacity-50 z-40 transition-opacity" 
            onClick={closeSidebar}
          />
          
          {/* Sidebar */}
          <div id="primary-navigation" role="dialog" aria-modal="true" aria-label={t('navigation')} className="fixed inset-y-0 right-0 w-[min(20rem,90vw)] overflow-y-auto bg-white shadow-lg z-50 transform transition-transform">
            <div className="p-4 border-b flex justify-between items-center">
              <h2 className="text-lg font-semibold text-blue-700">{t('menu')}</h2>
              <button 
                onClick={closeSidebar}
                className="text-gray-500 hover:text-gray-700 focus:outline-none"
                aria-label={t('close')}
              >
                <X size={20} />
              </button>
            </div>
            
            <div className="py-4">
              <div className="space-y-1">
                <h3 className="px-4 text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">
                  {t('navigation')}
                </h3>
                
                <Link href="/" onClick={closeSidebar}>
                  <div className="flex items-center px-4 py-2 text-gray-700 hover:bg-blue-50 hover:text-blue-700 cursor-pointer">
                    <Home className="mr-3 h-5 w-5" />
                    <span>{t('home')}</span>
                  </div>
                </Link>
                
                <Link href="/progetto" onClick={closeSidebar} aria-current={location === '/progetto' ? 'page' : undefined}>
                  <div className={`flex items-center px-4 py-2 rounded-lg cursor-pointer ${location === '/progetto' ? 'bg-teal-50 text-teal-800 font-semibold' : 'text-gray-700 hover:bg-blue-50 hover:text-blue-700'}`}>
                    <span className="mr-3 inline-block h-5 w-5 text-center">◎</span><span>Il progetto</span>
                  </div>
                </Link>
                <Link href="/divisioni" onClick={closeSidebar} aria-current={location === '/divisioni' ? 'page' : undefined}>
                  <div className={`flex items-center px-4 py-2 rounded-lg cursor-pointer ${location === '/divisioni' ? 'bg-teal-50 text-teal-800 font-semibold' : 'text-gray-700 hover:bg-blue-50 hover:text-blue-700'}`}><BookOpen className="mr-3 h-5 w-5"/><span>Divisioni CyberAware</span></div>
                </Link>
                <div className="ml-8 mb-2 border-l border-slate-200 pl-3 space-y-1">
                  {[
                    { href: '/divisioni/mosaic', label: 'MOSAIC' },
                    { href: '/divisioni/civis', label: 'CIVIS' },
                    { href: '/divisioni/academy', label: 'CyberAware Academy' },
                    { href: '/divisioni/kids', label: 'CyberAware Kids' },
                  ].map((item) => (
                    <Link key={item.href} href={item.href} onClick={closeSidebar} aria-current={location === item.href ? 'page' : undefined}>
                      <div className={`rounded-md px-3 py-2 text-sm cursor-pointer ${location === item.href ? 'bg-teal-50 text-teal-800 font-semibold' : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'}`}>{item.label}</div>
                    </Link>
                  ))}
                </div>
                <Link href="/minacce" onClick={closeSidebar}>
                  <div className="flex items-center px-4 py-2 text-gray-700 hover:bg-blue-50 hover:text-blue-700 cursor-pointer">
                    <AlertTriangle className="mr-3 h-5 w-5" />
                    <span>{t('threats')}</span>
                  </div>
                </Link>
                
                <Link href="/sicurezza" onClick={closeSidebar}>
                  <div className="flex items-center px-4 py-2 text-gray-700 hover:bg-blue-50 hover:text-blue-700 cursor-pointer">
                    <Shield className="mr-3 h-5 w-5" />
                    <span>{t('security')}</span>
                  </div>
                </Link>
                
                <Link href="/risorse" onClick={closeSidebar}>
                  <div className="flex items-center px-4 py-2 text-gray-700 hover:bg-blue-50 hover:text-blue-700 cursor-pointer">
                    <BookOpen className="mr-3 h-5 w-5" />
                    <span>{t('resources')}</span>
                  </div>
                </Link>
                
                <Link href="/notizie" onClick={closeSidebar}>
                  <div className="flex items-center px-4 py-2 text-gray-700 hover:bg-blue-50 hover:text-blue-700 cursor-pointer">
                    <Newspaper className="mr-3 h-5 w-5" />
                    <span>{t('news')}</span>
                  </div>
                </Link>
                
                <div className="my-3 border-t border-gray-200"></div>
                
                <h3 className="px-4 text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1 mt-2">
                  {t('account')}
                </h3>
                
                <Link href="/login" onClick={closeSidebar}>
                  <div className="flex items-center px-4 py-2 text-gray-700 hover:bg-blue-50 hover:text-blue-700 cursor-pointer">
                    <LogIn className="mr-3 h-5 w-5" />
                    <span>{t('login')}</span>
                  </div>
                </Link>
                
                <Link href="/signup" onClick={closeSidebar}>
                  <div className="flex items-center px-4 py-2 text-gray-700 hover:bg-blue-50 hover:text-blue-700 cursor-pointer">
                    <UserPlus className="mr-3 h-5 w-5" />
                    <span>{t('signup')}</span>
                  </div>
                </Link>
                
                <Link href="/profilo" onClick={closeSidebar}>
                  <div className="flex items-center px-4 py-2 text-gray-700 hover:bg-blue-50 hover:text-blue-700 cursor-pointer">
                    <User className="mr-3 h-5 w-5" />
                    <span>{t('profile')}</span>
                  </div>
                </Link>
                
                <Link href="/contatti" onClick={closeSidebar}>
                  <div className="flex items-center px-4 py-2 text-gray-700 hover:bg-blue-50 hover:text-blue-700 cursor-pointer">
                    <Mail className="mr-3 h-5 w-5" />
                    <span>{t('contacts')}</span>
                  </div>
                </Link>
              </div>
              
              {/* Selezione lingua nel menu */}
              <div className="mt-6 px-4">
                <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">
                  {t('language')}
                </h3>
                <div className="grid grid-cols-2 gap-2">
                  <LanguageSelector />
                </div>
              </div>
            </div>
          </div>
        </>
      )}
    </>
  );
};

export default Navbar;