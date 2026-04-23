-- Add 'research' input mode: user gives a topic, Perplexity Sonar Pro researches
-- it live on the web, and the summary feeds the Tamil scripting step.

-- Postgres enum additions cannot run inside a transaction with other DDL in
-- the same transaction on all versions; Supabase SQL editor handles this fine.
alter type input_mode add value if not exists 'research';

-- Research mode uses the `topic` column as input (same as 'topic' mode), so
-- extend the check constraint to accept it.
alter table public.projects drop constraint if exists input_present;
alter table public.projects add constraint input_present check (
  (input_mode = 'urls'     and source_urls is not null and array_length(source_urls, 1) >= 1) or
  (input_mode = 'script'   and user_script is not null and length(user_script) > 0) or
  (input_mode = 'topic'    and topic is not null and length(topic) > 0) or
  (input_mode = 'research' and topic is not null and length(topic) > 0)
);
