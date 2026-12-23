import { createClient } from '@supabase/supabase-js';

// La clé « anon » est publique par conception : ce sont les règles RLS de la base
// qui protègent les données (voir supabase/schema.sql).
export const supabase = createClient(
  import.meta.env.VITE_SUPABASE_URL,
  import.meta.env.VITE_SUPABASE_ANON_KEY
);
