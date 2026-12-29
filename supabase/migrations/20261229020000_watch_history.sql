-- Riwayat tontonan: satu baris per user per film, waktunya diperbarui saat ditonton lagi
create table if not exists public.watch_history (
  user_id    uuid not null default auth.uid() references auth.users (id) on delete cascade,
  movie_id   bigint not null,
  watched_at timestamptz not null default now(),
  primary key (user_id, movie_id)
);
alter table public.watch_history enable row level security;
create policy "riwayat milik sendiri" on public.watch_history for all to authenticated
  using (user_id = auth.uid()) with check (user_id = auth.uid());
grant select, insert, update, delete on public.watch_history to authenticated;
