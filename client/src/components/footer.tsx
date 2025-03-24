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
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <Facebook size={20} />
                <span className="sr-only">Facebook</span>
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <Twitter size={20} />
                <span className="sr-only">Twitter</span>
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <Instagram size={20} />
                <span className="sr-only">Instagram</span>
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <Linkedin size={20} />
                <span className="sr-only">LinkedIn</span>
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <Github size={20} />
                <span className="sr-only">GitHub</span>
              </a>
            </div>
          </div>

          {/* Colonna 2: Link Rapidi */}
          <div>
            <h3 className="text-lg font-semibold mb-4 border-b border-gray-700 pb-2">Link Rapidi</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/">
                  <a className="text-gray-400 hover:text-white transition-colors">Home</a>
                </Link>
              </li>
              <li>
                <Link href="/minacce">
                  <a className="text-gray-400 hover:text-white transition-colors">Minacce</a>
                </Link>
              </li>
              <li>
                <Link href="/sicurezza">
                  <a className="text-gray-400 hover:text-white transition-colors">Sicurezza</a>
                </Link>
              </li>
              <li>
                <Link href="/risorse">
                  <a className="text-gray-400 hover:text-white transition-colors">Risorse Educative</a>
                </Link>
              </li>
              <li>
                <Link href="/contatti">
                  <a className="text-gray-400 hover:text-white transition-colors">Contatti</a>
                </Link>
              </li>
            </ul>
          </div>

          {/* Colonna 3: Risorse */}
          <div>
            <h3 className="text-lg font-semibold mb-4 border-b border-gray-700 pb-2">Risorse</h3>
            <ul className="space-y-2">
              <li>
                <a href="#" className="text-gray-400 hover:text-white transition-colors">
                  Guide alla sicurezza
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-white transition-colors">
                  Blog
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-white transition-colors">
                  FAQ
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-white transition-colors">
                  Glossario
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-white transition-colors">
                  Download
                </a>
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
                <a href="tel:+390123456789" className="text-gray-400 hover:text-white transition-colors">
                  +39 01 2345 6789
                </a>
              </li>
              <li className="flex items-center">
                <Mail className="h-5 w-5 text-blue-500 mr-3" />
                <a href="mailto:info@cyberaware.example" className="text-gray-400 hover:text-white transition-colors">
                  info@cyberaware.example
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-gray-800 mt-12 pt-8 text-sm text-gray-500 text-center md:flex md:justify-between">
          <p>&copy; {currentYear} Cyber Aware. Tutti i diritti riservati.</p>
          <div className="mt-4 md:mt-0 space-x-4">
            <a href="#" className="text-gray-500 hover:text-gray-400 transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="text-gray-500 hover:text-gray-400 transition-colors">
              Termini di Servizio
            </a>
            <a href="#" className="text-gray-500 hover:text-gray-400 transition-colors">
              Cookie Policy
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}