/* Fix unconfirmed admin user — run once: node fix-admin.mjs */
import { createClient } from '@supabase/supabase-js';

const SUPABASE_URL = 'https://cioxjkivgfrxvjjjcyph.supabase.co';
const SERVICE_ROLE_KEY = null; // We'll use a workaround

const SUPABASE_ANON = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImNpb3hqa2l2Z2ZyeHZqampjeXBoIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Nzc0NDE2NjQsImV4cCI6MjA5MzAxNzY2NH0.USnqINQLJrjWvrO_pQZCADvqvcIUo4ABmD4xfKWBy0c';

const supabase = createClient(SUPABASE_URL, SUPABASE_ANON);

async function main() {
  console.log('\n🔧 Attempting to sign in with admin@nexus.io / admin123...\n');

  const { data, error } = await supabase.auth.signInWithPassword({
    email: 'admin@nexus.io',
    password: 'admin123',
  });

  if (error) {
    console.log('❌ Login failed:', error.message);
    console.log('\n─────────────────────────────────────────');
    console.log('The admin user likely needs email confirmation.');
    console.log('\n🔧 FIX: Go to your Supabase Dashboard:');
    console.log('   1. Authentication → Users');
    console.log('   2. Find admin@nexus.io');
    console.log('   3. Click the three dots (⋮) → Delete User');
    console.log('   4. Then go to Authentication → Sign In / Providers');
    console.log('   5. DISABLE "Confirm email" toggle');
    console.log('   6. Click Save');
    console.log('   7. Then re-run: node supabase-setup.mjs');
    console.log('   8. Then re-run: node fix-admin.mjs');
    console.log('─────────────────────────────────────────\n');
  } else {
    console.log('✅ Login successful!');
    console.log('   User:', data.user.email);
    console.log('   Confirmed:', data.user.email_confirmed_at ? 'Yes' : 'No');
    console.log('   Session token:', data.session?.access_token?.slice(0, 20) + '...');
    console.log('\n🎉 Everything is working! You can now login at http://localhost:5173/login');
  }
}

main().catch(console.error);
