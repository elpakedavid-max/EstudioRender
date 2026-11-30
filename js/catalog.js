// Biblioteca de piezas (medidas en cm). "cat" agrupa en el selector.
export const ROOM_TYPES = {
  bano: 'Baño',
  dormitorio: 'Dormitorio',
  cocina: 'Cocina',
  loft: 'Apartamento / loft',
  salon: 'Salón',
  otro: 'Otro',
};

export const CATALOG = [
  // Baño
  { type: 'inodoro', label: 'Inodoro', w: 38, d: 65, cat: 'Baño', rooms: ['bano', 'loft'] },
  { type: 'lavabo', label: 'Lavabo', w: 60, d: 45, cat: 'Baño', rooms: ['bano', 'loft'] },
  { type: 'lavabo2', label: 'Lavabo doble', w: 120, d: 45, cat: 'Baño', rooms: ['bano'] },
  { type: 'ducha', label: 'Plato de ducha', w: 120, d: 80, cat: 'Baño', rooms: ['bano', 'loft'] },
  { type: 'banera', label: 'Bañera', w: 170, d: 75, cat: 'Baño', rooms: ['bano'] },
  { type: 'bide', label: 'Bidé', w: 38, d: 55, cat: 'Baño', rooms: ['bano'] },
  // Dormitorio
  { type: 'cama150', label: 'Cama 150', w: 160, d: 210, cat: 'Dormitorio', rooms: ['dormitorio', 'loft'] },
  { type: 'cama90', label: 'Cama 90', w: 100, d: 200, cat: 'Dormitorio', rooms: ['dormitorio'] },
  { type: 'mesilla', label: 'Mesilla', w: 45, d: 40, cat: 'Dormitorio', rooms: ['dormitorio', 'loft'] },
  { type: 'armario', label: 'Armario', w: 180, d: 60, cat: 'Dormitorio', rooms: ['dormitorio', 'loft'] },
  // Cocina
  { type: 'modulo', label: 'Módulo bajo 60', w: 60, d: 60, cat: 'Cocina', rooms: ['cocina', 'loft'] },
  { type: 'fregadero', label: 'Fregadero', w: 80, d: 60, cat: 'Cocina', rooms: ['cocina', 'loft'] },
  { type: 'placa', label: 'Placa', w: 60, d: 60, cat: 'Cocina', rooms: ['cocina', 'loft'] },
  { type: 'nevera', label: 'Nevera', w: 60, d: 65, cat: 'Cocina', rooms: ['cocina', 'loft'] },
  { type: 'lavadora', label: 'Lavadora', w: 60, d: 60, cat: 'Cocina', rooms: ['cocina', 'loft', 'bano'] },
  { type: 'isla', label: 'Isla', w: 180, d: 90, cat: 'Cocina', rooms: ['cocina', 'loft'] },
  { type: 'encimera', label: 'Encimera', w: 240, d: 60, cat: 'Cocina', rooms: ['cocina', 'loft'] },
  // Salón
  { type: 'sofa', label: 'Sofá', w: 210, d: 90, cat: 'Salón', rooms: ['salon', 'loft'] },
  { type: 'mesacentro', label: 'Mesa de centro', w: 100, d: 55, cat: 'Salón', rooms: ['salon', 'loft'] },
  { type: 'alfombra', label: 'Alfombra', w: 200, d: 140, cat: 'Salón', rooms: ['salon', 'loft', 'dormitorio'] },
  { type: 'muebletv', label: 'Mueble TV', w: 180, d: 40, cat: 'Salón', rooms: ['salon', 'loft'] },
  { type: 'comedor', label: 'Mesa comedor', w: 140, d: 80, cat: 'Salón', rooms: ['salon', 'loft', 'cocina'] },
  { type: 'escritorio', label: 'Escritorio', w: 110, d: 55, cat: 'Salón', rooms: ['salon', 'loft', 'dormitorio'] },
  { type: 'silla', label: 'Silla', w: 45, d: 45, cat: 'Salón', rooms: ['salon', 'loft', 'cocina', 'dormitorio'] },
  // Más baño
  { type: 'muebleLavabo', label: 'Mueble de lavabo', w: 80, d: 46, cat: 'Baño', rooms: ['bano', 'loft'] },
  { type: 'ducha140', label: 'Ducha 140×80', w: 140, d: 80, cat: 'Baño', rooms: ['bano', 'loft'] },
  { type: 'mampara', label: 'Mampara fija', w: 90, d: 4, cat: 'Baño', rooms: ['bano', 'loft'] },
  { type: 'banera_exenta', label: 'Bañera exenta', w: 170, d: 80, cat: 'Baño', rooms: ['bano'] },
  { type: 'toallero', label: 'Toallero / radiador', w: 50, d: 10, cat: 'Baño', rooms: ['bano', 'loft'] },
  { type: 'columnaBano', label: 'Columna de baño', w: 35, d: 30, cat: 'Baño', rooms: ['bano'] },
  // Más dormitorio
  { type: 'cama135', label: 'Cama 135', w: 145, d: 200, cat: 'Dormitorio', rooms: ['dormitorio', 'loft'] },
  { type: 'cama180', label: 'Cama 180', w: 190, d: 210, cat: 'Dormitorio', rooms: ['dormitorio', 'loft'] },
  { type: 'litera', label: 'Litera', w: 100, d: 200, cat: 'Dormitorio', rooms: ['dormitorio'] },
  { type: 'cuna', label: 'Cuna', w: 66, d: 126, cat: 'Dormitorio', rooms: ['dormitorio'] },
  { type: 'comoda', label: 'Cómoda', w: 120, d: 48, cat: 'Dormitorio', rooms: ['dormitorio', 'loft'] },
  { type: 'tocador', label: 'Tocador', w: 100, d: 45, cat: 'Dormitorio', rooms: ['dormitorio'] },
  { type: 'vestidor', label: 'Vestidor (módulo)', w: 100, d: 60, cat: 'Dormitorio', rooms: ['dormitorio', 'loft'] },
  // Más cocina
  { type: 'lavavajillas', label: 'Lavavajillas', w: 60, d: 60, cat: 'Cocina', rooms: ['cocina', 'loft'] },
  { type: 'horno', label: 'Columna horno', w: 60, d: 60, cat: 'Cocina', rooms: ['cocina', 'loft'] },
  { type: 'neveraAmericana', label: 'Nevera americana', w: 91, d: 72, cat: 'Cocina', rooms: ['cocina'] },
  { type: 'campana', label: 'Campana', w: 90, d: 50, cat: 'Cocina', rooms: ['cocina', 'loft'] },
  { type: 'taburete', label: 'Taburete', w: 40, d: 40, cat: 'Cocina', rooms: ['cocina', 'loft'] },
  { type: 'despensa', label: 'Despensa', w: 60, d: 60, cat: 'Cocina', rooms: ['cocina'] },
  // Más salón y comedor
  { type: 'chaise', label: 'Sofá chaise longue', w: 270, d: 160, cat: 'Salón', rooms: ['salon', 'loft'] },
  { type: 'sofa2', label: 'Sofá 2 plazas', w: 160, d: 88, cat: 'Salón', rooms: ['salon', 'loft', 'dormitorio'] },
  { type: 'sillon', label: 'Sillón / butaca', w: 80, d: 80, cat: 'Salón', rooms: ['salon', 'loft', 'dormitorio'] },
  { type: 'mesaRedonda', label: 'Mesa redonda', w: 110, d: 110, cat: 'Salón', rooms: ['salon', 'loft', 'cocina'] },
  { type: 'mesa6', label: 'Mesa 6 personas', w: 180, d: 90, cat: 'Salón', rooms: ['salon', 'loft'] },
  { type: 'estanteria', label: 'Estantería', w: 120, d: 35, cat: 'Salón', rooms: ['salon', 'loft', 'dormitorio'] },
  { type: 'aparador', label: 'Aparador', w: 160, d: 45, cat: 'Salón', rooms: ['salon', 'loft'] },
  { type: 'lampara', label: 'Lámpara de pie', w: 40, d: 40, cat: 'Salón', rooms: ['salon', 'loft', 'dormitorio'] },
  { type: 'planta', label: 'Planta', w: 50, d: 50, cat: 'Salón', rooms: ['salon', 'loft', 'dormitorio', 'bano', 'cocina'] },
  { type: 'chimenea', label: 'Chimenea', w: 120, d: 40, cat: 'Salón', rooms: ['salon', 'loft'] },
  { type: 'piano', label: 'Piano', w: 150, d: 60, cat: 'Salón', rooms: ['salon'] },
  // Exterior
  { type: 'tumbona', label: 'Tumbona', w: 70, d: 190, cat: 'Exterior', rooms: ['otro', 'salon'] },
  { type: 'mesaJardin', label: 'Mesa de jardín', w: 160, d: 90, cat: 'Exterior', rooms: ['otro'] },
  { type: 'piscina', label: 'Piscina', w: 800, d: 400, cat: 'Exterior', rooms: ['otro'] },
  // Estructura
  { type: 'escalera', label: 'Escalera', w: 90, d: 220, cat: 'Estructura', rooms: ['loft', 'otro'] },
  { type: 'escalerademano', label: 'Escalera de mano', w: 50, d: 20, cat: 'Estructura', rooms: ['loft'] },
  { type: 'altillo', label: 'Altillo', w: 500, d: 240, cat: 'Estructura', rooms: ['loft'] },
  { type: 'escalones', label: 'Escalones', w: 100, d: 140, cat: 'Estructura', rooms: ['loft', 'otro'] },
  { type: 'pilar', label: 'Pilar', w: 30, d: 30, cat: 'Estructura', rooms: ['loft', 'otro', 'salon'] },
  { type: 'zona', label: 'Zona / estancia', w: 200, d: 200, cat: 'Estructura', rooms: ['loft', 'otro', 'salon', 'cocina', 'bano', 'dormitorio'] },
  // ---- Ampliación del catálogo ----
  // Electrónica (wall: va colgado en la pared)
  { type: 'tv43', label: 'TV 43"', w: 97, d: 8, cat: 'Electrónica', wall: true, rooms: ['salon', 'loft', 'dormitorio', 'cocina'] },
  { type: 'tv55', label: 'TV 55"', w: 123, d: 8, cat: 'Electrónica', wall: true, rooms: ['salon', 'loft', 'dormitorio'] },
  { type: 'tv65', label: 'TV 65"', w: 145, d: 8, cat: 'Electrónica', wall: true, rooms: ['salon', 'loft'] },
  { type: 'tv75', label: 'TV 75"', w: 168, d: 8, cat: 'Electrónica', wall: true, rooms: ['salon', 'loft'] },
  { type: 'tv85', label: 'TV 85"', w: 190, d: 8, cat: 'Electrónica', wall: true, rooms: ['salon'] },
  { type: 'tvPie', label: 'TV con soporte de pie', w: 125, d: 45, cat: 'Electrónica', rooms: ['salon', 'loft', 'dormitorio'] },
  { type: 'barraSonido', label: 'Barra de sonido', w: 90, d: 10, cat: 'Electrónica', rooms: ['salon', 'loft'] },
  { type: 'altavoz', label: 'Altavoz de pie', w: 25, d: 30, cat: 'Electrónica', rooms: ['salon', 'loft'] },
  { type: 'subwoofer', label: 'Subwoofer', w: 35, d: 35, cat: 'Electrónica', rooms: ['salon', 'loft'] },
  { type: 'proyector', label: 'Proyector (techo)', w: 35, d: 30, cat: 'Electrónica', rooms: ['salon', 'loft', 'otro'] },
  { type: 'pantallaProy', label: 'Pantalla de proyección', w: 240, d: 8, cat: 'Electrónica', wall: true, rooms: ['salon', 'loft', 'otro'] },
  { type: 'monitor', label: 'Ordenador / monitor', w: 60, d: 25, cat: 'Electrónica', rooms: ['salon', 'loft', 'dormitorio', 'otro'] },
  { type: 'portatil', label: 'Portátil', w: 35, d: 25, cat: 'Electrónica', rooms: ['salon', 'loft', 'dormitorio'] },
  { type: 'consola', label: 'Videoconsola', w: 30, d: 20, cat: 'Electrónica', rooms: ['salon', 'loft', 'dormitorio'] },
  { type: 'impresora', label: 'Impresora', w: 45, d: 40, cat: 'Electrónica', rooms: ['otro', 'salon'] },
  { type: 'aireAcond', label: 'Aire acondicionado (split)', w: 85, d: 25, cat: 'Electrónica', wall: true, rooms: ['salon', 'loft', 'dormitorio', 'otro'] },
  { type: 'ventilador', label: 'Ventilador de techo', w: 120, d: 120, cat: 'Electrónica', rooms: ['salon', 'loft', 'dormitorio'] },
  // Decoración
  { type: 'cuadro', label: 'Cuadro', w: 60, d: 4, cat: 'Decoración', wall: true, rooms: ['salon', 'loft', 'dormitorio', 'cocina', 'bano', 'otro'] },
  { type: 'cuadroGrande', label: 'Cuadro grande', w: 120, d: 4, cat: 'Decoración', wall: true, rooms: ['salon', 'loft', 'dormitorio', 'otro'] },
  { type: 'triptico', label: 'Tríptico (3 cuadros)', w: 180, d: 4, cat: 'Decoración', wall: true, rooms: ['salon', 'loft', 'dormitorio'] },
  { type: 'lamina', label: 'Composición de láminas', w: 150, d: 4, cat: 'Decoración', wall: true, rooms: ['salon', 'loft', 'dormitorio', 'otro'] },
  { type: 'espejo', label: 'Espejo de pared', w: 80, d: 4, cat: 'Decoración', wall: true, rooms: ['salon', 'loft', 'dormitorio', 'bano', 'otro'] },
  { type: 'espejoRedondo', label: 'Espejo redondo', w: 70, d: 4, cat: 'Decoración', wall: true, rooms: ['salon', 'loft', 'dormitorio', 'bano'] },
  { type: 'espejoPie', label: 'Espejo de pie', w: 60, d: 35, cat: 'Decoración', rooms: ['dormitorio', 'loft'] },
  { type: 'reloj', label: 'Reloj de pared', w: 60, d: 5, cat: 'Decoración', wall: true, rooms: ['salon', 'loft', 'cocina', 'otro'] },
  { type: 'baldaFlotante', label: 'Balda flotante', w: 90, d: 22, cat: 'Decoración', wall: true, rooms: ['salon', 'loft', 'dormitorio', 'cocina', 'bano'] },
  { type: 'cortina', label: 'Cortina', w: 200, d: 10, cat: 'Decoración', wall: true, rooms: ['salon', 'loft', 'dormitorio'] },
  { type: 'estor', label: 'Estor', w: 120, d: 6, cat: 'Decoración', wall: true, rooms: ['salon', 'loft', 'dormitorio', 'cocina', 'bano'] },
  { type: 'jarron', label: 'Jarrón / escultura', w: 30, d: 30, cat: 'Decoración', rooms: ['salon', 'loft', 'dormitorio'] },
  { type: 'puff', label: 'Puf', w: 50, d: 50, cat: 'Decoración', rooms: ['salon', 'loft', 'dormitorio'] },
  { type: 'baul', label: 'Baúl', w: 90, d: 45, cat: 'Decoración', rooms: ['salon', 'loft', 'dormitorio'] },
  { type: 'perchero', label: 'Perchero', w: 45, d: 45, cat: 'Decoración', rooms: ['loft', 'dormitorio', 'otro'] },
  { type: 'recibidor', label: 'Mueble recibidor', w: 100, d: 35, cat: 'Decoración', rooms: ['loft', 'salon', 'otro'] },
  { type: 'zapatero', label: 'Zapatero', w: 80, d: 30, cat: 'Decoración', rooms: ['loft', 'dormitorio', 'otro'] },
  { type: 'biombo', label: 'Biombo', w: 150, d: 5, cat: 'Decoración', rooms: ['salon', 'loft', 'dormitorio'] },
  { type: 'alfombraRedonda', label: 'Alfombra redonda', w: 160, d: 160, cat: 'Decoración', rooms: ['salon', 'loft', 'dormitorio'] },
  { type: 'alfombraGrande', label: 'Alfombra grande', w: 300, d: 200, cat: 'Decoración', rooms: ['salon', 'loft', 'dormitorio'] },
  { type: 'chimeneaBio', label: 'Chimenea de bioetanol', w: 100, d: 30, cat: 'Decoración', wall: true, rooms: ['salon', 'loft', 'dormitorio'] },
  // Plantas
  { type: 'plantaGrande', label: 'Planta grande (olivo, ficus)', w: 70, d: 70, cat: 'Plantas', rooms: ['salon', 'loft', 'dormitorio', 'otro'] },
  { type: 'plantaPequena', label: 'Planta pequeña', w: 30, d: 30, cat: 'Plantas', rooms: ['salon', 'loft', 'dormitorio', 'cocina', 'bano'] },
  { type: 'plantaColgante', label: 'Planta colgante', w: 40, d: 40, cat: 'Plantas', rooms: ['salon', 'loft', 'dormitorio', 'cocina'] },
  { type: 'jardinVertical', label: 'Jardín vertical', w: 150, d: 15, cat: 'Plantas', wall: true, rooms: ['salon', 'loft', 'otro'] },
  { type: 'jardinera', label: 'Jardinera', w: 100, d: 40, cat: 'Plantas', rooms: ['otro', 'salon'] },
  // Iluminación
  { type: 'lamparaTecho', label: 'Lámpara de techo', w: 60, d: 60, cat: 'Iluminación', rooms: ['salon', 'loft', 'dormitorio', 'cocina', 'bano', 'otro'] },
  { type: 'colgante', label: 'Lámpara colgante', w: 40, d: 40, cat: 'Iluminación', rooms: ['salon', 'loft', 'dormitorio', 'cocina'] },
  { type: 'colgantes3', label: 'Tres colgantes en línea', w: 150, d: 30, cat: 'Iluminación', rooms: ['cocina', 'loft', 'salon'] },
  { type: 'arana', label: 'Lámpara de araña', w: 80, d: 80, cat: 'Iluminación', rooms: ['salon', 'dormitorio'] },
  { type: 'aplique', label: 'Aplique de pared', w: 20, d: 12, cat: 'Iluminación', wall: true, rooms: ['salon', 'loft', 'dormitorio', 'bano', 'otro'] },
  { type: 'lamparaMesa', label: 'Lámpara de mesa', w: 30, d: 30, cat: 'Iluminación', rooms: ['salon', 'loft', 'dormitorio'] },
  { type: 'lamparaArco', label: 'Lámpara de arco', w: 150, d: 40, cat: 'Iluminación', rooms: ['salon', 'loft'] },
  { type: 'carrilFocos', label: 'Carril de focos', w: 200, d: 8, cat: 'Iluminación', rooms: ['salon', 'loft', 'cocina', 'otro'] },
  { type: 'tiraLed', label: 'Tira LED', w: 200, d: 4, cat: 'Iluminación', rooms: ['salon', 'loft', 'dormitorio', 'cocina', 'bano'] },
  { type: 'downlight', label: 'Foco empotrado', w: 12, d: 12, cat: 'Iluminación', rooms: ['salon', 'loft', 'dormitorio', 'cocina', 'bano', 'otro'] },
  // Oficina y estudio
  { type: 'sillaOficina', label: 'Silla de oficina', w: 60, d: 60, cat: 'Oficina', rooms: ['salon', 'loft', 'dormitorio', 'otro'] },
  { type: 'mesaL', label: 'Mesa en L', w: 160, d: 140, cat: 'Oficina', rooms: ['salon', 'loft', 'otro'] },
  { type: 'mesaElevable', label: 'Mesa elevable', w: 140, d: 70, cat: 'Oficina', rooms: ['salon', 'loft', 'dormitorio', 'otro'] },
  { type: 'archivador', label: 'Archivador / cajonera', w: 40, d: 50, cat: 'Oficina', rooms: ['otro', 'salon', 'loft'] },
  { type: 'librero', label: 'Librería alta', w: 80, d: 30, cat: 'Oficina', rooms: ['salon', 'loft', 'dormitorio', 'otro'] },
  { type: 'mesaReuniones', label: 'Mesa de reuniones', w: 240, d: 110, cat: 'Oficina', rooms: ['otro'] },
  // Infantil
  { type: 'camaInfantil', label: 'Cama infantil', w: 80, d: 170, cat: 'Infantil', rooms: ['dormitorio'] },
  { type: 'cambiador', label: 'Cambiador', w: 80, d: 50, cat: 'Infantil', rooms: ['dormitorio'] },
  { type: 'mesaJuegos', label: 'Mesa de juegos', w: 80, d: 60, cat: 'Infantil', rooms: ['dormitorio', 'salon'] },
  { type: 'jugueteros', label: 'Juguetero', w: 80, d: 35, cat: 'Infantil', rooms: ['dormitorio', 'salon'] },
  { type: 'tipi', label: 'Tipi / casita', w: 120, d: 120, cat: 'Infantil', rooms: ['dormitorio'] },
  // Música y ocio
  { type: 'guitarra', label: 'Guitarra (en pared)', w: 40, d: 10, cat: 'Música y ocio', wall: true, rooms: ['salon', 'loft', 'dormitorio'] },
  { type: 'pianoCola', label: 'Piano de cola', w: 150, d: 190, cat: 'Música y ocio', rooms: ['salon'] },
  { type: 'bateria', label: 'Batería', w: 160, d: 140, cat: 'Música y ocio', rooms: ['salon', 'otro'] },
  { type: 'atril', label: 'Atril', w: 45, d: 40, cat: 'Música y ocio', rooms: ['salon', 'loft'] },
  { type: 'billar', label: 'Mesa de billar', w: 250, d: 140, cat: 'Música y ocio', rooms: ['salon', 'otro'] },
  { type: 'futbolin', label: 'Futbolín', w: 140, d: 75, cat: 'Música y ocio', rooms: ['salon', 'otro'] },
  { type: 'dardos', label: 'Diana de dardos', w: 45, d: 5, cat: 'Música y ocio', wall: true, rooms: ['salon', 'otro'] },
  { type: 'barBodega', label: 'Barra de bar', w: 180, d: 55, cat: 'Música y ocio', rooms: ['salon', 'loft', 'otro'] },
  { type: 'vinoteca', label: 'Vinoteca', w: 60, d: 60, cat: 'Música y ocio', rooms: ['cocina', 'salon', 'loft'] },
  // Deporte
  { type: 'cinta', label: 'Cinta de correr', w: 80, d: 180, cat: 'Deporte', rooms: ['otro', 'salon', 'loft'] },
  { type: 'bici', label: 'Bicicleta estática', w: 55, d: 120, cat: 'Deporte', rooms: ['otro', 'salon', 'loft', 'dormitorio'] },
  { type: 'bancoPesas', label: 'Banco de pesas', w: 60, d: 130, cat: 'Deporte', rooms: ['otro'] },
  { type: 'esterilla', label: 'Esterilla de yoga', w: 60, d: 180, cat: 'Deporte', rooms: ['otro', 'salon', 'dormitorio', 'loft'] },
  { type: 'espalderas', label: 'Espaldera', w: 90, d: 15, cat: 'Deporte', wall: true, rooms: ['otro'] },
  // Instalaciones
  { type: 'radiador', label: 'Radiador', w: 80, d: 10, cat: 'Instalaciones', wall: true, rooms: ['salon', 'loft', 'dormitorio', 'cocina', 'bano', 'otro'] },
  { type: 'termo', label: 'Termo eléctrico', w: 50, d: 50, cat: 'Instalaciones', wall: true, rooms: ['cocina', 'bano', 'loft', 'otro'] },
  { type: 'caldera', label: 'Caldera', w: 45, d: 35, cat: 'Instalaciones', wall: true, rooms: ['cocina', 'loft', 'otro'] },
  { type: 'secadora', label: 'Secadora', w: 60, d: 60, cat: 'Instalaciones', rooms: ['cocina', 'bano', 'loft', 'otro'] },
  { type: 'lavaderoPila', label: 'Pila de lavadero', w: 60, d: 50, cat: 'Instalaciones', rooms: ['otro', 'cocina'] },
  { type: 'tendedero', label: 'Tendedero', w: 120, d: 55, cat: 'Instalaciones', rooms: ['otro'] },
  { type: 'cuadroElectrico', label: 'Cuadro eléctrico', w: 40, d: 10, cat: 'Instalaciones', wall: true, rooms: ['loft', 'otro', 'salon', 'cocina'] },
  // Más cocina y baño
  { type: 'microondas', label: 'Microondas', w: 50, d: 40, cat: 'Cocina', rooms: ['cocina', 'loft'] },
  { type: 'cafetera', label: 'Cafetera', w: 30, d: 35, cat: 'Cocina', rooms: ['cocina', 'loft'] },
  { type: 'altoCocina', label: 'Mueble alto 60', w: 60, d: 35, cat: 'Cocina', wall: true, rooms: ['cocina', 'loft'] },
  { type: 'peninsula', label: 'Península', w: 150, d: 90, cat: 'Cocina', rooms: ['cocina', 'loft'] },
  { type: 'cuboBasura', label: 'Cubo de reciclaje', w: 40, d: 35, cat: 'Cocina', rooms: ['cocina', 'loft'] },
  { type: 'espejoBano', label: 'Espejo de baño con luz', w: 80, d: 4, cat: 'Baño', wall: true, rooms: ['bano', 'loft'] },
  { type: 'inodoroSuspendido', label: 'Inodoro suspendido', w: 36, d: 54, cat: 'Baño', rooms: ['bano', 'loft'] },
  { type: 'lavaboSobre', label: 'Lavabo sobre encimera', w: 50, d: 38, cat: 'Baño', rooms: ['bano', 'loft'] },
  { type: 'duchaWalkin', label: 'Ducha walk-in', w: 160, d: 90, cat: 'Baño', rooms: ['bano', 'loft'] },
  { type: 'hornacina', label: 'Hornacina de ducha', w: 60, d: 10, cat: 'Baño', wall: true, rooms: ['bano', 'loft'] },
  // Más dormitorio y comedor
  { type: 'cama200', label: 'Cama 200', w: 210, d: 210, cat: 'Dormitorio', rooms: ['dormitorio'] },
  { type: 'cabecero', label: 'Cabecero', w: 170, d: 8, cat: 'Dormitorio', wall: true, rooms: ['dormitorio', 'loft'] },
  { type: 'bancoPie', label: 'Banqueta pie de cama', w: 120, d: 40, cat: 'Dormitorio', rooms: ['dormitorio', 'loft'] },
  { type: 'sinfonier', label: 'Sinfonier', w: 60, d: 45, cat: 'Dormitorio', rooms: ['dormitorio'] },
  { type: 'camaNido', label: 'Cama nido', w: 100, d: 200, cat: 'Dormitorio', rooms: ['dormitorio'] },
  { type: 'sofaCama', label: 'Sofá cama', w: 200, d: 95, cat: 'Salón', rooms: ['salon', 'loft', 'dormitorio'] },
  { type: 'rinconera', label: 'Sofá rinconera', w: 280, d: 220, cat: 'Salón', rooms: ['salon', 'loft'] },
  { type: 'mesaAuxiliar', label: 'Mesa auxiliar', w: 45, d: 45, cat: 'Salón', rooms: ['salon', 'loft', 'dormitorio'] },
  { type: 'mesaExtensible', label: 'Mesa extensible', w: 160, d: 90, cat: 'Salón', rooms: ['salon', 'loft', 'cocina'] },
  { type: 'bancoComedor', label: 'Banco de comedor', w: 140, d: 38, cat: 'Salón', rooms: ['salon', 'loft', 'cocina'] },
  { type: 'vitrina', label: 'Vitrina', w: 90, d: 40, cat: 'Salón', rooms: ['salon', 'loft'] },
  { type: 'carrito', label: 'Carrito auxiliar', w: 60, d: 40, cat: 'Salón', rooms: ['salon', 'loft', 'cocina'] },
  // Más exterior
  { type: 'sofaExterior', label: 'Sofá de exterior', w: 200, d: 85, cat: 'Exterior', rooms: ['otro'] },
  { type: 'sillaExterior', label: 'Silla de exterior', w: 55, d: 55, cat: 'Exterior', rooms: ['otro'] },
  { type: 'barbacoa', label: 'Barbacoa', w: 130, d: 60, cat: 'Exterior', rooms: ['otro'] },
  { type: 'sombrilla', label: 'Sombrilla', w: 300, d: 300, cat: 'Exterior', rooms: ['otro'] },
  { type: 'pergola', label: 'Pérgola', w: 400, d: 300, cat: 'Exterior', rooms: ['otro'] },
  { type: 'jacuzzi', label: 'Jacuzzi', w: 210, d: 210, cat: 'Exterior', rooms: ['otro'] },
  { type: 'duchaExterior', label: 'Ducha de exterior', w: 60, d: 60, cat: 'Exterior', rooms: ['otro'] },
  { type: 'hamaca', label: 'Hamaca colgante', w: 120, d: 120, cat: 'Exterior', rooms: ['otro', 'salon'] },
  { type: 'cesped', label: 'Zona de césped', w: 400, d: 300, cat: 'Exterior', rooms: ['otro'] },
  // A medida
  { type: 'personalizado', label: 'Objeto personalizado', w: 100, d: 50, cat: 'Estructura', rooms: ['loft', 'otro', 'salon', 'cocina', 'bano', 'dormitorio'] },
  { type: 'tabique', label: 'Tabique / murete', w: 200, d: 10, cat: 'Estructura', rooms: ['loft', 'otro', 'salon', 'cocina', 'bano', 'dormitorio'] },
  { type: 'arco', label: 'Arco / paso', w: 100, d: 15, cat: 'Estructura', rooms: ['loft', 'otro', 'salon'] },
  { type: 'viga', label: 'Viga vista', w: 500, d: 20, cat: 'Estructura', rooms: ['loft', 'salon', 'otro'] },
];

