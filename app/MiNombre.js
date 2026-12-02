// Exportamos por defecto (export default) una función de React llamada MiNombre.
// Al exportarla, permitimos que otros archivos de nuestro proyecto puedan usarla.
export default function MiNombre() {
  // Todo componente de React debe retornar (return) el código HTML que queremos mostrar.
  return (
    // Creamos un contenedor (div). Le damos estilos "en línea" usando doble llave {{ }}.
    // marginTop: '20px' le da un margen superior para que no se pegue al tablero del juego.
    // textAlign: 'center' centra el texto en la pantalla.
    <div style={{ marginTop: '20px', textAlign: 'center' }}>
      
      {/* Etiqueta h2 para un título de tamaño medio. Le ponemos el color verde (green) */}
      <h2 style={{ color: 'green' }}>Jose Aguilera Ortiz</h2>
      
    </div>
  );
}