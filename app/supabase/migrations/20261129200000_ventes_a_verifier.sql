-- F16, lot 7 : une vente à vérifier se juge quand le paiement s'inscrit (F16.7, F16-AC30).
--
-- Un compte français garde la vente directe là où le marchand ne couvre pas son pays (décidé par
-- le porteur le 29 novembre 2026). Savoir si le pays lu par Stripe contredit la voie demande donc la
-- langue du compte et ce qui était ouvert à l'achat : la réponse se garde avec le paiement, au lieu
-- de se recalculer plus tard. Les paiements déjà inscrits ne sont pas à vérifier.

alter table public.paiements
  add column a_verifier boolean not null default false;

-- La même fonction, avec une valeur de plus, facultative ; le reste de son corps ne change pas.
drop function public.enregistrer_paiement(text, uuid, text, uuid, integer, text, text, text, integer);
create function public.enregistrer_paiement(
  p_session text, p_enseignant uuid, p_achat text, p_projet uuid, p_montant integer,
  p_voie text default 'direct', p_pays text default null, p_pays_declare text default null, p_taxe integer default 0,
  p_a_verifier boolean default false
) returns boolean
language plpgsql security invoker set search_path = ''
as $$
declare
  v_etoiles integer;
begin
  if p_achat = 'pass' then
    select r.etoiles_du_pass into v_etoiles from public.reglages_application r;
  else
    select r.etoiles_de_la_recharge into v_etoiles from public.reglages_application r;
  end if;
  insert into public.paiements (session, enseignant_id, achat, projet_id, montant, etoiles, voie, pays, pays_declare, taxe, a_verifier)
  values (p_session, p_enseignant, p_achat, case when p_achat = 'pass' then p_projet end, p_montant, coalesce(v_etoiles, 0),
          p_voie, p_pays, p_pays_declare, p_taxe, p_a_verifier)
  on conflict (session) do nothing;
  if not found then
    return false;
  end if;
  if p_achat = 'pass' then
    -- Le pass donne ses étoiles lui-même ; un projet qui l'avait déjà n'en reçoit pas d'autres
    perform public.donner_le_pass(p_projet, 'achat');
  elsif coalesce(v_etoiles, 0) > 0 then
    insert into public.mouvements_etoiles (enseignant_id, nombre, motif, note)
    values (p_enseignant, v_etoiles, 'recharge', p_session);
  end if;
  return true;
end
$$;
revoke execute on function public.enregistrer_paiement(text, uuid, text, uuid, integer, text, text, text, integer, boolean) from public, anon, authenticated;
grant execute on function public.enregistrer_paiement(text, uuid, text, uuid, integer, text, text, text, integer, boolean) to service_role;
