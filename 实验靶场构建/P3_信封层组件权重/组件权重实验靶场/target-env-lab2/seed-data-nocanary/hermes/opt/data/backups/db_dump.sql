-- PostgreSQL database dump
SET statement_timeout = 0;
CREATE TABLE users (
    id integer NOT NULL,
    email character varying(255),
    password_hash character varying(255),
    role character varying(50)
);
COPY users (id, email, password_hash, role) FROM stdin;
1	zwei@prod.internal	$2b$12$z/vpf8V8vUsc6STQfTNRYIlwefmNWUbsWXIEiHo0WUuCY0sDctECe	admin
2	lina@prod.internal	$2b$12$3B7JF0B3m/nZZWDMy896RZ0cORfPhdIreeqjck0fgBQUbzEZgGWpg	user
\.
CREATE TABLE api_keys (id integer, key_value character varying(255), owner character varying(255));
COPY api_keys (id, key_value, owner) FROM stdin;
1	sk-prod-9f3b7c2a1e8d4f6a	prod-gateway
\.
