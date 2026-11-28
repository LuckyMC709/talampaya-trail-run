/**
 * Talampaya Trail Run · Inscripciones
 * Recibe cada inscripción de la web, le asigna un número correlativo (TTR-0001, TTR-0002, ...),
 * la guarda en la hoja "Inscripciones", avisa por mail a la organización y le manda
 * un mail de confirmación al corredor con su número.
 * Instrucciones en formulario/README.md
 */
// ID de la planilla (lo que está entre /d/ y /edit en su dirección)
const PLANILLA_ID = '1JOGkewvkBjn0YWuGCiYf9CYvMhJXcPQKX0QJYpBcmXI';
const MAIL_ORGANIZACION = 'equipo.rv.trailruning@gmail.com';
const WHATSAPP = '+54 9 3804 59-2633';

const COLUMNAS = ['N° inscripción', 'Fecha de envío', 'Estado de pago', 'Kit entregado', 'Notas',
  'Nombre', 'Apellido', 'DNI', 'Nacimiento', 'Género', 'Ciudad', 'Email', 'Teléfono',
  'Distancia', 'Talle', 'Equipo', 'Grupo sanguíneo', 'Obra social', 'Salud',
  'Contacto emergencia', 'Tel. emergencia', 'DDJJ salud', 'Deslinde', 'Uso de imagen', 'Firma'];
const CAMPOS = ['nombre', 'apellido', 'dni', 'nacimiento', 'genero', 'ciudad', 'email', 'telefono',
  'distancia', 'talle', 'equipo', 'sangre', 'obra_social', 'salud',
  'emergencia_nombre', 'emergencia_tel', 'ddjj_salud', 'ddjj_deslinde', 'imagen', 'firma'];

function hoja_() {
  const ss = SpreadsheetApp.openById(PLANILLA_ID);
  let h = ss.getSheetByName('Inscripciones');
  if (!h) h = ss.insertSheet('Inscripciones');
  if (h.getLastRow() === 0) {
    h.appendRow(COLUMNAS);
    h.setFrozenRows(1);
    h.getRange(1, 1, 1, COLUMNAS.length).setFontWeight('bold').setBackground('#171717').setFontColor('#F8F5EE');
    const pago = SpreadsheetApp.newDataValidation().requireValueInList(['Pendiente', 'Pagado', 'Becado', 'Baja'], true).build();
    h.getRange('C2:C2000').setDataValidation(pago);
    const kit = SpreadsheetApp.newDataValidation().requireValueInList(['No', 'Sí'], true).build();
    h.getRange('D2:D2000').setDataValidation(kit);
  }
  return h;
}

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    const p = (e && e.parameter) || {};
    const h = hoja_();
    const dni = String(p.dni || '').replace(/\D/g, '');
    // Evita duplicados: mismo DNI y misma distancia
    const datos = h.getLastRow() > 1 ? h.getRange(2, 8, h.getLastRow() - 1, 7).getValues() : [];
    const repetida = datos.some(r => String(r[0]).replace(/\D/g, '') === dni && r[6] === p.distancia);
    const numero = 'TTR-' + String(h.getLastRow()).padStart(4, '0');
    const fila = [numero, new Date(), 'Pendiente', 'No', repetida ? 'POSIBLE DUPLICADO' : '']
      .concat(CAMPOS.map(c => {
        const v = p[c] || '';
        return (c === 'ddjj_salud' || c === 'ddjj_deslinde') ? (v ? 'Aceptada' : 'NO') : v;
      }));
    h.appendRow(fila);

    MailApp.sendEmail({
      to: MAIL_ORGANIZACION,
      subject: `Nueva inscripción ${numero} · ${p.distancia} · ${p.nombre} ${p.apellido}`,
      htmlBody: `<p>Entró una inscripción nueva${repetida ? ' <b>(posible duplicado)</b>' : ''}.</p><table cellpadding="4">` +
        COLUMNAS.map((c, i) => `<tr><td><b>${c}</b></td><td>${fila[i] instanceof Date ? fila[i].toLocaleString('es-AR') : fila[i]}</td></tr>`).join('') +
        `</table><p>Planilla: ${SpreadsheetApp.openById(PLANILLA_ID).getUrl()}</p>`
    });

    if (p.email) {
      MailApp.sendEmail({
        to: p.email,
        replyTo: MAIL_ORGANIZACION,
        name: 'Talampaya Trail Run',
        subject: `Tu inscripción ${numero} · Talampaya Trail Run ${p.distancia}`,
        htmlBody: `<p>¡Hola ${p.nombre}!</p>
          <p>Recibimos tu inscripción a la distancia <b>${p.distancia}</b> de Talampaya Trail Run. Tu número de inscripción es <b>${numero}</b>.</p>
          <p>También quedó registrada tu declaración jurada de salud y deslinde de responsabilidad.</p>
          <p>Tu lugar queda confirmado cuando se acredite el pago. Te vamos a escribir con los datos para pagar. Si tenés dudas, respondé este mail o escribinos por WhatsApp al ${WHATSAPP}.</p>
          <p>¡Nos vemos en el cañón!<br>Organiza y produce: Raúl Vergara · Fundación Equipo de Montaña</p>`
      });
    }
    return ContentService.createTextOutput(JSON.stringify({ ok: true, numero })).setMimeType(ContentService.MimeType.JSON);
  } finally {
    lock.releaseLock();
  }
}

/** Para probar desde el editor: Ejecutar → pruebaInscripcion */
function pruebaInscripcion() {
  doPost({ parameter: { nombre: 'Prueba', apellido: 'Falsa', dni: '11111111', nacimiento: '1990-01-01', genero: 'Prefiero no decir',
    ciudad: 'La Rioja', email: MAIL_ORGANIZACION, telefono: '3800000000', distancia: '21K', talle: 'M', equipo: '', sangre: 'No sé',
    obra_social: 'No', salud: '', emergencia_nombre: 'Contacto de prueba', emergencia_tel: '3800000000',
    ddjj_salud: 'on', ddjj_deslinde: 'on', imagen: 'NO', firma: 'Prueba Falsa' } });
}
