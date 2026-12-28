import { useState } from 'react';
import { Link, useLocation } from 'wouter';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { motion } from 'framer-motion';
import { Eye, EyeOff, User, Mail, Lock, UserPlus } from 'lucide-react';
import { z } from 'zod';
import { useMutation } from '@tanstack/react-query';
import { insertUserSchema } from '@shared/schema';
import { apiRequest } from '@/lib/queryClient';
import { useToast } from '@/hooks/use-toast';
import { fadeIn } from '@/lib/animations';
import Footer from '@/components/footer';
import { useLanguage } from '../contexts/LanguageContext';

// Estendi lo schema per la validazione del form
const formSchema = insertUserSchema.extend({
  confirmPassword: z.string().min(1, "required"),
  acceptTerms: z.boolean().refine(val => val === true, {
    message: "required",
  }),
}).refine((data) => data.password === data.confirmPassword, {
  message: "mismatch",
  path: ["confirmPassword"],
});

type FormValues = z.infer<typeof formSchema>;

export default function Signup() {
  const [, setLocation] = useLocation();
  const { t } = useLanguage();
  const { toast } = useToast();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      username: '',
      email: '',
      password: '',
      confirmPassword: '',
      fullName: '',
      acceptTerms: false,
    },
  });
  
  const signupMutation = useMutation({
    mutationFn: async (values: Omit<FormValues, 'confirmPassword' | 'acceptTerms'>) => {
      const response = await apiRequest('/api/users', {
        method: 'POST',
        body: JSON.stringify(values),
      });
      return response;
    },
    onSuccess: () => {
      toast({
        title: t("account.signup.success"),
        description: t("account.signup.created"),
      });
      // Reindirizza alla pagina di login dopo la registrazione
      setLocation('/login');
    },
    onError: (error: any) => {
      toast({
        title: t("account.signup.error"),
        description: error.message || t("account.signup.failed"),
        variant: "destructive",
      });
    },
  });
  
  const onSubmit = (values: FormValues) => {
    // Rimuovi i campi non necessari per l'API
    const { confirmPassword, acceptTerms, ...userData } = values;
    signupMutation.mutate(userData);
  };
  
  return (
    <div className="min-h-screen bg-gray-50 font-sans">
      <div className="container mx-auto px-4 py-12">
        <motion.div 
          className="max-w-lg mx-auto bg-white rounded-lg shadow-md overflow-hidden"
          initial="hidden"
          animate="visible"
          variants={fadeIn}
        >
          <div className="p-6 sm:p-8">
            <div className="text-center mb-8">
              <div className="flex justify-center mb-4">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center text-blue-600">
                  <UserPlus size={24} />
                </div>
              </div>
              <h1 className="text-2xl font-bold text-gray-900">{t("account.signup.heading")}</h1>
              <p className="mt-2 text-sm text-gray-600">
                {t("account.signup.intro")}
              </p>
              <p className="mt-4 rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 text-left text-sm text-amber-900" role="status">
                {t("account.unavailable")}
              </p>
            </div>
            
            <form onSubmit={handleSubmit(onSubmit)}>
              <div className="space-y-5">
                {/* Nome completo */}
                <div>
                  <label htmlFor="fullName" className="block text-sm font-medium text-gray-700 mb-1">
                    {t("account.full_name")}
                  </label>
                  <div className="relative rounded-md shadow-sm">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <User className="h-5 w-5 text-gray-400" />
                    </div>
                    <input
                      id="fullName"
                      type="text"
                      {...register('fullName')}
                      className={`block w-full pl-10 pr-3 py-2 sm:text-sm border ${errors.fullName ? 'border-red-500' : 'border-gray-300'} rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500`}
                      placeholder={t("account.example_name")}
                    />
                  </div>
                  {errors.fullName && (
                    <p className="mt-1 text-sm text-red-600">{t("form.required")}</p>
                  )}
                </div>
                
                {/* Username */}
                <div>
                  <label htmlFor="username" className="block text-sm font-medium text-gray-700 mb-1">
                    {t("account.username")} <span className="text-red-500">*</span>
                  </label>
                  <div className="relative rounded-md shadow-sm">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <User className="h-5 w-5 text-gray-400" />
                    </div>
                    <input
                      id="username"
                      type="text"
                      {...register('username')}
                      className={`block w-full pl-10 pr-3 py-2 sm:text-sm border ${errors.username ? 'border-red-500' : 'border-gray-300'} rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500`}
                      placeholder={t("account.example_username")}
                    />
                  </div>
                  {errors.username && (
                    <p className="mt-1 text-sm text-red-600">{t("form.required")}</p>
                  )}
                </div>
                
                {/* Email */}
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                    {t("account.profile.email")} <span className="text-red-500">*</span>
                  </label>
                  <div className="relative rounded-md shadow-sm">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <Mail className="h-5 w-5 text-gray-400" />
                    </div>
                    <input
                      id="email"
                      type="email"
                      {...register('email')}
                      className={`block w-full pl-10 pr-3 py-2 sm:text-sm border ${errors.email ? 'border-red-500' : 'border-gray-300'} rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500`}
                      placeholder={t("account.example_email")}
                    />
                  </div>
                  {errors.email && (
                    <p className="mt-1 text-sm text-red-600">{t("form.email")}</p>
                  )}
                </div>
                
                {/* Password */}
                <div>
                  <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1">
                    {t("account.password_label")} <span className="text-red-500">*</span>
                  </label>
                  <div className="relative rounded-md shadow-sm">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <Lock className="h-5 w-5 text-gray-400" />
                    </div>
                    <input
                      id="password"
                      type={showPassword ? 'text' : 'password'}
                      {...register('password')}
                      className={`block w-full pl-10 pr-10 py-2 sm:text-sm border ${errors.password ? 'border-red-500' : 'border-gray-300'} rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500`}
                      placeholder={t("account.password_min")}
                    />
                    <div className="absolute inset-y-0 right-0 pr-3 flex items-center">
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="text-gray-400 hover:text-gray-500 focus:outline-none"
                      >
                        {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                      </button>
                    </div>
                  </div>
                  {errors.password && (
                    <p className="mt-1 text-sm text-red-600">{t("account.password_min")}</p>
                  )}
                </div>
                
                {/* Conferma Password */}
                <div>
                  <label htmlFor="confirmPassword" className="block text-sm font-medium text-gray-700 mb-1">
                    {t("account.confirm_password")} <span className="text-red-500">*</span>
                  </label>
                  <div className="relative rounded-md shadow-sm">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <Lock className="h-5 w-5 text-gray-400" />
                    </div>
                    <input
                      id="confirmPassword"
                      type={showConfirmPassword ? 'text' : 'password'}
                      {...register('confirmPassword')}
                      className={`block w-full pl-10 pr-10 py-2 sm:text-sm border ${errors.confirmPassword ? 'border-red-500' : 'border-gray-300'} rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500`}
                      placeholder={t("account.repeat_password")}
                    />
                    <div className="absolute inset-y-0 right-0 pr-3 flex items-center">
                      <button
                        type="button"
                        onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                        className="text-gray-400 hover:text-gray-500 focus:outline-none"
                      >
                        {showConfirmPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                      </button>
                    </div>
                  </div>
                  {errors.confirmPassword && (
                    <p className="mt-1 text-sm text-red-600">{errors.confirmPassword.type === "too_small" ? t("form.required") : t("account.password_mismatch")}</p>
                  )}
                </div>
                
                {/* Termini e condizioni */}
                <div className="flex items-start">
                  <div className="flex items-center h-5">
                    <input
                      id="acceptTerms"
                      type="checkbox"
                      {...register('acceptTerms')}
                      className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                    />
                  </div>
                  <div className="ml-3 text-sm">
                    <label htmlFor="acceptTerms" className="font-medium text-gray-700">
                      {t("account.accept_terms")} <span className="text-red-500">*</span>
                    </label>
                    <p className="text-gray-500">
                      {t("account.privacy_consent")}
                    </p>
                    {errors.acceptTerms && (
                      <p className="mt-1 text-sm text-red-600">{t("account.accept_required")}</p>
                    )}
                  </div>
                </div>
                
                {/* Pulsante di registrazione */}
                <div>
                  <button
                    type="submit"
                    disabled
                    className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50"
                  >
                    {isSubmitting || signupMutation.isPending ? (
                      <div className="flex items-center">
                        <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        {t("account.registering")}
                      </div>
                    ) : (
                      t('account.signup.submit')
                    )}
                  </button>
                </div>
              </div>
            </form>
            
            <div className="mt-6 text-center">
              <p className="text-sm text-gray-600">
                {t("account.have_account")}{' '}
                <Link href="/login">
                  <span className="font-medium text-blue-600 hover:text-blue-500 cursor-pointer">
                    {t("login")}
                  </span>
                </Link>
              </p>
            </div>
          </div>
        </motion.div>
      </div>
      
      <Footer />
    </div>
  );
}