import { createClient } from '@supabase/supabase-js';

// Usamos variables de entorno para mantener tus claves seguras.
// Astro las leerá desde un archivo .env que crearemos a continuación.
const supabaseUrl = import.meta.env.PUBLIC_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.PUBLIC_SUPABASE_ANON_KEY;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

