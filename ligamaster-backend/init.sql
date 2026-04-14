-- Script para crear tablas en PostgreSQL
-- Ejecutar en pgAdmin o psql

-- Crear tabla de usuarios
CREATE TABLE IF NOT EXISTS usuarios (
  id SERIAL PRIMARY KEY,
  email VARCHAR(255) UNIQUE NOT NULL,
  username VARCHAR(100) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  rol VARCHAR(50) DEFAULT 'user',
  tenant_id INTEGER,
  creado_en TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  actualizado_en TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Crear tabla de tenants (ligas)
CREATE TABLE IF NOT EXISTS tenants (
  id SERIAL PRIMARY KEY,
  nombre_liga VARCHAR(255) NOT NULL,
  slug VARCHAR(255) UNIQUE,
  plan VARCHAR(50),
  estatus_pago BOOLEAN DEFAULT true,
  creado_en TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Crear tabla de equipos
CREATE TABLE IF NOT EXISTS equipos (
  id SERIAL PRIMARY KEY,
  nombre VARCHAR(255) NOT NULL,
  tenant_id INTEGER REFERENCES tenants(id),
  creado_en TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Crear tabla de jugadores
CREATE TABLE IF NOT EXISTS jugadores (
  id SERIAL PRIMARY KEY,
  nombre VARCHAR(255) NOT NULL,
  numero_camiseta INTEGER,
  posicion VARCHAR(50),
  equipo_id INTEGER REFERENCES equipos(id),
  creado_en TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Insertar usuario de prueba
INSERT INTO usuarios (email, username, password, rol) 
VALUES ('admin@test.com', 'admin', 'Admin123!', 'admin')
ON CONFLICT (email) DO NOTHING;

-- Insertar una liga de prueba
INSERT INTO tenants (nombre_liga, slug, plan) 
VALUES ('Liga MX Profesional', 'liga-mx', 'premium')
ON CONFLICT (slug) DO NOTHING;
