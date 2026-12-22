-- ============================================================================
-- Migration 128: Reserved usernames
-- ============================================================================
-- Run in the Supabase dashboard: SQL Editor -> New query -> paste -> Run.
-- Updates public._username_error(text) so reserved developer/staff names
-- return 'username_taken' across check_username, register_account_with_name,
-- and rename_account.
-- ============================================================================

create or replace function public._username_error(p_name text)
returns text
language plpgsql
immutable
as $$
declare
    v_name     text := btrim(coalesce(p_name, ''));
    v_lower    text;
    v_word     text;
    v_token    text;
    v_anywhere text[] := array[
        'fuck','shit','bitch','cunt','nigger','nigga','retard','slut','whore',
        'bastard','twat','wank','bollocks','pussy','asshole','dickhead'
    ];
    v_whole    text[] := array['ass','damn','dick','cock','fag','piss','crap'];
    v_reserved text[] := array['slothy'];
begin
    if length(v_name) < 2 or length(v_name) > 16 then
        return 'invalid_length';
    end if;
    if v_name !~ '^[A-Za-z0-9 _]+$' then
        return 'invalid_chars';
    end if;

    v_lower := lower(v_name);
    if v_lower = any(v_reserved) then
        return 'username_taken';
    end if;
    foreach v_word in array v_anywhere loop
        if position(v_word in v_lower) > 0 then
            return 'profanity';
        end if;
    end loop;
    foreach v_token in array regexp_split_to_array(v_lower, '[ _0-9]+') loop
        if v_token = any(v_whole) then
            return 'profanity';
        end if;
    end loop;
    return null;
end;
$$;
revoke all on function public._username_error(text) from anon, authenticated;
