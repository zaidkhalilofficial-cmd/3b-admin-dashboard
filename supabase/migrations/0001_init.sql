-- Roles & profiles ------------------------------------------------------
create type public.app_role as enum ('employee', 'manager', 'admin');

create table public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  email text not null,
  full_name text,
  role public.app_role not null default 'employee',
  created_at timestamptz not null default now()
);

alter table public.profiles enable row level security;

-- Security-definer helper avoids recursive RLS when policies check the caller's role.
create function public.current_role()
returns public.app_role
language sql stable security definer set search_path = public
as $$ select role from public.profiles where id = auth.uid() $$;

-- New auth user -> profile row. Role is ALWAYS 'employee'; never trust client metadata.
create function public.handle_new_user()
returns trigger
language plpgsql security definer set search_path = public
as $$
begin
  insert into public.profiles (id, email, full_name)
  values (new.id, new.email, new.raw_user_meta_data ->> 'full_name');
  return new;
end;
$$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- Policies --------------------------------------------------------------
create policy "read own profile" on public.profiles
  for select using (id = auth.uid());

create policy "managers read employees" on public.profiles
  for select using (public.current_role() = 'manager' and role = 'employee');

create policy "admins read all" on public.profiles
  for select using (public.current_role() = 'admin');

create policy "admins update all" on public.profiles
  for update using (public.current_role() = 'admin');

-- Users may edit their own name but never their role.
create policy "update own profile" on public.profiles
  for update using (id = auth.uid())
  with check (id = auth.uid() and role = public.current_role());

-- To create your first admin, run in the SQL editor:
--   update public.profiles set role = 'admin' where email = 'you@example.com';
