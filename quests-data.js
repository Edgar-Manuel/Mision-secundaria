const QUESTS = [
  // ── Físicas ──
  { id:1, cat:"fisicas", text:"Correr 5K sin parar", steps:[
    "Corre 1 km sin detenerte","Alcanza 2 km seguidos","Completa 3 km de tirón","Resiste hasta 4 km","¡5K completos sin parar!"]},
  { id:2, cat:"fisicas", text:"Completar 100 flexiones en una sola sesión", steps:[
    "Haz 20 flexiones seguidas","Llega a 40 sin descanso","Alcanza 60 en una sesión","Supera las 80 flexiones","¡100 flexiones de golpe!"]},
  { id:3, cat:"fisicas", text:"Aprender a nadar correctamente", steps:[
    "Familiarízate con el agua y flota","Nada un largo completo","Aprende dos estilos distintos","Nada 500m sin parar","Domina la técnica correcta"]},
  { id:4, cat:"fisicas", text:"Probar un deporte de combate durante 30 días", steps:[
    "Elige un deporte y apúntate","Sobrevive la primera semana","Completa 2 semanas entrenando","Llega a 3 semanas sin faltar","¡30 días de combate!"]},
  { id:5, cat:"fisicas", text:"Hacer una caminata a una montaña y llegar a la cima", steps:[
    "Investiga y elige tu ruta","Prepara equipo y plan","Inicia el ascenso","¡Conquista la cima!"]},
  { id:6, cat:"fisicas", text:"Hacer un baño de agua fría durante 30 días seguidos", steps:[
    "Primer baño de agua fría","7 días seguidos de frío","14 días sin fallar","21 días aguantando","¡30 días de hielo!"]},
  { id:7, cat:"fisicas", text:"Entrenar para y completar un desafío físico", steps:[
    "Elige tu desafío","Crea un plan de entreno","Completa el 50% de la preparación","Presenta el día del evento","¡Desafío superado!"]},
  { id:8, cat:"fisicas", text:"Ayunar durante 24 horas y observar tu mente", steps:[
    "Aguanta 8 horas consciente","Llega a 14 horas","Supera las 20 horas","¡24 horas completas!"]},
  { id:9, cat:"fisicas", text:"Aprender a hacer un pino", steps:[
    "Pino contra la pared 10 segundos","Pino en pared 30 segundos","Intenta sin pared 5 segundos","Aguanta libre 15 segundos","¡Pino estable y controlado!"]},
  { id:10, cat:"fisicas", text:"Caminar 10K pasos todos los días durante 90 días", steps:[
    "7 días seguidos de 10K pasos","30 días cumplidos","60 días sin fallar","¡90 días de constancia!"]},

  // ── Mentales ──
  { id:11, cat:"mentales", text:"Leer 12 libros en un año", steps:[
    "Termina tu 3er libro","Llega a 6 libros","Completa 9 libros","¡12 libros en un año!"]},
  { id:12, cat:"mentales", text:"Aprender un nuevo idioma hasta nivel conversacional", steps:[
    "Aprende el alfabeto y lo básico","Domina 200 palabras útiles","Forma tus propias frases","Ten tu primera conversación real","Mantén una charla fluida"]},
  { id:13, cat:"mentales", text:"Meditar durante 30 días sin faltar ni uno", steps:[
    "Medita tu primer día","7 días seguidos meditando","14 días sin romper la racha","21 días de constancia","¡30 días de meditación!"]},
  { id:14, cat:"mentales", text:"Escribir en un diario todas las mañanas durante 90 días", steps:[
    "7 días escribiendo cada mañana","30 días de diario","60 días sin faltar","¡90 días de escritura matutina!"]},
  { id:15, cat:"mentales", text:"Pasar un día completo completamente solo en silencio", steps:[
    "Planifica tu día de silencio","Pasa una mañana en silencio total","Aguanta hasta la tarde","¡Día completo en silencio!"]},
  { id:16, cat:"mentales", text:"Hacer una semana completa sin redes sociales", steps:[
    "1 día sin abrir redes","3 días desconectado","5 días resistiendo","¡7 días libres de redes!"]},
  { id:17, cat:"mentales", text:"Aprender ajedrez y realmente volverse bueno en él", steps:[
    "Aprende todas las reglas","Juega 10 partidas completas","Estudia 3 aperturas","Gana consistentemente","Domina el juego con estrategia"]},
  { id:18, cat:"mentales", text:"Estudiar un tema del que no sepas absolutamente nada", steps:[
    "Elige un tema que te intrigue","Investiga las bases durante 3 horas","Acumula 10 horas de estudio","Explícaselo a alguien con claridad"]},
  { id:19, cat:"mentales", text:"Escribir tu propia historia desde el principio hasta ahora", steps:[
    "Escribe sobre tu infancia","Relata tu adolescencia","Narra tu juventud","Describe quién eres hoy","Une todo en una historia completa"]},
  { id:20, cat:"mentales", text:"Memorizar 10 poemas o citas que te conmuevan", steps:[
    "Memoriza tus primeras 2 citas","Llega a 4 memorizadas","Alcanza 6 de memoria","Domina 8 poemas o citas","¡10 poemas en tu memoria!"]},

  // ── Sociales ──
  { id:21, cat:"sociales", text:"Ten una conversación real con un extraño", steps:[
    "Prepárate mentalmente para hacerlo","Inicia el contacto con alguien","Mantén una conversación genuina","Reflexiona sobre lo que aprendiste"]},
  { id:22, cat:"sociales", text:"Reconéctate con alguien con quien perdiste el contacto", steps:[
    "Identifica a esa persona","Busca su contacto actual","Envía el primer mensaje","Mantén una conversación real"]},
  { id:23, cat:"sociales", text:"Dile a alguien exactamente cuánto significa para ti", steps:[
    "Elige a quién se lo dirás","Prepara lo que quieres decir","Dilo con honestidad","Guarda la experiencia"]},
  { id:24, cat:"sociales", text:"Pídele disculpas a alguien a quien le debes una disculpa", steps:[
    "Identifica la situación y la persona","Prepara lo que dirás con sinceridad","Habla con esa persona","Cierra ese capítulo"]},
  { id:25, cat:"sociales", text:"Haz un amigo en un campo completamente diferente", steps:[
    "Identifica un contexto nuevo","Ve a un evento o lugar diferente","Conoce a alguien y conecta","Construye una amistad genuina"]},
  { id:26, cat:"sociales", text:"Pasa un día completo con tu padre o tu madre", steps:[
    "Propón el plan","Planifica algo juntos","Pasa el día entero con él/ella","Reflexiona sobre lo vivido"]},
  { id:27, cat:"sociales", text:"Escribe una carta a alguien que te formó", steps:[
    "Elige a quién escribirás","Escribe un primer borrador","Redacta la carta final","Entrégala o envíala"]},
  { id:28, cat:"sociales", text:"Sé mentor de alguien más joven que tú", steps:[
    "Encuentra a alguien que guiar","Primera sesión de mentoría","Haz seguimiento constante","Establece mentoría activa"]},
  { id:29, cat:"sociales", text:"Organiza una cena para personas que te importan", steps:[
    "Haz la lista de invitados","Planifica menú y logística","Cocina y prepara todo","¡Disfruta la cena juntos!"]},
  { id:30, cat:"sociales", text:"Construye una hermandad genuina con otras personas", steps:[
    "Identifica a las personas clave","Organiza un primer encuentro","Crea una rutina de contacto","Cultiva un vínculo genuino"]},

  // ── Aventura ──
  { id:31, cat:"aventura", text:"Viajar a algún lugar completamente solo", steps:[
    "Elige tu destino","Reserva y planifica","Emprende el viaje","Completa la aventura en solitario"]},
  { id:32, cat:"aventura", text:"Dormir bajo las estrellas al menos una vez", steps:[
    "Elige el lugar perfecto","Prepara tu equipo","Instálate al aire libre","Duerme bajo las estrellas"]},
  { id:33, cat:"aventura", text:"Visitar un país donde nadie te conozca", steps:[
    "Elige un país nuevo","Planifica el viaje","Viaja y sumérgete","Vive la experiencia completa"]},
  { id:34, cat:"aventura", text:"Probar algo que de verdad te dé pavor", steps:[
    "Identifica qué te aterroriza","Planifica cómo enfrentarlo","Da el paso y hazlo","¡Miedo superado!"]},
  { id:35, cat:"aventura", text:"Conducir a algún lugar sin un destino planeado", steps:[
    "Prepara el coche y provisiones","Sal sin rumbo fijo","Explora lo que encuentres","Vuelve con una historia"]},
  { id:36, cat:"aventura", text:"Nadar en el océano de noche", steps:[
    "Encuentra la playa ideal","Ve de noche al mar","Métete al agua","Nada bajo las estrellas"]},
  { id:37, cat:"aventura", text:"Perderte en una ciudad donde nunca hayas estado", steps:[
    "Elige una ciudad desconocida","Camina sin mapa ni GPS","Explora callejones y rincones","Encuentra tu camino de vuelta"]},
  { id:38, cat:"aventura", text:"Ver el amanecer desde algún lugar hermoso", steps:[
    "Elige el lugar perfecto","Llega antes del alba","Espera en silencio","Contempla el amanecer"]},
  { id:39, cat:"aventura", text:"Comer una comida completamente solo en un restaurante en el extranjero", steps:[
    "Viaja a otro país","Encuentra un restaurante local","Siéntate solo y pide","Disfruta la comida en paz"]},
  { id:40, cat:"aventura", text:"Hacer algo que tu yo más joven encontraría increíble", steps:[
    "Piensa qué soñabas de pequeño","Planifica cómo hacerlo realidad","Hazlo sin excusas","Reflexiona sobre el camino"]},

  // ── Creativas ──
  { id:41, cat:"creativas", text:"Aprende a cocinar 10 comidas desde cero correctamente", steps:[
    "Cocina 2 platos desde cero","Domina 4 recetas","Completa 6 comidas","Llega a 8 platos","¡10 comidas dominadas!"]},
  { id:42, cat:"creativas", text:"Aprende un instrumento y toca una canción completa", steps:[
    "Elige tu instrumento","Aprende los primeros acordes","Practica tu canción elegida","¡Toca la canción completa!"]},
  { id:43, cat:"creativas", text:"Construye o repara algo con tus propias manos", steps:[
    "Elige qué construir o reparar","Consigue los materiales","Ponte manos a la obra","¡Proyecto terminado!"]},
  { id:44, cat:"creativas", text:"Escribe algo honesto y compártelo públicamente", steps:[
    "Elige el tema que te mueve","Escribe un borrador honesto","Edita y pule el texto","Publícalo para el mundo"]},
  { id:45, cat:"creativas", text:"Toma fotos de tu vida durante un año completo", steps:[
    "1 mes documentando tu vida","3 meses de fotos","6 meses capturando momentos","9 meses de constancia","¡12 meses de tu historia visual!"]},
  { id:46, cat:"creativas", text:"Aprende a dibujar aunque sea mal y sigue intentándolo", steps:[
    "Haz tu primer dibujo sin miedo","Completa 10 dibujos","Llega a 30 intentos","Encuentra tu propio estilo"]},
  { id:47, cat:"creativas", text:"Inicia un proyecto sin audiencia ni objetivo", steps:[
    "Elige un proyecto que te ilusione","Empieza sin pensar en el resultado","Avanza sin buscar validación","Completa algo tuyo"]},
  { id:48, cat:"creativas", text:"Grábate hablando y escúchalo de verdad", steps:[
    "Elige un tema personal","Grábate hablando sin filtros","Escúchate con honestidad","Reflexiona sobre lo que oíste"]},
  { id:49, cat:"creativas", text:"Diseña algo de la nada aunque sea pequeño", steps:[
    "Ten una idea original","Haz un boceto o prototipo","Itera y mejora","Termina tu diseño"]},
  { id:50, cat:"creativas", text:"Crea algo que no existía antes de que lo hicieras", steps:[
    "Conceptualiza tu creación","Empieza a darle forma","Itera hasta que funcione","Tu creación existe en el mundo"]},
];

const CATEGORIES = {
  fisicas:   { label:"Físicas",   icon:"💪", color:"var(--c-fisicas)" },
  mentales:  { label:"Mentales",  icon:"🧠", color:"var(--c-mentales)" },
  sociales:  { label:"Sociales",  icon:"🤝", color:"var(--c-sociales)" },
  aventura:  { label:"Aventura",  icon:"🧭", color:"var(--c-aventura)" },
  creativas: { label:"Creativas", icon:"🎨", color:"var(--c-creativas)" },
};

const RANKS = [
  { min:0,  label:"Aventurero Novato" },
  { min:5,  label:"Buscador de Caminos" },
  { min:10, label:"Explorador" },
  { min:20, label:"Caballero del Camino" },
  { min:30, label:"Maestro de Sí Mismo" },
  { min:40, label:"Sabio Errante" },
  { min:50, label:"Leyenda Viva" },
];
