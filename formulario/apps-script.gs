/**
 * Talampaya Trail Run · Recibe las inscripciones de la web y las guarda en esta planilla.
 * Instrucciones en formulario/README.md
 */
const COLUMNAS = ['fecha_envio','nombre','apellido','dni','nacimiento','genero','ciudad','email','telefono',
  'distancia','talle','equipo','sangre','obra_social','salud','emergencia_nombre','emergencia_tel',
  'ddjj_aceptada','ddjj_salud','ddjj_deslinde','imagen','firma'];

function doPost(e) {
  const hoja = SpreadsheetApp.getActiveSpreadsheet().getSheetByName('Inscripciones')
    || SpreadsheetApp.getActiveSpreadsheet().insertSheet('Inscripciones');
  if (hoja.getLastRow() === 0) hoja.appendRow(COLUMNAS);
  const p = e.parameter || {};
  hoja.appendRow(COLUMNAS.map(c => p[c] || ''));
  return ContentService.createTextOutput('ok');
}
