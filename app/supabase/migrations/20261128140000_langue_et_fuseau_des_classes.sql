-- Lot 3 du plan des langues (F16, 28 novembre 2026) : la langue et le fuseau de la classe, l'heure du compte.
--
-- Règles : F16.1 (« Langue de la classe »), F16.6, F16-AC23 à AC25, AC28.
--
-- * La classe a sa langue (`classes.langue`) : les écrans des élèves, l'affiche, les étiquettes et les mots de
--   passe proposés. Proposée dans la langue de l'adulte à la création, elle se change ensuite ; les classes
--   existantes sont en français.
-- * Le fuseau de la classe, qu'elle tenait déjà sans le montrer (`classes.fuseau`), se propose d'après le
--   navigateur de l'adulte et se change désormais : il fait les horaires, la fermeture de la nuit et les dates
--   que lisent les élèves. Un fuseau inconnu de la base est refusé (code `fuseau_inconnu`).
-- * L'année scolaire d'une classe peut être une année civile (`classes.annee_civile`, « 2027 ») là où la
--   rentrée a lieu en février ou en mars ; sinon elle va de septembre à août (« 2026-2027 »).
-- * Le compte a son fuseau (`enseignants.fuseau`), pris du navigateur de l'adulte : il fait les quotas du jour
--   et du mois et les dates de l'adulte (F16-AC28). Les comptes existants sont à l'heure de Paris.
-- * Plus aucune heure de Paris écrite dans les fonctions : la version précédente d'une scène hors classe prend
--   le jour du compte ; seul le plafond mensuel commun à tous les comptes, une limite du site chez chaque
--   fournisseur, garde l'heure du site, écrite une seule fois (`prive.fuseau_du_site`).

alter table public.classes
  add column langue text not null default 'fr'
    constraint classes_langue_connue check (langue in ('fr', 'en', 'de', 'es', 'it')),
  add column annee_civile boolean not null default false;

comment on column public.classes.langue is
  'Langue de la classe (F16.1) : écrans des élèves, affiche, étiquettes, mots de passe proposés';
comment on column public.classes.annee_civile is
  'Année scolaire sur une année civile (F16.6, « 2027 ») ; sinon de septembre à août (« 2026-2027 »)';
comment on column public.classes.fuseau is
  'Fuseau de la classe (F16.6) : horaires, fermeture de la nuit, dates montrées aux élèves';

alter table public.enseignants
  add column fuseau text not null default 'Europe/Paris';

comment on column public.enseignants.fuseau is
  'Fuseau du compte (F16.6), pris du navigateur : quotas du jour et du mois, dates de l''adulte';

grant update (fuseau) on public.enseignants to authenticated;

-- L'heure du site : celle de l'éditeur, en France. Elle ne sert plus qu'aux limites communes à tous les comptes.
create function prive.fuseau_du_site() returns text
language sql immutable set search_path = ''
as $$ select 'Europe/Paris'::text $$;
grant execute on function prive.fuseau_du_site() to service_role, authenticated, poste;

-- Un fuseau que la base connaît (« Europe/London », « America/Santiago ») : `at time zone` refuserait les autres
create function prive.fuseau_connu() returns trigger
language plpgsql set search_path = ''
as $$
begin
  if not exists (select 1 from pg_catalog.pg_timezone_names z where z.name = new.fuseau) then
    raise exception 'fuseau_inconnu' using errcode = 'P0001';
  end if;
  return new;
end
$$;

create trigger fuseau_connu
  before insert or update of fuseau on public.classes
  for each row execute function prive.fuseau_connu();
create trigger fuseau_connu
  before insert or update of fuseau on public.enseignants
  for each row execute function prive.fuseau_connu();

-- Le fuseau d'un projet : celui de sa classe, sinon celui du compte
create function prive.fuseau_du_projet(p_projet uuid) returns text
language sql stable security definer set search_path = ''
as $$
  select coalesce(c.fuseau, e.fuseau, prive.fuseau_du_site())
  from public.projets p
  join public.enseignants e on e.id = p.enseignant_id
  left join public.classes c on c.id = p.classe_id
  where p.id = p_projet
