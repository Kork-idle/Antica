import React, { useEffect, useState } from 'react';
import type { Session } from '@supabase/supabase-js';
import {
  AlertCircle,
  CheckCircle2,
  Download,
  Eye,
  EyeOff,
  Info,
  LogOut,
  Share,
  ShieldCheck,
} from 'lucide-react';
import type { Translations } from '../i18n/translations';
import {
  isSupabaseConfigured,
  requestPasswordReset,
  signInHero,
  signOutHero,
  signUpHero,
  supabase,
} from '../lib/supabase';
import { usePWAInstall } from '../hooks/usePWAInstall';

type AuthMode = 'login' | 'signup' | 'forgot';

const REMEMBERED_ACCOUNT_KEY = 'antica_idle_remembered_account';

interface AuthCardProps {
  t: Translations;
  onLoginSuccess?: (info: { account: string; isTestMode: boolean }) => void;
}

export const AuthCard: React.FC<AuthCardProps> = ({ t, onLoginSuccess }) => {
  const [mode, setMode] = useState<AuthMode>('login');
  const [accountInput, setAccountInput] = useState('');
  const [heroName, setHeroName] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);

  const [loading, setLoading] = useState(false);
  const [feedback, setFeedback] = useState<{
    type: 'error' | 'success' | 'info';
    title?: string;
    message: string;
  } | null>(null);

  const [session, setSession] = useState<Session | null>(null);
  const [showIOSGuide, setShowIOSGuide] = useState(false);

  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();

  useEffect(() => {
    try {
      const saved = localStorage.getItem(REMEMBERED_ACCOUNT_KEY);
      if (saved) {
        setAccountInput(saved);
        setRememberMe(true);
      }
    } catch {
      // ignore storage failure
    }
  }, []);

  useEffect(() => {
    if (!isSupabaseConfigured()) return;

    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session ?? null);
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      setSession(nextSession);
    });

    return () => {
      subscription.unsubscribe();
    };
  }, []);

  const switchMode = (nextMode: AuthMode) => {
    setMode(nextMode);
    setFeedback(null);
    setPassword('');
    setConfirmPassword('');
    setShowPassword(false);
    setShowConfirmPassword(false);
  };

  const persistRememberedAccount = (value: string) => {
    try {
      if (rememberMe && value.trim()) {
        localStorage.setItem(REMEMBERED_ACCOUNT_KEY, value.trim());
      } else if (!rememberMe) {
        localStorage.removeItem(REMEMBERED_ACCOUNT_KEY);
      }
    } catch {
      // ignore
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFeedback(null);

    const trimmedEmail = accountInput.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!trimmedEmail) {
      setFeedback({ type: 'error', message: t.auth.messages.emptyFields });
      return;
    }

    if (mode === 'forgot') {
      if (!emailPattern.test(trimmedEmail)) {
        setFeedback({ type: 'error', message: t.auth.messages.invalidEmail });
        return;
      }
      setLoading(true);
      const res = await requestPasswordReset(trimmedEmail, t);
      setLoading(false);
      if (res.ok) {
        setFeedback({ type: 'success', message: t.auth.messages.forgotSuccess });
      } else if (res.isPlaceholderMode) {
        setFeedback({
          type: 'info',
          title: t.auth.messages.placeholderNoticeTitle,
          message: t.auth.messages.placeholderNoticeBody,
        });
      } else {
        setFeedback({
          type: 'error',
          message: res.errorMessage || t.auth.errors.generic,
        });
      }
      return;
    }

    if (!password) {
      setFeedback({ type: 'error', message: t.auth.messages.emptyFields });
      return;
    }

    if (mode === 'signup') {
      if (!emailPattern.test(trimmedEmail)) {
        setFeedback({ type: 'error', message: t.auth.messages.invalidEmail });
        return;
      }
      if (password.length < 6) {
        setFeedback({ type: 'error', message: t.auth.messages.passwordTooShort });
        return;
      }
      if (password !== confirmPassword) {
        setFeedback({ type: 'error', message: t.auth.messages.passwordMismatch });
        return;
      }

      setLoading(true);
      const res = await signUpHero(trimmedEmail, password, heroName, t);
      setLoading(false);

      if (res.ok) {
        persistRememberedAccount(trimmedEmail);
        const { data: sessionData } = await supabase.auth.getSession();
        if (sessionData.session) {
          onLoginSuccess?.({ account: trimmedEmail, isTestMode: false });
        } else {
          setFeedback({ type: 'success', message: t.auth.messages.signupSuccess });
        }
      } else if (res.isPlaceholderMode) {
        persistRememberedAccount(trimmedEmail);
        onLoginSuccess?.({ account: trimmedEmail, isTestMode: true });
      } else {
        setFeedback({
          type: 'error',
          message: res.errorMessage || t.auth.errors.generic,
        });
      }
      return;
    }

    setLoading(true);
    const res = await signInHero(trimmedEmail, password, t);
    setLoading(false);

    if (res.ok) {
      persistRememberedAccount(trimmedEmail);
      setFeedback({ type: 'success', message: t.auth.messages.loginSuccess });
      onLoginSuccess?.({ account: trimmedEmail, isTestMode: false });
    } else if (res.isPlaceholderMode) {
      persistRememberedAccount(trimmedEmail);
      onLoginSuccess?.({ account: trimmedEmail, isTestMode: true });
    } else {
      setFeedback({
        type: 'error',
        message: res.errorMessage || t.auth.errors.generic,
      });
    }
  };

  const handleQuickTestLogin = () => {
    const demoAccount = accountInput.trim() || 'heroi@antica.com';
    persistRememberedAccount(demoAccount);
    onLoginSuccess?.({ account: demoAccount, isTestMode: true });
  };

  const handleSignOut = async () => {
    await signOutHero();
    setSession(null);
    setFeedback(null);
  };

  const currentTitle =
    mode === 'login'
      ? t.auth.titles.login
      : mode === 'signup'
        ? t.auth.titles.signup
        : t.auth.titles.forgot;

  return (
    <div className="w-full max-w-[336px] sm:max-w-[360px] lg:max-w-[390px] shrink-0">
      <div className="tibia-window max-h-[calc(100dvh-3.25rem)] overflow-y-auto">
        {/* Classic Tibia Client Window Titlebar */}
        <div className="tibia-titlebar px-4 py-1.5 [@media(max-height:480px)]:py-1 lg:py-2 text-center justify-center">
          <h2 className="font-display text-xs sm:text-sm lg:text-base font-bold tracking-wider text-[#F2DA91] drop-shadow-[0_1px_0_#1A1C20]">
            {session ? t.auth.messages.authenticatedTitle : currentTitle}
          </h2>
        </div>

        {/* Mode Switcher Tabs inside classic window */}
        {!session && (
          <div
            role="tablist"
            aria-label="Modo de acesso"
            className="grid grid-cols-3 border-b border-[#1A1C20] bg-[#3E4147]"
          >
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'login'}
              onClick={() => switchMode('login')}
              className={`min-h-[34px] [@media(max-height:480px)]:min-h-[30px] lg:min-h-[42px] px-2 py-1 lg:py-2 text-[11px] lg:text-xs font-semibold whitespace-nowrap truncate border-r border-[#1A1C20] focus-visible:outline-2 focus-visible:outline-[#F2DA91] ${
                mode === 'login'
                  ? 'bg-[#4F5359] text-[#F2DA91] shadow-[inset_0_1px_0_rgba(255,255,255,0.2)]'
                  : 'bg-[#3A3D43] text-[#B8B5AC] hover:text-[#EAE6DF] shadow-[inset_0_-1px_0_rgba(0,0,0,0.45)]'
              }`}
            >
              {t.auth.titles.login}
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'signup'}
              onClick={() => switchMode('signup')}
              className={`min-h-[34px] [@media(max-height:480px)]:min-h-[30px] lg:min-h-[42px] px-2 py-1 lg:py-2 text-[11px] lg:text-xs font-semibold whitespace-nowrap truncate border-r border-[#1A1C20] focus-visible:outline-2 focus-visible:outline-[#F2DA91] ${
                mode === 'signup'
                  ? 'bg-[#4F5359] text-[#F2DA91] shadow-[inset_0_1px_0_rgba(255,255,255,0.2)]'
                  : 'bg-[#3A3D43] text-[#B8B5AC] hover:text-[#EAE6DF] shadow-[inset_0_-1px_0_rgba(0,0,0,0.45)]'
              }`}
            >
              {t.auth.titles.signup}
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'forgot'}
              onClick={() => switchMode('forgot')}
              className={`min-h-[34px] [@media(max-height:480px)]:min-h-[30px] lg:min-h-[42px] px-2 py-1 lg:py-2 text-[11px] lg:text-xs font-semibold whitespace-nowrap truncate focus-visible:outline-2 focus-visible:outline-[#F2DA91] ${
                mode === 'forgot'
                  ? 'bg-[#4F5359] text-[#F2DA91] shadow-[inset_0_1px_0_rgba(255,255,255,0.2)]'
                  : 'bg-[#3A3D43] text-[#B8B5AC] hover:text-[#EAE6DF] shadow-[inset_0_-1px_0_rgba(0,0,0,0.45)]'
              }`}
            >
              {t.auth.actions.forgotLink}
            </button>
          </div>
        )}

        <div className="p-3 sm:p-4 lg:p-5 [@media(max-height:480px)]:p-2.5">
          {session ? (
            <div className="space-y-3 py-1 text-center">
              <div className="tibia-recessed mx-auto flex h-10 w-10 items-center justify-center text-[#8FE08F]">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <p className="text-xs sm:text-sm text-[#DEDAD0]">
                {t.auth.messages.authenticatedSubtitle}{' '}
                <span className="font-semibold text-[#F2DA91]">
                  {session.user.email}
                </span>
              </p>
              <button
                type="button"
                onClick={handleSignOut}
                className="tibia-btn inline-flex min-h-[36px] lg:min-h-[44px] w-full items-center justify-center gap-2 px-4 py-1.5 text-sm font-semibold focus-visible:outline-2 focus-visible:outline-[#F2DA91]"
              >
                <LogOut className="h-4 w-4 text-[#F2DA91]" />
                {t.auth.actions.signOut}
              </button>
            </div>
          ) : (
            <>
              <form onSubmit={handleSubmit} className="space-y-2 [@media(max-height:480px)]:space-y-1.5 lg:space-y-3.5" noValidate>
                {mode === 'signup' && (
                  <div>
                    <label
                      htmlFor="antica-hero-name"
                      className="block text-[11px] lg:text-xs font-semibold text-[#DEDAD0] mb-0.5 lg:mb-1"
                    >
                      {t.auth.fields.heroNameLabel}
                    </label>
                    <input
                      id="antica-hero-name"
                      type="text"
                      value={heroName}
                      onChange={(e) => setHeroName(e.target.value)}
                      placeholder={t.auth.fields.heroNamePlaceholder}
                      autoComplete="nickname"
                      className="tibia-input min-h-[36px] [@media(max-height:480px)]:min-h-[32px] lg:min-h-[44px] w-full px-3 py-1 lg:py-2 text-base sm:text-sm"
                    />
                  </div>
                )}

                <div>
                  <label
                    htmlFor="antica-account"
                    className="block text-[11px] lg:text-xs font-semibold text-[#DEDAD0] mb-0.5 lg:mb-1"
                  >
                    {mode === 'login'
                      ? t.auth.fields.accountLabel
                      : t.auth.fields.emailLabel}
                  </label>
                  <input
                    id="antica-account"
                    type={mode === 'login' ? 'text' : 'email'}
                    value={accountInput}
                    onChange={(e) => setAccountInput(e.target.value)}
                    placeholder={
                      mode === 'login'
                        ? t.auth.fields.accountPlaceholder
                        : t.auth.fields.emailPlaceholder
                    }
                    autoComplete="email"
                    required
                    className="tibia-input min-h-[36px] [@media(max-height:480px)]:min-h-[32px] lg:min-h-[44px] w-full px-3 py-1 lg:py-2 text-base sm:text-sm"
                  />
                </div>

                {mode !== 'forgot' && (
                  <div>
                    <label
                      htmlFor="antica-password"
                      className="block text-[11px] lg:text-xs font-semibold text-[#DEDAD0] mb-0.5 lg:mb-1"
                    >
                      {t.auth.fields.passwordLabel}
                    </label>
                    <div className="relative">
                      <input
                        id="antica-password"
                        type={showPassword ? 'text' : 'password'}
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder={t.auth.fields.passwordPlaceholder}
                        autoComplete={
                          mode === 'login' ? 'current-password' : 'new-password'
                        }
                        required
                        className="tibia-input min-h-[36px] [@media(max-height:480px)]:min-h-[32px] lg:min-h-[44px] w-full pl-3 pr-10 py-1 lg:py-2 text-base sm:text-sm"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword((prev) => !prev)}
                        aria-label={
                          showPassword
                            ? t.auth.fields.hidePassword
                            : t.auth.fields.showPassword
                        }
                        className="absolute right-0.5 top-1/2 -translate-y-1/2 flex h-[32px] lg:h-[40px] w-[36px] lg:w-[40px] items-center justify-center text-[#B0ACA2] transition-colors hover:text-[#F2DA91] focus-visible:outline-2 focus-visible:outline-[#F2DA91]"
                      >
                        {showPassword ? (
                          <EyeOff className="h-4 w-4" />
                        ) : (
                          <Eye className="h-4 w-4" />
                        )}
                      </button>
                    </div>
                  </div>
                )}

                {mode === 'signup' && (
                  <div>
                    <label
                      htmlFor="antica-confirm-password"
                      className="block text-[11px] lg:text-xs font-semibold text-[#DEDAD0] mb-0.5 lg:mb-1"
                    >
                      {t.auth.fields.confirmPasswordLabel}
                    </label>
                    <div className="relative">
                      <input
                        id="antica-confirm-password"
                        type={showConfirmPassword ? 'text' : 'password'}
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        placeholder={t.auth.fields.confirmPasswordPlaceholder}
                        autoComplete="new-password"
                        required
                        className="tibia-input min-h-[36px] [@media(max-height:480px)]:min-h-[32px] lg:min-h-[44px] w-full pl-3 pr-10 py-1 lg:py-2 text-base sm:text-sm"
                      />
                      <button
                        type="button"
                        onClick={() => setShowConfirmPassword((prev) => !prev)}
                        aria-label={
                          showConfirmPassword
                            ? t.auth.fields.hidePassword
                            : t.auth.fields.showPassword
                        }
                        className="absolute right-0.5 top-1/2 -translate-y-1/2 flex h-[32px] lg:h-[40px] w-[36px] lg:w-[40px] items-center justify-center text-[#B0ACA2] transition-colors hover:text-[#F2DA91] focus-visible:outline-2 focus-visible:outline-[#F2DA91]"
                      >
                        {showConfirmPassword ? (
                          <EyeOff className="h-4 w-4" />
                        ) : (
                          <Eye className="h-4 w-4" />
                        )}
                      </button>
                    </div>
                  </div>
                )}

                {mode !== 'forgot' && (
                  <label className="flex min-h-[30px] lg:min-h-[38px] cursor-pointer items-center gap-2 select-none">
                    <input
                      type="checkbox"
                      checked={rememberMe}
                      onChange={(e) => setRememberMe(e.target.checked)}
                      className="h-3.5 w-3.5 lg:h-4 lg:w-4 border border-[#1A1C20] bg-[#2E3136] accent-[#C9A243] focus-visible:outline-2 focus-visible:outline-[#F2DA91]"
                    />
                    <span className="text-[11px] lg:text-xs text-[#DEDAD0]">
                      {t.auth.fields.rememberMe}
                    </span>
                  </label>
                )}

                {feedback && (
                  <div
                    role="alert"
                    className={`tibia-recessed flex items-start gap-2 px-2.5 py-2 text-[11px] lg:text-xs leading-relaxed ${
                      feedback.type === 'error'
                        ? 'text-[#FF9E9E]'
                        : feedback.type === 'success'
                          ? 'text-[#9DF09D]'
                          : 'text-[#F2DA91]'
                    }`}
                  >
                    {feedback.type === 'error' ? (
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#FF6B6B]" />
                    ) : feedback.type === 'success' ? (
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#6BE06B]" />
                    ) : (
                      <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#F2DA91]" />
                    )}
                    <div>
                      {feedback.title && (
                        <p className="font-bold text-[#F2DA91] mb-0.5">
                          {feedback.title}
                        </p>
                      )}
                      <p>{feedback.message}</p>
                    </div>
                  </div>
                )}

                <div className="pt-0.5 space-y-1.5">
                  <button
                    type="submit"
                    disabled={loading}
                    className="tibia-btn-primary font-display min-h-[36px] [@media(max-height:480px)]:min-h-[34px] lg:min-h-[44px] w-full px-4 py-1.5 lg:py-2 text-xs lg:text-sm font-bold tracking-wider disabled:cursor-not-allowed disabled:opacity-65 focus-visible:outline-2 focus-visible:outline-[#F2DA91]"
                  >
                    {loading
                      ? mode === 'login'
                        ? t.auth.actions.loginLoading
                        : mode === 'signup'
                          ? t.auth.actions.signupLoading
                          : t.auth.actions.forgotLoading
                      : mode === 'login'
                        ? t.auth.actions.login
                        : mode === 'signup'
                          ? t.auth.actions.signup
                          : t.auth.actions.forgot}
                  </button>

                  {!isSupabaseConfigured() && mode === 'login' && (
                    <button
                      type="button"
                      onClick={handleQuickTestLogin}
                      className="tibia-btn min-h-[32px] lg:min-h-[38px] w-full px-3 py-1 text-[11px] lg:text-xs font-semibold text-[#F2DA91] focus-visible:outline-2 focus-visible:outline-[#F2DA91]"
                    >
                      {t.auth.actions.testLogin}
                    </button>
                  )}
                </div>
              </form>

              {/* Footer links inside classic window */}
              <div className="mt-2.5 [@media(max-height:480px)]:mt-2 lg:mt-4 border-t border-[#1A1C20] pt-2 [@media(max-height:480px)]:pt-1.5 lg:pt-3 shadow-[inset_0_1px_0_rgba(255,255,255,0.12)] text-center text-[11px] lg:text-xs">
                {mode === 'login' ? (
                  <div className="space-y-1">
                    <div>
                      <button
                        type="button"
                        onClick={() => switchMode('forgot')}
                        className="min-h-[26px] lg:min-h-[32px] font-semibold text-[#F2DA91] underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-[#F2DA91]"
                      >
                        {t.auth.actions.forgotLink}
                      </button>
                    </div>
                    <p className="text-[#CBC7BE]">
                      {t.auth.actions.noAccountPrefix}{' '}
                      <button
                        type="button"
                        onClick={() => switchMode('signup')}
                        className="min-h-[26px] lg:min-h-[32px] font-bold text-[#F5E4AE] underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-[#F2DA91]"
                      >
                        {t.auth.actions.createAccountLink}
                      </button>
                    </p>
                  </div>
                ) : (
                  <p className="text-[#CBC7BE]">
                    {t.auth.actions.hasAccountPrefix}{' '}
                    <button
                      type="button"
                      onClick={() => switchMode('login')}
                      className="min-h-[26px] lg:min-h-[32px] font-bold text-[#F2DA91] underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-[#F2DA91]"
                    >
                      {t.auth.actions.backToLoginLink}
                    </button>
                  </p>
                )}
              </div>
            </>
          )}

          {/* Classic Beveled PWA Install Button */}
          {!isInstalled && (isInstallable || isIOS) && (
            <div className="mt-2.5 [@media(max-height:480px)]:mt-2 border-t border-[#1A1C20] pt-2.5 [@media(max-height:480px)]:pt-2 shadow-[inset_0_1px_0_rgba(255,255,255,0.12)]">
              <button
                type="button"
                onClick={() => {
                  if (isInstallable) {
                    void install();
                  } else if (isIOS) {
                    setShowIOSGuide(true);
                  }
                }}
                className="tibia-btn flex min-h-[34px] lg:min-h-[40px] w-full items-center justify-center gap-2 px-3 py-1.5 text-[11px] lg:text-xs font-semibold text-[#EAE6DF] focus-visible:outline-2 focus-visible:outline-[#F2DA91]"
              >
                {isIOS ? (
                  <Share className="h-3.5 w-3.5 shrink-0 text-[#F2DA91]" />
                ) : (
                  <Download className="h-3.5 w-3.5 shrink-0 text-[#F2DA91]" />
                )}
                <span className="whitespace-nowrap">
                  {isIOS ? t.auth.actions.installIos : t.auth.actions.installPwa}
                </span>
              </button>
            </div>
          )}
        </div>
      </div>

      {/* iOS Safari Installation Instructions Modal (Classic Tibia Window) */}
      {showIOSGuide && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4"
          onClick={() => setShowIOSGuide(false)}
          role="dialog"
          aria-modal="true"
        >
          <div
            className="tibia-window w-full max-w-sm overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="tibia-titlebar px-4 py-2">
              <h3 className="font-display text-sm font-bold text-[#F2DA91]">
                {t.pwa.iosTitle}
              </h3>
            </div>
            <div className="p-4">
              <ol className="space-y-2 text-sm text-[#DEDAD0] list-decimal list-inside">
                <li>{t.pwa.iosStep1}</li>
                <li>{t.pwa.iosStep2}</li>
              </ol>
              <button
                type="button"
                onClick={() => setShowIOSGuide(false)}
                className="tibia-btn mt-4 min-h-[42px] w-full text-sm font-semibold"
              >
                {t.pwa.iosClose}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
