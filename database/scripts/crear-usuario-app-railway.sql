-- Crea el usuario de aplicación gymaccess_app en el MySQL de Railway (solo despliegue).
--
-- Se ejecuta UNA vez, como root, DESPUÉS de las migraciones 01, 02 y 03, y SOLO contra el
-- servidor MySQL de Railway (nunca contra el MySQL local).
--
-- Antes de ejecutarlo, cambia CAMBIA_ESTA_CONTRASENA por una contraseña larga. No guardes la
-- contraseña real en este archivo ni la subas al repositorio.
--
-- Mismos permisos que en local: SELECT, INSERT y UPDATE (sin DELETE; las bajas son lógicas).
-- El host es '%' porque el backend llega por la red privada de Railway, no desde localhost.

CREATE USER IF NOT EXISTS 'gymaccess_app'@'%' IDENTIFIED BY 'CAMBIA_ESTA_CONTRASENA';
GRANT SELECT, INSERT, UPDATE ON gymaccess.* TO 'gymaccess_app'@'%';
FLUSH PRIVILEGES;

SHOW GRANTS FOR 'gymaccess_app'@'%';