$$;
grant execute on function prive.fuseau_du_projet(uuid) to service_role, authenticated, poste;

-- Le fuseau d'une classe se change désormais (F16.6) ; sa langue et son année se figent avec le reste quand
-- l'année est terminée
create or replace function prive.classes_avant_maj() returns trigger
language plpgsql set search_path = ''
as $$
begin
  if new.enseignant_id <> old.enseignant_id then
    raise exception 'Cette information de la classe ne se change pas.' using errcode = 'P0001';
  end if;
  if old.terminee_le is not null and new.terminee_le is not null
     and (new.nom, new.annee_debut, new.identifiant, new.horaires_limites, new.version_acces, new.langue, new.fuseau, new.annee_civile)
         is distinct from
         (old.nom, old.annee_debut, old.identifiant, old.horaires_limites, old.version_acces, old.langue, old.fuseau, old.annee_civile) then
    raise exception 'L''année de cette classe est terminée : rouvrez-la pour la modifier.' using errcode = 'P0001';
  end if;
  if old.terminee_le is null and new.terminee_le is not null then
    new.version_acces := old.version_acces + 1;
  end if;
  return new;
end
$$;

-- Créer une classe avec sa langue, son fuseau et la forme de son année (F16-AC23 à AC25). Sans eux, la classe
-- est en français, à l'heure du compte, de septembre à août.
drop function public.creer_classe(uuid, text, integer, text, text);
create function public.creer_classe(
  p_id uuid, p_nom text, p_annee_debut integer, p_identifiant text, p_mot_de_passe_chiffre text,
  p_langue text default 'fr', p_fuseau text default null, p_annee_civile boolean default false
) returns uuid
language plpgsql set search_path = ''
as $$
declare
  v_enseignant uuid := (select auth.uid());
begin
  insert into public.classes (id, enseignant_id, nom, annee_debut, identifiant, langue, fuseau, annee_civile)
  values (
    p_id, v_enseignant, btrim(p_nom), p_annee_debut, p_identifiant, coalesce(p_langue, 'fr'),
    coalesce(p_fuseau, (select e.fuseau from public.enseignants e where e.id = v_enseignant), prive.fuseau_du_site()),
    coalesce(p_annee_civile, false)
  );
  insert into public.classes_secrets (classe_id, enseignant_id, mot_de_passe_chiffre)
  values (p_id, v_enseignant, p_mot_de_passe_chiffre);
  return p_id;
end
$$;
revoke all on function public.creer_classe(uuid, text, integer, text, text, text, text, boolean) from public, anon, poste;
grant execute on function public.creer_classe(uuid, text, integer, text, text, text, text, boolean) to authenticated;

-- L'état d'un poste dit aussi la langue et le fuseau de sa classe : les écrans des élèves s'y règlent
drop function public.etat_poste(text);
create function public.etat_poste(p_jeton_hash text)
returns table (poste_id uuid, classe_id uuid, inscription_id uuid, eleve_id uuid, terminee boolean, langue text, fuseau text)
language plpgsql security invoker set search_path = ''
as $$
begin
  update public.postes p
  set inscription_id = null, identifie_le = null, actif_le = null
  where p.jeton_hash = p_jeton_hash
    and p.inscription_id is not null
    and (
      p.actif_le is null
      or p.actif_le < now() - interval '2 hours'
      or not exists (
        select 1 from public.inscriptions i where i.id = p.inscription_id and i.retire_le is null
      )
    );

  return query
  select p.id, p.classe_id, p.inscription_id, i.eleve_id, c.terminee_le is not null, c.langue, c.fuseau
  from public.postes p
  join public.classes c on c.id = p.classe_id
  left join public.inscriptions i on i.id = p.inscription_id
  where p.jeton_hash = p_jeton_hash
    and p.ferme_le is null
    and p.expire_le > now()
    and c.supprimee_le is null
    and p.version_acces = c.version_acces;
end
$$;
revoke all on function public.etat_poste(text) from public, anon, authenticated, poste;
grant execute on function public.etat_poste(text) to service_role;

