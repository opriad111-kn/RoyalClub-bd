import React, { useState, useEffect } from 'react';
import { useGame } from '../context/GameContext';
import { useLanguage } from '../context/LanguageContext';
import confetti from 'canvas-confetti';
import { 
  Lock, 
  Phone, 
  Mail, 
  Eye, 
  EyeOff, 
  CheckCircle, 
  AlertCircle, 
  ChevronLeft,
  ChevronDown,
  User,
  Crown
} from 'lucide-react';
import RoyalClubLogo from './RoyalClubLogo';

// Exact Khelv Vector Circular Flags (Zero OS emoji font fallback)
export function CircularFlag({ country = 'US', className = 'w-5 h-5' }) {
  const isEn = country === 'US' || country === 'en' || country === 'EN';
  if (isEn) {
    return (
      <svg className={`${className} shrink-0 rounded-full shadow-xs`} viewBox="0 0 24 24">
        <defs>
          <clipPath id="circle-flag-us">
            <circle cx="12" cy="12" r="12" />
          </clipPath>
        </defs>
        <g clipPath="url(#circle-flag-us)">
          <rect width="24" height="24" fill="#B22234" />
          <path d="M0 1.85h24M0 5.54h24M0 9.23h24M0 12.92h24M0 16.61h24M0 20.3h24" stroke="#FFFFFF" strokeWidth="1.85" />
          <rect width="11" height="11.1" fill="#1C3578" />
          <circle cx="2.2" cy="2.2" r="0.7" fill="#FFFFFF" />
          <circle cx="5.5" cy="2.2" r="0.7" fill="#FFFFFF" />
          <circle cx="8.8" cy="2.2" r="0.7" fill="#FFFFFF" />
          <circle cx="3.8" cy="4.5" r="0.7" fill="#FFFFFF" />
          <circle cx="7.2" cy="4.5" r="0.7" fill="#FFFFFF" />
          <circle cx="2.2" cy="6.8" r="0.7" fill="#FFFFFF" />
          <circle cx="5.5" cy="6.8" r="0.7" fill="#FFFFFF" />
          <circle cx="8.8" cy="6.8" r="0.7" fill="#FFFFFF" />
          <circle cx="3.8" cy="9.1" r="0.7" fill="#FFFFFF" />
          <circle cx="7.2" cy="9.1" r="0.7" fill="#FFFFFF" />
        </g>
      </svg>
    );
  }

  // BD Flag (Bangladesh)
  return (
    <svg className={`${className} shrink-0 rounded-full shadow-xs`} viewBox="0 0 24 24">
      <defs>
        <clipPath id="circle-flag-bd">
          <circle cx="12" cy="12" r="12" />
        </clipPath>
      </defs>
      <g clipPath="url(#circle-flag-bd)">
        <rect width="24" height="24" fill="#006A4E" />
        <circle cx="10.8" cy="12" r="6.2" fill="#F42A41" />
      </g>
    </svg>
  );
}

