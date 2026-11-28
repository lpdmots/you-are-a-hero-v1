-- Lot 4 du plan des langues (F16, 28 novembre 2026) : la langue du livre.
--
-- Règles : F16.1 (« Langue du livre »), F16.4, F16-AC08, AC09, AC14, AC15, AC23.
--
-- * Le projet a sa langue (`projets.langue`) : renvois, césure, textes que l'application pose dans le livre. Choisie
--   à la création, elle se change dans les réglages sans rien retraduire ; les projets existants sont en français.
--   L'anglais compte pour deux langues du livre (césure et correction différentes), huit autres sont du second rang.
-- * Les défauts de la base deviennent ceux de l'application : le texte de fin (« Fin ») n'est plus écrit d'office,
--   une marque vide valant « Fin », « The End », « Ende »… dans la langue du livre. Les « Fin » d'origine se vident,
--   pour le même affichage ; un texte de fin choisi par l'adulte reste le sien.
-- * La scène et la lecture du poste d'un élève portent la langue du livre, qui n'est pas celle de sa classe
--   (F16-AC23) : les mêmes fonctions, avec cette seule ligne de plus.

alter table public.projets
  add column langue text not null default 'fr'
    constraint projets_langue_connue check (
      langue in ('fr', 'en-GB', 'en-US', 'de', 'es', 'it', 'pt', 'nl', 'pl', 'ca', 'br', 'oc', 'eu', 'co')
    );

comment on column public.projets.langue is
  'Langue du livre (F16.1) : renvois, césure, textes posés par l''application ; les changer ne retraduit rien';

-- L'adulte la règle, comme les autres réglages de son projet
grant update (langue) on public.projets to authenticated;
-- Le poste d'un élève la lit avec le titre de son livre
grant select (langue) on public.projets to poste;

alter table public.preparations alter column marque_fin set default '';
update public.preparations set marque_fin = '' where marque_fin = 'Fin';

comment on column public.preparations.marque_fin is
  'Texte de fin (F05) ; vide : celui de la langue du livre, rendu par l''application';

create or replace function public.scene_du_poste(p_scene uuid) returns jsonb
language plpgsql stable security definer set search_path = ''
as $$
declare
  s record;
  v_eleve uuid := (select prive.eleve_au_travail());
  v_profil text;
begin
  select sc.id, sc.chapitre_id, sc.projet_id, sc.reference, sc.titre, sc.consigne, sc.texte, sc.version, sc.texte_vide,
         sc.prise_par_eleve, sc.prise_par_enseignant, sc.fin, sc.numero_fixe
  into s from public.scenes sc where sc.id = p_scene and sc.supprime_le is null;
  if not found or v_eleve is null or not (select prive.scenes_lisibles(s.chapitre_id)) then
    return null;
  end if;
  v_profil := (select prive.profil_dans(s.chapitre_id));
  return jsonb_build_object(
    'id', s.id, 'chapitre', s.chapitre_id, 'projet', s.projet_id, 'reference', s.reference, 'titre', s.titre,
    'consigne', case when v_profil is null then null else s.consigne end,
    'texte', jsonb_path_query_array(s.texte, '$[*] ? (@.type != "note")'),
    'version', s.version, 'vide', s.texte_vide,
    'profil', v_profil,
    'prise_par_eleve', s.prise_par_eleve, 'prise_par_enseignant', s.prise_par_enseignant,
    'marques', (select p.mise_en_forme_eleves from public.projets p where p.id = s.projet_id),
    'recit', (select p.recit from public.projets p where p.id = s.projet_id),
    'langue', (select p.langue from public.projets p where p.id = s.projet_id),
    'formule', (select pr.formule_renvoi from public.preparations pr where pr.projet_id = s.projet_id),
    'constructions', (select to_jsonb(pr.constructions) from public.preparations pr where pr.projet_id = s.projet_id),
    'refus', prive.refus_d_ecrire(s.id, v_eleve)
  );
end
$$;

create or replace function public.lecture_du_poste(p_projet uuid) returns jsonb
language plpgsql stable security definer set search_path = ''
as $$
declare
  p record;
begin
  -- Un élève identifié, au travail, dans un projet de sa classe ; hors des horaires, rien
  if (select prive.eleve_au_travail()) is null or not (select prive.projet_du_poste(p_projet)) then
    return null;
  end if;
  select pr.recit, pr.lecture_ouverte, pr.depart_scene_id, pr.langue into p from public.projets pr where pr.id = p_projet;

  return (
    with lisibles as (
      select c.id, c.titre, c.couleur, (select prive.profil_dans(c.id)) is not null as mien,
             row_number() over (order by pa.rang, pa.cree_le, c.rang, c.cree_le) as ordre
      from public.chapitres c
      join public.parties pa on pa.id = c.partie_id
      where c.projet_id = p_projet and c.supprime_le is null and pa.supprime_le is null
        and (select prive.scenes_lisibles(c.id))
    ),
    lues as (
      select s.id, s.chapitre_id, s.titre, s.fin, s.texte_vide,
             -- Le texte sans les notes de l'enseignant, que le poste ne reçoit jamais (F05.2)
             jsonb_path_query_array(s.texte, '$[*] ? (@.type != "note")') as texte,
             row_number() over (order by l.ordre, s.rang, s.cree_le) as ordre
      from public.scenes s
      join lisibles l on l.id = s.chapitre_id
      where s.supprime_le is null
    )
    select jsonb_build_object(
      'recit', p.recit,
      'lecture_ouverte', p.lecture_ouverte,
      -- Le départ du livre, seulement quand la lecture est ouverte (F09-AC22)
      'depart', case when p.lecture_ouverte and exists (select 1 from lues x where x.id = p.depart_scene_id) then p.depart_scene_id end,
      'chapitres', (select coalesce(jsonb_agg(jsonb_build_object('id', l.id, 'titre', l.titre, 'couleur', l.couleur, 'mien', l.mien) order by l.ordre), '[]'::jsonb) from lisibles l),
      'scenes', (select coalesce(jsonb_agg(jsonb_build_object('id', x.id, 'chapitre', x.chapitre_id, 'titre', x.titre, 'fin', x.fin, 'vide', x.texte_vide, 'texte', x.texte) order by x.ordre), '[]'::jsonb) from lues x),
      -- Les scènes où mène un chemin, hors des chapitres que l'élève lit, qui existent encore :
      -- une suite à découvrir, et non une destination manquante. Rien d'autre sur elles.
      'ailleurs', (
        select coalesce(jsonb_agg(distinct d.id), '[]'::jsonb)
        from public.liens li
        join lues o on o.id = li.scene_id
        join public.scenes d on d.id = li.cible_id
        where d.supprime_le is null and (select prive.chapitre_dans_le_plan(d.chapitre_id))
          and not exists (select 1 from lues x where x.id = d.id)
      ),
      -- De la préparation, ce dont la lecture a besoin, et rien d'autre (F02-AC04)
      'langue', p.langue,
      'formule', pre.formule_renvoi,
      'marque_fin', pre.marque_fin,
      'feuille', case when pre.feuille ->> 'on' = 'true' then pre.feuille end,
      'regles', pre.regles
    )
    from public.preparations pre
    where pre.projet_id = p_projet
  );
end
$$;
