// 1. DIRECTIVA OBLIGATORIA EN NEXT.JS
// Le decimos a Next.js que este archivo se ejecuta en el navegador del usuario (cliente).
// Es obligatorio ponerlo arriba del todo porque el juego usa botones e interactividad ('useState').
"use client";

// 2. IMPORTACIONES
// Importamos 'useState' de React. Sirve para crear variables que, al cambiar, actualizan la pantalla.
import { useState } from 'react';
// Importamos el componente de tu nombre desde el archivo que acabamos de crear en la misma carpeta (./)
import MiNombre from './MiNombre';


// 3. COMPONENTE PARA CADA CASILLA (Square)
// Recibe dos propiedades (props): 'value' (X, O o vacío) y 'onSquareClick' (la función al hacer clic)
function Square({ value, onSquareClick }) {
  return (
    // Renderizamos un botón. Al hacer clic (onClick), ejecuta la función que le pasaron.
    <button className="square" onClick={onSquareClick}>
      {value} {/* Aquí se dibujará la X o la O */}
    </button>
  );
}


// 4. COMPONENTE DEL TABLERO (Board)
// Controla las 9 casillas. Recibe de quién es el turno (xIsNext), el estado de las casillas (squares) y la función para jugar (onPlay).
function Board({ xIsNext, squares, onPlay }) {
  
  // Esta función se dispara cuando el usuario hace clic en una casilla concreta 'i' (del 0 al 8).
  function handleClick(i) {
    // Si ya hay un ganador O si la casilla ya está ocupada (squares[i] tiene algo), no hacemos nada (return).
    if (calculateWinner(squares) || squares[i]) {
      return;
    }
    // Hacemos una copia exacta del array del tablero para no modificar el original directamente (inmutabilidad).
    const nextSquares = squares.slice();
    
    // Si es el turno de la X, metemos una 'X' en la copia. Si no, una 'O'.
    if (xIsNext) {
      nextSquares[i] = 'X';
    } else {
      nextSquares[i] = 'O';
    }
    
    // Llamamos a la función principal pasándole el tablero actualizado.
    onPlay(nextSquares);
  }

  // Comprobamos si alguien ha ganado con el tablero actual.
  const winner = calculateWinner(squares);
  let status;
  if (winner) {
    status = 'Ganador: ' + winner; // Si hay ganador, muestra el mensaje.
  } else {
    status = 'Siguiente jugador: ' + (xIsNext ? 'X' : 'O'); // Si no, dice a quién le toca.
  }

  // El Board devuelve la estructura HTML del tablero de 3x3.
  return (
    <> {/* Fragmento vacío de React (<></>): sirve para envolver varios elementos sin crear un <div> innecesario */}
      <div className="status">{status}</div>
      
      <div className="board-row"> {/* Fila 1 */}
        <Square value={squares[0]} onSquareClick={() => handleClick(0)} />
        <Square value={squares[1]} onSquareClick={() => handleClick(1)} />
        <Square value={squares[2]} onSquareClick={() => handleClick(2)} />
      </div>
      <div className="board-row"> {/* Fila 2 */}
        <Square value={squares[3]} onSquareClick={() => handleClick(3)} />
        <Square value={squares[4]} onSquareClick={() => handleClick(4)} />
        <Square value={squares[5]} onSquareClick={() => handleClick(5)} />
      </div>
      <div className="board-row"> {/* Fila 3 */}
        <Square value={squares[6]} onSquareClick={() => handleClick(6)} />
        <Square value={squares[7]} onSquareClick={() => handleClick(7)} />
        <Square value={squares[8]} onSquareClick={() => handleClick(8)} />
      </div>
    </>
  );
}


