-- Débit, suivi d'une usine d'eau : structure de la base et règles d'accès.
-- À exécuter dans Supabase, menu « SQL Editor ».
--
-- ATTENTION : dès que ce script est exécuté, seules les personnes connectées
-- accèdent aux données. Avant de l'exécuter :
--   1. créer un compte dans Authentication > Users ;
--   2. désactiver les inscriptions publiques dans les réglages Authentication ;
--   3. déployer l'application avec VITE_REQUIRE_LOGIN=1.

create table if not exists public.jour (
  id bigint generated always as identity primary key,
  date date not null unique,
  production numeric default 0,
  ventes numeric default 0,
  invendus numeric default 0,
  chiffre_affaires numeric default 0,
  depenses numeric default 0,
  stock numeric default 0
);

create table if not exists public.parametres (
  id bigint generated always as identity primary key,
  stock_initial numeric default 0,
  prix_sachet numeric default 10
);

-- Retire toutes les anciennes règles, y compris celles qui ouvraient l'accès au public.
do $$
declare regle record;
begin
  for regle in
    select policyname, tablename from pg_policies
    where schemaname = 'public' and tablename in ('jour', 'parametres')
  loop
    execute format('drop policy %I on public.%I', regle.policyname, regle.tablename);
  end loop;
end $$;

alter table public.jour enable row level security;
alter table public.parametres enable row level security;
revoke all on public.jour, public.parametres from anon;
grant select, insert, update, delete on public.jour, public.parametres to authenticated;

create policy "Personnes connectées" on public.jour
  for all to authenticated using (true) with check (true);
create policy "Personnes connectées" on public.parametres
  for all to authenticated using (true) with check (true);
