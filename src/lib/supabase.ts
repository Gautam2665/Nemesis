import { createClient } from '@supabase/supabase-js'

// Fallback to a dummy URL if the user hasn't set up the env variables yet,
// to prevent the server from crashing on startup/import.
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL?.startsWith('http') 
  ? process.env.NEXT_PUBLIC_SUPABASE_URL 
  : 'https://placeholder.supabase.co'
const supabaseServiceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY || 'placeholder'

// We use the service role key for backend operations to bypass RLS policies
// and securely write registration data, while keeping the Anon key for frontend if needed.
export const supabaseAdmin = createClient(supabaseUrl, supabaseServiceRoleKey, {
  auth: {
    autoRefreshToken: false,
    persistSession: false
  }
})
