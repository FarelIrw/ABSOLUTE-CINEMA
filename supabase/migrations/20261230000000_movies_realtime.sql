-- Aktifkan Realtime untuk tabel "movies" agar aplikasi langsung tahu saat film berubah
do $$
begin
  if not exists (
    select 1 from pg_publication_tables
    where pubname = 'supabase_realtime' and schemaname = 'public' and tablename = 'movies'
  ) then
    alter publication supabase_realtime add table public.movies;
  end if;
end $$;
