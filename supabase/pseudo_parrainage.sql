-- =====================================================================
-- PRONOMING — Pseudo par défaut, règles de pseudo, parrainage (20/12/2026)
-- =====================================================================

-- ---------------------------------------------------------------
-- 3a. Parrainage : colonne pour savoir si le parrain a été crédité
-- ---------------------------------------------------------------
alter table public.profiles add column if not exists referral_credited_at timestamptz;

-- 3b. Crédite le parrain (200 pts), au plus 10 filleuls par saison
create or replace function public.credit_referral(p_user_id uuid)
returns void language plpgsql security definer set search_path to 'public' as $$
declare
  v_ref uuid;
  v_season_start timestamptz;
  v_count integer;
begin
  select referred_by into v_ref
  from public.profiles
  where id = p_user_id and referral_credited_at is null
  for update;
  if v_ref is null then return; end if;

  select started_at into v_season_start
  from public.seasons where ended_at is null
  order by started_at desc nulls last limit 1;
  v_season_start := coalesce(v_season_start, '-infinity'::timestamptz);

  select count(*) into v_count
  from public.profiles
  where referred_by = v_ref and referral_credited_at >= v_season_start;

  if v_count < 10 then
    update public.profiles set referral_credited_at = now() where id = p_user_id;
    update public.profiles set points = points + 200 where id = v_ref;
  end if;
end $$;
revoke execute on function public.credit_referral(uuid) from public, anon, authenticated;

-- 3c. Quand un email est confirmé : créditer le parrain
--     (une erreur ici ne bloque jamais la confirmation de l'email)
create or replace function public.handle_user_email_confirmed()
returns trigger language plpgsql security definer set search_path to 'public' as $$
begin
  if old.email_confirmed_at is null and new.email_confirmed_at is not null then
    begin
      perform public.credit_referral(new.id);
    exception when others then
      raise warning 'credit_referral a echoue pour %: %', new.id, sqlerrm;
    end;
  end if;
  return new;
end $$;
revoke execute on function public.handle_user_email_confirmed() from public, anon, authenticated;

drop trigger if exists on_auth_user_email_confirmed on auth.users;
create trigger on_auth_user_email_confirmed
  after update of email_confirmed_at on auth.users
  for each row execute function public.handle_user_email_confirmed();

-- ---------------------------------------------------------------
-- 1 + 3d. Inscription : pseudo neutre "JoueurXXXX",
--         parrain crédité seulement si l'email est déjà confirmé
-- ---------------------------------------------------------------
create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path to 'public' as $$
declare
  v_referred_by uuid;
  v_username text;
  v_try integer := 0;
begin
  begin
    v_referred_by := (new.raw_user_meta_data->>'referred_by')::uuid;
  exception when others then
    v_referred_by := null;
  end;
  if v_referred_by = new.id then v_referred_by := null; end if;
  if v_referred_by is not null and not exists (select 1 from public.profiles where id = v_referred_by) then
    v_referred_by := null;
  end if;

  loop
    v_username := 'Joueur' || lpad(floor(random() * 10000)::int::text, 4, '0');
    exit when not exists (select 1 from public.profiles where lower(username) = lower(v_username));
    v_try := v_try + 1;
    if v_try >= 20 then
      v_username := 'Joueur' || substr(replace(new.id::text, '-', ''), 1, 8);
      exit;
    end if;
  end loop;

  insert into public.profiles (id, username, points, xp, level, onboarding_completed, is_admin, referred_by)
  values (new.id, v_username, 1000, 0, 1, false, false, v_referred_by)
  on conflict (id) do nothing;

  if new.email_confirmed_at is not null then
    begin
      perform public.credit_referral(new.id);
    exception when others then
      raise warning 'credit_referral a echoue pour %: %', new.id, sqlerrm;
    end;
  end if;

  return new;
end $$;
revoke execute on function public.handle_new_user() from public, anon, authenticated;

-- ---------------------------------------------------------------
-- 2. Règles de pseudo (vérifiées seulement quand le pseudo change :
--    les pseudos existants ne sont pas touchés)
-- ---------------------------------------------------------------
create or replace function public.validate_username()
returns trigger language plpgsql set search_path to 'public' as $$
begin
  if tg_op = 'INSERT' or new.username is distinct from old.username then
    if new.username is null or new.username !~ '^[A-Za-z0-9_-]{3,20}$' then
      raise exception 'Pseudo invalide : 3 a 20 caracteres, lettres, chiffres, _ ou -';
    end if;
    if lower(new.username) in ('admin', 'oracle', 'pronoming', 'moderateur') then
      raise exception 'Ce pseudo est reserve';
    end if;
  end if;
  return new;
end $$;

drop trigger if exists profiles_validate_username on public.profiles;
create trigger profiles_validate_username
  before insert or update of username on public.profiles
  for each row execute function public.validate_username();

create unique index if not exists profiles_username_lower_key
  on public.profiles (lower(username));