-- Les quotas du jour partent de minuit à l'heure du compte (F16-AC28) ; le plafond du mois, commun à tous les
-- comptes, reste à l'heure du site
create or replace function public.commencer_appel_ia(p_enseignant uuid, p_aide text, p_sorte text, p_nombre integer, p_par_jour integer, p_mois_usd numeric, p_attente integer)
returns jsonb
language plpgsql set search_path = ''
as $$
declare
  v_fuseau text := coalesce((select e.fuseau from public.enseignants e where e.id = p_enseignant), prive.fuseau_du_site());
  v_debut_jour timestamptz := date_trunc('day', now() at time zone v_fuseau) at time zone v_fuseau;
  v_debut_mois timestamptz := date_trunc('month', now() at time zone prive.fuseau_du_site()) at time zone prive.fuseau_du_site();
  v_etoiles integer;
  v_createur boolean;
  v_faites integer;
  v_id uuid;
begin
  select e.etoiles, e.createur into v_etoiles, v_createur
  from public.enseignants e where e.id = p_enseignant for update;
  if not found then
    raise exception 'adulte inconnu';
  end if;

  if not v_createur and v_etoiles <= 0 then
    return jsonb_build_object('refus', 'etoiles');
  end if;

  if p_par_jour is not null then
    select coalesce(sum(a.nombre), 0) into v_faites
    from public.appels_ia a
    where a.enseignant_id = p_enseignant and a.sorte = p_sorte and a.commence_le >= v_debut_jour;
    if v_faites + p_nombre > p_par_jour then
      return jsonb_build_object('refus', 'jour', 'restant', greatest(p_par_jour - v_faites, 0));
    end if;
  end if;

  if p_mois_usd is not null and (
    select coalesce(sum(a.cout_usd), 0) from public.appels_ia a
    where a.sorte = p_sorte and a.commence_le >= v_debut_mois
  ) >= p_mois_usd then
    return jsonb_build_object('refus', 'mois');
  end if;

  insert into public.appels_ia (enseignant_id, aide, sorte, nombre)
  values (p_enseignant, p_aide, p_sorte, p_nombre)
  returning id into v_id;

  return jsonb_build_object('id', v_id);
end
$$;


-- La dictée du mois part du premier du mois à l'heure du compte
create or replace function public.secondes_dictees_du_mois(p_enseignant uuid)
returns numeric
language sql stable set search_path = ''
as $$
  select coalesce(sum(d.secondes), 0)
  from public.dictees d
  join public.enseignants e on e.id = d.enseignant_id
  where d.enseignant_id = p_enseignant
    and d.le >= (date_trunc('month', now() at time zone e.fuseau) at time zone e.fuseau)
$$;

-- La version précédente d'une scène prend le jour à l'heure du projet : sa classe, sinon le compte. Les quatre
-- fonctions sont reprises telles quelles, seule la ligne du fuseau change.

create or replace function public.mettre_version_dans_scene(p_version uuid)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
as $$
declare
  v public.versions_precedentes%rowtype;
  s public.scenes%rowtype;
  v_fuseau text;
begin
  select * into v from public.versions_precedentes x where x.id = p_version and x.enseignant_id = (select auth.uid());
  if not found then
    raise exception 'Cette version n''existe plus.' using errcode = 'P0001';
  end if;
  select * into s from public.scenes sc where sc.id = v.scene_id for update;
  select * into v from public.versions_precedentes x where x.id = p_version for update;
  if not found then
    raise exception 'Cette version n''existe plus.' using errcode = 'P0001';
  end if;
  update public.scenes sc set texte = v.texte, version = sc.version + 1, ecrit_le = now() where sc.id = s.id;
  if prive.texte_sans_rien(s.texte) then
    delete from public.versions_precedentes x where x.id = p_version;
    return jsonb_build_object('version', s.version + 1);
  end if;
  v_fuseau := prive.fuseau_du_projet(s.projet_id);
  update public.versions_precedentes x
  set texte = s.texte, sorte = 'remplace', eleve_id = null, de_l_adulte = true,
      jour = (now() at time zone v_fuseau)::date, cree_le = now()
  where x.id = p_version;
  return jsonb_build_object('version', s.version + 1);
end
$$
;

