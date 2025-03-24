import { Link } from 'wouter';
import { Shield, Lock, AlertTriangle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { fadeIn, slideUp } from '@/lib/animations';
import { motion } from 'framer-motion';

export default function HeroSection() {
  return (
    <div className="bg-gradient-to-b from-blue-50 to-white py-16 md:py-24">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          {/* Contenuto testuale */}
          <motion.div 
            className="max-w-2xl"
            initial="hidden"
            animate="visible"
            variants={fadeIn}
          >
            <motion.h1 
              className="text-3xl md:text-5xl font-bold mb-4 text-blue-900 leading-tight"
              variants={slideUp}
            >
              Proteggi la tua <span className="relative">
                identità digitale
                <span className="absolute bottom-0 left-0 w-full h-1 bg-blue-600"></span>
              </span> dalle minacce informatiche
            </motion.h1>
            
            <motion.p 
              className="text-lg text-gray-700 mb-8"
              variants={slideUp}
            >
              Cyber Aware ti offre le risorse, gli strumenti e le conoscenze necessarie per navigare in sicurezza nel mondo digitale e proteggere i tuoi dati da attacchi informatici.
            </motion.p>
            
            <motion.div 
              className="flex flex-wrap gap-4"
              variants={slideUp}
            >
              <Button size="lg" className="bg-blue-600 hover:bg-blue-700">
                Scopri le minacce
              </Button>
              <Button size="lg" variant="outline" className="border-blue-600 text-blue-600 hover:bg-blue-50">
                Guide alla sicurezza
              </Button>
            </motion.div>
          </motion.div>
          
          {/* Icone di sicurezza */}
          <motion.div 
            className="flex gap-4 mt-8 md:mt-0"
            initial="hidden"
            animate="visible"
            variants={fadeIn}
          >
            <div className="flex flex-col items-center gap-4">
              <div className="w-16 h-16 bg-blue-600 rounded-lg flex items-center justify-center text-white">
                <Shield size={32} />
              </div>
              <div className="w-16 h-16 bg-blue-500 rounded-lg flex items-center justify-center text-white">
                <Lock size={32} />
              </div>
              <div className="w-16 h-16 bg-blue-400 rounded-lg flex items-center justify-center text-white">
                <AlertTriangle size={32} />
              </div>
            </div>
            <div className="flex flex-col items-center gap-4 mt-8">
              <div className="w-16 h-16 bg-blue-400 rounded-lg flex items-center justify-center text-white">
                <Shield size={32} />
              </div>
              <div className="w-16 h-16 bg-blue-500 rounded-lg flex items-center justify-center text-white">
                <AlertTriangle size={32} />
              </div>
              <div className="w-16 h-16 bg-blue-600 rounded-lg flex items-center justify-center text-white">
                <Lock size={32} />
              </div>
            </div>
          </motion.div>
        </div>
        
        {/* Statistiche */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16 text-center">
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h3 className="text-3xl font-bold text-blue-600 mb-2">85%</h3>
            <p className="text-gray-600">degli attacchi informatici sfruttano l'errore umano</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h3 className="text-3xl font-bold text-blue-600 mb-2">43%</h3>
            <p className="text-gray-600">delle violazioni colpiscono le piccole imprese</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h3 className="text-3xl font-bold text-blue-600 mb-2">300%</h3>
            <p className="text-gray-600">aumento degli attacchi ransomware negli ultimi anni</p>
          </div>
        </div>
      </div>
    </div>
  );
}