
import { createClient } from '@supabase/supabase-js';

// As variáveis de ambiente SUPABASE_URL e SUPABASE_ANON_KEY devem ser configuradas externamente.
// Para este ambiente, assumimos que elas estão disponíveis no process.env ou injetadas.
const supabaseUrl = (process.env.SUPABASE_URL as string) || 'https://your-project.supabase.co';
const supabaseAnonKey = (process.env.SUPABASE_ANON_KEY as string) || 'your-anon-key';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
