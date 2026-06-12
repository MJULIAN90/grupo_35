# Crear la base de datos

CREATE DATABASE peliculas;

# Crear el usuario

CREATE USER movies_user
WITH PASSWORD 'movies_123';

# Dar permisos al usuario que creamos

Permisos sobre la base:

GRANT ALL PRIVILEGES
ON DATABASE peliculas
TO movies_user;

-- Permisos sobre el esquema public
-- Permite crear tablas, vistas, secuencias, etc.
GRANT ALL PRIVILEGES
ON SCHEMA public
TO movies_user;

-- Permisos sobre todas las tablas que ya existen
GRANT ALL PRIVILEGES
ON ALL TABLES IN SCHEMA public
TO movies_user;

-- Permisos sobre todas las secuencias que ya existen
-- (usadas por SERIAL o IDENTITY)
GRANT ALL PRIVILEGES
ON ALL SEQUENCES IN SCHEMA public
TO movies_user;

-- Permisos por defecto para tablas que se creen en el futuro
ALTER DEFAULT PRIVILEGES
IN SCHEMA public
GRANT ALL ON TABLES
TO movies_user;

-- Permisos por defecto para secuencias que se creen en el futuro
ALTER DEFAULT PRIVILEGES
IN SCHEMA public
GRANT ALL ON SEQUENCES
TO movies_user;

# Conectamos el nuevo usuario a la db de postgreSql

psql -h localhost -U movies_user -d peliculas
psql -U movies_user -d peliculas