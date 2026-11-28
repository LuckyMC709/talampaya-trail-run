# Conectar el formulario de inscripción a una planilla de Google

Las inscripciones (con la declaración jurada aceptada) se guardan en una planilla de Google Sheets del organizador. Es gratis y lleva unos 5 minutos.

1. Crear una planilla nueva en Google Sheets (por ejemplo "Inscripciones Talampaya Trail Run").
2. Menú **Extensiones → Apps Script**.
3. Borrar lo que aparece y pegar el contenido de `apps-script.gs`. Guardar.
4. Botón **Implementar → Nueva implementación**. Tipo: **Aplicación web**.
   - Ejecutar como: **Yo**
   - Quién tiene acceso: **Cualquier usuario**
5. Autorizar los permisos que pide Google y copiar la **URL de la aplicación web** (termina en `/exec`).
6. Pegar esa URL en `js/data.js`, en `formEndpoint: "..."`, y subir el cambio.

Cada inscripción recibe un número correlativo (TTR-0001, TTR-0002...), avisa por mail a equipo.rv.trailruning@gmail.com y le manda al corredor un mail de confirmación con su número. Además aparece como una fila nueva en la hoja "Inscripciones", con fecha, datos personales, distancia, contacto de emergencia y la aceptación de la declaración jurada.

## Cómo organizar las inscripciones

- **Estado de pago**: cambiarlo a *Pagado* cuando se acredita el pago (también hay *Pendiente*, *Becado* y *Baja*).
- **Kit entregado**: marcar *Sí* en la acreditación.
- **Notas**: el sistema escribe *POSIBLE DUPLICADO* si entra el mismo DNI dos veces en la misma distancia.
- Para ver por distancia: Datos → Crear un filtro, y filtrar la columna *Distancia*.
