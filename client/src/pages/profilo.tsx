import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { motion } from 'framer-motion';
import { User, Mail, Lock, Shield, Bell, LogOut, Save, AlertTriangle, CheckCircle, EyeOff, Eye } from 'lucide-react';
import { z } from 'zod';
import { useMutation, useQuery } from '@tanstack/react-query';
import { apiRequest } from '@/lib/queryClient';
import { useToast } from '@/hooks/use-toast';
import { fadeIn } from '@/lib/animations';
import { useLocation } from 'wouter';
import { useLanguage } from '../contexts/LanguageContext';
// Schema per l'aggiornamento del profilo
const profileSchema = z.object({
  fullName: z.string().min(1, "required"),
  email: z.string().email("email"),
});

// Schema per il cambio password
const passwordSchema = z.object({
  currentPassword: z.string().min(1, "required"),
  newPassword: z.string().min(8, "min"),
  confirmPassword: z.string().min(1, "required"),
}).refine((data) => data.newPassword === data.confirmPassword, {
  message: "mismatch",
  path: ["confirmPassword"],
});

type ProfileFormValues = z.infer<typeof profileSchema>;
type PasswordFormValues = z.infer<typeof passwordSchema>;

export default function Profilo() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const [activeTab, setActiveTab] = useState('profile');
  const { t, language } = useLanguage();
  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  
  // Recupera i dati dell'utente
  const { data: userData, isLoading: userLoading, error: userError } = useQuery<{ data: { fullName?: string; email?: string; username?: string; createdAt?: string | number } }>({
    queryKey: ['/api/users/current'],
    retry: 1,
  });
  
  // Form per il profilo
  const profileForm = useForm<ProfileFormValues>({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      fullName: '',
      email: '',
    },
  });
  
  // Form per la password
  const passwordForm = useForm<PasswordFormValues>({
    resolver: zodResolver(passwordSchema),
    defaultValues: {
      currentPassword: '',
      newPassword: '',
      confirmPassword: '',
    },
  });
  
  // Aggiorna il form quando la risposta utente arriva o cambia.
  useEffect(() => {
    if (userData?.data) {
      profileForm.reset({
        fullName: userData.data.fullName || '',
        email: userData.data.email || '',
      });
    }
  }, [userData, profileForm]);
  
  // Mutation per aggiornare il profilo
  const updateProfileMutation = useMutation({
    mutationFn: async (values: ProfileFormValues) => {
      return await apiRequest(`/api/users/profile`, {
        method: 'PATCH',
        body: JSON.stringify(values),
      });
    },
    onSuccess: () => {
      toast({
        title: t("account.profile.updated"),
        description: t("account.profile.updated_desc"),
      });
    },
    onError: (error: any) => {
      toast({
        title: t("error"),
        description: error.message || t("account.profile.update_error"),
        variant: "destructive",
      });
    },
  });
  
  // Mutation per cambiare la password
  const changePasswordMutation = useMutation({
    mutationFn: async (values: PasswordFormValues) => {
      return await apiRequest(`/api/users/password`, {
        method: 'PATCH',
        body: JSON.stringify(values),
      });
    },
    onSuccess: () => {
      toast({
        title: t("account.password.updated"),
        description: t("account.password.updated_desc"),
      });
      passwordForm.reset();
    },
    onError: (error: any) => {
      toast({
        title: t("error"),
        description: error.message || t("account.password.update_error"),
        variant: "destructive",
      });
    },
  });
  
  // Mutation per il logout
  const logoutMutation = useMutation({
    mutationFn: async () => {
      return await apiRequest(`/api/logout`, {
        method: 'POST',
      });
    },
    onSuccess: () => {
      toast({
        title: t("account.logout.success"),
        description: t("account.logout.success_desc"),
      });
      setLocation('/login');
    },
    onError: () => {
      toast({
        title: t("error"),
        description: t("account.logout.error"),
        variant: "destructive",
      });
    },
  });
  
  // Gestori di invio per i form
  const onProfileSubmit = (values: ProfileFormValues) => {
    updateProfileMutation.mutate(values);
  };
  
  const onPasswordSubmit = (values: PasswordFormValues) => {
    changePasswordMutation.mutate(values);
  };
  
  const handleLogout = () => {
    logoutMutation.mutate();
  };
  
  // Reindirizza dopo il render, evitando aggiornamenti di navigazione durante il render.
  useEffect(() => {
    if (userError && (userError as any).status === 401) {
      setLocation('/login');
    }
  }, [userError, setLocation]);

  if (userError && (userError as any).status === 401) return null;
  
  return (
    <div className="min-h-screen bg-[#f5f5f7] font-sans text-[#1d1d1f]">
      <div className="container mx-auto px-4 pt-6">
        <p className="mx-auto max-w-6xl rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm leading-6 text-amber-950" role="status">
          {t("account.unavailable")}
        </p>
      </div>
      <div className="bg-[#0b2233] py-14 text-white md:py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <motion.div
              initial="hidden"
              animate="visible"
              variants={fadeIn}
              className="flex flex-col md:flex-row items-center md:items-start"
            >
              <div className="flex h-24 w-24 items-center justify-center rounded-[2rem] border border-white/15 bg-white/10 text-teal-200 mr-0 md:mr-6 mb-4 md:mb-0">
                <User size={48} />
              </div>
              <div>
                <h1 className="text-3xl font-bold mb-2 text-center md:text-left">
                  {userLoading ? t('loading') : userData?.data?.fullName || userData?.data?.username || t('account.profile.title')}
                </h1>
                <p className="text-blue-200 text-center md:text-left">
                  {userLoading ? t('loading') : userData?.data?.email || t('account.profile.email_unavailable')}
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Contenuto principale */}
      <div className="container mx-auto px-4 py-10">
        <div className="max-w-6xl mx-auto">
          <div className="overflow-hidden rounded-[2rem] border border-[#d2d2d7] bg-white shadow-[0_20px_70px_rgba(0,0,0,.07)]">
            <div className="flex flex-col md:flex-row">
              {/* Sidebar */}
              <div className="bg-[#f5f5f7] md:w-64 md:border-r md:border-[#d2d2d7]">
                <div className="p-4 border-b border-gray-200 md:border-b-0">
                  <h2 className="text-lg font-semibold tracking-tight text-[#1d1d1f]">{t("account.profile.settings")}</h2>
                </div>
                <div className="p-0">
                  <button
                    onClick={() => setActiveTab('profile')}
                    className={`w-full text-left px-4 py-3 flex items-center space-x-3 ${activeTab === 'profile' ? 'bg-white text-[#006b68] border-l-4 border-[#007f78]' : 'text-[#515154] hover:bg-white'}`}
                  >
                    <User size={18} />
                    <span>{t("account.profile.tab")}</span>
                  </button>
                  
                  <button
                    onClick={() => setActiveTab('security')}
                    className={`w-full text-left px-4 py-3 flex items-center space-x-3 ${activeTab === 'security' ? 'bg-white text-[#006b68] border-l-4 border-[#007f78]' : 'text-[#515154] hover:bg-white'}`}
                  >
                    <Shield size={18} />
                    <span>{t("account.security.tab")}</span>
                  </button>
                  
                  <button
                    onClick={() => setActiveTab('notifications')}
                    className={`w-full text-left px-4 py-3 flex items-center space-x-3 ${activeTab === 'notifications' ? 'bg-white text-[#006b68] border-l-4 border-[#007f78]' : 'text-[#515154] hover:bg-white'}`}
                  >
                    <Bell size={18} />
                    <span>{t("account.notifications.tab")}</span>
                  </button>
                  
                  <button
                    onClick={handleLogout}
                    disabled
                    className="w-full text-left px-4 py-3 flex items-center space-x-3 text-red-600 hover:bg-red-50"
                  >
                    <LogOut size={18} />
                    <span>{t("account.logout")}</span>
                  </button>
                </div>
              </div>
              
              {/* Contenuto del tab */}
              <div className="flex-1 p-6">
                {userLoading ? (
                  <div className="flex justify-center items-center h-64">
                    <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
                  </div>
                ) : userError ? (
                  <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-md flex items-center">
                    <AlertTriangle className="mr-2" size={20} />
                    <span>{t('account.profile.load_error')}</span>
                  </div>
                ) : (
                  <>
                    {/* Tab Profilo */}
                    {activeTab === 'profile' && (
                      <div>
                        <h3 className="text-xl font-semibold mb-6">{t("account.profile.info")}</h3>
                        
                        <form onSubmit={profileForm.handleSubmit(onProfileSubmit)} className="space-y-6">
                          <div>
                            <label htmlFor="fullName" className="block text-sm font-medium text-gray-700 mb-1">
                              {t("account.profile.full_name")}
                            </label>
                            <input
                              id="fullName"
                              type="text"
                              {...profileForm.register('fullName')}
                              className="block w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-teal-600 focus:border-teal-600"
                            />
                            {profileForm.formState.errors.fullName && (
                              <p className="mt-1 text-sm text-red-600">{t("form.required")}</p>
                            )}
                          </div>
                          
                          <div>
                            <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                              {t("account.profile.email")}
                            </label>
                            <input
                              id="email"
                              type="email"
                              {...profileForm.register('email')}
                              className="block w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-teal-600 focus:border-teal-600"
                            />
                            {profileForm.formState.errors.email && (
                              <p className="mt-1 text-sm text-red-600">{t("form.email")}</p>
                            )}
                          </div>
                          
                          <div className="bg-gray-50 p-4 rounded-md">
                            <div className="flex items-start">
                              <div className="flex-shrink-0">
                                <CheckCircle className="h-5 w-5 text-green-500" />
                              </div>
                              <div className="ml-3">
                                <h3 className="text-sm font-medium text-gray-800">{t("account.additional")}</h3>
                                <div className="mt-2 text-sm text-gray-600">
                                  <p>{t("account.username.label")} <span className="font-medium">{userData?.data?.username}</span></p>
                                  <p>{t("account.member_since")} <span className="font-medium">{userData?.data?.createdAt ? new Date(userData.data.createdAt).toLocaleDateString(language === 'it' ? 'it-IT' : language === 'fr' ? 'fr-FR' : language === 'de' ? 'de-DE' : 'en-GB') : '—'}</span></p>
                                </div>
                              </div>
                            </div>
                          </div>
                          
                          <div>
                            <button
                              type="submit"
                              disabled
                              className="inline-flex justify-center items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50"
                            >
                              {profileForm.formState.isSubmitting || updateProfileMutation.isPending ? (
                                <>
                                  <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                  </svg>
                                  {t("account.saving")}
                                </>
                              ) : (
                                <>
                                  <Save className="h-5 w-5 mr-2" />
                                  {t("account.save_changes")}
                                </>
                              )}
                            </button>
                          </div>
                        </form>
                      </div>
                    )}
                    
                    {/* Tab Sicurezza */}
                    {activeTab === 'security' && (
                      <div>
                        <h3 className="text-xl font-semibold mb-6">{t("account.change_password")}</h3>
                        
                        <form onSubmit={passwordForm.handleSubmit(onPasswordSubmit)} className="space-y-6">
                          <div>
                            <label htmlFor="currentPassword" className="block text-sm font-medium text-gray-700 mb-1">
                              {t("account.current_password")}
                            </label>
                            <div className="relative">
                              <input
                                id="currentPassword"
                                type={showCurrentPassword ? 'text' : 'password'}
                                {...passwordForm.register('currentPassword')}
                                className="block w-full px-4 py-2 pr-10 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-teal-600 focus:border-teal-600"
                              />
                              <button
                                type="button"
                                aria-label={showCurrentPassword ? t("account.hide_password") : t("account.show_password")}
                                aria-pressed={showCurrentPassword}
                                onClick={() => setShowCurrentPassword(!showCurrentPassword)}
                                className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-gray-500"
                              >
                                {showCurrentPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                              </button>
                            </div>
                            {passwordForm.formState.errors.currentPassword && (
                              <p className="mt-1 text-sm text-red-600">{t("account.password_current_required")}</p>
                            )}
                          </div>
                          
                          <div>
                            <label htmlFor="newPassword" className="block text-sm font-medium text-gray-700 mb-1">
                              {t("account.new_password")}
                            </label>
                            <div className="relative">
                              <input
                                id="newPassword"
                                type={showNewPassword ? 'text' : 'password'}
                                {...passwordForm.register('newPassword')}
                                className="block w-full px-4 py-2 pr-10 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-teal-600 focus:border-teal-600"
                              />
                              <button
                                type="button"
                                aria-label={showNewPassword ? t("account.hide_password") : t("account.show_password")}
                                aria-pressed={showNewPassword}
                                onClick={() => setShowNewPassword(!showNewPassword)}
                                className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-gray-500"
                              >
                                {showNewPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                              </button>
                            </div>
                            {passwordForm.formState.errors.newPassword && (
                              <p className="mt-1 text-sm text-red-600">{t("account.password_min")}</p>
                            )}
                          </div>
                          
                          <div>
                            <label htmlFor="confirmPassword" className="block text-sm font-medium text-gray-700 mb-1">
                              {t("account.confirm_new_password")}
                            </label>
                            <div className="relative">
                              <input
                                id="confirmPassword"
                                type={showConfirmPassword ? 'text' : 'password'}
                                {...passwordForm.register('confirmPassword')}
                                className="block w-full px-4 py-2 pr-10 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-teal-600 focus:border-teal-600"
                              />
                              <button
                                type="button"
                                aria-label={showConfirmPassword ? t("account.hide_password") : t("account.show_password")}
                                aria-pressed={showConfirmPassword}
                                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-gray-500"
                              >
                                {showConfirmPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                              </button>
                            </div>
                            {passwordForm.formState.errors.confirmPassword && (
                              <p className="mt-1 text-sm text-red-600">{t("account.password_mismatch")}</p>
                            )}
                          </div>
                          
                          <div>
                            <button
                              type="submit"
                              disabled
                              className="inline-flex justify-center items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50"
                            >
                              {passwordForm.formState.isSubmitting || changePasswordMutation.isPending ? (
                                <>
                                  <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                  </svg>
                                  {t("account.password_changing")}
                                </>
                              ) : (
                                t('account.change_password')
                              )}
                            </button>
                          </div>
                        </form>
                      </div>
                    )}
                    
                    {/* Tab Notifiche */}
                    {activeTab === 'notifications' && (
                      <div>
                        <h3 className="text-xl font-semibold mb-6">{t("account.notifications.preferences")}</h3>
                        
                        <div className="space-y-6">
                          <div className="flex items-start">
                            <div className="flex-shrink-0">
                              <input
                                id="email_notifications"
                                name="email_notifications"
                                type="checkbox"
                                disabled
                                className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                                defaultChecked
                              />
                            </div>
                            <div className="ml-3">
                              <label htmlFor="email_notifications" className="font-medium text-gray-700">{t("account.notifications.email")}</label>
                              <p className="text-gray-500 text-sm">{t("account.notifications.email_desc")}</p>
                            </div>
                          </div>
                          
                          <div className="flex items-start">
                            <div className="flex-shrink-0">
                              <input
                                id="security_alerts"
                                name="security_alerts"
                                type="checkbox"
                                disabled
                                className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                                defaultChecked
                              />
                            </div>
                            <div className="ml-3">
                              <label htmlFor="security_alerts" className="font-medium text-gray-700">{t("account.notifications.alerts")}</label>
                              <p className="text-gray-500 text-sm">{t("account.notifications.alerts_desc")}</p>
                            </div>
                          </div>
                          
                          <div className="flex items-start">
                            <div className="flex-shrink-0">
                              <input
                                id="newsletter"
                                name="newsletter"
                                type="checkbox"
                                disabled
                                className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                                defaultChecked
                              />
                            </div>
                            <div className="ml-3">
                              <label htmlFor="newsletter" className="font-medium text-gray-700">{t("account.notifications.newsletter")}</label>
                              <p className="text-gray-500 text-sm">{t("account.notifications.newsletter_desc")}</p>
                            </div>
                          </div>
                          
                          <div className="flex items-start">
                            <div className="flex-shrink-0">
                              <input
                                id="product_updates"
                                name="product_updates"
                                type="checkbox"
                                disabled
                                className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                              />
                            </div>
                            <div className="ml-3">
                              <label htmlFor="product_updates" className="font-medium text-gray-700">{t("account.notifications.product")}</label>
                              <p className="text-gray-500 text-sm">{t("account.notifications.product_desc")}</p>
                            </div>
                          </div>
                          
                          <p className="rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm leading-6 text-amber-950" role="status">
                            {t("account.notifications.unavailable")}
                          </p>
                        </div>
                      </div>
                    )}
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

    </div>
  );
}