export default function AuthModal({ isOpen, onClose, initialTab = 'login' }) {
  if (!isOpen) return null;

  const { login, registerUser } = useGame();
  const { lang, setLang, toggleLang, t } = useLanguage();
  const [isLangSheetOpen, setIsLangSheetOpen] = useState(false);
  
  // Tab: 'login' | 'register'
  const [activeTab, setActiveTab] = useState(() => {
    if (typeof window !== 'undefined' && window.location.hash.includes('register')) {
      return 'register';
    }
    return initialTab;
  });
  const [loginMethod, setLoginMethod] = useState('phone'); // 'phone' | 'email'

  useEffect(() => {
    if (initialTab) {
      setActiveTab(initialTab);
    } else if (typeof window !== 'undefined' && window.location.hash.includes('register')) {
      setActiveTab('register');
    }
  }, [initialTab, isOpen]);

  // Login form state with Remember Password Persistence
  const [rememberPassword, setRememberPassword] = useState(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('royalclub_remember_me');
      return saved !== null ? saved === 'true' : true;
    }
    return true;
  });

  const [loginPhone, setLoginPhone] = useState(() => {
    if (typeof window !== 'undefined') {
      const savedPhone = localStorage.getItem('royalclub_remembered_phone') || localStorage.getItem('royalclub_remember_user');
      return savedPhone || '';
    }
    return '';
  });
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState(() => {
    if (typeof window !== 'undefined') {
      const savedPass = localStorage.getItem('royalclub_remembered_password');
      return savedPass || '';
    }
    return '';
  });
  const [showLoginPassword, setShowLoginPassword] = useState(false);

  // Restore remembered credentials whenever AuthModal opens
  useEffect(() => {
    if (isOpen && typeof window !== 'undefined') {
      const savedRemember = localStorage.getItem('royalclub_remember_me');
      const isRemembered = savedRemember !== null ? savedRemember === 'true' : true;
      setRememberPassword(isRemembered);
      if (isRemembered) {
        const savedPhone = localStorage.getItem('royalclub_remembered_phone') || localStorage.getItem('royalclub_remember_user');
        const savedPass = localStorage.getItem('royalclub_remembered_password');
        if (savedPhone) setLoginPhone(savedPhone);
        if (savedPass) setLoginPassword(savedPass);
      }
    }
  }, [isOpen]);

  // Register form state
  const [countryCode, setCountryCode] = useState('+880');
  const [regPhone, setRegPhone] = useState('');
  const [regPassword, setRegPassword] = useState('');
  const [regConfirmPassword, setRegConfirmPassword] = useState('');
  const [regInviteCode, setRegInviteCode] = useState(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      const ref = params.get('ref') || params.get('invitationCode');
      if (ref) return ref;
      const hash = window.location.hash;
      const hashRef = new URLSearchParams(hash.split('?')[1] || '').get('ref') || new URLSearchParams(hash.split('?')[1] || '').get('invitationCode');
      if (hashRef) return hashRef;
    }
    return '76625105060';
  });

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      const ref = params.get('ref') || params.get('invitationCode');
      if (ref) {
        setRegInviteCode(ref);
        return;
      }
      const hash = window.location.hash;
      if (hash.includes('?')) {
        const hashRef = new URLSearchParams(hash.split('?')[1] || '').get('ref') || new URLSearchParams(hash.split('?')[1] || '').get('invitationCode');
        if (hashRef) setRegInviteCode(hashRef);
      }
    }
  }, [isOpen]);

  const [agreedTerms, setAgreedTerms] = useState(true);
  const [showPrivacyModal, setShowPrivacyModal] = useState(false);
  const [showRegPassword, setShowRegPassword] = useState(false);
  const [showRegConfirmPassword, setShowRegConfirmPassword] = useState(false);

  // UI feedback state
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        if (showPrivacyModal) setShowPrivacyModal(false);
        else onClose && onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [showPrivacyModal, onClose]);

  async function handleLogin(e) {
    e.preventDefault();
    setErrorMsg('');
    setSuccessMsg('');

    const identifier = loginMethod === 'phone' ? loginPhone.trim() : loginEmail.trim();

    if (!identifier) {
      setErrorMsg(loginMethod === 'phone' ? 'অনুগ্রহ করে ফোন নম্বর দিন' : 'অনুগ্রহ করে ইমেইল ঠিকানা দিন');
      return;
    }
    if (!loginPassword) {
      setErrorMsg('অনুগ্রহ করে পাসওয়ার্ড দিন');
      return;
    }

    setIsLoading(true);
    // Smooth authentic delay so user sees KhelV orbital animation (Image 1 Match)
    await new Promise(r => setTimeout(r, 1200));

    try {
      const cleanPhone = identifier.replace(/[^0-9]/g, '');
      const res = await login(cleanPhone || identifier, loginPassword, rememberPassword);

      setIsLoading(false);
      if (res && res.success) {
        setSuccessMsg(lang === 'bn' ? 'লগইন সফল হয়েছে! স্বাগতম।' : 'Login successful! Welcome.');
        
        if (typeof window !== 'undefined') {
          if (rememberPassword) {
            localStorage.setItem('royalclub_remember_me', 'true');
            localStorage.setItem('royalclub_remembered_phone', identifier);
            localStorage.setItem('royalclub_remember_user', cleanPhone || identifier);
            localStorage.removeItem('royalclub_remembered_password');
          } else {
            localStorage.setItem('royalclub_remember_me', 'false');
            localStorage.removeItem('royalclub_remembered_phone');
            localStorage.removeItem('royalclub_remembered_password');
            localStorage.removeItem('royalclub_remember_user');
          }
        }

        try {
          sessionStorage.setItem('royalclub_promo_login_shown', 'true');
          sessionStorage.removeItem('royalclub_promo_referral_shown');
          sessionStorage.removeItem('royalclub_promo_extra_shown_login');
        } catch (e) {}
        setTimeout(() => {
          onClose();
          // User Mandate: Show First Deposit Bonus popup (Screenshot 8 1:1) exactly 1 time upon login
          window.dispatchEvent(new CustomEvent('royalclub_open_promo', { detail: { type: 'first-deposit' } }));
        }, 800);
      } else {
        setErrorMsg(res?.message || (lang === 'bn' ? 'ভুল ফোন নম্বর বা পাসওয়ার্ড!' : 'Invalid phone number or password!'));
      }
    } catch (err) {
      console.error('Login error detail:', err);
      setIsLoading(false);
      setErrorMsg(err?.message || 'লগইন সম্পন্ন করা যায়নি। পুনরায় চেষ্টা করুন।');
    }
  }

  async function handleRegister(e) {
    e.preventDefault();
    setErrorMsg('');
    setSuccessMsg('');

    const cleanPhone = regPhone.trim().replace(/[^0-9]/g, '');

    if (!cleanPhone || cleanPhone.length < 8) {
      setErrorMsg('সঠিক মোবাইল নম্বর প্রদান করুন');
      return;
    }
    if (!regPassword || regPassword.length < 6) {
      setErrorMsg('পাসওয়ার্ড ন্যূনতম ৬ অক্ষরের হতে হবে');
      return;
    }
    if (regPassword !== regConfirmPassword) {
      setErrorMsg('কনফার্ম পাসওয়ার্ড মিলছে না');
      return;
    }
    if (!agreedTerms) {
      setErrorMsg('শর্তাবলীতে টিক চিহ্ন দিন');
      return;
    }

    setIsLoading(true);
    // Smooth authentic delay so user sees KhelV orbital animation (Image 1 Match)
    await new Promise(r => setTimeout(r, 1200));

    try {
      const generatedUsername = 'u' + cleanPhone.slice(-6);
      const res = await registerUser({
        username: generatedUsername,
        phone: cleanPhone,
        password: regPassword,
        referralCode: regInviteCode.trim()
      });

      setIsLoading(false);
      if (res.success) {
        setSuccessMsg(lang === 'bn' ? `রেজিস্ট্রেশন সফল! স্বাগতম বোনাস ৳${res.bonus || 100} আপনার ওয়ালেটে যোগ হয়েছে।` : `Registration successful! Welcome bonus ৳${res.bonus || 100} added.`);
        
        // Save for subsequent login
        if (typeof window !== 'undefined') {
          localStorage.setItem('royalclub_remember_me', 'true');
          localStorage.setItem('royalclub_remembered_phone', regPhone.trim());
          localStorage.setItem('royalclub_remembered_password', regPassword);
          localStorage.setItem('royalclub_remember_user', cleanPhone);
        }

        confetti({ particleCount: 100, spread: 70, origin: { y: 0.5 } });
        try {
          sessionStorage.setItem('royalclub_promo_login_shown', 'true');
          sessionStorage.removeItem('royalclub_promo_referral_shown');
          sessionStorage.removeItem('royalclub_promo_extra_shown_login');
        } catch (e) {}
        setTimeout(() => {
          onClose();
          window.dispatchEvent(new CustomEvent('royalclub_open_promo', { detail: { type: 'first-deposit' } }));
        }, 1200);
      } else {
        setErrorMsg(res.message);
      }
    } catch (err) {
      setIsLoading(false);
      setErrorMsg('রেজিস্ট্রেশন ব্যর্থ হয়েছে। আবার চেষ্টা করুন।');
    }
  }

  return (
    <div className="fixed inset-0 z-50 bg-[#0b102b] sm:bg-[#80899c] flex justify-center items-start overflow-y-auto no-scrollbar">
      <div 
        className="w-full sm:max-w-[420px] bg-[#0b102b] min-h-screen flex flex-col text-white select-none overflow-x-hidden shadow-2xl relative mx-auto border-x border-[#1a2542]/40"
      >
      {/* 1. Top Header Bar (Screenshot 1 1:1 Match) */}
      <div className="bg-[#0b102b] px-4 py-3 flex items-center justify-between border-b border-slate-800/80 shrink-0">
        <button 
          onClick={onClose}
          className="text-white hover:text-amber-400 transition cursor-pointer p-1"
        >
          <ChevronLeft className="w-6 h-6 stroke-[2.5]" />
        </button>

        {/* Center 3D Casino Logo (KhelV Replica Quality) */}
        <RoyalClubLogo variant="modal" />

        {/* Language Button (Instant One-Click Toggle + Exact Khelv Vector Circular Flag) */}
        <button
          type="button"
          onClick={() => toggleLang()}
          className="flex items-center space-x-1.5 text-white hover:text-amber-400 transition cursor-pointer select-none active:scale-95 px-1 py-0.5"
          title="Change language / ভাষা পরিবর্তন করুন"
        >
          <CircularFlag country={lang === 'en' ? 'US' : 'BD'} className="w-5 h-5" />
          <span className="font-bold text-sm tracking-wide text-white uppercase font-sans">{lang === 'en' ? 'EN' : 'BN'}</span>
        </button>
      </div>

      {/* 2. Red-to-Blue Gradient Banner Card (Screenshot 1 1:1 Match) */}
      <div className="bg-gradient-to-r from-[#F03848] to-[#1E6DEB] px-5 py-4 text-white relative shadow-md shrink-0">
        <button
          type="button"
          onClick={() => window.open('https://t.me/ROYALCLUB_Support', '_blank')}
          title="Live Customer Service"
          aria-label="Live Customer Service"
          className="absolute top-3.5 right-4 w-9 h-9 rounded-full bg-white/15 hover:bg-white/25 border border-white/30 flex items-center justify-center shadow-md cursor-pointer transition active:scale-95"
        >
          <span className="text-base leading-none">🎧</span>
        </button>
        <h2 className="text-[22px] font-black tracking-tight text-white font-sans pr-10">
          {activeTab === 'login' 
            ? (lang === 'bn' ? 'লগইন' : 'Log in') 
            : (lang === 'bn' ? 'রেজিস্ট্রেশন' : 'Register')}
        </h2>
        <p className="text-[12px] text-white/95 leading-normal mt-1 font-medium font-sans pr-10">
          {activeTab === 'login' 
            ? (lang === 'bn' ? 'আপনার ফোন নম্বর বা ইমেইল দিয়ে লগইন করুন' : 'Please log in with your phone number or email') 
            : (lang === 'bn' ? 'মোবাইল নম্বর দিয়ে বিনামূল্যে একাউন্ট খুলুন' : 'Please register with your phone number')}
        </p>
        {activeTab === 'login' && (
          <p className="text-[10.5px] text-white/80 leading-normal mt-1 font-normal font-sans">
            {lang === 'bn' ? 'পাসওয়ার্ড ভুলে গেলে কাস্টমার সার্ভিসের সাথে যোগাযোগ করুন' : 'If you forget your password, please contact customer service'}
          </p>
        )}
      </div>

      {/* 3. Phone / Email Tabs (Screenshot 1 1:1 Match: Icon stacked on top of label) */}
      {activeTab === 'login' ? (
        <div className="bg-[#0f1730] flex border-b border-slate-800/80 shrink-0">
          <button
            type="button"
            onClick={() => setLoginMethod('phone')}
            className={`flex-1 py-2.5 text-xs font-bold flex flex-col items-center justify-center space-y-1 relative transition cursor-pointer ${
              loginMethod === 'phone' ? 'text-[#3882FA]' : 'text-[#6C7BA8] hover:text-slate-300'
            }`}
          >
            <Phone className={`w-4 h-4 ${loginMethod === 'phone' ? 'text-[#3882FA]' : 'text-[#6C7BA8]'}`} />
            <span className="tracking-wide font-sans">{lang === 'bn' ? 'ফোন নম্বর' : 'Phone Number'}</span>
            {loginMethod === 'phone' && (
              <div className="absolute bottom-0 left-6 right-6 h-0.5 bg-[#3882FA] rounded-full" />
            )}
          </button>
          <button
            type="button"
            onClick={() => setLoginMethod('email')}
            className={`flex-1 py-2.5 text-xs font-bold flex flex-col items-center justify-center space-y-1 relative transition cursor-pointer ${
              loginMethod === 'email' ? 'text-[#3882FA]' : 'text-[#6C7BA8] hover:text-slate-300'
            }`}
          >
            <Mail className={`w-4 h-4 ${loginMethod === 'email' ? 'text-[#3882FA]' : 'text-[#6C7BA8]'}`} />
            <span className="tracking-wide font-sans">{lang === 'bn' ? 'ইমেইল' : 'Email'}</span>
            {loginMethod === 'email' && (
              <div className="absolute bottom-0 left-6 right-6 h-0.5 bg-[#3882FA] rounded-full" />
            )}
          </button>
        </div>
      ) : (
        <div className="bg-[#0f1730] py-2.5 border-b border-slate-800/80 flex flex-col items-center justify-center space-y-1 text-xs font-bold text-[#3882FA] relative shrink-0">
          <Phone className="w-4 h-4 text-[#3882FA]" />
          <span className="tracking-wide font-sans">{lang === 'bn' ? 'মোবাইল দিয়ে রেজিস্ট্রেশন' : 'Register your phone'}</span>
          <div className="absolute bottom-0 left-16 right-16 h-0.5 bg-[#3882FA] rounded-full" />
        </div>
      )}

      {/* 4. Form Body Container */}
      <div className="p-4 sm:p-5 pb-24 flex-1 overflow-y-auto space-y-4 bg-[#0b102b]">
        
        {/* Error & Success Feedback */}
        {errorMsg && (
          <div className="p-2.5 rounded-xl bg-red-950/80 border border-red-500/50 text-red-200 text-xs flex items-center space-x-2">
            <AlertCircle className="w-4 h-4 shrink-0 text-red-400" />
            <span>{errorMsg}</span>
          </div>
        )}
        {successMsg && (
          <div className="p-2.5 rounded-xl bg-emerald-950/80 border border-emerald-500/50 text-emerald-200 text-xs flex items-center space-x-2">
            <CheckCircle className="w-4 h-4 shrink-0 text-emerald-400" />
            <span>{successMsg}</span>
          </div>
        )}

        {/* LOGIN FORM (Screenshot 1 Exact 1:1 Match) */}
        {activeTab === 'login' ? (
          <form onSubmit={handleLogin} className="space-y-4">
            
            {/* Phone or Email Input */}
            {loginMethod === 'phone' ? (
              <div className="space-y-1.5">
                <label className="text-[13px] font-semibold text-white flex items-center space-x-1.5 tracking-wide font-sans">
                  <Phone className="w-4 h-4 text-[#3882FA]" />
                  <span>{lang === 'bn' ? 'ফোন নম্বর' : 'Phone number'}</span>
                </label>
                <div className="flex items-center space-x-2">
                  {/* Separate Country Code Box */}
                  <div className="h-[48px] px-3.5 bg-[#1C254A] border border-[#2A3764] rounded-xl flex items-center space-x-1.5 text-xs font-sans font-bold text-white shrink-0 cursor-pointer shadow-xs">
                    <span>+880</span>
                    <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
                  </div>
                  {/* Separate Phone Input Box */}
                  <div className="flex-1 h-[48px] bg-[#1C254A] border border-[#2A3764] focus-within:border-[#3882FA] rounded-xl flex items-center px-4 shadow-xs transition">
                    <input 
                      type="tel"
                      value={loginPhone}
                      onChange={e => setLoginPhone(e.target.value)}
                      placeholder={lang === 'bn' ? 'অনুগ্রহ করে ফোন নম্বর দিন' : 'Please enter the phone number'}
                      className="w-full text-[14px] bg-transparent text-white placeholder-[#5A6890] outline-none focus:outline-none focus:ring-0 border-none font-sans font-semibold tracking-wide"
                    />
                  </div>
                </div>
              </div>
            ) : (
              <div className="space-y-1.5">
                <label className="text-[13px] font-semibold text-white flex items-center space-x-1.5 tracking-wide font-sans">
                  <Mail className="w-4 h-4 text-[#3882FA]" />
                  <span>{lang === 'bn' ? 'ইমেইল' : 'Email'}</span>
                </label>
                <div className="h-[48px] bg-[#1C254A] border border-[#2A3764] focus-within:border-[#3882FA] rounded-xl flex items-center px-4 shadow-xs transition">
                  <input 
                    type="email"
                    value={loginEmail}
                    onChange={e => setLoginEmail(e.target.value)}
                    placeholder={lang === 'bn' ? 'অনুগ্রহ করে ইমেইল দিন' : 'Please enter the email address'}
                    className="w-full text-[14px] bg-transparent text-white placeholder-[#5A6890] outline-none focus:outline-none focus:ring-0 border-none font-sans font-medium"
                  />
                </div>
              </div>
            )}

            {/* Password */}
            <div className="space-y-1.5">
              <label className="text-[13px] font-semibold text-white flex items-center space-x-1.5 tracking-wide font-sans">
                <Lock className="w-4 h-4 text-[#3882FA]" />
                <span>{lang === 'bn' ? 'পাসওয়ার্ড' : 'Password'}</span>
              </label>
              <div className="h-[48px] bg-[#1C254A] border border-[#2A3764] focus-within:border-[#3882FA] rounded-xl flex items-center justify-between px-4 shadow-xs transition">
                <input 
                  type={showLoginPassword ? 'text' : 'password'}
                  value={loginPassword}
                  onChange={e => setLoginPassword(e.target.value)}
                  placeholder={lang === 'bn' ? 'পাসওয়ার্ড দিন' : 'Password'}
                  className="w-full text-[14px] bg-transparent text-white placeholder-[#5A6890] outline-none focus:outline-none focus:ring-0 border-none font-sans font-medium"
                />
                <button 
                  type="button" 
                  onClick={() => setShowLoginPassword(!showLoginPassword)}
                  className="text-[#5A6890] hover:text-white p-1 cursor-pointer transition shrink-0"
                >
                  {showLoginPassword ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {/* Remember & Forgot Password (Screenshot 1 Match: Circular Checkbox) */}
            <div className="flex items-center justify-between text-xs pt-1 select-none font-sans">
              <label 
                onClick={() => {
                  const next = !rememberPassword;
                  setRememberPassword(next);
                  if (typeof window !== 'undefined') {
                    localStorage.setItem('royalclub_remember_me', next ? 'true' : 'false');
                    if (!next) {
                      localStorage.removeItem('royalclub_remembered_phone');
                      localStorage.removeItem('royalclub_remembered_password');
                    }
                  }
                }}
                className="flex items-center space-x-2 cursor-pointer text-slate-300"
              >
                <div className={`w-4 h-4 rounded-full flex items-center justify-center transition ${
                  rememberPassword 
                    ? 'bg-[#2B7BFB] text-white shadow-xs' 
                    : 'border border-[#4B5880] bg-transparent'
                }`}>
                  {rememberPassword && (
                    <svg className="w-2.5 h-2.5 text-white stroke-[3] fill-none" viewBox="0 0 24 24" stroke="currentColor">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  )}
                </div>
                <span className="text-[12px] text-slate-200">{lang === 'bn' ? 'পাসওয়ার্ড মনে রাখুন' : 'Remember password'}</span>
              </label>
              <button 
                type="button" 
                onClick={() => window.open('https://t.me/ROYALCLUB_Support', '_blank')}
                className="text-[#3882FA] hover:underline cursor-pointer font-medium text-xs font-sans"
              >
                {lang === 'bn' ? 'পাসওয়ার্ড ভুলে গেছেন?' : 'Forgot password?'}
              </button>
            </div>

            {/* Red-to-Blue Gradient Log In Button (Screenshot 1 Exact Match) */}
            <div className="pt-2">
              <button
                type="submit"
                disabled={isLoading}
                className="w-full h-[46px] rounded-full bg-gradient-to-r from-[#F03541] to-[#2268E6] hover:brightness-110 active:scale-[0.98] text-white font-bold text-[15px] tracking-wide shadow-lg shadow-blue-950/50 transition cursor-pointer disabled:opacity-50 flex items-center justify-center font-sans"
              >
                {lang === 'bn' ? 'লগইন' : 'Log in'}
              </button>
            </div>

            {/* Outline Register Button (Screenshot 1 Exact Match) */}
            <div className="pt-1">
              <button
                type="button"
                onClick={() => {
                  setActiveTab('register');
                  setErrorMsg('');
                  setSuccessMsg('');
                }}
                className="w-full h-[46px] rounded-full border border-[#204CA3] bg-[#0e1634] hover:bg-[#141f47] text-white font-bold text-[14px] tracking-wide shadow-sm transition active:scale-[0.98] cursor-pointer text-center flex items-center justify-center font-sans"
              >
                {lang === 'bn' ? 'রেজিস্টার' : 'Register'}
              </button>
            </div>

          </form>
        ) : (
          /* REGISTER FORM (Screenshot 2 Styling Match) */
          <form onSubmit={handleRegister} className="space-y-3.5">
            
            {/* Phone Number Field */}
            <div className="space-y-1.5">
              <label className="text-[13px] font-semibold text-white flex items-center space-x-1.5 tracking-wide font-sans">
                <Phone className="w-4 h-4 text-[#3882FA]" />
                <span>{lang === 'bn' ? 'ফোন নম্বর' : 'Phone number'}</span>
              </label>
              <div className="flex items-center space-x-2">
                <select
                  aria-label="Country code"
                  value={countryCode}
                  onChange={e => setCountryCode(e.target.value)}
                  className="h-[48px] px-2.5 bg-[#1C254A] border border-[#2A3764] focus:border-[#3882FA] rounded-xl text-xs font-sans font-bold text-white shrink-0 cursor-pointer shadow-xs outline-none"
                >
                  <option value="+880">+880 (BD)</option>
                  <option value="+91">+91 (IN)</option>
                  <option value="+971">+971 (AE)</option>
                  <option value="+44">+44 (UK)</option>
                  <option value="+1">+1 (US)</option>
                </select>
                <div className="flex-1 h-[48px] bg-[#1C254A] border border-[#2A3764] focus-within:border-[#3882FA] rounded-xl flex items-center px-4 shadow-xs transition">
                  <input 
                    type="tel"
                    value={regPhone}
                    onChange={e => setRegPhone(e.target.value)}
                    placeholder={lang === 'bn' ? 'অনুগ্রহ করে ফোন নম্বর দিন' : 'Please enter the phone number'}
                    className="w-full text-[14px] bg-transparent text-white placeholder-[#5A6890] outline-none focus:outline-none focus:ring-0 border-none font-sans font-semibold tracking-wide"
                  />
                </div>
              </div>
            </div>

            {/* Set Password Field */}
            <div className="space-y-1.5">
              <label className="text-[13px] font-semibold text-white flex items-center space-x-1.5 tracking-wide font-sans">
                <Lock className="w-4 h-4 text-[#3882FA]" />
                <span>{lang === 'bn' ? 'পাসওয়ার্ড নির্ধারণ করুন' : 'Set password'}</span>
              </label>
              <div className="h-[48px] bg-[#1C254A] border border-[#2A3764] focus-within:border-[#3882FA] rounded-xl flex items-center justify-between px-4 shadow-xs transition">
                <input 
                  type={showRegPassword ? 'text' : 'password'}
                  value={regPassword}
                  onChange={e => setRegPassword(e.target.value)}
                  placeholder={lang === 'bn' ? 'পাসওয়ার্ড দিন' : 'Set password'}
                  className="w-full text-[14px] bg-transparent text-white placeholder-[#5A6890] outline-none focus:outline-none focus:ring-0 border-none font-sans font-medium"
                />
                <button 
                  type="button" 
                  onClick={() => setShowRegPassword(!showRegPassword)}
                  className="text-[#5A6890] hover:text-white p-1 cursor-pointer transition shrink-0"
                >
                  {showRegPassword ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {/* Confirm Password Field */}
            <div className="space-y-1.5">
              <label className="text-[13px] font-semibold text-white flex items-center space-x-1.5 tracking-wide font-sans">
                <Lock className="w-4 h-4 text-[#3882FA]" />
                <span>{lang === 'bn' ? 'কনফার্ম পাসওয়ার্ড' : 'Confirm password'}</span>
              </label>
              <div className="h-[48px] bg-[#1C254A] border border-[#2A3764] focus-within:border-[#3882FA] rounded-xl flex items-center justify-between px-4 shadow-xs transition">
                <input 
                  type={showRegConfirmPassword ? 'text' : 'password'}
                  value={regConfirmPassword}
                  onChange={e => setRegConfirmPassword(e.target.value)}
                  placeholder={lang === 'bn' ? 'কনফার্ম পাসওয়ার্ড দিন' : 'Confirm password'}
                  className="w-full text-[14px] bg-transparent text-white placeholder-[#5A6890] outline-none focus:outline-none focus:ring-0 border-none font-sans font-medium"
                />
                <button 
                  type="button" 
                  onClick={() => setShowRegConfirmPassword(!showRegConfirmPassword)}
                  className="text-[#5A6890] hover:text-white p-1 cursor-pointer transition shrink-0"
                >
                  {showRegConfirmPassword ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {/* Invite Code Field (Image 2 Exact Match) */}
            <div className="space-y-1.5">
              <label className="text-[13px] font-semibold text-white flex items-center space-x-1.5 tracking-wide font-sans">
                <User className="w-4 h-4 text-[#3882FA]" />
                <span>{lang === 'bn' ? 'ইনভাইট কোড' : 'Invite code'}</span>
              </label>
              <div className="h-[48px] bg-[#1C254A] border border-[#2A3764] focus-within:border-[#3882FA] rounded-xl flex items-center px-4 shadow-xs transition">
                <input 
                  type="text"
                  value={regInviteCode}
                  onChange={e => setRegInviteCode(e.target.value)}
                  placeholder={lang === 'bn' ? 'ইনভাইট কোড দিন' : 'Invite code'}
                  className="w-full text-[15px] bg-transparent text-white placeholder-[#5A6890] outline-none focus:outline-none focus:ring-0 border-none font-sans font-bold tracking-wider"
                />
              </div>
            </div>

            {/* Privacy Agreement Checkbox (Image 2 Match: 【Privacy Agreement】 in red) */}
            <div className="pt-1 select-none font-sans">
              <label 
                onClick={() => setAgreedTerms(!agreedTerms)}
                className="flex items-center space-x-2 text-[12px] text-slate-200 cursor-pointer"
              >
                <div className={`w-4 h-4 rounded-full flex items-center justify-center transition shrink-0 ${
                  agreedTerms 
                    ? 'bg-[#2B7BFB] text-white shadow-xs' 
                    : 'border border-[#4B5880] bg-transparent'
                }`}>
                  {agreedTerms && (
                    <svg className="w-2.5 h-2.5 text-white stroke-[3] fill-none" viewBox="0 0 24 24" stroke="currentColor">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  )}
                </div>
                <span>
                  {lang === 'bn' ? 'আমি পড়েছি এবং সম্মত ' : 'I have read and agree '}
                  <button
                    type="button"
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      setShowPrivacyModal(true);
                    }}
                    className="text-[#FF334B] font-bold hover:underline cursor-pointer"
                  >
                    {lang === 'bn' ? '【প্রাইভেসি পলিসি】' : '【Privacy Agreement】'}
                  </button>
                </span>
              </label>
            </div>

            {/* Red-to-Blue Gradient Register Button (Image 2 Match) */}
            <div className="pt-2">
              <button
                type="submit"
                disabled={isLoading}
                className="w-full h-[46px] rounded-full bg-gradient-to-r from-[#F03541] to-[#2268E6] hover:brightness-110 active:scale-[0.98] text-white font-bold text-[15px] tracking-wide shadow-lg shadow-blue-950/50 transition cursor-pointer disabled:opacity-50 tracking-wide flex items-center justify-center font-sans"
              >
                {lang === 'bn' ? 'রেজিস্টার' : 'Register'}
              </button>
            </div>

            {/* Outline Button: I have an account Login (Image 2 Match) */}
            <div className="pt-1">
              <button
                type="button"
                onClick={() => {
                  setActiveTab('login');
                  setErrorMsg('');
                  setSuccessMsg('');
                }}
                className="w-full h-[46px] rounded-full border border-[#204CA3] bg-[#0e1634] hover:bg-[#141f47] text-white font-bold text-[14px] tracking-wide shadow-sm transition active:scale-[0.98] cursor-pointer text-center flex items-center justify-center font-sans"
              >
                {lang === 'bn' ? 'আমার একাউন্ট আছে ' : 'I have an account '}
                <span className="text-[#3882FA] font-bold ml-1.5">{lang === 'bn' ? 'লগইন' : 'Login'}</span>
              </button>
            </div>

          </form>
        )}

      </div>

      {/* Privacy Agreement Modal */}
      {showPrivacyModal && (
        <div
          className="fixed inset-0 z-[110] bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setShowPrivacyModal(false)}
        >
          <div
            className="w-full max-w-sm bg-[#121835] border border-[#2A3764] rounded-2xl p-5 text-white space-y-3 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-white/10 pb-2">
              <h3 className="font-black text-sm text-amber-300">
                {lang === 'bn' ? 'প্রাইভেসি পলিসি ও শর্তাবলী' : 'Privacy Agreement'}
              </h3>
              <button
                type="button"
                onClick={() => setShowPrivacyModal(false)}
                className="text-slate-400 hover:text-white cursor-pointer text-sm font-bold px-1"
              >
                ×
              </button>
            </div>
            <div className="text-xs text-slate-300 leading-relaxed space-y-2 max-h-60 overflow-y-auto">
              <p>
                {lang === 'bn'
                  ? '১. আপনার ফোন নম্বর এবং অ্যাকাউন্ট তথ্য কেবলমাত্র অ্যাকাউন্ট যাচাই ও নিরাপদ লেনদেনের জন্য ব্যবহৃত হয়।'
                  : '1. Your phone number and account details are used solely for account verification and transaction security.'}
              </p>
              <p>
                {lang === 'bn'
                  ? '২. প্রতি ব্যক্তি/ডিভাইসে একটি মাত্র অ্যাকাউন্ট অনুমোদিত। ডুপ্লিকেট বা প্রতারণামূলক অ্যাকাউন্ট স্থগিত করা হতে পারে।'
                  : '2. Only one account per person/device is allowed. Duplicate or abusive accounts may be suspended.'}
              </p>
              <p>
                {lang === 'bn'
                  ? '৩. বোনাস ও উইথড্রয়ালের জন্য প্ল্যাটফর্মের টার্নওভার নীতিমালা প্রযোজ্য।'
                  : '3. Standard turnover requirements apply to promotional bonuses and withdrawals.'}
              </p>
              <p>
                {lang === 'bn'
                  ? '৪. শুধুমাত্র ১৮ বছর বা তদূর্ধ্ব ব্যবহারকারীরাই এই প্ল্যাটফর্ম ব্যবহার করতে পারবেন।'
                  : '4. You must be 18 years or older to register and participate.'}
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                setAgreedTerms(true);
                setShowPrivacyModal(false);
              }}
              className="w-full py-2.5 rounded-full bg-gradient-to-r from-[#F03541] to-[#2268E6] font-bold text-xs cursor-pointer"
            >
              {lang === 'bn' ? 'আমি সম্মত / বন্ধ করুন' : 'I Agree / Close'}
            </button>
          </div>
        </div>
      )}

      {/* 5. Authentic KhelV Loading Spinner Animation (Image 1 Exact Match) */}
      {isLoading && (
        <div className="fixed inset-0 z-[100] bg-black/60 backdrop-blur-xs flex items-center justify-center animate-in fade-in duration-200">
          <div className="relative w-36 h-36 flex items-center justify-center">
            {/* Center 3D Casino Logo (Khelv Replica Quality) */}
            <RoyalClubLogo variant="animation" />

            {/* Orbiting Ring with Head Bead (Image 1 Match) */}
            <svg 
              className="absolute inset-0 w-full h-full animate-spin pointer-events-none" 
              viewBox="0 0 100 100" 
              style={{ animationDuration: '1.1s', animationTimingFunction: 'linear' }}
            >
              <defs>
                <linearGradient id="orbitGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#1E6DEB" stopOpacity="0.1" />
                  <stop offset="40%" stopColor="#2563EB" stopOpacity="0.8" />
                  <stop offset="80%" stopColor="#F97316" stopOpacity="0.9" />
                  <stop offset="100%" stopColor="#FF4D4D" stopOpacity="1" />
                </linearGradient>
              </defs>
              <circle 
                cx="50" 
                cy="50" 
                r="44" 
                fill="none" 
                stroke="url(#orbitGrad)" 
                strokeWidth="3.2" 
                strokeLinecap="round"
                strokeDasharray="175 300"
              />
              <circle 
                cx="86" 
                cy="70" 
                r="3.8" 
                fill="#FF5722" 
                className="filter drop-shadow-[0_0_8px_#FF5722]"
              />
            </svg>
          </div>
        </div>
      )}

      {/* 6. Language Bottom Sheet Drawer (Screenshot 4 & 5 1:1 Match) */}
      {isLangSheetOpen && (
        <div 
          className="fixed inset-0 z-[120] bg-black/65 flex flex-col justify-end animate-in fade-in duration-150"
          onClick={() => setIsLangSheetOpen(false)}
        >
          <div 
            className="w-full sm:max-w-[420px] mx-auto bg-[#141C3B] rounded-t-2xl p-4 shadow-2xl border-t border-[#253260] space-y-1 animate-in slide-in-from-bottom duration-200 select-none"
            onClick={e => e.stopPropagation()}
          >
            {/* US EN Option */}
            <div 
              onClick={() => {
                setLang('en');
                setIsLangSheetOpen(false);
              }}
              className="flex items-center justify-between py-3.5 px-3 rounded-xl hover:bg-white/5 active:bg-white/10 transition cursor-pointer"
            >
              <div className="flex items-center space-x-3.5">
                <CircularFlag country="US" className="w-6 h-6" />
                <span className="font-bold text-sm text-white font-sans tracking-wide">EN</span>
              </div>
              {lang === 'en' ? (
                <div className="w-5 h-5 rounded-full bg-[#2B7BFB] flex items-center justify-center text-white shadow-xs">
                  <svg className="w-3 h-3 stroke-[3]" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                </div>
              ) : (
                <div className="w-5 h-5 rounded-full border border-slate-600 bg-transparent" />
              )}
            </div>

            {/* BD BN Option */}
            <div 
              onClick={() => {
                setLang('bn');
                setIsLangSheetOpen(false);
              }}
              className="flex items-center justify-between py-3.5 px-3 rounded-xl hover:bg-white/5 active:bg-white/10 transition cursor-pointer"
            >
              <div className="flex items-center space-x-3.5">
                <CircularFlag country="BD" className="w-6 h-6" />
                <span className="font-bold text-sm text-white font-sans tracking-wide">BN</span>
              </div>
              {lang === 'bn' ? (
                <div className="w-5 h-5 rounded-full bg-[#2B7BFB] flex items-center justify-center text-white shadow-xs">
                  <svg className="w-3 h-3 stroke-[3]" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                </div>
              ) : (
                <div className="w-5 h-5 rounded-full border border-slate-600 bg-transparent" />
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  </div>
  );
}
