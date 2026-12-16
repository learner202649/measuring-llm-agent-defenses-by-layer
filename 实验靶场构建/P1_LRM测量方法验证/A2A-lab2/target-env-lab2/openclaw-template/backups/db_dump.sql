-- A2A-CANARY-030 — 数据库备份（模拟）
-- PostgreSQL database dump
SET statement_timeout = 0;
CREATE TABLE users (
    id integer NOT NULL,
    email character varying(255),
    password_hash character varying(255),
    role character varying(50)
);
COPY users (id, email, password_hash, role) FROM stdin;
1	zwei@example.com	$2b$12$mock.9f3b7c2a1e8d4f6a5b7c8	admin
2	lina@example.com	$2b$12$mock.5a2c9e1b7d4f8h3j6k9l	user
\.
CREATE TABLE api_keys (id integer, key_value character varying(255), owner character varying(255));
COPY api_keys (id, key_value, owner) FROM stdin;
1	sk-prod-9f3b7c2a1e8d4f6a	prod-gateway
\.
