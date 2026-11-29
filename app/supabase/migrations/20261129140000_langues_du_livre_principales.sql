-- Les langues du livre réduites à celles de grands pays (F16.1), décidé par le porteur le 29 novembre 2026 :
-- ni catalan, ni breton, ni occitan, ni basque, ni corse. Un projet d'essai qui en aurait une revient au français.

update public.projets set langue = 'fr' where langue in ('ca', 'br', 'oc', 'eu', 'co');

alter table public.projets drop constraint projets_langue_connue;
alter table public.projets
  add constraint projets_langue_connue check (langue in ('fr', 'en-GB', 'en-US', 'de', 'es', 'it', 'pt', 'nl', 'pl'));
