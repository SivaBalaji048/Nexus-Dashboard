import { supabase } from '../lib/supabaseClient';

export const authService = {
  login: async (email, password) => {
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) throw new Error(error.message);

    const user = {
      id: data.user.id,
      name: data.user.user_metadata?.name || email.split('@')[0],
      email: data.user.email,
      role: data.user.user_metadata?.role || 'Admin',
      avatar: (data.user.user_metadata?.name || 'AM').slice(0, 2).toUpperCase(),
    };

    return { data: { user, token: data.session.access_token } };
  },

  logout: async () => {
    await supabase.auth.signOut();
  },

  getCurrentUser: () => {
    // Synchronous check — session is restored async in AuthContext
    return null;
  },

  getSession: async () => {
    const { data: { session } } = await supabase.auth.getSession();
    if (!session) return null;

    return {
      id: session.user.id,
      name: session.user.user_metadata?.name || session.user.email.split('@')[0],
      email: session.user.email,
      role: session.user.user_metadata?.role || 'Admin',
      avatar: (session.user.user_metadata?.name || 'AM').slice(0, 2).toUpperCase(),
    };
  },

  isAuthenticated: () => {
    // Will be checked properly via getSession in AuthContext
    return false;
  },
};
