-- Complete the schema used by the native App Router pages and admin dashboard.

alter table public.products
  drop constraint if exists products_category_check;

alter table public.products
  add constraint products_category_check check (
    category in (
      'diagnostic',
      'laboratory',
      'hospital_furniture',
      'surgical_sterilization',
      'biomedical_accessories',
      'imaging',
      'dental',
      'orthopaedic_rehabilitation',
      'consumables',
      'miscellaneous',
      'surgical'
    )
  );

alter table public.case_studies
  add column if not exists photo_url text;

create table if not exists public.team_members (
  id bigint generated always as identity primary key,
  name text not null,
  title text not null,
  display_order integer not null default 0,
  photo_url text,
  created_by uuid references public.profiles(id),
  created_at timestamptz not null default now()
);

create table if not exists public.industries (
  id bigint generated always as identity primary key,
  title text not null,
  description text,
  display_order integer not null default 0,
  published boolean not null default true,
  photo_url text,
  created_by uuid references public.profiles(id),
  created_at timestamptz not null default now()
);

alter table public.team_members enable row level security;
alter table public.industries enable row level security;

drop policy if exists "team_members_public_read" on public.team_members;
create policy "team_members_public_read" on public.team_members
  for select using (true);
drop policy if exists "team_members_staff_write" on public.team_members;
create policy "team_members_staff_write" on public.team_members
  for insert with check (auth.role() = 'authenticated');
drop policy if exists "team_members_staff_update" on public.team_members;
create policy "team_members_staff_update" on public.team_members
  for update using (auth.role() = 'authenticated');
drop policy if exists "team_members_admin_delete" on public.team_members;
create policy "team_members_admin_delete" on public.team_members
  for delete using (public.current_role() in ('developer', 'super_admin'));

drop policy if exists "industries_public_read_published" on public.industries;
create policy "industries_public_read_published" on public.industries
  for select using (published = true);
drop policy if exists "industries_staff_read_all" on public.industries;
create policy "industries_staff_read_all" on public.industries
  for select using (auth.role() = 'authenticated');
drop policy if exists "industries_staff_write" on public.industries;
create policy "industries_staff_write" on public.industries
  for insert with check (auth.role() = 'authenticated');
drop policy if exists "industries_staff_update" on public.industries;
create policy "industries_staff_update" on public.industries
  for update using (auth.role() = 'authenticated');
drop policy if exists "industries_admin_delete" on public.industries;
create policy "industries_admin_delete" on public.industries
  for delete using (public.current_role() in ('developer', 'super_admin'));
