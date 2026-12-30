import { createContext, useContext, useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';
import { api } from '../lib/api';

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const loadSession = async () => {
    try {
      const { data } = await supabase.auth.getSession();
      if (data?.session?.user) {
        const res = await api.get('/auth/me');
        setUser(res.data.user);
      } else {
        setUser(null);
      }
    } catch {
      setUser(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadSession();
    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      if (session?.user) {
        api
          .get('/auth/me')
          .then((res) => setUser(res.data.user))
          .catch(() => setUser(null));
      } else {
        setUser(null);
      }
    });
    return () => listener?.subscription?.unsubscribe();
  }, []);

  const login = async (email, password) => {
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) {
      const err = new Error(error.message);
      err.response = { data: { message: error.message } };
      throw err;
    }
    const res = await api.get('/auth/me');
    setUser(res.data.user);
    return res.data.user;
  };

  const register = async (payload) => {
    const { data, error } = await supabase.auth.signUp({
      email: payload.email,
      password: payload.password,
      options: {
        data: {
          full_name: payload.fullName,
          phone: payload.phone || '',
          role: payload.role === 'staff' ? 'staff' : 'user',
          institution_id: payload.institutionId || null,
        },
      },
    });
    if (error) {
      const err = new Error(error.message);
      err.response = { data: { message: error.message } };
      throw err;
    }
    // If email confirmation is disabled, session is immediately active
    if (data?.session?.user) {
      const res = await api.get('/auth/me');
      setUser(res.data.user);
      return res.data.user;
    }
    // Otherwise return a minimal user object so UI informs user cleanly
    const pendingUser = {
      fullName: payload.fullName,
      email: payload.email,
      role: payload.role === 'staff' ? 'staff' : 'user',
    };
    return pendingUser;
  };

  const logout = async () => {
    await supabase.auth.signOut();
    setUser(null);
  };

  const refreshUser = async () => {
    const res = await api.get('/auth/me');
    setUser(res.data.user);
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout, refreshUser }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
