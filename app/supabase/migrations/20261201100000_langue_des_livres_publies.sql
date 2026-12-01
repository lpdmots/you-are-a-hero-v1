-- Lot 11 du plan des langues (F16, 1er décembre 2026) : la langue d'un livre publié.
--
-- Règles : F16.8 (« un rayon par langue du livre ; un filtre « Autres langues » »), F16-AC35, AC45, AC46.
--
-- * `publications.langue` : la langue du livre telle que la version publiée l'a figée ; une version sans langue est en
--   français (F16-AC23 : les versions françaises gardent leur empreinte). Calculée par la base : publier un livre ou
--   sa mise à jour la pose, par quelque chemin que ce soit ; rien d'autre ne l'écrit. Les livres déjà publiés, tous
--   figés en français, prennent donc le français, la langue de leur projet.
-- * La bibliothèque du poste d'un élève rend cette langue, pour que « Lire » range les livres d'une autre langue à part
--   et la dise. Ce qui se lit depuis un poste ne change pas.
-- * Les livres de l'accueil : deux par langue du site, donc dix au plus au lieu de deux.

alter table public.publications
  add column langue text generated always as (coalesce(version ->> 'langue', 'fr')) stored;

comment on column public.publications.langue is
  'Langue du livre de la version publiée (F16.8) : son rayon ; calculée, le français quand la version n''en dit pas';

alter table public.reglages_application drop constraint if exists reglages_application_livres_de_l_accueil_check;
alter table public.reglages_application
  add constraint reglages_application_livres_de_l_accueil_check
  check (jsonb_typeof(livres_de_l_accueil) = 'array' and jsonb_array_length(livres_de_l_accueil) <= 10);

drop function public.bibliotheque_du_poste();
create function public.bibliotheque_du_poste()
returns table (adresse text, titre text, a_choix boolean, page jsonb, images jsonb, dernier integer, presentation text, age text, coeurs integer, donne boolean, publiee_le timestamptz, couverture uuid, langue text)
language sql stable security definer set search_path = ''
as $$
  select pu.adresse,
         pu.version ->> 'titre',
         coalesce((pu.version ->> 'aChoix')::boolean, false),
         pu.version -> 'presentation' -> 'titre',
         pu.version -> 'images',
         (pu.version -> 'passages' -> -1 ->> 'numero')::integer,
         pu.presentation,
         pu.age,
         pu.coeurs,
         exists (select 1 from public.coeurs co where co.projet_id = pu.projet_id and co.lecteur = 'e:' || (select prive.eleve_du_poste())::text),
         pu.publiee_le,
         (pu.version -> 'couverture' ->> 'id')::uuid,
         pu.langue
  from public.publications pu
  join public.classes c on c.id = (select prive.classe_lisible_du_poste())
  where pu.version is not null
    and (select prive.eleve_du_poste()) is not null
    and c.bibliotheque_dans_lire
    and pu.age <> 'adultes'
    and pu.age = (select prive.age_de_la_classe(c.id))
    and not exists (
      select 1 from public.partages pa
      where pa.projet_id = pu.projet_id and pa.aux_classes and pa.version is not null
        and pa.enseignant_id = (select prive.enseignant_lisible_du_poste())
    )
  order by pu.publiee_le desc
$$;
revoke all on function public.bibliotheque_du_poste() from public, anon, authenticated;
grant execute on function public.bibliotheque_du_poste() to poste, service_role;