create or replace function prive.ecrire_texte(p_scene uuid, p_version integer, p_texte jsonb, p_eleve uuid, p_refus text)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
as $$
declare
  s public.scenes%rowtype;
  v_fuseau text;
  v_refus text := p_refus;
  v_texte jsonb := p_texte;
  v_plan record;
  v_du_plan jsonb := '{}'::jsonb;
begin
  select * into s from public.scenes sc where sc.id = p_scene for update;
  if not found then
    return jsonb_build_object('etat', 'refuse', 'motif', 'supprimee');
  end if;
  select * into v_plan from prive.plan_depuis(s.id, p_version);
  if v_plan.nombre > 0 then
    -- Les choix retirés et ajoutés d'abord, puis ceux qui se posent à leur place, puis les destinations
    v_texte := prive.relier_dans_le_texte(
      prive.poser_dans_le_texte(prive.rejouer_retouches(p_texte, v_plan.ajoute, v_plan.retire), v_plan.pose),
      v_plan.relie);
    v_du_plan := jsonb_build_object(
      'ajoute', (select coalesce(jsonb_agg(a.bloc order by a.n), '[]'::jsonb)
                 from jsonb_array_elements(v_plan.ajoute) with ordinality as a (bloc, n)
                 where not exists (select 1 from jsonb_array_elements(p_texte) x where lower(x ->> 'id') = lower(a.bloc ->> 'id'))),
      'retire', to_jsonb(v_plan.retire),
      'relie', v_plan.relie,
      -- Seulement les phrases que la page n'a pas déjà telles quelles
      'pose', (select coalesce(jsonb_agg(p.x order by p.n), '[]'::jsonb)
               from jsonb_array_elements(v_plan.pose) with ordinality as p (x, n)
               where not exists (select 1 from jsonb_array_elements(p_texte) x where x = p.x -> 'bloc'))
    );
  end if;
  if p_eleve is not null then
    v_texte := prive.remettre_les_notes(s.texte, v_texte);
  end if;
  -- Rien de neuf : rien à écrire ni à garder. C'est aussi le cas d'une réponse perdue en
  -- route, que la page renvoie : son texte est déjà celui de la scène.
  if s.texte = v_texte then
    if v_refus is not null then
      return jsonb_build_object('etat', 'refuse', 'version', s.version, 'motif', v_refus);
    end if;
    return jsonb_build_object('etat', 'enregistre', 'version', s.version) || v_du_plan;
  end if;
  -- En retard seulement de retouches du plan : ce n'est pas un conflit
  if v_refus is null and s.version <> p_version and v_plan.nombre is distinct from s.version - p_version then
    v_refus := 'conflit';
  end if;
  if v_refus is not null then
    insert into public.copies_recuperation (scene_id, projet_id, enseignant_id, sorte, eleve_id, motif, texte)
    values (s.id, s.projet_id, s.enseignant_id, 'refus', p_eleve, v_refus, p_texte);
    return jsonb_build_object('etat', 'garde', 'version', s.version, 'motif', v_refus);
  end if;
  -- Version précédente : le texte d'avant, une fois par personne et par jour, jamais vide
  if not prive.texte_sans_rien(s.texte) then
    v_fuseau := prive.fuseau_du_projet(s.projet_id);
    insert into public.versions_precedentes (scene_id, projet_id, enseignant_id, sorte, eleve_id, de_l_adulte, jour, texte)
    values (s.id, s.projet_id, s.enseignant_id, 'avant', p_eleve, p_eleve is null, (now() at time zone v_fuseau)::date, s.texte)
    on conflict do nothing;
  end if;
  update public.scenes sc
  set texte = v_texte,
      version = sc.version + 1,
      ecrit_le = now(),
      ecrit_par = case when p_eleve is null or p_eleve = any (sc.ecrit_par) then sc.ecrit_par else sc.ecrit_par || p_eleve end
  where sc.id = p_scene;
  return jsonb_build_object('etat', 'enregistre', 'version', s.version + 1) || v_du_plan;
end
$$
;

create or replace function prive.relier_texte(p_scene uuid, p_renvoi uuid, p_cible uuid)
 RETURNS integer
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
as $$
declare
  s public.scenes%rowtype;
  v_relie jsonb;
  v_texte jsonb;
  v_fuseau text;
