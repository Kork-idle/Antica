import { createClient, type AuthError, type Session, type User } from '@supabase/supabase-js';
import type { Translations } from '../i18n/translations';

/**
 * Configuração do Cliente Supabase Auth — Antica Idle
 *
 * Substitua os placeholders abaixo pelas variáveis reais do seu projeto Supabase
 * (ou defina VITE_SUPABASE_URL e VITE_SUPABASE_ANON_KEY no seu .env / painel de secrets).
 */
export const SUPABASE_URL =
  import.meta.env.VITE_SUPABASE_URL || 'https://SEU-PROJETO.supabase.co';

export const SUPABASE_ANON_KEY =
  import.meta.env.VITE_SUPABASE_ANON_KEY || 'SUA-SUPABASE-ANON-KEY';

export function isSupabaseConfigured(): boolean {
  return (
    Boolean(SUPABASE_URL) &&
    Boolean(SUPABASE_ANON_KEY) &&
    !SUPABASE_URL.includes('SEU-PROJETO') &&
    !SUPABASE_ANON_KEY.includes('SUA-SUPABASE-ANON-KEY')
  );
}

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
  auth: {
    persistSession: true,
    autoRefreshToken: true,
    detectSessionInUrl: true,
  },
});

export interface AuthActionResult {
  ok: boolean;
  isPlaceholderMode?: boolean;
  user?: User | null;
  session?: Session | null;
  errorMessage?: string;
}

function mapSupabaseAuthError(error: AuthError, t: Translations): string {
  const msg = error.message.toLowerCase();
  if (msg.includes('invalid login credentials') || msg.includes('invalid credentials')) {
    return t.auth.errors.invalidCredentials;
  }
  if (msg.includes('email not confirmed')) {
    return t.auth.errors.emailNotConfirmed;
  }
  if (msg.includes('user already registered') || msg.includes('already exists')) {
    return t.auth.errors.userAlreadyExists;
  }
  if (msg.includes('rate limit') || msg.includes('too many requests')) {
    return t.auth.errors.rateLimit;
  }
  return error.message || t.auth.errors.generic;
}

/**
 * Realiza login com e-mail e senha via Supabase Auth (`signInWithPassword`).
 */
export async function signInHero(
  email: string,
  password: string,
  t: Translations
): Promise<AuthActionResult> {
  if (!isSupabaseConfigured()) {
    return {
      ok: false,
      isPlaceholderMode: true,
      errorMessage: t.auth.messages.placeholderNoticeBody,
    };
  }

  const { data, error } = await supabase.auth.signInWithPassword({
    email: email.trim(),
    password,
  });

  if (error) {
    return { ok: false, errorMessage: mapSupabaseAuthError(error, t) };
  }

  return {
    ok: true,
    user: data.user,
    session: data.session,
  };
}

/**
 * Cria uma nova conta gratuita no Supabase Auth (`signUp`),
 * salvando opcionalmente o nome inicial do herói nos metadados do usuário.
 */
export async function signUpHero(
  email: string,
  password: string,
  heroName: string,
  t: Translations
): Promise<AuthActionResult> {
  if (!isSupabaseConfigured()) {
    return {
      ok: false,
      isPlaceholderMode: true,
      errorMessage: t.auth.messages.placeholderNoticeBody,
    };
  }

  const { data, error } = await supabase.auth.signUp({
    email: email.trim(),
    password,
    options: {
      data: {
        hero_name: heroName.trim() || 'Adventurer',
        starter_city: 'Thais',
      },
      emailRedirectTo: typeof window !== 'undefined' ? window.location.origin : undefined,
    },
  });

  if (error) {
    return { ok: false, errorMessage: mapSupabaseAuthError(error, t) };
  }

  return {
    ok: true,
    user: data.user,
    session: data.session,
  };
}

/**
 * Envia o e-mail de redefinição de senha via Supabase Auth (`resetPasswordForEmail`).
 */
export async function requestPasswordReset(
  email: string,
  t: Translations
): Promise<AuthActionResult> {
  if (!isSupabaseConfigured()) {
    return {
      ok: false,
      isPlaceholderMode: true,
      errorMessage: t.auth.messages.placeholderNoticeBody,
    };
  }

  const { error } = await supabase.auth.resetPasswordForEmail(email.trim(), {
    redirectTo: typeof window !== 'undefined' ? `${window.location.origin}/reset-password` : undefined,
  });

  if (error) {
    return { ok: false, errorMessage: mapSupabaseAuthError(error, t) };
  }

  return { ok: true };
}

export async function signOutHero(): Promise<void> {
  if (!isSupabaseConfigured()) return;
  await supabase.auth.signOut();
}
