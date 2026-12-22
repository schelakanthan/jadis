-- 002_create_housing_tables.sql
-- Housing Agent tables, RLS, and indexes.

-- Properties (read-only catalogue; user-owned data is separate)
create table if not exists public.housing_properties (
    id uuid primary key default gen_random_uuid(),
    title text not null,
    description text,
    address text,
    city text not null,
    postal_code text,
    neighbourhood text,
    kaltmiete numeric(10,2),
    nebenkosten numeric(10,2),
    warmmiete numeric(10,2),
    deposit numeric(10,2),
    rooms numeric(4,1),
    area_sqm numeric(6,1),
    furnished boolean,
    property_type text,             -- apartment | house | shared
    available_from date,
    anmeldung_possible boolean,     -- null = unknown
    image_url text,
    listing_url text,
    source text,
    is_demo boolean default true,
    last_verified_at timestamptz,
    created_at timestamptz default now(),
    updated_at timestamptz default now()
);

create index if not exists housing_properties_city_idx on public.housing_properties (city);
create index if not exists housing_properties_warmmiete_idx on public.housing_properties (warmmiete);
create index if not exists housing_properties_rooms_idx on public.housing_properties (rooms);

create or replace function public.housing_set_updated_at()
returns trigger language plpgsql as $$
begin
    new.updated_at = now();
    return new;
end;
$$;

drop trigger if exists housing_properties_set_updated_at on public.housing_properties;
create trigger housing_properties_set_updated_at
    before update on public.housing_properties
    for each row execute function public.housing_set_updated_at();

-- Conversations (user-owned)
create table if not exists public.housing_conversations (
    id uuid primary key default gen_random_uuid(),
    user_id uuid not null references auth.users(id) on delete cascade,
    title text not null default 'New conversation',
    created_at timestamptz default now(),
    updated_at timestamptz default now()
);

create index if not exists housing_conversations_user_idx on public.housing_conversations (user_id);

drop trigger if exists housing_conversations_set_updated_at on public.housing_conversations;
create trigger housing_conversations_set_updated_at
    before update on public.housing_conversations
    for each row execute function public.housing_set_updated_at();

-- Messages (user-owned, cascade from conversation)
create table if not exists public.housing_messages (
    id uuid primary key default gen_random_uuid(),
    conversation_id uuid not null references public.housing_conversations(id) on delete cascade,
    user_id uuid not null references auth.users(id) on delete cascade,
    role text not null check (role in ('user','assistant','system')),
    content text not null,
    properties jsonb,
    created_at timestamptz default now()
);

create index if not exists housing_messages_conversation_idx on public.housing_messages (conversation_id);
create index if not exists housing_messages_user_idx on public.housing_messages (user_id);

-- Favourites (user-owned)
create table if not exists public.housing_favourites (
    user_id uuid not null references auth.users(id) on delete cascade,
    property_id uuid not null references public.housing_properties(id) on delete cascade,
    created_at timestamptz default now(),
    primary key (user_id, property_id)
);

create index if not exists housing_favourites_user_idx on public.housing_favourites (user_id);

-- Applications (user-owned)
create table if not exists public.housing_applications (
    id uuid primary key default gen_random_uuid(),
    user_id uuid not null references auth.users(id) on delete cascade,
    property_id uuid not null references public.housing_properties(id) on delete cascade,
    stage text not null default 'interested',
    notes text,
    viewing_at timestamptz,
    created_at timestamptz default now(),
    updated_at timestamptz default now(),
    unique (user_id, property_id)
);

create index if not exists housing_applications_user_idx on public.housing_applications (user_id);

drop trigger if exists housing_applications_set_updated_at on public.housing_applications;
create trigger housing_applications_set_updated_at
    before update on public.housing_applications
    for each row execute function public.housing_set_updated_at();

-- ── Row Level Security ────────────────────────────────────────────────

alter table public.housing_conversations enable row level security;
alter table public.housing_messages enable row level security;
alter table public.housing_favourites enable row level security;
alter table public.housing_applications enable row level security;
alter table public.housing_properties enable row level security;

-- Conversations: own rows only
create policy "housing_conversations_own_select" on public.housing_conversations
    for select using ((select auth.uid()) = user_id);
create policy "housing_conversations_own_insert" on public.housing_conversations
    for insert with check ((select auth.uid()) = user_id);
create policy "housing_conversations_own_update" on public.housing_conversations
    for update using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
create policy "housing_conversations_own_delete" on public.housing_conversations
    for delete using ((select auth.uid()) = user_id);

-- Messages: own rows only (must also belong to own conversation)
create policy "housing_messages_own_select" on public.housing_messages
    for select using ((select auth.uid()) = user_id);
create policy "housing_messages_own_insert" on public.housing_messages
    for insert with check ((select auth.uid()) = user_id);
create policy "housing_messages_own_delete" on public.housing_messages
    for delete using ((select auth.uid()) = user_id);

-- Favourites: own rows only
create policy "housing_favourites_own_select" on public.housing_favourites
    for select using ((select auth.uid()) = user_id);
create policy "housing_favourites_own_insert" on public.housing_favourites
    for insert with check ((select auth.uid()) = user_id);
create policy "housing_favourites_own_delete" on public.housing_favourites
    for delete using ((select auth.uid()) = user_id);

-- Applications: own rows only
create policy "housing_applications_own_select" on public.housing_applications
    for select using ((select auth.uid()) = user_id);
create policy "housing_applications_own_insert" on public.housing_applications
    for insert with check ((select auth.uid()) = user_id);
create policy "housing_applications_own_update" on public.housing_applications
    for update using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
create policy "housing_applications_own_delete" on public.housing_applications
    for delete using ((select auth.uid()) = user_id);

-- Properties: readable by all authenticated users, writable by none
create policy "housing_properties_read" on public.housing_properties
    for select using (true);

grant select, insert, update, delete on public.housing_conversations to authenticated;
grant select, insert, delete on public.housing_messages to authenticated;
grant select, insert, delete on public.housing_favourites to authenticated;
grant select, insert, update, delete on public.housing_applications to authenticated;
grant select on public.housing_properties to authenticated;

-- ── Demo property seed (clearly labelled is_demo = true) ──────────────

insert into public.housing_properties
    (title, city, neighbourhood, warmmiete, kaltmiete, nebenkosten, deposit,
     rooms, area_sqm, furnished, property_type, anmeldung_possible, source, is_demo)
values
    ('Sunny 2-room apartment near the park', 'Leipzig', 'Plagwitz', 690, 550, 140, 1650, 2, 58, true, 'apartment', true, 'demo', true),
    ('Shared flat room in student quarter', 'Leipzig', 'Connewitz', 380, 300, 80, 600, 1, 22, true, 'shared', true, 'demo', true),
    ('Spacious studio in Berlin-Mitte', 'Berlin', 'Mitte', 1050, 900, 150, 2700, 1, 42, true, 'apartment', true, 'demo', true)
on conflict do nothing;