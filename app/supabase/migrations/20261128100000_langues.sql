-- Lot 1 du plan des langues (F16, 28 novembre 2026) : la langue de l'adulte.
--
-- Règles : F16.1 (« Langue de l'adulte »), F16.9 (« Courriels »), F16-AC01 à AC03.
--
-- * La langue de l'adulte est gardée avec son compte (`enseignants.langue`) ; elle fait ses écrans et ses
--   courriels. Les comptes existants sont en français (F16-AC03).
-- * À l'inscription, l'application passe la langue de l'adresse dans les métadonnées du compte
--   (`signUp`, `options.data.langue`) : la ligne de l'adulte la reprend (F16-AC01).
-- * La langue est aussi gardée dans les métadonnées d'authentification, recopiées à chaque changement :
--   le jeton de l'adulte la porte (le proxy y lit la langue de ses pages, F16-AC07) et les gabarits de
--   courriel de Supabase la lisent (lot 6).
--
-- Les messages de la base ne changent pas ici : la phrase française de chaque `raise exception` sert de
-- code, que l'application traduit (F16-AC32, `src/langues/base.ts`) ; les migrations déjà appliquées ne se
-- modifient pas, et réécrire leurs fonctions ferait courir un risque à l'application française. Une
-- nouvelle migration envoie directement un code (par exemple scene_disparue), ajouté au catalogue.

alter table public.enseignants
  add column langue text not null default 'fr'
  constraint enseignants_langue_connue check (langue in ('fr', 'en', 'de', 'es', 'it'));

comment on column public.enseignants.langue is
  'Langue de l''adulte (F16.1) : ses écrans et ses courriels ; recopiée dans auth.users.raw_user_meta_data.langue';

-- La langue choisie à l'inscription : celle que l'application a mise dans les métadonnées du compte. Une
-- langue inconnue, ou aucune (un compte Google, un compte d'essai), laisse le français.
create function prive.langue_a_la_creation() returns trigger
language plpgsql security definer set search_path = ''
as $$
declare
  v_langue text;
begin
  select u.raw_user_meta_data ->> 'langue' into v_langue from auth.users u where u.id = new.id;
  if v_langue in ('fr', 'en', 'de', 'es', 'it') then
    new.langue := v_langue;
  end if;
  return new;
end
$$;
create trigger langue_a_la_creation
  before insert on public.enseignants
  for each row execute function prive.langue_a_la_creation();

-- Chaque changement de langue est recopié dans les métadonnées d'authentification. À la création, rien n'est
-- écrit : un compte sans langue dans ses métadonnées est un compte Google tout juste créé, qui reçoit la
-- langue de l'adresse où il est né à son retour de Google (`/entree/confirmer`).
create function prive.langue_dans_les_metadonnees() returns trigger
language plpgsql security definer set search_path = ''
as $$
begin
  update auth.users u
     set raw_user_meta_data = coalesce(u.raw_user_meta_data, '{}'::jsonb) || jsonb_build_object('langue', new.langue)
   where u.id = new.id;
  return new;
end
$$;
create trigger langue_dans_les_metadonnees
  after update of langue on public.enseignants
  for each row
  when (old.langue is distinct from new.langue)
  execute function prive.langue_dans_les_metadonnees();

-- Les comptes existants : français, dans leur ligne (par défaut) et dans leurs métadonnées (F16-AC03)
update auth.users u
   set raw_user_meta_data = coalesce(u.raw_user_meta_data, '{}'::jsonb) || jsonb_build_object('langue', e.langue)
  from public.enseignants e
 where e.id = u.id
   and not (coalesce(u.raw_user_meta_data, '{}'::jsonb) ? 'langue');

-- L'adulte change sa langue dans « Mon compte » (F16-AC02), sur sa seule ligne (règle `enseignant_modifie_son_compte`)
grant update (langue) on public.enseignants to authenticated;
