create or replace function public.delete_my_account()
returns void
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_user_id uuid := auth.uid();
  v_membership public.club_members%rowtype;
  v_next_leader uuid;
begin
  if v_user_id is null then
    raise exception 'Non authentifie';
  end if;

  select * into v_membership from public.club_members where user_id = v_user_id;

  if found then
    if v_membership.role = 'leader' then
      select user_id into v_next_leader
        from public.club_members
        where club_id = v_membership.club_id and user_id <> v_user_id
        order by joined_at
        limit 1;

      if v_next_leader is null then
        delete from public.clubs where id = v_membership.club_id;
      else
        update public.club_members set role = 'leader' where club_id = v_membership.club_id and user_id = v_next_leader;
        update public.clubs set owner_id = v_next_leader where id = v_membership.club_id;
        delete from public.club_members where club_id = v_membership.club_id and user_id = v_user_id;
      end if;
    else
      delete from public.club_members where club_id = v_membership.club_id and user_id = v_user_id;
    end if;
  end if;

  update public.profiles set referred_by = null where referred_by = v_user_id;

  delete from public.season_results where user_id = v_user_id;
  delete from public.predictions where user_id = v_user_id;
  delete from public.profiles where id = v_user_id;

  delete from auth.users where id = v_user_id;
end;
$$;

grant execute on function public.delete_my_account() to authenticated;
revoke execute on function public.delete_my_account() from public, anon;
