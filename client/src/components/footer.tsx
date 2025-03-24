import { Link } from 'wouter';
import { Mail, Phone, MapPin, Facebook, Twitter, Instagram, Linkedin, Github } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-white pt-12 pb-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Colonna 1: Logo e descrizione */}
          <div>
            <div className="flex items-center mb-4">
              <div className="w-10 h-10 rounded-full bg-gradient-to-r from-blue-500 to-blue-700 flex items-center justify-center text-white mr-3">
                <span className="sr-only">Logo</span>
              </div>
              <span className="text-xl font-bold">Cyber Aware</span>
            </div>
            <p className="text-gray-400 mb-4">
              Informazioni, risorse e strumenti per proteggerti online dalle minacce informatiche e migliorare la tua sicurezza digitale.
            </p>
            <div className="flex space-x-4 mt-6">
              <button className="text-gray-400 hover:text-white transition-colors">
                <Facebook size={20} />
                <span className="sr-only">Facebook</span>
              </button>
              <button className="text-gray-400 hover:text-white transition-colors">
                <Twitter size={20} />
                <span className="sr-only">Twitter</span>
              </button>
              <button className="text-gray-400 hover:text-white transition-colors">
                <Instagram size={20} />
                <span className="sr-only">Instagram</span>
              </button>
              <button className="text-gray-400 hover:text-white transition-colors">
                <Linkedin size={20} />
                <span className="sr-only">LinkedIn</span>
              </button>
              <button className="text-gray-400 hover:text-white transition-colors">
                <Github size={20} />
                <span className="sr-only">GitHub</span>
              </button>
            </div>
          </div>

          {/* Colonna 2: Link Rapidi */}
          <div>
            <h3 className="text-lg font-semibold mb-4 border-b border-gray-700 pb-2">Link Rapidi</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/">
                  <span className="text-gray-400 hover:text-white transition-colors cursor-pointer">Home</span>
                </Link>
              </li>
              <li>
                <Link href="/minacce">
                  <span className="text-gray-400 hover:text-white transition-colors cursor-pointer">Minacce</span>
                </Link>
              </li>
              <li>
                <Link href="/sicurezza">
                  <span className="text-gray-400 hover:text-white transition-colors cursor-pointer">Sicurezza</span>
                </Link>
              </li>
              <li>
                <Link href="/risorse">
                  <span className="text-gray-400 hover:text-white transition-colors cursor-pointer">Risorse Educative</span>
                </Link>
              </li>
              <li>
                <Link href="/contatti">
                  <span className="text-gray-400 hover:text-white transition-colors cursor-pointer">Contatti</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Colonna 3: Risorse */}
          <div>
            <h3 className="text-lg font-semibold mb-4 border-b border-gray-700 pb-2">Risorse</h3>
            <ul className="space-y-2">
              <li>
                <button className="text-gray-400 hover:text-white transition-colors text-left">
                  Guide alla sicurezza
                </button>
              </li>
              <li>
                <button className="text-gray-400 hover:text-white transition-colors text-left">
                  Blog
                </button>
              </li>
              <li>
                <button className="text-gray-400 hover:text-white transition-colors text-left">
                  FAQ
                </button>
              </li>
              <li>
                <button className="text-gray-400 hover:text-white transition-colors text-left">
                  Glossario
                </button>
              </li>
              <li>
                <button className="text-gray-400 hover:text-white transition-colors text-left">
                  Download
                </button>
              </li>
            </ul>
          </div>

          {/* Colonna 4: Contatti */}
          <div>
            <h3 className="text-lg font-semibold mb-4 border-b border-gray-700 pb-2">Contattaci</h3>
            <ul className="space-y-4">
              <li className="flex items-start">
                <MapPin className="h-5 w-5 text-blue-500 mr-3 mt-0.5" />
                <span className="text-gray-400">
                  Via della Sicurezza, 123<br />
                  00123 Roma, Italia
                </span>
              </li>
              <li className="flex items-center">
                <Phone className="h-5 w-5 text-blue-500 mr-3" />
                <button onClick={() => window.location.href = 'tel:+390123456789'} className="text-gray-400 hover:text-white transition-colors text-left">
                  +39 01 2345 6789
                </button>
              </li>
              <li className="flex items-center">
                <Mail className="h-5 w-5 text-blue-500 mr-3" />
                <button onClick={() => window.location.href = 'mailto:info@cyberaware.example'} className="text-gray-400 hover:text-white transition-colors text-left">
                  info@cyberaware.example
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-gray-800 mt-12 pt-8 text-sm text-gray-500 text-center md:flex md:justify-between">
          <p>&copy; {currentYear} Cyber Aware. Tutti i diritti riservati.</p>
          <div className="mt-4 md:mt-0 space-x-4">
            <button className="text-gray-500 hover:text-gray-400 transition-colors">
              Privacy Policy
            </button>
            <button className="text-gray-500 hover:text-gray-400 transition-colors">
              Termini di Servizio
            </button>
            <button className="text-gray-500 hover:text-gray-400 transition-colors">
              Cookie Policy
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}