import { createClient } from '@supabase/supabase-js';

// Falha com uma mensagem clara no log quando falta configuração no Netlify.
const required = (name: string) => {
  const value = process.env[name]?.trim();
  if (!value) throw new Error(`Variável de ambiente ausente no Netlify: ${name}`);
  return value;
};

export const db = createClient(required('SUPABASE_URL'), required('SUPABASE_SERVICE_KEY'), {
  auth: { persistSession: false },
});

export const identity = () => db.schema('identity');
export const health = () => db.schema('health');
export const messaging = () => db.schema('messaging');