// 5. COMPONENTE PRINCIPAL (Game)
// Este es el que se exporta por defecto para mostrarse al abrir la página web.
export default function Game() {
  
  // VARIABLES DE ESTADO (useState)
  // history: Un array que guarda fotos de cómo estaba el tablero en cada turno. Empieza con 9 casillas vacías (null).
  const [history, setHistory] = useState([Array(9).fill(null)]);
  // currentMove: Guarda en qué número de turno estamos. Empieza en el turno 0.
  const [currentMove, setCurrentMove] = useState(0);
  
  // Sabemos que le toca a la 'X' si el número de turno es par (0, 2, 4...).
  const xIsNext = currentMove % 2 === 0;
  // Sacamos del historial cómo está el tablero en el turno en el que nos encontramos ahora mismo.
  const currentSquares = history[currentMove];

  // Función que se ejecuta cuando alguien hace un movimiento válido.
  function handlePlay(nextSquares) {
    // Si viajamos al pasado, cortamos el futuro alternativo y añadimos nuestro nuevo movimiento al historial.
    const nextHistory = [...history.slice(0, currentMove + 1), nextSquares];
    setHistory(nextHistory); // Guardamos la nueva historia.
    setCurrentMove(nextHistory.length - 1); // Avanzamos el contador al último turno jugado.
  }

  // Función para viajar en el tiempo a un turno concreto.
  function jumpTo(nextMove) {
    setCurrentMove(nextMove); // Cambia el turno actual al número que le pasemos.
  }

  // Mapeamos (recorremos) el historial para generar la lista de botones de "viaje en el tiempo".
  const moves = history.map((squares, move) => {
    let description;
    if (move > 0) {
      description = 'Ir al movimiento #' + move;
    } else {
      description = 'Ir al inicio del juego';
    }
    return (
      // En listas de React, cada <li> NECESITA un 'key' único para que React no se vuelva loco al ordenarlos.
      <li key={move}> 
        <button onClick={() => jumpTo(move)}>{description}</button>
      </li>
    );
  });

  // Renderizamos la estructura general de la página web.
  return (
    <div style={{ padding: '40px', fontFamily: 'sans-serif' }}>
      
      <div className="game">
        <div className="game-board">
          {/* Aquí inyectamos el Tablero (Board), pasándole las variables y funciones que necesita por "props". */}
          <Board xIsNext={xIsNext} squares={currentSquares} onPlay={handlePlay} />
        </div>
        <div className="game-info">
          {/* Mostramos la lista <li> con los botones de historial que hemos generado arriba */}
          <ol>{moves}</ol>
        </div>
      </div>
      
      {/* 
        ¡AQUÍ ESTÁ TU COMPONENTE! 
        Al poner <MiNombre />, React va a buscar el código del archivo MiNombre.js y lo va a "pegar" aquí.
      */}
      <MiNombre />

    </div>
  );
}


// 6. FUNCIÓN AUXILIAR DE LÓGICA PURA
// Comprueba si hay un ganador revisando todas las combinaciones de línea recta en el tablero.
function calculateWinner(squares) {
  const lines = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8], // Filas horizontales
    [0, 3, 6], [1, 4, 7], [2, 5, 8], // Filas verticales
    [0, 4, 8], [2, 4, 6],            // Diagonales
  ];
  
  // Bucle que recorre las 8 combinaciones posibles de victoria.
  for (let i = 0; i < lines.length; i++) {
    const [a, b, c] = lines[i]; // Extraemos las tres posiciones de cada línea.
    
    // Si la casilla 'a' tiene algo, Y es igual a la casilla 'b', Y es igual a la casilla 'c', ¡bingo!
    if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
      return squares[a]; // Devolvemos quién ha ganado ('X' o 'O')
    }
  }
  return null; // Si acaba el bucle y nadie ha ganado, devolvemos null (vacío).
}


// Está super comentado por que no termino de entender las cosas, he intentado hacerlo por mi cuenta entendiendolo, se me ha complicado y he tenido que pedir a la IA lo siguiente:
// Linea 60 en adelante
// Funcion de la linea 99
// Linea 153 en adelante