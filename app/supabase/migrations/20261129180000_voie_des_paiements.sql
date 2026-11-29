-- F16, lot 7 : le paiement hors de l'Union (F16.7, F16-AC30).
--
-- Une vente passe par la micro-entreprise (« direct », l'Union et les territoires français) ou par
-- le marchand officiel (« marchand », Stripe Managed Payments, hors de l'Union), qui collecte et
-- reverse la taxe du pays. Chaque paiement garde sa voie, le pays que Stripe a lu au paiement, celui
-- que l'acheteur a déclaré s'il a été demandé, et la taxe retenue par le marchand, comprise dans le
-- montant payé. Les paiements déjà reçus sont tous directs.
--
-- L'interrupteur « Ventes hors de l'Union » est éteint : à allumer une fois Managed Payments ouvert
-- chez Stripe.

alter table public.paiements
  add column voie text not null default 'direct' check (voie in ('direct', 'marchand')),
  add column pays text check (pays ~ '^[A-Z]{2}$'),
  add column pays_declare text check (pays_declare ~ '^[A-Z]{2}$'),
  add column taxe integer not null default 0 check (taxe >= 0);

alter table public.reglages_application
  add column marchand_hors_union boolean not null default false;

-- La même fonction, avec quatre valeurs de plus, facultatives : le code déjà en ligne, qui n'en donne
-- que cinq, continue d'inscrire ses paiements. Le reste de son corps ne change pas.
drop function public.enregistrer_paiement(text, uuid, text, uuid, integer);
create function public.enregistrer_paiement(
  p_session text, p_enseignant uuid, p_achat text, p_projet uuid, p_montant integer,
  p_voie text default 'direct', p_pays text default null, p_pays_declare text default null, p_taxe integer default 0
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
  insert into public.paiements (session, enseignant_id, achat, projet_id, montant, etoiles, voie, pays, pays_declare, taxe)
  values (p_session, p_enseignant, p_achat, case when p_achat = 'pass' then p_projet end, p_montant, coalesce(v_etoiles, 0),
          p_voie, p_pays, p_pays_declare, p_taxe)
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
revoke execute on function public.enregistrer_paiement(text, uuid, text, uuid, integer, text, text, text, integer) from public, anon, authenticated;
grant execute on function public.enregistrer_paiement(text, uuid, text, uuid, integer, text, text, text, integer) to service_role;
