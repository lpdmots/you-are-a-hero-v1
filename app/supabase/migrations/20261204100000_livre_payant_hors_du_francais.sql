-- Le livre payant hors du français (F14, décidé par le porteur le 4 décembre 2026, F14-AC79).
--
-- Un second interrupteur, « Livre payant hors du français », allumé par cette migration : un projet que
-- crée un compte d'une autre langue que le français naît sans la marque « sans limite », donc avec ses
-- limites et son pass, dès que la vente est ouverte. « Livre payant » garde son sens, partout ; les deux
-- ne valent qu'avec « Paiement ouvert ». La langue est celle du compte au moment où le projet se crée :
-- la marque la garde, et changer ensuite de langue ne change rien au projet.
--
-- Les projets déjà marqués la gardent, ceux des comptes d'autres langues compris : ils sont nés pendant
-- que leur site disait le livre gratuit.

alter table public.reglages_application
  add column livre_payant_hors_du_francais boolean not null default false;

update public.reglages_application set livre_payant_hors_du_francais = true;

-- La marque d'un nouveau projet : celle de la période où il naît, et de la langue de son compte
create or replace function prive.marque_sans_limite() returns trigger
language plpgsql security definer set search_path = ''
as $$
begin
  new.sans_limite := not coalesce((
    select r.livre_payant
        or (r.livre_payant_hors_du_francais
            and coalesce((select e.langue from public.enseignants e where e.id = new.enseignant_id), 'fr') <> 'fr')
    from public.reglages_application r
  ), false);
  return new;
end
$$;

-- Les limites valent-elles pour ce projet ? Vente ouverte, l'un des deux livres payants allumé, sans pass
-- ni marque, hors porteur. Un projet d'un compte français né pendant que seul « Livre payant hors du
-- français » est allumé a la marque : il n'a pas de limite.
create or replace function prive.projet_limite(p_projet uuid) returns boolean
language sql stable security definer set search_path = ''
as $$
  select coalesce((select r.paiement_ouvert and (r.livre_payant or r.livre_payant_hors_du_francais) from public.reglages_application r), false)
    and not exists (select 1 from public.passes pa where pa.projet_id = p_projet)
    and not exists (
      select 1 from public.projets p join public.enseignants e on e.id = p.enseignant_id
      where p.id = p_projet and (e.createur or p.sans_limite)
    )
$$;

revoke execute on function prive.marque_sans_limite() from public, anon, authenticated, poste;
