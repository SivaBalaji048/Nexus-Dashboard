/*  Supabase Setup Script
    Run once: node supabase-setup.mjs
    Creates tables + seeds data + creates the admin auth user  */

import { createClient } from '@supabase/supabase-js';

const SUPABASE_URL  = 'https://cioxjkivgfrxvjjjcyph.supabase.co';
const SUPABASE_ANON = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImNpb3hqa2l2Z2ZyeHZqampjeXBoIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Nzc0NDE2NjQsImV4cCI6MjA5MzAxNzY2NH0.USnqINQLJrjWvrO_pQZCADvqvcIUo4ABmD4xfKWBy0c';

const supabase = createClient(SUPABASE_URL, SUPABASE_ANON);

/* ── 1. Create Admin Auth User ── */
async function createAdminUser() {
  console.log('🔐 Creating admin auth user...');
  const { data, error } = await supabase.auth.signUp({
    email: 'admin@nexus.io',
    password: 'admin123',
    options: {
      data: { name: 'Alex Morgan', role: 'Admin' },
    },
  });
  if (error) {
    if (error.message?.includes('already registered')) {
      console.log('   ✅ Admin user already exists.');
    } else {
      console.error('   ❌ Auth error:', error.message);
    }
  } else {
    console.log('   ✅ Admin user created:', data.user?.email);
  }
}

/* ── 2. Seed Users Table ── */
async function seedUsers() {
  console.log('👥 Seeding users table...');

  // Check if already seeded
  const { data: existing } = await supabase.from('users').select('id').limit(1);
  if (existing && existing.length > 0) {
    console.log('   ✅ Users table already has data — skipping seed.');
    return;
  }

  const users = [
    { name: 'Alex Morgan',   email: 'alex.morgan@nexus.io', role: 'Admin',   status: 'Active',   created_at: '2024-01-15T00:00:00Z' },
    { name: 'Sarah Chen',    email: 'sarah.chen@nexus.io',  role: 'Manager', status: 'Active',   created_at: '2024-02-03T00:00:00Z' },
    { name: 'James Wilson',  email: 'james.w@nexus.io',     role: 'Editor',  status: 'Active',   created_at: '2024-02-18T00:00:00Z' },
    { name: 'Priya Patel',   email: 'priya.p@nexus.io',     role: 'Viewer',  status: 'Inactive', created_at: '2024-03-07T00:00:00Z' },
    { name: 'Marcus Lee',    email: 'marcus.l@nexus.io',    role: 'Manager', status: 'Active',   created_at: '2024-03-22T00:00:00Z' },
    { name: 'Emma Davis',    email: 'emma.d@nexus.io',      role: 'Editor',  status: 'Pending',  created_at: '2024-04-01T00:00:00Z' },
    { name: 'Ryan Torres',   email: 'ryan.t@nexus.io',      role: 'Viewer',  status: 'Active',   created_at: '2024-04-15T00:00:00Z' },
    { name: 'Aria Johnson',  email: 'aria.j@nexus.io',      role: 'Editor',  status: 'Active',   created_at: '2024-04-28T00:00:00Z' },
  ];

  const { error } = await supabase.from('users').insert(users);
  if (error) {
    console.error('   ❌ Seed users error:', error.message);
    console.error('   💡 Make sure the "users" table exists. Run the SQL from README.');
  } else {
    console.log('   ✅ Seeded 8 users.');
  }
}

/* ── 3. Seed Resources Table ── */
async function seedResources() {
  console.log('📦 Seeding resources table...');

  const { data: existing } = await supabase.from('resources').select('id').limit(1);
  if (existing && existing.length > 0) {
    console.log('   ✅ Resources table already has data — skipping seed.');
    return;
  }

  const resources = [
    { title: 'MacBook Pro M3',      category: 'Hardware',  quantity: 12, status: 'Available',  last_updated: '2024-04-20T00:00:00Z' },
    { title: 'Adobe Creative Suite', category: 'Software',  quantity: 25, status: 'Available',  last_updated: '2024-04-18T00:00:00Z' },
    { title: 'Conference Room A',    category: 'Facility',  quantity: 1,  status: 'In Use',     last_updated: '2024-04-29T00:00:00Z' },
    { title: 'Ergonomic Chairs',     category: 'Furniture', quantity: 3,  status: 'Low Stock',  last_updated: '2024-04-25T00:00:00Z' },
    { title: 'Dell Monitors 4K',     category: 'Hardware',  quantity: 8,  status: 'Available',  last_updated: '2024-04-22T00:00:00Z' },
    { title: 'Slack Premium',        category: 'Software',  quantity: 50, status: 'Available',  last_updated: '2024-04-17T00:00:00Z' },
    { title: 'Meeting Room B',       category: 'Facility',  quantity: 1,  status: 'Available',  last_updated: '2024-04-29T00:00:00Z' },
    { title: 'Standing Desks',       category: 'Furniture', quantity: 2,  status: 'Low Stock',  last_updated: '2024-04-24T00:00:00Z' },
    { title: 'iPhone 15 Pro',        category: 'Hardware',  quantity: 5,  status: 'Available',  last_updated: '2024-04-21T00:00:00Z' },
    { title: 'Figma Teams',          category: 'Software',  quantity: 15, status: 'Available',  last_updated: '2024-04-16T00:00:00Z' },
  ];

  const { error } = await supabase.from('resources').insert(resources);
  if (error) {
    console.error('   ❌ Seed resources error:', error.message);
    console.error('   💡 Make sure the "resources" table exists. Run the SQL from README.');
  } else {
    console.log('   ✅ Seeded 10 resources.');
  }
}

/* ── Main ── */
async function main() {
  console.log('\n🚀 Nexus Admin — Supabase Setup\n');
  console.log('URL:', SUPABASE_URL);
  console.log('─'.repeat(50));

  await createAdminUser();
  await seedUsers();
  await seedResources();

  console.log('\n─'.repeat(50));
  console.log('✨ Setup complete!\n');
  console.log('IMPORTANT: Before running this script, you MUST create the');
  console.log('tables in your Supabase SQL Editor. Use the SQL below:\n');
  console.log(`
-- ═══════════════════════════════════════════════
-- RUN THIS IN SUPABASE SQL EDITOR FIRST
-- ═══════════════════════════════════════════════

-- Users table
create table if not exists public.users (
  id bigint generated always as identity primary key,
  name text not null,
  email text unique not null,
  role text not null default 'Viewer',
  status text not null default 'Active',
  created_at timestamptz default now()
);

-- Resources table
create table if not exists public.resources (
  id bigint generated always as identity primary key,
  title text not null,
  category text not null default 'Other',
  quantity integer not null default 0,
  status text not null default 'Available',
  last_updated timestamptz default now()
);

-- Enable Row Level Security
alter table public.users enable row level security;
alter table public.resources enable row level security;

-- Allow all operations for authenticated users
create policy "Allow all for authenticated" on public.users
  for all using (auth.role() = 'authenticated');

create policy "Allow all for authenticated" on public.resources
  for all using (auth.role() = 'authenticated');

-- Also allow anon read/write for hackathon demo simplicity
create policy "Allow anon full access to users" on public.users
  for all using (true) with check (true);

create policy "Allow anon full access to resources" on public.resources
  for all using (true) with check (true);
  `);
}

main().catch(console.error);
