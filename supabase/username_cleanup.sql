do $$
declare
  v_bad_usernames text;
begin
  select string_agg(username, ', ') into v_bad_usernames
  from public.profiles
  where username is not null and char_length(username) < 3;

  if v_bad_usernames is not null then
    raise exception 'Pseudos de moins de 3 caracteres trouves, rien n''a ete modifie : %', v_bad_usernames;
  end if;
end $$;

drop index if exists public.profiles_username_lower_key;

alter table public.profiles
  drop constraint if exists profiles_username_length;

alter table public.profiles
  add constraint profiles_username_length
  check (username is null or char_length(username) between 3 and 20);
