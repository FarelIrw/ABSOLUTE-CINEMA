-- Notifikasi film baru yang sudah ditutup (tombol X) oleh tiap user
create table if not exists public.dismissed_notifications (
  user_id  uuid not null default auth.uid() references auth.users (id) on delete cascade,
  movie_id bigint not null references public.movies (id) on delete cascade,
  primary key (user_id, movie_id)
);
alter table public.dismissed_notifications enable row level security;
create policy "notifikasi ditutup milik sendiri" on public.dismissed_notifications
  for all to authenticated
  using (user_id = auth.uid()) with check (user_id = auth.uid());
grant select, insert, delete on public.dismissed_notifications to authenticated;
