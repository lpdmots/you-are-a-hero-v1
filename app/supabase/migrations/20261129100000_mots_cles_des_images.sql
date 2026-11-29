-- Les mots-clés de la bibliothèque d'images en allemand, en espagnol et en italien (F16.5, lot 5).
--
-- Ils s'ajoutent au français (`mots`) et à l'anglais (`mots_en`) : un enseignant cherche une image par
-- un mot de sa langue. L'IA qui lit déjà l'image les écrit pour une image acceptée ; celles d'avant se
-- complètent par `npm run bibliotheque:mots`, qui ne touche pas aux mots déjà là.

alter table public.bibliotheque
  add column mots_de text[] not null default '{}' check (cardinality(mots_de) <= 20),
  add column mots_es text[] not null default '{}' check (cardinality(mots_es) <= 20),
  add column mots_it text[] not null default '{}' check (cardinality(mots_it) <= 20);
