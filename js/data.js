/* =========================================================
   DATOS EDITABLES DE LA CARRERA
   Todo lo que está acá es fácil de cambiar sin tocar el diseño.
   OJO: fecha, distancias, desniveles, horarios y precios son
   SUPUESTOS hasta que el organizador los confirme.
   ========================================================= */
window.TTR = {
  // Fecha y hora de largada (hora argentina, UTC-3). Confirmada por el organizador: 11/04/2027. Hora: SUPUESTO.
  raceDate: "2027-04-11T07:00:00-03:00",

  // Link al formulario de inscripción (Google Forms, plataforma de inscripción, etc.)
  signupUrl: "",

  // Dirección donde llegan las inscripciones (ver formulario/README.md).
  // Pegá acá la URL de la "aplicación web" de Google Apps Script. Mientras esté vacía,
  // el formulario funciona en modo prueba y no guarda nada.
  formEndpoint: "https://script.google.com/macros/s/AKfycbyatSoMkROs7XjYBQ2aKaUXiYEqo8noPMmy2aG1QnLzGAYZYZ4b5YLGgnVQ-umUeZyh/exec",

  races: [
    {
      short: "42K", tag: "Maratón de montaña", name: "Circuito La Catedral · 42K", level: "Experto",
      km: 42, dplus: 900, start: "07:00", cut: "8", price: 65000,
      img: "img/race-42.webp", alt: "Corredores avanzando por el fondo arenoso del cañón",
      desc: "La vuelta completa: entrás por la Puerta del Cañón, pasás por los petroglifos, corrés bajo La Catedral y llegás hasta El Rey Mago antes de volver.",
      profile: [1290, 1310, 1335, 1320, 1360, 1410, 1395, 1440, 1480, 1460, 1500, 1520, 1470, 1430, 1450, 1400, 1360, 1380, 1340, 1300, 1290],
      marks: [[4, "Petroglifos"], [21, "La Catedral"], [34, "El Rey Mago"]]
    },
    {
      short: "21K", tag: "Media maratón trail", name: "Circuito El Monje · 21K", level: "Intermedio",
      km: 21, dplus: 450, start: "08:00", cut: "4", price: 52000,
      img: "img/race-21.webp", alt: "Corredor en una cornisa con el valle de Talampaya de fondo",
      desc: "El corazón del parque hasta El Monje. Arena, roca y los paredones rojos de 150 metros siempre a la vista.",
      profile: [1290, 1305, 1330, 1350, 1340, 1380, 1420, 1410, 1440, 1400, 1360, 1330, 1300],
      marks: [[3, "Petroglifos"], [11, "El Monje"]]
    },
    {
      short: "12K", tag: "Trail corto", name: "Circuito El Rey Mago · 12K", level: "Todos los niveles",
      km: 12, dplus: 220, start: "09:00", cut: "3", price: 40000,
      img: "img/race-12.webp", alt: "Pasillo entre paredes rojas en el cañón",
      desc: "Ideal para tu primer trail. Quebradas, formaciones increíbles y la silueta de El Rey Mago como punto de giro.",
      profile: [1290, 1300, 1320, 1335, 1350, 1365, 1340, 1325, 1310, 1295],
      marks: [[6, "El Rey Mago"]]
    },
    {
      short: "7K", tag: "Participativa", name: "Circuito La Chimenea · 7K", level: "Familiar",
      km: 7, dplus: 90, start: "09:30", cut: "2", price: 26000,
      img: "img/race-7.webp", alt: "Bosque de algarrobos al pie de los cerros rojos",
      desc: "Corré o caminá con amigos y familia hasta La Chimenea, la grieta gigante donde rebota el eco, entre algarrobos centenarios.",
      profile: [1290, 1298, 1310, 1318, 1305, 1292],
      marks: [[3.5, "La Chimenea"]]
    }
  ],

  // Hitos que aparecen en el carrusel "Lo que vas a ver mientras corrés"
  spots: [
    { name: "Puerta del Cañón", km: "Todas las distancias", img: "img/spot-puerta.webp", alt: "Petroglifo grabado en la roca en Talampaya",
      text: "Rocas con petroglifos grabados por los pueblos originarios te despiden al entrar al cañón." },
    { name: "Los paredones", km: "21K · 42K", img: "img/spot-paredones.webp", alt: "Paredones rojos verticales de Talampaya",
      text: "Murallas de arenisca roja de hasta 150 metros. Acá se siente lo chico que es uno." },
    { name: "La Catedral", km: "42K", img: "img/spot-catedral.webp", alt: "Formación de columnas de roca roja",
      text: "Columnas talladas por el viento y el agua que parecen el frente de una iglesia gótica." },
    { name: "El Rey Mago", km: "12K · 42K", img: "img/spot-reymago.webp", alt: "Formación rocosa conocida como El Rey Mago",
      text: "Una de las esculturas naturales más famosas del parque, punto de giro del 12K." },
    { name: "Quebradas", km: "12K · 21K · 42K", img: "img/spot-quebrada.webp", alt: "Formaciones de roca en una quebrada de Talampaya",
      text: "Pasillos angostos, piedras gigantes y sombra fresca antes de volver al sol." },
    { name: "Fauna del desierto", km: "Todo el parque", img: "img/spot-choique.webp", alt: "Choique caminando en la arena de Talampaya",
      text: "Choiques, guanacos, maras y cóndores. Si tenés suerte, alguno te acompaña un tramo." }
  ],

  gallery: [], // se completa abajo
  credits: [], // se completa abajo

  // Etapas de precio (el precio base de cada distancia × factor). SUPUESTO.
  prices: [
    { name: "Preventa", label: "Hasta el 31 de diciembre", from: "2026-11-01", to: "2026-12-31", factor: 0.8 },
    { name: "Etapa 1", label: "Enero y febrero", from: "2027-01-01", to: "2027-02-28", factor: 1 },
    { name: "Etapa 2", label: "Marzo hasta agotar cupos", from: "2027-03-01", to: "2027-04-06", factor: 1.2 }
  ]
};
