-- New Supabase projects don't auto-grant table access to API roles. RLS still decides which rows.
grant usage on schema public to authenticated;
grant select, update on public.profiles to authenticated;
grant execute on function public.current_role() to authenticated;
