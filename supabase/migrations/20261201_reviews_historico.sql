BEGIN;

CREATE TABLE IF NOT EXISTS public.reviews_backup_20261201 AS
SELECT * FROM public.reviews;

DELETE FROM public.reviews
WHERE product_id NOT IN (SELECT id FROM public.products);

WITH dup AS (
  SELECT id, ROW_NUMBER() OVER (
    PARTITION BY product_id, lower(btrim(customer_name)), lower(btrim(comment))
    ORDER BY created_at
  ) AS rn
  FROM public.reviews
)
DELETE FROM public.reviews r USING dup
WHERE r.id = dup.id AND dup.rn > 1;

WITH ranked AS (
  SELECT id, ROW_NUMBER() OVER (PARTITION BY product_id ORDER BY random()) AS rn
  FROM public.reviews
)
DELETE FROM public.reviews r USING ranked
WHERE r.id = ranked.id AND ranked.rn > 25;

WITH sorteio AS (SELECT id, random() AS r1 FROM public.reviews)
UPDATE public.reviews v
SET rating = CASE WHEN s.r1 < 0.78 THEN 5 WHEN s.r1 < 0.93 THEN 4 ELSE 3 END
FROM sorteio s WHERE v.id = s.id;

WITH sorteio AS (SELECT id, random() AS d, random() AS m FROM public.reviews)
UPDATE public.reviews v
SET created_at = now()
  - (interval '1 day' * (3 + floor(power(s.d, 1.7) * 880)))
  - (interval '1 minute' * floor(s.m * 1440))
FROM sorteio s WHERE v.id = s.id;

UPDATE public.reviews SET approved = true WHERE approved IS DISTINCT FROM true;

SELECT count(*) AS total,
       count(DISTINCT (product_id, lower(btrim(comment)))) AS unicos,
       min(created_at)::date AS mais_antiga,
       max(created_at)::date AS mais_recente,
       round(avg(rating), 2) AS media
FROM public.reviews;

COMMIT;
