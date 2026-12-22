-- 001_create_profiles.sql
-- JADIS profiles table, RLS, and secure signup trigger.

create table if not exists public.profiles (
    id uuid primary key references auth.users(id) on delete cascade,
    full_name text,
    preferred_language text default 'en',
    country_of_origin text,
    current_city text,
    university text,
    study_status text,
    profile_completed boolean default false,
    created_at timestamptz default now(),
    updated_at timestamptz default now()
);

-- Updated timestamp trigger
create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
    new.updated_at = now();
    return new;
end;
$$;

drop trigger if exists profiles_set_updated_at on public.profiles;
create trigger profiles_set_updated_at
    before update on public.profiles
    for each row execute function public.set_updated_at();

-- Row Level Security
alter table public.profiles enable row level security;

-- Users can read only their own profile
drop policy if exists "Users read own profile" on public.profiles;
create policy "Users read own profile"
    on public.profiles for select
    using ((select auth.uid()) = id);

-- Users can update only their own profile
drop policy if exists "Users update own profile" on public.profiles;
create policy "Users update own profile"
    on public.profiles for update
    using ((select auth.uid()) = id)
    with check ((select auth.uid()) = id);

-- Grants (RLS still applies)
grant select, update on public.profiles to authenticated;

-- Secure signup trigger: creates a profile row for each new auth user.
-- security definer runs as function owner (postgres), bypassing RLS.
-- search_path = '' forces explicit schema qualification.
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
    insert into public.profiles (id, full_name)
    values (
        new.id,
        new.raw_user_meta_data ->> 'full_name'
    )
    on conflict (id) do nothing;
    return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
    after insert on auth.users
    for each row execute procedure public.handle_new_user();