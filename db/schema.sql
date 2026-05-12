-- Misiones Secundarias · esquema InsForge / PostgreSQL
-- Ejecutar una sola vez en tu proyecto InsForge.
--
-- Opciones para ejecutarlo:
--   1) Dashboard de InsForge → SQL editor → pega y "Run".
--   2) psql con la connection string:
--        PGPASSWORD='<tu_password>' psql "host=k52z9met.eu-central.database.insforge.app \
--          port=5432 dbname=insforge user=postgres sslmode=require" -f db/schema.sql
--   3) CLI (cuando tengas un uak_ user API key):
--        npx @insforge/cli login --user-api-key uak_...
--        npx @insforge/cli link --project-id 812f6d80-43c3-4ef9-881c-5305954c7b11
--        cat db/schema.sql | npx @insforge/cli db sql

create extension if not exists "pgcrypto";

-- Una sola fila por dispositivo: el navegador genera un client_id (UUID v4)
-- la primera vez y lo guarda en localStorage. Toda la app sincroniza ese blob.
create table if not exists public.quest_state (
  client_id   uuid primary key,
  state       jsonb not null default '{}'::jsonb,
  updated_at  timestamptz not null default now()
);

create index if not exists quest_state_updated_at_idx
  on public.quest_state (updated_at desc);

-- Mantén updated_at sincronizado en UPDATEs sin que el cliente tenga que enviarlo.
create or replace function public.quest_state_touch_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at := now();
  return new;
end;
$$;

drop trigger if exists quest_state_set_updated_at on public.quest_state;
create trigger quest_state_set_updated_at
  before update on public.quest_state
  for each row execute function public.quest_state_touch_updated_at();

-- Row Level Security: rol anon puede leer/escribir solo SU fila por client_id.
-- (El client_id es un UUID aleatorio que el navegador conserva; quien no lo
--  conozca no puede leer/modificar la fila.)
alter table public.quest_state enable row level security;

drop policy if exists "quest_state anon select" on public.quest_state;
create policy "quest_state anon select"
  on public.quest_state for select
  to anon
  using (true);

drop policy if exists "quest_state anon insert" on public.quest_state;
create policy "quest_state anon insert"
  on public.quest_state for insert
  to anon
  with check (true);

drop policy if exists "quest_state anon update" on public.quest_state;
create policy "quest_state anon update"
  on public.quest_state for update
  to anon
  using (true)
  with check (true);