export const byType = (t) => CATALOG.find((c) => c.type === t);

// Colores por categoría (relleno, borde)
export const CAT_COLORS = {
  'Baño': ['#9FE1CB', '#0F6E56'],
  'Dormitorio': ['#D3D1C7', '#5F5E5A'],
  'Cocina': ['#F5C4B3', '#993C1D'],
  'Salón': ['#E6E2D6', '#5F5E5A'],
  'Estructura': ['#CECBF6', '#534AB7'],
  'Exterior': ['#C0DD97', '#3B6D11'],
  'Electrónica': ['#B5D4F4', '#185FA5'],
  'Decoración': ['#F4C0D1', '#993556'],
  'Plantas': ['#C0DD97', '#3B6D11'],
  'Iluminación': ['#FAE6A0', '#8A6A0A'],
  'Oficina': ['#D3D1C7', '#444441'],
  'Infantil': ['#FAD3B6', '#B35A1F'],
  'Música y ocio': ['#E2CFF2', '#6B3FA0'],
  'Deporte': ['#BFE3DD', '#1F6B5E'],
  'Instalaciones': ['#DADADA', '#555555'],
};
// Piezas que van colgadas en la pared (para el plano y la descripción del render)
export const isWall = (type) => !!byType(type)?.wall;

// Símbolo interior simple (SVG) para cada pieza, en coordenadas locales (0..w, 0..d)
export function symbol(type, w, d) {
  const s = (x) => Math.round(x * 10) / 10;
  switch (type) {
    case 'inodoro': return `<ellipse cx="${s(w / 2)}" cy="${s(d * 0.6)}" rx="${s(w * 0.4)}" ry="${s(d * 0.32)}" class="sym"/><rect x="${s(w * 0.1)}" y="0" width="${s(w * 0.8)}" height="${s(d * 0.2)}" class="sym"/>`;
    case 'lavabo': case 'lavabo2': case 'fregadero': {
      const n = type === 'lavabo2' ? 2 : 1;
      let o = '';
      for (let i = 0; i < n; i++) o += `<ellipse cx="${s(w * (i + 0.5) / n)}" cy="${s(d * 0.55)}" rx="${s(w * 0.3 / n)}" ry="${s(d * 0.28)}" class="sym"/>`;
      return o;
    }
    case 'ducha': return `<line x1="0" y1="0" x2="${w}" y2="${d}" class="sym"/><line x1="${w}" y1="0" x2="0" y2="${d}" class="sym"/><circle cx="${s(w / 2)}" cy="${s(d / 2)}" r="4" class="sym"/>`;
    case 'banera': return `<rect x="${s(w * 0.06)}" y="${s(d * 0.12)}" width="${s(w * 0.88)}" height="${s(d * 0.76)}" rx="${s(d * 0.3)}" class="sym"/>`;
    case 'cama150': case 'cama90': {
      const p = type === 'cama150' ? 2 : 1;
      let o = `<line x1="0" y1="${s(d * 0.22)}" x2="${w}" y2="${s(d * 0.22)}" class="sym"/>`;
      for (let i = 0; i < p; i++) o += `<rect x="${s(w * (0.08 + i * 0.5))}" y="${s(d * 0.04)}" width="${s(w * (p === 2 ? 0.36 : 0.8))}" height="${s(d * 0.13)}" rx="6" class="sym"/>`;
      return o;
    }
    case 'mesaRedonda': case 'planta': case 'lampara':
      return `<ellipse cx="${s(w / 2)}" cy="${s(d / 2)}" rx="${s(w * (type === 'mesaRedonda' ? 0.48 : 0.35))}" ry="${s(d * (type === 'mesaRedonda' ? 0.48 : 0.35))}" class="sym"/>`;
    case 'muebleLavabo': return `<ellipse cx="${s(w / 2)}" cy="${s(d * 0.55)}" rx="${s(w * 0.25)}" ry="${s(d * 0.28)}" class="sym"/>`;
    case 'ducha140': return `<line x1="0" y1="0" x2="${w}" y2="${d}" class="sym"/><line x1="${w}" y1="0" x2="0" y2="${d}" class="sym"/>`;
    case 'banera_exenta': return `<ellipse cx="${s(w / 2)}" cy="${s(d / 2)}" rx="${s(w * 0.46)}" ry="${s(d * 0.4)}" class="sym"/>`;
    case 'cama135': case 'cama180': return `<line x1="0" y1="${s(d * 0.22)}" x2="${w}" y2="${s(d * 0.22)}" class="sym"/><rect x="${s(w * 0.08)}" y="${s(d * 0.04)}" width="${s(w * 0.36)}" height="${s(d * 0.13)}" rx="6" class="sym"/><rect x="${s(w * 0.56)}" y="${s(d * 0.04)}" width="${s(w * 0.36)}" height="${s(d * 0.13)}" rx="6" class="sym"/>`;
    case 'chaise': return `<rect x="0" y="0" width="${w}" height="${s(d * 0.18)}" class="sym"/><rect x="${s(w * 0.62)}" y="0" width="${s(w * 0.38)}" height="${d}" class="sym"/>`;
    case 'sofa2': case 'sillon': return `<rect x="0" y="0" width="${w}" height="${s(d * 0.28)}" class="sym"/><rect x="0" y="0" width="${s(w * 0.14)}" height="${d}" class="sym"/><rect x="${s(w * 0.86)}" y="0" width="${s(w * 0.14)}" height="${d}" class="sym"/>`;
    case 'lavavajillas': return `<line x1="${s(w * 0.2)}" y1="${s(d * 0.85)}" x2="${s(w * 0.8)}" y2="${s(d * 0.85)}" class="sym"/>`;
    case 'tumbona': return `<rect x="0" y="0" width="${w}" height="${s(d * 0.3)}" class="sym"/>`;
    case 'placa': return [0.3, 0.7].flatMap((x) => [0.3, 0.7].map((y) => `<circle cx="${s(w * x)}" cy="${s(d * y)}" r="${s(Math.min(w, d) * 0.15)}" class="sym"/>`)).join('');
    case 'lavadora': return `<circle cx="${s(w / 2)}" cy="${s(d / 2)}" r="${s(Math.min(w, d) * 0.35)}" class="sym"/>`;
    case 'nevera': return `<line x1="0" y1="${s(d * 0.85)}" x2="${w}" y2="${s(d * 0.85)}" class="sym"/>`;
    case 'sofa': return `<rect x="0" y="0" width="${w}" height="${s(d * 0.28)}" class="sym"/><rect x="0" y="0" width="${s(w * 0.1)}" height="${d}" class="sym"/><rect x="${s(w * 0.9)}" y="0" width="${s(w * 0.1)}" height="${d}" class="sym"/>`;
    case 'escalera': case 'escalones': {
      let o = ''; const n = type === 'escalera' ? 12 : 5;
      for (let i = 1; i < n; i++) o += `<line x1="0" y1="${s(d * i / n)}" x2="${w}" y2="${s(d * i / n)}" class="sym"/>`;
      return o + (type === 'escalera' ? `<line x1="${s(w / 2)}" y1="${s(d * 0.95)}" x2="${s(w / 2)}" y2="${s(d * 0.08)}" class="sym arrow"/>` : '');
    }
    case 'escalerademano': return `<line x1="${s(w * 0.15)}" y1="0" x2="${s(w * 0.15)}" y2="${d}" class="sym"/><line x1="${s(w * 0.85)}" y1="0" x2="${s(w * 0.85)}" y2="${d}" class="sym"/>`;
    case 'altillo': return `<line x1="0" y1="0" x2="${w}" y2="${d}" class="sym dashed"/><line x1="${w}" y1="0" x2="0" y2="${d}" class="sym dashed"/>`;
    case 'pilar': return `<line x1="0" y1="0" x2="${w}" y2="${d}" class="sym"/><line x1="${w}" y1="0" x2="0" y2="${d}" class="sym"/>`;
    case 'silla': return `<rect x="0" y="0" width="${w}" height="${s(d * 0.18)}" class="sym"/>`;
    case 'tv43': case 'tv55': case 'tv65': case 'tv75': case 'tv85': case 'pantallaProy': case 'tvPie':
      return `<line x1="${s(w * 0.04)}" y1="${s(Math.min(d, 8) * 0.5)}" x2="${s(w * 0.96)}" y2="${s(Math.min(d, 8) * 0.5)}" class="sym" style="stroke-width:3"/>`;
    case 'cuadro': case 'cuadroGrande': case 'espejo': case 'espejoBano': case 'lamina':
      return `<line x1="${s(w * 0.08)}" y1="${s(d / 2)}" x2="${s(w * 0.92)}" y2="${s(d / 2)}" class="sym"/>`;
    case 'triptico': return [0, 1, 2].map((i) => `<line x1="${s(w * (i / 3 + 0.03))}" y1="${s(d / 2)}" x2="${s(w * ((i + 1) / 3 - 0.03))}" y2="${s(d / 2)}" class="sym"/>`).join('');
    case 'espejoRedondo': case 'reloj': case 'dardos': return `<circle cx="${s(w / 2)}" cy="${s(d / 2)}" r="${s(Math.min(w, d * 4) * 0.12)}" class="sym"/>`;
    case 'lamparaTecho': case 'colgante': case 'arana': case 'ventilador': case 'downlight': case 'lamparaMesa':
      return `<circle cx="${s(w / 2)}" cy="${s(d / 2)}" r="${s(Math.min(w, d) * 0.32)}" class="sym"/><line x1="${s(w * 0.2)}" y1="${s(d / 2)}" x2="${s(w * 0.8)}" y2="${s(d / 2)}" class="sym"/><line x1="${s(w / 2)}" y1="${s(d * 0.2)}" x2="${s(w / 2)}" y2="${s(d * 0.8)}" class="sym"/>`;
    case 'colgantes3': return [0.2, 0.5, 0.8].map((x) => `<circle cx="${s(w * x)}" cy="${s(d / 2)}" r="${s(Math.min(w / 8, d * 0.35))}" class="sym"/>`).join('');
    case 'plantaGrande': case 'plantaPequena': case 'plantaColgante': case 'jarron': case 'puff': case 'alfombraRedonda': case 'jacuzzi': case 'sombrilla': case 'tipi':
      return `<circle cx="${s(w / 2)}" cy="${s(d / 2)}" r="${s(Math.min(w, d) * 0.42)}" class="sym"/>`;
    case 'cama200': case 'camaNido': case 'camaInfantil': return `<line x1="0" y1="${s(d * 0.22)}" x2="${w}" y2="${s(d * 0.22)}" class="sym"/><rect x="${s(w * 0.1)}" y="${s(d * 0.04)}" width="${s(w * 0.8)}" height="${s(d * 0.13)}" rx="6" class="sym"/>`;
    case 'sofaCama': case 'sofaExterior': return `<rect x="0" y="0" width="${w}" height="${s(d * 0.28)}" class="sym"/><rect x="0" y="0" width="${s(w * 0.1)}" height="${d}" class="sym"/><rect x="${s(w * 0.9)}" y="0" width="${s(w * 0.1)}" height="${d}" class="sym"/>`;
    case 'rinconera': case 'mesaL': return `<rect x="0" y="0" width="${w}" height="${s(d * 0.35)}" class="sym"/><rect x="0" y="0" width="${s(w * 0.35)}" height="${d}" class="sym"/>`;
    case 'cinta': case 'bici': case 'esterilla': return `<rect x="${s(w * 0.15)}" y="${s(d * 0.1)}" width="${s(w * 0.7)}" height="${s(d * 0.8)}" rx="${s(w * 0.1)}" class="sym"/>`;
    case 'pianoCola': return `<path d="M0 0 H${w} V${s(d * 0.55)} Q${w} ${d} ${s(w * 0.55)} ${d} Q0 ${d} 0 ${s(d * 0.5)} Z" class="sym"/>`;
    case 'billar': return `<rect x="${s(w * 0.06)}" y="${s(d * 0.1)}" width="${s(w * 0.88)}" height="${s(d * 0.8)}" class="sym"/>`;
    case 'viga': case 'tabique': return `<line x1="0" y1="${s(d / 2)}" x2="${w}" y2="${s(d / 2)}" class="sym dashed"/>`;
    default: return '';
  }
}
