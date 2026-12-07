import { useState, useEffect } from 'react';
import { Menu, X, Globe, Mail, Facebook, Instagram, Music } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { useTranslation } from 'react-i18next';
import NewsletterModal from './NewsletterModal';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isNewsletterOpen, setIsNewsletterOpen] = useState(false);
  const { t, i18n } = useTranslation();

  useEffect(() => {
    const handleOpenNewsletter = () => {
      setIsNewsletterOpen(true);
    };
    window.addEventListener('open-newsletter', handleOpenNewsletter);
    return () => {
      window.removeEventListener('open-newsletter', handleOpenNewsletter);
    };
  }, []);

  const navLinks = [
    { name: t('nav.oprojektu'), path: '/o-projektu' },
    { name: t('nav.delavnice'), path: '/delavnice' },
    { name: t('nav.simulator', 'Simulator vožnje'), path: '/simulator-voznje' },
    { name: t('nav.koledar'), path: '/koledar' },
    { name: t('nav.partner'), path: '/partner' },
    { name: t('nav.mentors'), path: '/mentorji' },
    { name: t('nav.patenti', 'Patenti'), path: '/patenti' },
    { name: t('nav.kontakt'), path: '/kontakt' },
  ];

  const languages = [
    { code: 'sl', name: 'SL', flagUrl: 'https://flagcdn.com/w40/si.png' },
    { code: 'it', name: 'IT', flagUrl: 'https://flagcdn.com/w40/it.png' },
    { code: 'en', name: 'EN', flagUrl: 'https://flagcdn.com/w40/gb.png' },
  ];

  return (
    <>
      {/* Top Banner (Interreg Logo) - White Background */}
      <div className="bg-white border-b border-slate-200 px-4 sm:px-6 lg:px-8 py-2 sm:py-3 flex items-center justify-center relative z-40 w-full overflow-hidden">
        <div className="max-w-[1600px] mx-auto w-full flex justify-center relative z-10">
          <Link 
            to="/" 
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          >
            <img 
              src="https://ik.imagekit.io/utigodgni/Adesivo_SPF%20progetti%20finanziati_START_bw.png" 
              alt="Start Logo" 
              className="h-[50px] xs:h-[65px] sm:h-[80px] md:h-[107px] w-auto object-contain opacity-95 hover:opacity-100 transition-opacity"
              referrerPolicy="no-referrer"
            />
          </Link>
        </div>
      </div>

      {/* Main Header (Start Lab Logo & Navigation) - Dark Slate Background */}
      <div className="bg-slate-950 border-b border-slate-800 px-4 sm:px-6 lg:px-8 sticky top-0 z-50 shadow-lg relative">
        <div className="max-w-[1600px] mx-auto min-h-16 xs:min-h-20 lg:min-h-22 py-2.5 lg:py-2 flex items-center justify-between w-full gap-2 xl:gap-6">
          <Link 
            to="/" 
            className="flex items-center justify-center relative group py-1 shrink-0" 
            onClick={() => {
              setIsOpen(false);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          >
            <div className="absolute inset-0 bg-brand-red/10 rounded-full blur-xl scale-75 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
            <img 
              src="https://ik.imagekit.io/utigodgni/Start_Lab_color_transparent.png" 
              alt="Start Lab Logo" 
              className="w-[188px] xs:w-[228px] sm:w-[250px] md:w-[270px] lg:w-[228px] xl:w-[270px] 2xl:w-[312px] h-auto object-contain relative z-10"
              referrerPolicy="no-referrer"
            />
          </Link>
          
          {/* Desktop Links with rounded background hover states */}
          <div className="hidden lg:flex items-center justify-center gap-0.5 xl:gap-1 2xl:gap-2.5 font-display font-medium tracking-wide text-slate-200 flex-nowrap">
            {navLinks.map((link) => {
              const isKoledar = link.path === '/koledar';
              return (
                <Link 
                  key={link.name} 
                  to={link.path} 
                  className={`whitespace-nowrap px-2 xl:px-2.5 2xl:px-3.5 py-1.5 xl:py-2 rounded-xl transition-all duration-200 font-bold uppercase text-[10px] xl:text-xs 2xl:text-sm relative shrink-0 ${
                    isKoledar 
                      ? 'text-brand-red animate-pulse bg-brand-red/10 border border-brand-red/30 shadow-[0_0_12px_rgba(222,59,59,0.35)]' 
                      : 'text-slate-300 hover:text-white hover:bg-white/10'
                  }`}
                >
                  {link.name}
                  {isKoledar && (
                    <span className="absolute -top-1 -right-1 flex h-2.5 w-2.5">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-red opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-brand-red"></span>
                    </span>
                  )}
                </Link>
              );
            })}
          </div>
   
          {/* Desktop Language & CTA & Social */}
          <div className="hidden lg:flex items-center gap-3 shrink-0">
            {/* Desktop Social Links */}
            <div className="flex items-center gap-1 bg-slate-900/60 p-1 rounded-2xl border border-slate-800">
              <a
                href="https://www.facebook.com/profile.php?id=61590652341384"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook Start Lab"
                title="Facebook"
                className="w-7 h-7 rounded-xl hover:bg-[#1877F2] text-slate-400 hover:text-white flex items-center justify-center transition-colors"
              >
                <Facebook size={14} className="stroke-[2.2]" />
              </a>
              <a
                href="https://www.instagram.com/start_lab_goriska/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram @start_lab_goriska"
                title="Instagram"
                className="w-7 h-7 rounded-xl hover:bg-[#E4405F] text-slate-400 hover:text-white flex items-center justify-center transition-colors"
              >
                <Instagram size={14} className="stroke-[2.2]" />
              </a>
              <a
                href="https://www.tiktok.com/@startlab56"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="TikTok @startlab56"
                title="TikTok"
                className="w-7 h-7 rounded-xl hover:bg-white text-slate-400 hover:text-slate-950 flex items-center justify-center transition-colors"
              >
                <Music size={14} className="stroke-[2.2]" />
              </a>
            </div>

            <div className="flex gap-1.5 bg-slate-900/60 p-1.5 rounded-2xl border border-slate-800 shrink-0">
               {languages.map((lang) => (
                 <button 
                   key={lang.code}
                   onClick={() => i18n.changeLanguage(lang.code)}
                   className={`whitespace-nowrap text-xs font-bold transition-all px-2.5 xl:px-3 py-1.5 rounded-xl flex items-center gap-1.5 cursor-pointer ${i18n.language === lang.code ? 'bg-brand-red text-white shadow-md font-black' : 'text-slate-300 hover:text-white hover:bg-white/10'}`}
                   title={lang.name}
                 >
                   <img 
                     src={lang.flagUrl} 
                     alt={`${lang.name} flag`} 
                     className="w-4 h-3 object-cover rounded-sm border border-white/20 shrink-0" 
                     referrerPolicy="no-referrer"
                   />
                   {lang.name}
                 </button>
               ))}
            </div>

            {/* Newsletter CTA Button */}
            <button
              onClick={() => setIsNewsletterOpen(true)}
              className="hidden"
            >
              <Mail size={14} className="stroke-[2.5]" />
              <span>{t('nav.newsletter_btn')}</span>
            </button>
          </div>
   
          {/* Mobile Menu Toggle */}
          <div className="flex lg:hidden items-center gap-4">
            <button 
              className="text-white p-2 hover:bg-slate-800 rounded-full transition-all border border-slate-800 bg-slate-900"
              onClick={() => setIsOpen(!isOpen)}
            >
              {isOpen ? <X size={28} className="text-white" /> : <Menu size={28} className="text-white" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu Overlay */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="lg:hidden absolute top-full left-0 right-0 w-full border-b border-slate-800 bg-slate-950/95 backdrop-blur-2xl px-6 py-6 flex flex-col gap-5 shadow-2xl z-50"
            >
              {navLinks.map((link) => {
                const isKoledar = link.path === '/koledar';
                return (
                  <Link 
                    key={link.name} 
                    to={link.path} 
                    className={`text-lg font-display font-black uppercase tracking-tight transition-colors py-1 flex items-center justify-between ${
                      isKoledar ? 'text-brand-red animate-pulse' : 'text-white hover:text-brand-red'
                    }`}
                    onClick={() => setIsOpen(false)}
                  >
                    <span>{link.name}</span>
                    {isKoledar && (
                      <span className="relative flex h-2.5 w-2.5 mr-2">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-red opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-brand-red"></span>
                      </span>
                    )}
                  </Link>
                );
              })}
              <div className="flex gap-2 justify-center border-t border-slate-900 pt-4">
                {languages.map((lang) => (
                  <button 
                    key={lang.code}
                    onClick={() => {
                      i18n.changeLanguage(lang.code);
                      setIsOpen(false);
                    }}
                    className={`flex items-center gap-2 text-xs font-bold px-3 py-2 rounded-xl ${i18n.language === lang.code ? 'bg-brand-red text-white font-extrabold' : 'bg-slate-900 text-slate-300 hover:bg-slate-800'}`}
                  >
                    <img 
                      src={lang.flagUrl} 
                      alt={`${lang.name} flag`} 
                      className="w-4 h-3 object-cover rounded-sm border border-white/20" 
                      referrerPolicy="no-referrer"
                    />
                    {lang.name}
                  </button>
                ))}
              </div>

              {/* Mobile Social Links */}
              <div className="flex items-center justify-center gap-3 pt-2">
                <a
                  href="https://www.facebook.com/profile.php?id=61590652341384"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook Start Lab"
                  className="w-10 h-10 rounded-xl bg-slate-900 hover:bg-[#1877F2] text-slate-300 hover:text-white flex items-center justify-center transition-colors border border-slate-800 shadow-sm"
                >
                  <Facebook size={18} className="stroke-[2.2]" />
                </a>
                <a
                  href="https://www.instagram.com/start_lab_goriska/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram @start_lab_goriska"
                  className="w-10 h-10 rounded-xl bg-slate-900 hover:bg-[#E4405F] text-slate-300 hover:text-white flex items-center justify-center transition-colors border border-slate-800 shadow-sm"
                >
                  <Instagram size={18} className="stroke-[2.2]" />
                </a>
                <a
                  href="https://www.tiktok.com/@startlab56"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="TikTok @startlab56"
                  className="w-10 h-10 rounded-xl bg-slate-900 hover:bg-white text-slate-300 hover:text-slate-950 flex items-center justify-center transition-colors border border-slate-800 shadow-sm"
                >
                  <Music size={18} className="stroke-[2.2]" />
                </a>
              </div>
              <button
                onClick={() => {
                  setIsOpen(false);
                  setIsNewsletterOpen(true);
                }}
                className="hidden"
              >
                <Mail size={16} className="stroke-[2.5]" />
                <span>{t('nav.newsletter_btn')}</span>
              </button>
              <Link 
                to="/delavnice" 
                className="bg-brand-red hover:bg-brand-red/90 text-white font-display font-bold text-center uppercase tracking-wider py-4 rounded-2xl transition-all shadow-[0_4px_0_0_rgba(222,59,59,0.2)]"
                onClick={() => setIsOpen(false)}
              >
                {t('nav.delavnice')}
              </Link>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Newsletter signup modal Dialog */}
      <AnimatePresence>
        {isNewsletterOpen && (
          <NewsletterModal 
            isOpen={isNewsletterOpen} 
            onClose={() => setIsNewsletterOpen(false)} 
          />
        )}
      </AnimatePresence>
    </>
  );
}
