import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send, AlertTriangle } from 'lucide-react';
import { z } from 'zod';
import { useMutation } from '@tanstack/react-query';
import { insertContactSchema } from '@shared/schema';
import { apiRequest } from '@/lib/queryClient';
import { useToast } from '@/hooks/use-toast';
import { fadeIn, staggerChildren } from '@/lib/animations';
import Footer from '@/components/footer';

// Estendi lo schema per la validazione del form
const formSchema = insertContactSchema.extend({
  privacy: z.boolean().refine(val => val === true, {
    message: "Devi accettare la privacy policy",
  }),
});

type FormValues = z.infer<typeof formSchema>;

export default function Contatti() {
  const { toast } = useToast();
  const [formSubmitted, setFormSubmitted] = useState(false);
  
  const { register, handleSubmit, formState: { errors, isSubmitting }, reset } = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: '',
      email: '',
      subject: '',
      message: '',
      privacy: false,
    },
  });
  
  const contactMutation = useMutation({
    mutationFn: async (values: Omit<FormValues, 'privacy'>) => {
      const response = await apiRequest('/api/contacts', {
        method: 'POST',
        body: JSON.stringify(values),
      });
      return response;
    },
    onSuccess: () => {
      toast({
        title: "Messaggio inviato",
        description: "Grazie per averci contattato! Risponderemo al più presto.",
      });
      reset();
      setFormSubmitted(true);
    },
    onError: (error: any) => {
      toast({
        title: "Errore",
        description: error.message || "Si è verificato un errore nell'invio del messaggio. Riprova.",
        variant: "destructive",
      });
    },
  });
  
  const onSubmit = (values: FormValues) => {
    // Rimuovi i campi non necessari per l'API
    const { privacy, ...contactData } = values;
    contactMutation.mutate(contactData);
  };
  
  return (
    <div className="min-h-screen bg-background font-sans">
      {/* Hero della pagina */}
      <div className="bg-gradient-to-b from-blue-900 to-blue-700 text-white py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <motion.div
              initial="hidden"
              animate="visible"
              variants={fadeIn}
            >
              <div className="flex justify-center mb-6">
                <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center text-blue-700">
                  <Mail size={32} />
                </div>
              </div>
              <h1 className="text-4xl font-bold mb-4">Contattaci</h1>
              <p className="text-xl opacity-90 mb-8">
                Hai domande, suggerimenti o vuoi segnalare un problema? Siamo qui per aiutarti.
              </p>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Contenuto principale */}
      <div className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
              {/* Colonna informazioni di contatto */}
              <div className="md:col-span-1">
                <h2 className="text-2xl font-bold mb-6 text-gray-800">Informazioni di contatto</h2>
                
                <motion.div 
                  className="space-y-8"
                  variants={staggerChildren}
                  initial="hidden"
                  animate="visible"
                >
                  <motion.div variants={fadeIn} className="flex">
                    <div className="mr-4">
                      <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center text-blue-600">
                        <MapPin size={20} />
                      </div>
                    </div>
                    <div>
                      <h3 className="font-semibold text-lg mb-1">Indirizzo</h3>
                      <p className="text-gray-600">
                        Via della Sicurezza, 123<br />
                        00123 Roma, Italia
                      </p>
                    </div>
                  </motion.div>
                  
                  <motion.div variants={fadeIn} className="flex">
                    <div className="mr-4">
                      <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center text-blue-600">
                        <Phone size={20} />
                      </div>
                    </div>
                    <div>
                      <h3 className="font-semibold text-lg mb-1">Telefono</h3>
                      <p className="text-gray-600">+39 01 2345 6789</p>
                      <p className="text-gray-500 text-sm">
                        Lun-Ven: 9:00 - 18:00
                      </p>
                    </div>
                  </motion.div>
                  
                  <motion.div variants={fadeIn} className="flex">
                    <div className="mr-4">
                      <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center text-blue-600">
                        <Mail size={20} />
                      </div>
                    </div>
                    <div>
                      <h3 className="font-semibold text-lg mb-1">Email</h3>
                      <p className="text-gray-600">info@cyberaware.example</p>
                      <p className="text-gray-500 text-sm">
                        Rispondiamo entro 24 ore
                      </p>
                    </div>
                  </motion.div>
                </motion.div>
                
                <div className="mt-10 bg-blue-50 p-6 rounded-lg border border-blue-100">
                  <h3 className="font-semibold text-lg mb-3">Emergenze di sicurezza</h3>
                  <p className="text-gray-600 mb-4">
                    Per segnalazioni urgenti relative a minacce informatiche o incidenti di sicurezza, 
                    contattaci direttamente al nostro numero di emergenza:
                  </p>
                  <div className="flex items-center font-bold text-red-600">
                    <AlertTriangle className="mr-2" size={18} />
                    <span>+39 04 7890 1234</span>
                  </div>
                </div>
              </div>
              
              {/* Colonna form di contatto */}
              <div className="md:col-span-2">
                <h2 className="text-2xl font-bold mb-6 text-gray-800">Inviaci un messaggio</h2>
                
                {formSubmitted ? (
                  <motion.div 
                    className="bg-green-50 border border-green-200 text-green-700 p-6 rounded-lg"
                    initial="hidden"
                    animate="visible"
                    variants={fadeIn}
                  >
                    <h3 className="font-semibold text-lg mb-2">Grazie per averci contattato!</h3>
                    <p>Il tuo messaggio è stato inviato con successo. Ti risponderemo al più presto.</p>
                    <button 
                      onClick={() => setFormSubmitted(false)}
                      className="mt-4 px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700 transition-colors"
                    >
                      Invia un altro messaggio
                    </button>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit(onSubmit)} className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                      {/* Nome */}
                      <div>
                        <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
                          Nome completo <span className="text-red-500">*</span>
                        </label>
                        <input
                          id="name"
                          type="text"
                          {...register('name')}
                          className={`block w-full px-4 py-2 border ${errors.name ? 'border-red-500' : 'border-gray-300'} rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500`}
                          placeholder="Es. Mario Rossi"
                        />
                        {errors.name && (
                          <p className="mt-1 text-sm text-red-600">{errors.name.message}</p>
                        )}
                      </div>
                      
                      {/* Email */}
                      <div>
                        <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                          Email <span className="text-red-500">*</span>
                        </label>
                        <input
                          id="email"
                          type="email"
                          {...register('email')}
                          className={`block w-full px-4 py-2 border ${errors.email ? 'border-red-500' : 'border-gray-300'} rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500`}
                          placeholder="Es. mario.rossi@example.com"
                        />
                        {errors.email && (
                          <p className="mt-1 text-sm text-red-600">{errors.email.message}</p>
                        )}
                      </div>
                    </div>
                    
                    {/* Oggetto */}
                    <div className="mb-6">
                      <label htmlFor="subject" className="block text-sm font-medium text-gray-700 mb-1">
                        Oggetto <span className="text-red-500">*</span>
                      </label>
                      <input
                        id="subject"
                        type="text"
                        {...register('subject')}
                        className={`block w-full px-4 py-2 border ${errors.subject ? 'border-red-500' : 'border-gray-300'} rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500`}
                        placeholder="Es. Richiesta informazioni"
                      />
                      {errors.subject && (
                        <p className="mt-1 text-sm text-red-600">{errors.subject.message}</p>
                      )}
                    </div>
                    
                    {/* Messaggio */}
                    <div className="mb-6">
                      <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">
                        Messaggio <span className="text-red-500">*</span>
                      </label>
                      <textarea
                        id="message"
                        rows={5}
                        {...register('message')}
                        className={`block w-full px-4 py-2 border ${errors.message ? 'border-red-500' : 'border-gray-300'} rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500`}
                        placeholder="Scrivi il tuo messaggio qui..."
                      />
                      {errors.message && (
                        <p className="mt-1 text-sm text-red-600">{errors.message.message}</p>
                      )}
                    </div>
                    
                    {/* Privacy */}
                    <div className="mb-6">
                      <div className="flex items-start">
                        <div className="flex items-center h-5">
                          <input
                            id="privacy"
                            type="checkbox"
                            {...register('privacy')}
                            className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                          />
                        </div>
                        <div className="ml-3 text-sm">
                          <label htmlFor="privacy" className="font-medium text-gray-700">
                            Privacy Policy <span className="text-red-500">*</span>
                          </label>
                          <p className="text-gray-500">
                            Acconsento al trattamento dei miei dati personali in conformità con la privacy policy.
                          </p>
                          {errors.privacy && (
                            <p className="mt-1 text-sm text-red-600">{errors.privacy.message}</p>
                          )}
                        </div>
                      </div>
                    </div>
                    
                    {/* Pulsante di invio */}
                    <div>
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50"
                      >
                        {isSubmitting || contactMutation.isPending ? (
                          <div className="flex items-center justify-center">
                            <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                            </svg>
                            Invio in corso...
                          </div>
                        ) : (
                          <div className="flex items-center justify-center">
                            <Send className="h-5 w-5 mr-2" />
                            Invia messaggio
                          </div>
                        )}
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}