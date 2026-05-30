import { createClient } from "https://esm.sh/@supabase/supabase-js@2.43.4";

const SUPABASE_URL = "https://iutxadfggohfziqrsqwa.supabase.co";
const SUPABASE_ANON_KEY =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Iml1dHhhZGZnZ29oZnppcXJzcXdhIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Nzc4MTU1OTksImV4cCI6MjA5MzM5MTU5OX0.oMgD52zzQ01un4Xq1iWtWv2LoPixo_9wah6vihiysIw";

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

// Fungsi untuk login
export async function loginUser(email, password) {
  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });

  if (error) {
    throw error;
  }

  return data;
}

// Fungsi untuk sign up (registrasi)
export async function signUpUser(email, password) {
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
  });

  if (error) {
    throw error;
  }

  return data;
}

// Fungsi untuk logout
export async function logoutUser() {
  const { error } = await supabase.auth.signOut();

  if (error) {
    throw error;
  }
}

// Fungsi untuk cek session user saat ini
export async function getCurrentUser() {
  const { data, error } = await supabase.auth.getSession();

  if (error) {
    throw error;
  }

  return data.session?.user || null;
}

// Subscribe ke perubahan auth state
export function onAuthStateChange(callback) {
  return supabase.auth.onAuthStateChange((event, session) => {
    callback(session?.user || null);
  });
}