begin
  select * into s from public.scenes sc where sc.id = p_scene and sc.supprime_le is null for update;
  if not found then
    raise exception 'Cette scène n''existe plus.' using errcode = 'P0001';
  end if;
  -- Un lien caché se règle dans la scène, où se lit son énigme (F03.1)
  if not exists (select 1 from prive.renvois_du_texte(s.texte) r where r.renvoi_id = p_renvoi and not r.cache) then
    raise exception 'Ce choix n''est plus dans la scène.' using errcode = 'P0001';
  end if;
  v_relie := jsonb_build_array(jsonb_build_object('id', p_renvoi, 'cible', p_cible));
  v_texte := prive.relier_dans_le_texte(s.texte, v_relie);
  if v_texte = s.texte then
    return s.version;
  end if;
  -- Version précédente : le texte d'avant, comme pour une correction de l'adulte (F08.2)
  if not prive.texte_sans_rien(s.texte) then
    v_fuseau := prive.fuseau_du_projet(s.projet_id);
    insert into public.versions_precedentes (scene_id, projet_id, enseignant_id, sorte, eleve_id, de_l_adulte, jour, texte)
    values (s.id, s.projet_id, s.enseignant_id, 'avant', null, true, (now() at time zone v_fuseau)::date, s.texte)
    on conflict do nothing;
  end if;
  update public.scenes sc set texte = v_texte, version = sc.version + 1 where sc.id = p_scene;
  insert into public.retouches_du_plan (scene_id, version, projet_id, enseignant_id, relie)
  values (s.id, s.version + 1, s.projet_id, s.enseignant_id, v_relie);
  -- Une page restée ouverte un mois sans rien enregistrer retrouve le conflit ordinaire
  delete from public.retouches_du_plan r where r.scene_id = p_scene and r.faite_le < now() - interval '30 days';
  return s.version + 1;
end
$$
;

create or replace function prive.retoucher_texte(p_scene uuid, p_ajoute jsonb, p_retire uuid[], p_pose jsonb)
 RETURNS integer
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
as $$
declare
  s public.scenes%rowtype;
  v_ajoute jsonb;
  v_retire uuid[];
  v_pose jsonb;
  v_texte jsonb;
  v_fuseau text;
  v_uuid constant text := '^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$';
