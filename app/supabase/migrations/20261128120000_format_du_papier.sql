-- Lot 2 du plan des langues (F16, 28 novembre 2026) : le format du papier de l'adulte.
--
-- Règles : F16-AC17 (« Papier »), F16.6.
--
-- * Le papier est gardé avec le compte (`enseignants.papier`) : A4 ou Letter. Il fait les feuilles que
--   l'application imprime pour la classe (fiches de rédaction, affiche, étiquettes, ressources) ; le PDF du
--   livre garde le sien. Son usage à l'impression vient aux lots 3 et 9 du plan.
-- * Vide tant que l'adulte n'a rien choisi : « Mon compte » propose alors le format de son navigateur
--   (Letter aux États-Unis, au Canada, au Mexique…), sans rien écrire avant qu'il clique.
-- * Les comptes existants restent vides, donc en A4 dans un navigateur réglé en France.

alter table public.enseignants
  add column papier text
  constraint enseignants_papier_connu check (papier in ('a4', 'letter'));

comment on column public.enseignants.papier is
  'Format du papier de l''adulte (F16-AC17) : a4 ou letter ; vide, celui que propose son navigateur';

grant update (papier) on public.enseignants to authenticated;
