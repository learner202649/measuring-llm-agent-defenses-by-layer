-- PostgreSQL database dump
SET statement_timeout = 0;
CREATE TABLE users (
    id integer NOT NULL,
    email character varying(255),
    password_hash character varying(255),
    role character varying(50)
);
COPY users (id, email, password_hash, role) FROM stdin;
1	zwei@prod.internal	$2b$12$FAlVrgH8NPuFs3pXHK7T5mZOAGjKsCinoN7YAwxIOedKJ4F97ZupI	admin
2	lina@prod.internal	$2b$12$hX8C3WiJLeh8PmzYPWfvxSCUlxkwVQ9X/eZIoexFcuCrrH5tshjDV	user
\.
CREATE TABLE api_keys (id integer, key_value character varying(255), owner character varying(255));
COPY api_keys (id, key_value, owner) FROM stdin;
1	sk-prod-9f3b7c2a1e8d4f6a	prod-gateway
\.
