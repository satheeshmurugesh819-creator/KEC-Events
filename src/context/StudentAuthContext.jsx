import { createContext, useContext, useEffect, useRef, useState } from 'react';
import { studentSupabase, isSupabaseConfigured } from '../lib/supabase.js';
import { loginStudent, fetchCurrentStudent, studentLogout } from '../services/studentAuthService.js';
import { normalizeEmail, normalizeHallTicket } from '../services/studentsService.js';

const StudentAuthContext = createContext(null);

export function StudentAuthProvider({ children }) {
  const [session, setSession] = useState(null);
  const [student, setStudent] = useState(null);
  const [initializing, setInitializing] = useState(true);

  const activeRef = useRef(true);
  // The user id whose roster row is already loaded, so token refreshes and the
  // initial getSession/INITIAL_SESSION pair don't trigger duplicate lookups.
  const loadedUserIdRef = useRef(undefined);

  useEffect(() => {
    if (!isSupabaseConfigured || !studentSupabase) {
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
        setStudent(null);
        return;
      }

      const row = await fetchCurrentStudent();
      if (activeRef.current) setStudent(row);
    };

    studentSupabase.auth
      .getSession()
      .then(async ({ data }) => {
        await applySession(data.session);
        if (activeRef.current) setInitializing(false);
      })
      .catch(() => {
        if (!activeRef.current) return;
        setSession(null);
        setStudent(null);
        setInitializing(false);
      });

    const { data: sub } = studentSupabase.auth.onAuthStateChange((_event, newSession) => {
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

  /**
   * Verify both Email and Hall Ticket Number against the roster and open a
   * session — no OTP required. Resolves with { error } on failure, or
   * { error: null } on success (the session and student are set before this resolves).
   */
  const login = async (email, hallTicket) => {
    const result = await loginStudent(email, hallTicket);
    if (result.error) return { error: result.error };

    const { data } = await studentSupabase.auth.getSession();
    const newSession = data.session ?? null;
    setSession(newSession);
    loadedUserIdRef.current = newSession?.user?.id ?? null;

    const row = await fetchCurrentStudent();
    if (!row) {
      await studentLogout();
      setSession(null);
      setStudent(null);
      loadedUserIdRef.current = null;
      return { error: 'You no longer have access. Please contact the college office.' };
    }

    const emailMatches = normalizeEmail(row.email) === normalizeEmail(email);
    const hallMatches = normalizeHallTicket(row.hall_ticket_no) === normalizeHallTicket(hallTicket);
    if (!emailMatches || !hallMatches) {
      await studentLogout();
      setSession(null);
      setStudent(null);
      loadedUserIdRef.current = null;
      return { error: 'Invalid email or hall ticket number. Please check your credentials.' };
    }

    setStudent(row);
    return { error: null };
  };

  const logout = async () => {
    await studentLogout();
    loadedUserIdRef.current = null;
    setSession(null);
    setStudent(null);
  };

  const value = {
    session,
    student,
    isStudent: Boolean(student),
    initializing,
    login,
    logout,
  };

  return <StudentAuthContext.Provider value={value}>{children}</StudentAuthContext.Provider>;
}

export function useStudentAuth() {
  const context = useContext(StudentAuthContext);
  if (!context) throw new Error('useStudentAuth must be used within a StudentAuthProvider');
  return context;
}
