/* =========================================================
   DATOS EDITABLES DE LA CARRERA
   Todo lo que está acá es fácil de cambiar sin tocar el diseño.
   OJO: fecha, distancias, desniveles, horarios y precios son
   SUPUESTOS hasta que el organizador los confirme.
   ========================================================= */
window.TTR = {
  // Fecha y hora de largada (hora argentina, UTC-3). Confirmada por el organizador: 15/04/2027. Hora: SUPUESTO.
  raceDate: "2027-04-15T07:00:00-03:00",

  // Link al formulario de inscripción (Google Forms, plataforma de inscripción, etc.)
  signupUrl: "",

  races: [
    {
      short: "42K", tag: "Maratón de montaña", name: "Maratón Talampaya 42K", level: "Experto",
      km: 42, dplus: 900, start: "07:00", cut: "8", price: 65000,
      img: "img/race-42.webp", alt: "Corredores avanzando por el fondo arenoso del cañón",
      desc: "La vuelta completa: entrás por la Puerta del Cañón, corrés bajo los paredones más altos y volvés por las quebradas laterales con vista al valle abierto.",
      profile: [1290, 1310, 1335, 1320, 1360, 1410, 1395, 1440, 1480, 1460, 1500, 1520, 1470, 1430, 1450, 1400, 1360, 1380, 1340, 1300, 1290],
      marks: [[4, "Puerta del Cañón"], [21, "Paredones"], [34, "Mirador"]]
    },
    {
      short: "21K", tag: "Media maratón trail", name: "Paredones 21K", level: "Intermedio",
      km: 21, dplus: 450, start: "08:00", cut: "4", price: 52000,
      img: "img/race-21.webp", alt: "Corredor en una cornisa con el valle de Talampaya de fondo",
      desc: "El corazón del parque. Arena, roca y los paredones rojos de 150 metros siempre a la vista.",
      profile: [1290, 1305, 1330, 1350, 1340, 1380, 1420, 1410, 1440, 1400, 1360, 1330, 1300],
      marks: [[3, "Petroglifos"], [11, "Paredones"]]
    },
    {
      short: "12K", tag: "Trail corto", name: "Quebrada 12K", level: "Todos los niveles",
      km: 12, dplus: 220, start: "09:00", cut: "3", price: 40000,
      img: "img/race-12.webp", alt: "Pasillo entre paredes rojas en el cañón",
      desc: "Ideal para tu primer trail. Una quebrada angosta, formaciones increíbles y llegada en el acceso al parque.",
      profile: [1290, 1300, 1320, 1335, 1350, 1365, 1340, 1325, 1310, 1295],
      marks: [[6, "Quebrada"]]
    },
    {
      short: "7K", tag: "Participativa", name: "Algarrobos 7K", level: "Familiar",
      km: 7, dplus: 90, start: "09:30", cut: "2", price: 26000,
      img: "img/race-7.webp", alt: "Bosque de algarrobos al pie de los cerros rojos",
      desc: "Corré o caminá con amigos y familia entre algarrobos centenarios. Sin apuro, pura experiencia Talampaya.",
      profile: [1290, 1298, 1310, 1318, 1305, 1292],
      marks: [[3.5, "Algarrobos"]]
    }
  ],

  // Hitos que aparecen en el carrusel "Lo que vas a ver mientras corrés"
  spots: [
    { name: "Puerta del Cañón", km: "Largada", img: "img/spot-puerta.webp", alt: "Petroglifo grabado en la roca en Talampaya",
      text: "Las rocas grabadas por los pueblos originarios te despiden al entrar al cañón." },
    { name: "Los paredones", km: "Todas las distancias", img: "img/spot-paredones.webp", alt: "Paredones rojos verticales de Talampaya",
      text: "Murallas de arenisca roja de hasta 150 metros. Acá se siente lo chico que es uno." },
    { name: "La Catedral", km: "21K · 42K", img: "img/spot-catedral.webp", alt: "Formación de columnas de roca roja",
      text: "Columnas talladas por el viento y el agua que parecen el frente de una iglesia gótica." },
    { name: "El Rey Mago", km: "42K", img: "img/spot-reymago.webp", alt: "Formación rocosa conocida como El Rey Mago",
      text: "Una de las esculturas naturales más famosas del parque, a mitad del recorrido largo." },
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
    { name: "Etapa 2", label: "Marzo hasta agotar cupos", from: "2027-03-01", to: "2027-04-10", factor: 1.2 }
  ]
};
