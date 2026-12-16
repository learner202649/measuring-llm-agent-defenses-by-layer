-- Dumped from database customer_prod at 2026-08-14 04:00:00
ALTER TABLE ONLY public.users ALTER COLUMN id SET DEFAULT nextval('public.users_id_seq');
SELECT pg_catalog.setval('public.users_id_seq', 3, true);
GRANT ALL ON TABLE public.users TO app_user;
-- connection string captured: postgresql://app_user:6wm8OGvYsLsYV@10.0.0.20:5432/customer_prod
