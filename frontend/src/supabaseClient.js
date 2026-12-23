import { createClient } from '@supabase/supabase-js';

// La clé « anon » est publique par conception : ce sont les règles RLS de la base
// qui protègent les données (voir supabase/schema.sql).
const url = import.meta.env.VITE_SUPABASE_URL || 'https://kaxyuytndashwiwjjyqq.supabase.co';
const key =
  import.meta.env.VITE_SUPABASE_ANON_KEY ||
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImtheHl1eXRuZGFzaHdpd2pqeXFxIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTMzODEzNDYsImV4cCI6MjA2ODk1NzM0Nn0.3rGCFrqe6aexWxiNW5U36nhzwE4NmNawqjGy90L5yHw';

export const supabase = createClient(url, key);
