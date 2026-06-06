-- ================================================================
-- Mind the Gap — Supabase Schema
-- Run this in your Supabase SQL Editor
-- ================================================================

-- Enable UUID extension
create extension if not exists "uuid-ossp";

-- ── Profiles ─────────────────────────────────────────────────────
create table public.profiles (
  id          uuid references auth.users on delete cascade primary key,
  email       text not null,
  full_name   text,
  avatar_url  text,
  is_pro      boolean default false,
  created_at  timestamptz default now()
);

-- Auto-create profile on user signup
create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, email, full_name, avatar_url)
  values (
    new.id,
    new.email,
    new.raw_user_meta_data->>'full_name',
    new.raw_user_meta_data->>'avatar_url'
  );
  return new;
end;
$$ language plpgsql security definer;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- ── Questions ─────────────────────────────────────────────────────
create table public.questions (
  id          uuid default uuid_generate_v4() primary key,
  title       text not null,
  body        text not null,
  category    text not null check (category in ('product-sense','estimation','technical','strategy','behavioral','design')),
  difficulty  text not null check (difficulty in ('easy','medium','hard')),
  company     text,
  answer      text,
  tips        text[],
  is_pro      boolean default false,
  created_at  timestamptz default now()
);

-- ── Case Studies ──────────────────────────────────────────────────
create table public.case_studies (
  id             uuid default uuid_generate_v4() primary key,
  title          text not null,
  description    text not null,
  prompt         text not null,
  framework      text,
  sample_answer  text,
  type           text not null check (type in ('product-case','behavioral','estimation','strategy')),
  difficulty     text not null check (difficulty in ('easy','medium','hard')),
  is_pro         boolean default false,
  created_at     timestamptz default now()
);

-- ── Bookmarks ─────────────────────────────────────────────────────
create table public.bookmarks (
  id          uuid default uuid_generate_v4() primary key,
  user_id     uuid references public.profiles(id) on delete cascade not null,
  item_id     text not null,
  item_type   text not null check (item_type in ('question','case','blog','video')),
  created_at  timestamptz default now(),
  unique(user_id, item_id, item_type)
);

-- ── RLS Policies ─────────────────────────────────────────────────
alter table public.profiles enable row level security;
alter table public.questions enable row level security;
alter table public.case_studies enable row level security;
alter table public.bookmarks enable row level security;

-- Profiles: users can only read/update their own
create policy "Users can view own profile"
  on public.profiles for select using (auth.uid() = id);
create policy "Users can update own profile"
  on public.profiles for update using (auth.uid() = id);

-- Questions: all authenticated users can read free ones; pro users read all
create policy "Anyone can read free questions"
  on public.questions for select using (is_pro = false);
create policy "Pro users can read all questions"
  on public.questions for select using (
    exists (select 1 from public.profiles where id = auth.uid() and is_pro = true)
  );

-- Case studies: same pattern as questions
create policy "Anyone can read free cases"
  on public.case_studies for select using (is_pro = false);
create policy "Pro users can read all cases"
  on public.case_studies for select using (
    exists (select 1 from public.profiles where id = auth.uid() and is_pro = true)
  );

-- Bookmarks: users manage their own
create policy "Users can manage own bookmarks"
  on public.bookmarks for all using (auth.uid() = user_id);

-- ── Indexes ──────────────────────────────────────────────────────
create index on public.questions (category);
create index on public.questions (difficulty);
create index on public.questions (is_pro);
create index on public.case_studies (type);
create index on public.case_studies (is_pro);
create index on public.bookmarks (user_id);
