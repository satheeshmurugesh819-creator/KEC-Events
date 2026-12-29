import { createContext, useContext, useEffect, useRef, useState } from 'react';
import { supabase, isSupabaseConfigured } from '../../lib/supabase.js';
import {
  getSavedAdminCredentials,
  normalizeAdminEmail,
  verifyAdminCredentials,
} from '../../services/adminCredentialsService.js';

const AuthContext = createContext(null);

async function fetchProfile(userId) {
  if (!isSupabaseConfigured || !userId) return null;
  try {
    const { data, error } = await supabase
      .from('profiles')
      .select('id, role')
      .eq('id', userId)
      .maybeSingle();

    if (error || !data) return null;
    return { id: data.id, role: data.role };
  } catch {
    return null;
  }
}

export function AuthProvider({ children }) {
  const [session, setSession] = useState(null);
  const [profile, setProfile] = useState(null);
  const [initializing, setInitializing] = useState(true);

  const activeRef = useRef(true);
  // The user id whose profile is already loaded, so token refreshes and the
  // initial getSession/INITIAL_SESSION pair don't trigger duplicate lookups.
  const loadedUserIdRef = useRef(undefined);

  useEffect(() => {
    if (!isSupabaseConfigured) {
      setInitializing(false);
      return undefined;
    }

    activeRef.current = true;

    const applySession = async (newSession) => {
      if (!activeRef.current) return;
      setSession(newSession ?? null);

      const userId = newSession?.user?.id ?? null;
      if (userId === loadedUserIdRef.current) return;
      loadedUserIdRef.current = userId;

      if (!userId) {
        setProfile(null);
        return;
      }

      const p = await fetchProfile(userId);
      if (activeRef.current) setProfile(p);
    };

    supabase.auth.getSession()
      .then(async ({ data }) => {
        await applySession(data.session);
        if (activeRef.current) setInitializing(false);
      })
      .catch(() => {
        // Without this, a failed session lookup leaves the guard stuck on its
        // loading state forever with no way to reach the login screen.
        if (!activeRef.current) return;
        setSession(null);
        setProfile(null);
        setInitializing(false);
      });

    const { data: sub } = supabase.auth.onAuthStateChange((_event, newSession) => {
      // Never call Supabase from inside this callback: supabase-js holds its
      // auth lock while notifying subscribers, so a nested network call can
      // deadlock and swallow the refresh. Defer it until the lock is released.
      setTimeout(() => {
        applySession(newSession);
      }, 0);
    });

    return () => {
      activeRef.current = false;
      sub.subscription.unsubscribe();
    };
  }, []);

  const login = async (email, password, rollNumber) => {
    if (!isSupabaseConfigured || !supabase) {
      return { error: 'Supabase is not configured. Please set up the Admin Panel first.' };
    }

    if (rollNumber !== undefined) {
      const { configured, authorized } = verifyAdminCredentials({ email, rollNumber });
      if (configured && !authorized) {
        return { error: 'Invalid admin email or roll number. You are not authorized to access the Admin Panel.' };
      }
    } else {
      const saved = getSavedAdminCredentials();
      if (saved && normalizeAdminEmail(email) !== saved.email) {
        return { error: 'Invalid admin email. You are not authorized to access the Admin Panel.' };
      }
    }

    const { data, error } = await supabase.auth.signInWithPassword({ email, password });
    if (error || !data.session) {
      return { error: 'Invalid email or password.' };
    }

    loadedUserIdRef.current = data.session.user.id;
    const userProfile = await fetchProfile(data.session.user.id);
    if (!userProfile || userProfile.role !== 'admin') {
      loadedUserIdRef.current = null;
      await supabase.auth.signOut().catch(() => {});
      setSession(null);
      setProfile(null);
      return { error: 'You are not authorized to access the Admin Panel.' };
    }

    setSession(data.session);
    setProfile(userProfile);
    return { error: null };
  };

  const logout = async () => {
    loadedUserIdRef.current = null;
    if (isSupabaseConfigured && supabase) await supabase.auth.signOut().catch(() => {});
    setSession(null);
    setProfile(null);
  };

  const savedCredentials = getSavedAdminCredentials();
  const emailAuthorized =
    !savedCredentials ||
    normalizeAdminEmail(session?.user?.email) === savedCredentials.email;

  const value = {
    session,
    profile,
    isAdmin: Boolean(profile && profile.role === 'admin' && emailAuthorized),
    initializing,
    login,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within an AuthProvider');
  return context;
}
