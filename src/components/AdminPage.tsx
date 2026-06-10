import React, { useEffect, useState } from 'react';
import type { Session } from '@supabase/supabase-js';
import { supabase } from '../lib/supabase';
import { AdminDashboardPage } from './AdminDashboardPage';
import { AdminLoginPage } from './AdminLoginPage';

type AdminRoute = '/admin' | '/admin/login';

interface AdminPageProps {
  route: AdminRoute;
}

const navigateAdmin = (path: AdminRoute) => {
  window.history.pushState({}, '', path);
  window.dispatchEvent(new PopStateEvent('popstate'));
};

const checkAdminProfile = async (nextSession: Session | null) => {
  if (!nextSession) return false;

  try {
    const { data, error } = await supabase
      .from('admin_profiles')
      .select('id, role')
      .eq('id', nextSession.user.id)
      .eq('role', 'admin')
      .maybeSingle();

    if (error) {
      console.warn('[SourceKita] Admin profile check failed:', error.message);
      return false;
    }

    return Boolean(data);
  } catch (error) {
    console.warn('[SourceKita] Failed to connect to Supabase:', error);
    return false;
  }
};

export const AdminPage: React.FC<AdminPageProps> = ({ route }) => {
  const [session, setSession] = useState<Session | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [isCheckingSession, setIsCheckingSession] = useState(true);

  useEffect(() => {
    let isMounted = true;

    const syncSession = async (nextSession: Session | null) => {
      const hasAdminProfile = await checkAdminProfile(nextSession);
      if (!isMounted) return;

      setSession(nextSession);
      setIsAdmin(hasAdminProfile);
      setIsCheckingSession(false);

      if ((!nextSession || !hasAdminProfile) && window.location.pathname === '/admin') {
        navigateAdmin('/admin/login');
      }

      if (nextSession && hasAdminProfile && window.location.pathname === '/admin/login') {
        navigateAdmin('/admin');
      }
    };

    supabase.auth.getSession().then(({ data }) => {
      void syncSession(data.session);
    });

    const { data: authListener } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      void syncSession(nextSession);
    });

    return () => {
      isMounted = false;
      authListener.subscription.unsubscribe();
    };
  }, [route]);

  const handleLoginSuccess = () => {
    navigateAdmin('/admin');
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    setSession(null);
    setIsAdmin(false);
    navigateAdmin('/admin/login');
  };

  if (isCheckingSession) {
    return (
      <main className="min-h-screen bg-[#faf8f3] dark:bg-[#0f1015] text-[#111111] dark:text-neutral-200 flex items-center justify-center p-4">
        <div className="bg-[#fdfbf7] dark:bg-[#191a22] border-2 border-[#111111] dark:border-neutral-800 rounded-2xl p-5 shadow-[5px_5px_0px_0px_rgba(28,25,23,1)] text-sm font-black">
          Memeriksa sesi admin...
        </div>
      </main>
    );
  }

  if (route === '/admin/login') {
    return session && isAdmin ? (
      <AdminDashboardPage onLogout={handleLogout} />
    ) : (
      <AdminLoginPage onLoginSuccess={handleLoginSuccess} />
    );
  }

  return session && isAdmin ? (
    <AdminDashboardPage onLogout={handleLogout} />
  ) : (
    <AdminLoginPage onLoginSuccess={handleLoginSuccess} />
  );
};
