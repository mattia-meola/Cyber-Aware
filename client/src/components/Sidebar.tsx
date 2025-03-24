import { useState, useEffect } from 'react';
import { Link, useLocation } from 'wouter';
import { User, LogIn, UserPlus, Mail, X } from 'lucide-react';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

const Sidebar = ({ isOpen, onClose }: SidebarProps) => {
  const [location] = useLocation();
  
  // Chiudi il sidebar con il tasto ESC
  useEffect(() => {
    const handleEsc = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    
    window.addEventListener('keydown', handleEsc);
    
    // Blocca lo scroll del body quando il sidebar è aperto
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    
    return () => {
      window.removeEventListener('keydown', handleEsc);
      document.body.style.overflow = '';
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;
  
  return (
    <>
      {/* Overlay scuro */}
      <div 
        className="fixed inset-0 bg-black bg-opacity-50 z-40 transition-opacity" 
        onClick={onClose}
      />
      
      {/* Sidebar */}
      <div className="fixed right-0 top-0 h-full w-64 bg-white shadow-lg z-50 transform transition-transform duration-300">
        <div className="p-4 border-b flex justify-between items-center">
          <h2 className="text-lg font-semibold text-blue-700">Menu</h2>
          <button 
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700 focus:outline-none"
            aria-label="Chiudi"
          >
            <X size={20} />
          </button>
        </div>
        
        <div className="p-4">
          <ul className="space-y-4">
            <li>
              <Link href="/login" onClick={onClose}>
                <div className="flex items-center text-gray-700 hover:text-blue-600 transition-colors cursor-pointer">
                  <LogIn className="mr-3 h-5 w-5" />
                  <span>Login</span>
                </div>
              </Link>
            </li>
            
            <li>
              <Link href="/signup" onClick={onClose}>
                <div className="flex items-center text-gray-700 hover:text-blue-600 transition-colors cursor-pointer">
                  <UserPlus className="mr-3 h-5 w-5" />
                  <span>Signup</span>
                </div>
              </Link>
            </li>
            
            <li>
              <Link href="/profilo" onClick={onClose}>
                <div className="flex items-center text-gray-700 hover:text-blue-600 transition-colors cursor-pointer">
                  <User className="mr-3 h-5 w-5" />
                  <span>Profilo</span>
                </div>
              </Link>
            </li>
            
            <li>
              <Link href="/contatti" onClick={onClose}>
                <div className="flex items-center text-gray-700 hover:text-blue-600 transition-colors cursor-pointer">
                  <Mail className="mr-3 h-5 w-5" />
                  <span>Contatti</span>
                </div>
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </>
  );
};

export default Sidebar;