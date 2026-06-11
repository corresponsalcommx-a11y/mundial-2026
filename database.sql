-- ============================================
-- BASE DE DATOS: Mundial 2026 - Fixture Real
-- ============================================

CREATE DATABASE IF NOT EXISTS mundial2026 CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE mundial2026;

CREATE TABLE IF NOT EXISTS partidos (
    id INT AUTO_INCREMENT PRIMARY KEY,
    match_id VARCHAR(10) NOT NULL UNIQUE,
    fecha DATE NOT NULL,
    hora TIME NOT NULL,
    local VARCHAR(100) NOT NULL,
    visitante VARCHAR(100) NOT NULL,
    resultado VARCHAR(10) DEFAULT NULL,
    estado ENUM('proximo', 'en juego', 'final') DEFAULT 'proximo',
    url VARCHAR(500) DEFAULT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- GRUPO A
INSERT INTO partidos (fecha, hora, local, visitante, estado, url) VALUES
('2026-06-11', '13:00', 'Mexico', 'Sudafrica', 'proximo', 'https://municipiospuebla.mx/nota/deportes/mexico-vs-sudafrica'),
('2026-06-11', '16:00', 'Republica Checa', 'Corea', 'proximo', 'https://municipiospuebla.mx/nota/deportes/rep-checa-vs-corea'),
('2026-06-18', '13:00', 'Republica Checa', 'Sudafrica', 'proximo', 'https://municipiospuebla.mx/nota/deportes/rep-checa-vs-sudafrica'),
('2026-06-18', '19:00', 'Mexico', 'Corea', 'proximo', 'https://municipiospuebla.mx/nota/deportes/mexico-vs-corea'),
('2026-06-24', '19:00', 'Republica Checa', 'Mexico', 'proximo', 'https://municipiospuebla.mx/nota/deportes/rep-checa-vs-mexico'),
('2026-06-24', '19:00', 'Sudafrica', 'Corea', 'proximo', 'https://municipiospuebla.mx/nota/deportes/sudafrica-vs-corea');

-- GRUPO B
INSERT INTO partidos (fecha, hora, local, visitante, estado, url) VALUES
('2026-06-12', '13:00', 'Canada', 'Bosnia-Herzegovina', 'proximo', 'https://municipiospuebla.mx/nota/deportes/canada-vs-bosnia'),
('2026-06-13', '13:00', 'Qatar', 'Suiza', 'proximo', 'https://municipiospuebla.mx/nota/deportes/qatar-vs-suiza'),
('2026-06-18', '13:00', 'Suiza', 'Bosnia-Herzegovina', 'proximo', 'https://municipiospuebla.mx/nota/deportes/suiza-vs-bosnia'),
('2026-06-18', '16:00', 'Canada', 'Qatar', 'proximo', 'https://municipiospuebla.mx/nota/deportes/canada-vs-qatar'),
('2026-06-24', '13:00', 'Suiza', 'Canada', 'proximo', 'https://municipiospuebla.mx/nota/deportes/suiza-vs-canada'),
('2026-06-24', '13:00', 'Bosnia-Herzegovina', 'Qatar', 'proximo', 'https://municipiospuebla.mx/nota/deportes/bosnia-vs-qatar');

-- GRUPO C
INSERT INTO partidos (fecha, hora, local, visitante, estado, url) VALUES
('2026-06-13', '16:00', 'Brasil', 'Marruecos', 'proximo', 'https://municipiospuebla.mx/nota/deportes/brasil-vs-marruecos'),
('2026-06-13', '19:00', 'Haiti', 'Escocia', 'proximo', 'https://municipiospuebla.mx/nota/deportes/haiti-vs-escocia'),
('2026-06-19', '19:00', 'Brasil', 'Haiti', 'proximo', 'https://municipiospuebla.mx/nota/deportes/brasil-vs-haiti'),
('2026-06-19', '16:00', 'Escocia', 'Marruecos', 'proximo', 'https://municipiospuebla.mx/nota/deportes/escocia-vs-marruecos'),
('2026-06-24', '16:00', 'Escocia', 'Brasil', 'proximo', 'https://municipiospuebla.mx/nota/deportes/escocia-vs-brasil'),
('2026-06-24', '19:00', 'Marruecos', 'Haiti', 'proximo', 'https://municipiospuebla.mx/nota/deportes/marruecos-vs-haiti');

-- GRUPO D
INSERT INTO partidos (fecha, hora, local, visitante, estado, url) VALUES
('2026-06-12', '19:00', 'Estados Unidos', 'Paraguay', 'proximo', 'https://municipiospuebla.mx/nota/deportes/usa-vs-paraguay'),
('2026-06-13', '19:00', 'Australia', 'Turquia', 'proximo', 'https://municipiospuebla.mx/nota/deportes/australia-vs-turquia'),
('2026-06-19', '16:00', 'Turquia', 'Paraguay', 'proximo', 'https://municipiospuebla.mx/nota/deportes/turquia-vs-paraguay'),
('2026-06-19', '13:00', 'Estados Unidos', 'Australia', 'proximo', 'https://municipiospuebla.mx/nota/deportes/usa-vs-australia'),
('2026-06-25', '19:00', 'Turquia', 'Estados Unidos', 'proximo', 'https://municipiospuebla.mx/nota/deportes/turquia-vs-usa'),
('2026-06-25', '19:00', 'Paraguay', 'Australia', 'proximo', 'https://municipiospuebla.mx/nota/deportes/paraguay-vs-australia');

-- GRUPO E
INSERT INTO partidos (fecha, hora, local, visitante, estado, url) VALUES
('2026-06-14', '11:00', 'Alemania', 'Curazao', 'proximo', 'https://municipiospuebla.mx/nota/deportes/alemania-vs-curazao'),
('2026-06-14', '17:00', 'Costa de Marfil', 'Ecuador', 'proximo', 'https://municipiospuebla.mx/nota/deportes/costa-marfil-vs-ecuador'),
('2026-06-20', '14:00', 'Alemania', 'Costa de Marfil', 'proximo', 'https://municipiospuebla.mx/nota/deportes/alemania-vs-costa-marfil'),
('2026-06-20', '18:00', 'Ecuador', 'Curazao', 'proximo', 'https://municipiospuebla.mx/nota/deportes/ecuador-vs-curazao'),
('2026-06-25', '14:00', 'Ecuador', 'Alemania', 'proximo', 'https://municipiospuebla.mx/nota/deportes/ecuador-vs-alemania'),
('2026-06-25', '14:00', 'Curazao', 'Costa de Marfil', 'proximo', 'https://municipiospuebla.mx/nota/deportes/curazao-vs-costa-marfil');

-- GRUPO F
INSERT INTO partidos (fecha, hora, local, visitante, estado, url) VALUES
('2026-06-14', '14:00', 'Paises Bajos', 'Japon', 'proximo', 'https://municipiospuebla.mx/nota/deportes/paises-bajos-vs-japon'),
('2026-06-14', '20:00', 'Suecia', 'Tunez', 'proximo', 'https://municipiospuebla.mx/nota/deportes/suecia-vs-tunez'),
('2026-06-20', '14:00', 'Paises Bajos', 'Suecia', 'proximo', 'https://municipiospuebla.mx/nota/deportes/paises-bajos-vs-suecia'),
('2026-06-20', '20:00', 'Tunez', 'Japon', 'proximo', 'https://municipiospuebla.mx/nota/deportes/tunez-vs-japon'),
('2026-06-25', '17:00', 'Tunez', 'Paises Bajos', 'proximo', 'https://municipiospuebla.mx/nota/deportes/tunez-vs-paises-bajos'),
('2026-06-25', '17:00', 'Japon', 'Suecia', 'proximo', 'https://municipiospuebla.mx/nota/deportes/japon-vs-suecia');

-- GRUPO G
INSERT INTO partidos (fecha, hora, local, visitante, estado, url) VALUES
('2026-06-15', '13:00', 'Belgica', 'Egipto', 'proximo', 'https://municipiospuebla.mx/nota/deportes/belgica-vs-egipto'),
('2026-06-15', '19:00', 'Iran', 'Nueva Zelanda', 'proximo', 'https://municipiospuebla.mx/nota/deportes/iran-vs-nueva-zelanda'),
('2026-06-21', '13:00', 'Belgica', 'Iran', 'proximo', 'https://municipiospuebla.mx/nota/deportes/belgica-vs-iran'),
('2026-06-21', '19:00', 'Nueva Zelanda', 'Egipto', 'proximo', 'https://municipiospuebla.mx/nota/deportes/nueva-zelanda-vs-egipto'),
('2026-06-26', '21:00', 'Nueva Zelanda', 'Belgica', 'proximo', 'https://municipiospuebla.mx/nota/deportes/nueva-zelanda-vs-belgica'),
('2026-06-26', '21:00', 'Egipto', 'Iran', 'proximo', 'https://municipiospuebla.mx/nota/deportes/egipto-vs-iran');

-- GRUPO H
INSERT INTO partidos (fecha, hora, local, visitante, estado, url) VALUES
('2026-06-15', '10:00', 'Espana', 'Cabo Verde', 'proximo', 'https://municipiospuebla.mx/nota/deportes/espana-vs-cabo-verde'),
('2026-06-15', '16:00', 'Arabia Saudita', 'Uruguay', 'proximo', 'https://municipiospuebla.mx/nota/deportes/arabia-vs-uruguay'),
('2026-06-21', '10:00', 'Espana', 'Arabia Saudita', 'proximo', 'https://municipiospuebla.mx/nota/deportes/espana-vs-arabia'),
('2026-06-21', '16:00', 'Uruguay', 'Cabo Verde', 'proximo', 'https://municipiospuebla.mx/nota/deportes/uruguay-vs-cabo-verde'),
('2026-06-26', '18:00', 'Uruguay', 'Espana', 'proximo', 'https://municipiospuebla.mx/nota/deportes/uruguay-vs-espana'),
('2026-06-26', '18:00', 'Cabo Verde', 'Arabia Saudita', 'proximo', 'https://municipiospuebla.mx/nota/deportes/cabo-verde-vs-arabia');

-- GRUPO I
INSERT INTO partidos (fecha, hora, local, visitante, estado, url) VALUES
('2026-06-16', '13:00', 'Francia', 'Senegal', 'proximo', 'https://municipiospuebla.mx/nota/deportes/francia-vs-senegal'),
('2026-06-16', '16:00', 'Irak', 'Noruega', 'proximo', 'https://municipiospuebla.mx/nota/deportes/irak-vs-noruega'),
('2026-06-22', '16:00', 'Francia', 'Irak', 'proximo', 'https://municipiospuebla.mx/nota/deportes/francia-vs-irak'),
('2026-06-22', '18:00', 'Noruega', 'Senegal', 'proximo', 'https://municipiospuebla.mx/nota/deportes/noruega-vs-senegal'),
('2026-06-26', '13:00', 'Noruega', 'Francia', 'proximo', 'https://municipiospuebla.mx/nota/deportes/noruega-vs-francia'),
('2026-06-26', '13:00', 'Senegal', 'Irak', 'proximo', 'https://municipiospuebla.mx/nota/deportes/senegal-vs-irak');

-- GRUPO J
INSERT INTO partidos (fecha, hora, local, visitante, estado, url) VALUES
('2026-06-16', '19:00', 'Argentina', 'Argelia', 'proximo', 'https://municipiospuebla.mx/nota/deportes/argentina-vs-argelia'),
('2026-06-16', '20:00', 'Austria', 'Jordania', 'proximo', 'https://municipiospuebla.mx/nota/deportes/austria-vs-jordania'),
('2026-06-22', '11:00', 'Argentina', 'Austria', 'proximo', 'https://municipiospuebla.mx/nota/deportes/argentina-vs-austria'),
('2026-06-22', '21:00', 'Jordania', 'Argelia', 'proximo', 'https://municipiospuebla.mx/nota/deportes/jordania-vs-argelia'),
('2026-06-27', '19:00', 'Jordania', 'Argentina', 'proximo', 'https://municipiospuebla.mx/nota/deportes/jordania-vs-argentina'),
('2026-06-27', '19:00', 'Argelia', 'Austria', 'proximo', 'https://municipiospuebla.mx/nota/deportes/argelia-vs-austria');

-- GRUPO K
INSERT INTO partidos (fecha, hora, local, visitante, estado, url) VALUES
('2026-06-17', '11:00', 'Portugal', 'Republica Democratica del Congo', 'proximo', 'https://municipiospuebla.mx/nota/deportes/portugal-vs-rd-congo'),
('2026-06-17', '20:00', 'Uzbekistan', 'Colombia', 'proximo', 'https://municipiospuebla.mx/nota/deportes/uzbekistan-vs-colombia'),
('2026-06-23', '11:00', 'Portugal', 'Uzbekistan', 'proximo', 'https://municipiospuebla.mx/nota/deportes/portugal-vs-uzbekistan'),
('2026-06-23', '20:00', 'Colombia', 'Republica Democratica del Congo', 'proximo', 'https://municipiospuebla.mx/nota/deportes/colombia-vs-rd-congo'),
('2026-06-27', '17:30', 'Colombia', 'Portugal', 'proximo', 'https://municipiospuebla.mx/nota/deportes/colombia-vs-portugal'),
('2026-06-27', '17:30', 'Republica Democratica del Congo', 'Uzbekistan', 'proximo', 'https://municipiospuebla.mx/nota/deportes/rd-congo-vs-uzbekistan');

-- GRUPO L
INSERT INTO partidos (fecha, hora, local, visitante, estado, url) VALUES
('2026-06-17', '14:00', 'Inglaterra', 'Croacia', 'proximo', 'https://municipiospuebla.mx/nota/deportes/inglaterra-vs-croacia'),
('2026-06-17', '17:00', 'Ghana', 'Panama', 'proximo', 'https://municipiospuebla.mx/nota/deportes/ghana-vs-panama'),
('2026-06-23', '14:00', 'Inglaterra', 'Ghana', 'proximo', 'https://municipiospuebla.mx/nota/deportes/inglaterra-vs-ghana'),
('2026-06-23', '17:00', 'Panama', 'Croacia', 'proximo', 'https://municipiospuebla.mx/nota/deportes/panama-vs-croacia'),
('2026-06-27', '15:00', 'Panama', 'Inglaterra', 'proximo', 'https://municipiospuebla.mx/nota/deportes/panama-vs-inglaterra'),
('2026-06-27', '15:00', 'Croacia', 'Ghana', 'proximo', 'https://municipiospuebla.mx/nota/deportes/croacia-vs-ghana');

-- OCTAVOS DE FINAL
INSERT INTO partidos (fecha, hora, local, visitante, estado, url) VALUES
('2026-06-28', '12:00', 'Octavo de Final A1', 'Octavo de Final B2', 'proximo', 'https://municipiospuebla.mx/nota/deportes/octavos-1'),
('2026-06-28', '15:00', 'Octavo de Final C1', 'Octavo de Final D2', 'proximo', 'https://municipiospuebla.mx/nota/deportes/octavos-2'),
('2026-06-28', '18:00', 'Octavo de Final E1', 'Octavo de Final F2', 'proximo', 'https://municipiospuebla.mx/nota/deportes/octavos-3'),
('2026-06-28', '21:00', 'Octavo de Final G1', 'Octavo de Final H2', 'proximo', 'https://municipiospuebla.mx/nota/deportes/octavos-4'),
('2026-06-29', '12:00', 'Octavo de Final I1', 'Octavo de Final J2', 'proximo', 'https://municipiospuebla.mx/nota/deportes/octavos-5'),
('2026-06-29', '15:00', 'Octavo de Final K1', 'Octavo de Final L2', 'proximo', 'https://municipiospuebla.mx/nota/deportes/octavos-6'),
('2026-06-29', '18:00', 'Octavo de Final B1', 'Octavo de Final A2', 'proximo', 'https://municipiospuebla.mx/nota/deportes/octavos-7'),
('2026-06-29', '21:00', 'Octavo de Final D1', 'Octavo de Final C2', 'proximo', 'https://municipiospuebla.mx/nota/deportes/octavos-8');

-- CUARTOS DE FINAL
INSERT INTO partidos (fecha, hora, local, visitante, estado, url) VALUES
('2026-07-03', '12:00', 'Cuartos de Final 1', 'Cuartos de Final 2', 'proximo', 'https://municipiospuebla.mx/nota/deportes/cuartos-1'),
('2026-07-03', '15:00', 'Cuartos de Final 3', 'Cuartos de Final 4', 'proximo', 'https://municipiospuebla.mx/nota/deportes/cuartos-2'),
('2026-07-04', '12:00', 'Cuartos de Final 5', 'Cuartos de Final 6', 'proximo', 'https://municipiospuebla.mx/nota/deportes/cuartos-3'),
('2026-07-04', '15:00', 'Cuartos de Final 7', 'Cuartos de Final 8', 'proximo', 'https://municipiospuebla.mx/nota/deportes/cuartos-4');

-- SEMIFINALES
INSERT INTO partidos (fecha, hora, local, visitante, estado, url) VALUES
('2026-07-08', '15:00', 'Semifinal 1', 'Semifinal 2', 'proximo', 'https://municipiospuebla.mx/nota/deportes/semifinal-1'),
('2026-07-08', '18:00', 'Semifinal 3', 'Semifinal 4', 'proximo', 'https://municipiospuebla.mx/nota/deportes/semifinal-2');

-- TERCER LUGAR Y FINAL
INSERT INTO partidos (fecha, hora, local, visitante, estado, url) VALUES
('2026-07-12', '14:00', 'Tercer Lugar', 'Tercer Lugar', 'proximo', 'https://municipiospuebla.mx/nota/deportes/tercer-lugar'),
('2026-07-13', '12:00', 'FINAL', 'FINAL', 'proximo', 'https://municipiospuebla.mx/nota/deportes/final-mundial-2026');