begin
  select * into s from public.scenes sc where sc.id = p_scene and sc.supprime_le is null for update;
  if not found then
    raise exception 'Cette scène n''existe plus.' using errcode = 'P0001';
  end if;
  -- Seulement ce qui change quelque chose : un bloc déjà là ne se pose pas deux fois
  select coalesce(jsonb_agg(b.bloc order by b.n), '[]'::jsonb) into v_ajoute
  from jsonb_array_elements(coalesce(p_ajoute, '[]'::jsonb)) with ordinality as b (bloc, n)
  where b.bloc ->> 'type' in ('choix', 'liaison')
    and b.bloc ->> 'id' ~* v_uuid
    and not exists (select 1 from jsonb_array_elements(s.texte) x where lower(x ->> 'id') = lower(b.bloc ->> 'id'));
  select coalesce(array_agg(i), '{}'::uuid[]) into v_retire
  from unnest(coalesce(p_retire, '{}'::uuid[])) as i
  where exists (select 1 from jsonb_array_elements(s.texte) x where x ->> 'type' in ('choix', 'liaison') and lower(x ->> 'id') = i::text);
  -- Une pose ne remplace qu'une phrase de choix. « present » : la phrase doit encore être dans la
  -- scène — on la modifie ; sans lui, elle y revient si elle n'y est plus — « Annuler »
  if exists (
    select 1 from jsonb_array_elements(coalesce(p_pose, '[]'::jsonb)) p
    where exists (
            select 1 from jsonb_array_elements(s.texte) x
            where lower(x ->> 'id') = lower(p -> 'bloc' ->> 'id') and x ->> 'type' is distinct from 'choix')
       or (p -> 'present' = 'true'::jsonb and not exists (
            select 1 from jsonb_array_elements(s.texte) x where lower(x ->> 'id') = lower(p -> 'bloc' ->> 'id')))
  ) then
    raise exception 'Ce choix n''est plus dans la scène.' using errcode = 'P0001';
  end if;
  -- La place notée : les voisins que la phrase a dans le récit ; pour une phrase qui n'y est plus, ceux qu'on donne
  with recit as (
    select b.bloc ->> 'id' as id,
           lag(b.bloc ->> 'id') over (order by b.n) as apres,
           lead(b.bloc ->> 'id') over (order by b.n) as avant
    from jsonb_array_elements(s.texte) with ordinality as b (bloc, n)
    where b.bloc ->> 'type' is distinct from 'liaison'
  )
  select coalesce(jsonb_agg(jsonb_build_object(
      'bloc', p.x -> 'bloc',
      'apres', case when t.id is not null then coalesce(to_jsonb(lower(t.apres)), 'null'::jsonb)
                    when p.x ->> 'apres' ~* v_uuid then to_jsonb(lower(p.x ->> 'apres')) else 'null'::jsonb end,
      'avant', case when t.id is not null then coalesce(to_jsonb(lower(t.avant)), 'null'::jsonb)
                    when p.x ->> 'avant' ~* v_uuid then to_jsonb(lower(p.x ->> 'avant')) else 'null'::jsonb end
    ) order by p.n), '[]'::jsonb) into v_pose
  from jsonb_array_elements(coalesce(p_pose, '[]'::jsonb)) with ordinality as p (x, n)
  left join recit t on lower(t.id) = lower(p.x -> 'bloc' ->> 'id')
  where p.x -> 'bloc' ->> 'type' = 'choix'
    and p.x -> 'bloc' ->> 'id' ~* v_uuid
    and not exists (select 1 from jsonb_array_elements(s.texte) x where x = p.x -> 'bloc');
  if jsonb_array_length(v_ajoute) = 0 and cardinality(v_retire) = 0 and jsonb_array_length(v_pose) = 0 then
    return s.version;
  end if;
  if jsonb_array_length(s.texte) + jsonb_array_length(v_ajoute) + jsonb_array_length(v_pose) > 2000 then
    raise exception 'Cette scène est trop longue pour recevoir d''autres choix.' using errcode = 'P0001';
  end if;
  v_texte := s.texte;
  -- Une scène que personne n'a encore ouverte reçoit la ligne où écrire, au-dessus des choix :
  -- celle que la copie montre d'elle-même à l'ouverture (texteOuvert, domaine/copie.ts)
  if jsonb_array_length(v_ajoute) + jsonb_array_length(v_pose) > 0
     and not exists (select 1 from jsonb_array_elements(v_texte) x where x ->> 'type' is distinct from 'liaison') then
    v_texte := jsonb_build_array(jsonb_build_object(
      'type', 'p', 'id', '00000000' || substr(p_scene::text, 9), 'children', jsonb_build_array(jsonb_build_object('text', ''))
    )) || v_texte;
  end if;
  v_texte := prive.poser_dans_le_texte(prive.rejouer_retouches(v_texte, v_ajoute, v_retire), v_pose);
  if v_texte = s.texte then
    return s.version;
  end if;
  -- Version précédente : le texte d'avant, comme pour une correction de l'adulte (F08.2)
  if not prive.texte_sans_rien(s.texte) then
    v_fuseau := prive.fuseau_du_projet(s.projet_id);
    insert into public.versions_precedentes (scene_id, projet_id, enseignant_id, sorte, eleve_id, de_l_adulte, jour, texte)
    values (s.id, s.projet_id, s.enseignant_id, 'avant', null, true, (now() at time zone v_fuseau)::date, s.texte)
    on conflict do nothing;
  end if;
  update public.scenes sc set texte = v_texte, version = sc.version + 1 where sc.id = p_scene;
  insert into public.retouches_du_plan (scene_id, version, projet_id, enseignant_id, ajoute, retire, pose)
  values (s.id, s.version + 1, s.projet_id, s.enseignant_id, v_ajoute, v_retire, v_pose);
  -- Une page restée ouverte un mois sans rien enregistrer retrouve le conflit ordinaire
  delete from public.retouches_du_plan r where r.scene_id = p_scene and r.faite_le < now() - interval '30 days';
  return s.version + 1;
end
$$
;
