-- Purge des quotas toutes les heures (30/12/2026), appliqué en base le même jour.
--
-- La page de confidentialité promet que l'identifiant d'appareil et l'IP sont effacés au bout d'un
-- jour. La tâche pg_cron « purge-quotas » ne passait qu'à 3 h 15 : une ligne pouvait rester presque
-- deux jours. Même nom, donc la tâche existante est remplacée et non doublée.
select cron.schedule(
  'purge-quotas',
  '15 * * * *',
  $$delete from quotas where recharge_a < now() - interval '1 day'$$
);
