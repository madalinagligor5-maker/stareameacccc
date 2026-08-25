-- Starea mea — schema Supabase
-- Rulează acest fișier în SQL Editor din proiectul tău Supabase.

create extension if not exists "uuid-ossp";

-- Profiluri de utilizator (extinde auth.users)
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text,
  is_premium boolean not null default false,
  stripe_customer_id text,
  created_at timestamptz not null default now()
);

alter table public.profiles enable row level security;

create policy "Utilizatorii își văd propriul profil"
  on public.profiles for select
  using (auth.uid() = id);

create policy "Utilizatorii își actualizează propriul profil"
  on public.profiles for update
  using (auth.uid() = id);

-- Creează automat un profil la înregistrare
create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, email)
  values (new.id, new.email);
  return new;
end;
$$ language plpgsql security definer;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- Check-in-uri zilnice (energie / focus / dispoziție)
create table if not exists public.check_ins (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid not null references auth.users(id) on delete cascade,
  data date not null,
  energie text not null check (energie in ('mica', 'medie', 'mare')),
  focus text not null check (focus in ('mica', 'medie', 'mare')),
  dispozitie text not null check (dispozitie in ('mica', 'medie', 'mare')),
  created_at timestamptz not null default now(),
  unique (user_id, data)
);

alter table public.check_ins enable row level security;

create policy "Utilizatorii gestionează propriile check-in-uri"
  on public.check_ins for all
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

-- Task-uri
create table if not exists public.tasks (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid not null references auth.users(id) on delete cascade,
  titlu text not null,
  nivel_energie text not null check (nivel_energie in ('mica', 'medie', 'mare')),
  finalizat boolean not null default false,
  pasi text[] not null default '{}',
  rutina text check (rutina in ('dimineata', 'lucru', 'seara', 'reset')),
  created_at timestamptz not null default now(),
  finalizat_at timestamptz
);

alter table public.tasks enable row level security;

create policy "Utilizatorii gestionează propriile task-uri"
  on public.tasks for all
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

-- Jurnal
create table if not exists public.journal_entries (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid not null references auth.users(id) on delete cascade,
  data date not null,
  ce_a_mers text,
  ce_nu_a_mers text,
  stare text check (stare in ('mica', 'medie', 'mare')),
  created_at timestamptz not null default now()
);

alter table public.journal_entries enable row level security;

create policy "Utilizatorii gestionează propriile notițe"
  on public.journal_entries for all
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

-- Sesiuni de focus
create table if not exists public.focus_sessions (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid not null references auth.users(id) on delete cascade,
  durata_minute integer not null,
  tip text not null check (tip in ('pomodoro', 'liber')),
  stare_inainte text check (stare_inainte in ('mica', 'medie', 'mare')),
  created_at timestamptz not null default now()
);

alter table public.focus_sessions enable row level security;

create policy "Utilizatorii gestionează propriile sesiuni de focus"
  on public.focus_sessions for all
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);
