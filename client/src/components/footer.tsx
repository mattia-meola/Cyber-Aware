import { Link } from 'wouter';
import { Mail, Phone, MapPin, Facebook, Twitter, Instagram, Linkedin, Github } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const { t } = useLanguage();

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
              {t('welcome')}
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
            <h3 className="text-lg font-semibold mb-4 border-b border-gray-700 pb-2">{t('navigation')}</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/">
                  <span className="text-gray-400 hover:text-white transition-colors cursor-pointer">{t('home')}</span>
                </Link>
              </li>
              <li>
                <Link href="/minacce">
                  <span className="text-gray-400 hover:text-white transition-colors cursor-pointer">{t('threats')}</span>
                </Link>
              </li>
              <li>
                <Link href="/sicurezza">
                  <span className="text-gray-400 hover:text-white transition-colors cursor-pointer">{t('security')}</span>
                </Link>
              </li>
              <li>
                <Link href="/risorse">
                  <span className="text-gray-400 hover:text-white transition-colors cursor-pointer">{t('resources')}</span>
                </Link>
              </li>
              <li>
                <Link href="/contatti">
                  <span className="text-gray-400 hover:text-white transition-colors cursor-pointer">{t('contacts')}</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Colonna 3: Risorse */}
          <div>
            <h3 className="text-lg font-semibold mb-4 border-b border-gray-700 pb-2">{t('resources.title')}</h3>
            <ul className="space-y-2">
              <li>
                <button className="text-gray-400 hover:text-white transition-colors text-left">
                  {t('security.title')}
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
                  {t('resources.tools')}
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
            <h3 className="text-lg font-semibold mb-4 border-b border-gray-700 pb-2">{t('contact.title')}</h3>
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
          <p>&copy; {currentYear} Cyber Aware. {t('footer.rights')}</p>
          <div className="mt-4 md:mt-0 space-x-4">
            <button className="text-gray-500 hover:text-gray-400 transition-colors">
              {t('footer.privacy')}
            </button>
            <button className="text-gray-500 hover:text-gray-400 transition-colors">
              {t('footer.terms')}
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