/**
2C = Two of Clubs (Treboles)
2D = Two of Diamonds (Treboles)
2H = Two of Hearts (Treboles)
2S = Two of Spades (Treboles) 
 **/

//Inicializacion de variables
let deck = [];
const tipos = ['C','D','H','S'];
const especiales = ['A','J','Q','K'];

let puntosJugador = 0;
    puntosComputadora = 0;

let dificultad = 'medio';
let modoJuego = null;
let vidasJugador = 3;
let vidasComputadora = 3;
let rondaTerminada = false;

// Referencias HTML a botones y elementos
const btnPedir = document.querySelector('#btnPedir');
const btnDetener = document.querySelector('#btnDetener');
const btnNuevo = document.querySelector('#btnNuevoJuego');
const btnSiguienteRonda = document.querySelector('#btnSiguienteRonda');
const btnFacil = document.querySelector('#btnFacil');
const btnMedio = document.querySelector('#btnMedio');
const btnDificil = document.querySelector('#btnDificil');
const btnModoJuego = document.querySelector('#btnModoJuego');
const btnModoInfinito = document.querySelector('#btnModoInfinito');
const btnModoCompetitivo = document.querySelector('#btnModoCompetitivo');
const modalInicio = document.querySelector('#modalInicio');
const dificultadSeleccionadaHTML = document.querySelector('#dificultadSeleccionada');
const botonesDificultad = [btnFacil, btnMedio, btnDificil];
const selectorDificultad = document.querySelector('#selectorDificultad');
const vidasJugadorHTML = document.querySelector('#vidasJugador');
const vidasComputadoraHTML = document.querySelector('#vidasComputadora');
const divCartasJugador = document.querySelector('#jugador-cartas');
const divCartasComputadora = document.querySelector('#computadora-cartas');
const puntosHTML = document.querySelectorAll('small');

// Variable de dibujado para las vidas
const dibujarCorazones = (contenedor, vidas) => {
    contenedor.innerHTML = '';
    for (let i = 0; i < vidas; i++) {
        const corazon = document.createElement('img');
        corazon.src = 'assets/img/Corazon-Cutout.png';
        corazon.alt = '';
        corazon.classList.add('corazon');
        contenedor.append(corazon);
    }
};

// Actualizacion de vidas para ambos jugadores
const actualizarVidas = () => {
    dibujarCorazones(vidasJugadorHTML, vidasJugador);
    dibujarCorazones(vidasComputadoraHTML, vidasComputadora);
};

// Cosas a realizar una vez se reinicia la ronda
const reiniciarRonda = () => {
    deck = [];
    deck = crearDeck();
    puntosJugador = 0;
    puntosComputadora = 0;
    rondaTerminada = false;
    btnSiguienteRonda.disabled = true;

    puntosHTML[0].innerText = 0;
    puntosHTML[1].innerText = 0;
    divCartasComputadora.innerHTML = '';
    divCartasJugador.innerHTML = '';
    btnPedir.disabled = modoJuego === 'competitivo';
    btnDetener.disabled = modoJuego === 'competitivo';
};

// Bloqueo de botones de dificultad una vez se active el juego
const bloquearDificultad = (bloqueada) => {
    botonesDificultad.forEach((boton) => {
        boton.disabled = bloqueada;
    });
};

// Reinicio de variables y elementos al volver al menu principal (boton modos de juego)
const volverAlMenuPrincipal = () => {
    modoJuego = null;
    vidasJugador = 3;
    vidasComputadora = 3;
    dificultad = 'medio';
    dificultadSeleccionadaHTML.innerText = 'Seleccionada: Medio';
    botonesDificultad.forEach((boton) => {
        boton.setAttribute('aria-pressed', boton === btnMedio);
    });
    bloquearDificultad(false);
    selectorDificultad.hidden = false;
    btnSiguienteRonda.hidden = true;
    vidasJugadorHTML.hidden = true;
    vidasComputadoraHTML.hidden = true;
    actualizarVidas();
    reiniciarRonda();
    btnPedir.disabled = true;
    btnDetener.disabled = true;
    modalInicio.showModal();
};

// Esta funcion crea un nuevo deck
const crearDeck = () => {

    for ( let i = 2; i <= 10; i++ ) {
        for (let tipo of tipos) {
            deck.push(i + tipo)
        }
    }

        for (let tipo of tipos) {
            for (let esp of especiales) {
            deck.push(esp + tipo)
        }
    }

    deck = _.shuffle(deck);
    console.log( deck );
    return deck;
}

crearDeck();

// Esta funcion permite tomar una carta

 const pedirCarta = () => {

    if (deck.length === 0) {
        throw 'No hay cartas en el deck';
    }

    const carta = deck.pop();
    return carta;
 }

 // Esta funcion permite obtener el valor de la carta con una funcion ternaria, 
 // si es un numero devuelve el numero, si es una letra 
 // devuelve 10, y si es A devuelve 11
 const valorCarta = ( carta ) => {

    const valor = carta.substring(0, carta.length-1);
    return ( isNaN( valor ) ) ?
            ( valor === 'A' ) ? 11 : 10
        : valor * 1;
 }

 //Turno de la computadora
 const turnoComputadora = (puntosMinimos) => {
     if (rondaTerminada) return;

    // Se establece el objetivo de la computadora según la dificultad 
    // seleccionada facil: 15, medio: 17 puntos y dificil: 17 puntos a el minimo
    // de la ronda del jugador
     const objetivoComputadora = dificultad === 'facil'
         ? 15
         : dificultad === 'dificil'
            ? Math.max(17, puntosMinimos)
            : 17;

    do {
    const carta = pedirCarta();

    puntosComputadora = puntosComputadora + valorCarta( carta );
    puntosHTML[1].innerText = puntosComputadora;
    
    const imgCarta = document.createElement('img');
    imgCarta.src = `assets/cartas/${ carta }.png`; // 3H, JD
    imgCarta.classList.add('carta');   
    divCartasComputadora.append( imgCarta );

    if( puntosMinimos > 21 ) {
        break;
    }

   } while( (puntosComputadora < objetivoComputadora) && (puntosMinimos <= 21) );

   setTimeout(() => {
   if (rondaTerminada) return;
   rondaTerminada = true;

// Se determina el resultado de la ronda según los puntos obtenidos por el jugador y la computadora
   let resultado;
   if (puntosMinimos > 21) {
    resultado = 'Computadora gana';
   } else if (puntosComputadora > 21) {
    resultado = 'Jugador gana';
   } else if (puntosComputadora === puntosMinimos) {
    resultado = 'Nadie gana :(';
   } else if (puntosMinimos > puntosComputadora) {
    resultado = 'Jugador gana';
   } else {
    resultado = 'Computadora gana';
   }

// Se actualizan las vidas de los jugadores en el modo competitivo|
   if (modoJuego === 'competitivo') {
        if (resultado === 'Jugador gana') {
            vidasComputadora--;
        } else if (resultado === 'Computadora gana') {
            vidasJugador--;
        }
        actualizarVidas();
        btnPedir.disabled = true;
        btnDetener.disabled = true;

        if (vidasJugador === 0 || vidasComputadora === 0) {
            resultado += vidasJugador === 0
                ? '. ¡La computadora gana!'
                : '. ¡Ganaste!';
        } else {
            btnSiguienteRonda.disabled = false;
            resultado += '. Presiona "Siguiente Ronda" para continuar.';
        }
   }
   alert(resultado);
   }, 10);

 }

 // Eventos
 // Se selecciona la dificultad y se bloquean los botones de 
 // dificultad una vez se active el juego
const seleccionarDificultad = (nuevaDificultad, botonSeleccionado, nombreDificultad) => {
    dificultad = nuevaDificultad;
    dificultadSeleccionadaHTML.innerText = `Seleccionada: ${nombreDificultad}`;
    botonesDificultad.forEach((boton) => {
        boton.setAttribute('aria-pressed', boton === botonSeleccionado);
    });
    if (modoJuego === 'competitivo' &&
        (vidasJugador === 0 || vidasComputadora === 0)) return;

    bloquearDificultad(true);
    if (modoJuego === 'competitivo') {
        reiniciarRonda();
        btnPedir.disabled = false;
        btnDetener.disabled = false;
    }
};

// Se agregan los eventos a los botones de dificultad y modos de juego
btnFacil.addEventListener('click', () => seleccionarDificultad('facil', btnFacil, 'Fácil'));
btnMedio.addEventListener('click', () => seleccionarDificultad('medio', btnMedio, 'Medio'));
btnDificil.addEventListener('click', () => seleccionarDificultad('dificil', btnDificil, 'Difícil'));

//Parametros del modo de juego infinito y competitivo, se ocultan o muestran elementos segun el modo seleccionado
btnModoInfinito.addEventListener('click', () => {
    modoJuego = 'infinito';
    selectorDificultad.hidden = false;
    btnSiguienteRonda.hidden = true;
    vidasJugadorHTML.hidden = true;
    vidasComputadoraHTML.hidden = true;
    modalInicio.close();
    reiniciarRonda();
    btnPedir.disabled = false;
    btnDetener.disabled = false;
});

btnModoCompetitivo.addEventListener('click', () => {
    modoJuego = 'competitivo';
    vidasJugador = 3;
    vidasComputadora = 3;
    actualizarVidas();
    vidasJugadorHTML.hidden = false;
    vidasComputadoraHTML.hidden = false;
    btnSiguienteRonda.hidden = false;
    selectorDificultad.hidden = false;
    bloquearDificultad(false);
    reiniciarRonda();
    modalInicio.close();
});

// Se evita que el modal se cierre al presionar la tecla ESC
modalInicio.addEventListener('cancel', (evento) => evento.preventDefault());
btnModoJuego.addEventListener('click', volverAlMenuPrincipal);

// Se agregan los eventos a los botones de pedir carta, detener y nuevo juego
btnPedir.addEventListener('click', () => {
    if (rondaTerminada || modoJuego === null || btnPedir.disabled) return;
    if (modoJuego === 'infinito') bloquearDificultad(true);

    const carta = pedirCarta();

    puntosJugador = puntosJugador + valorCarta( carta );
    puntosHTML[0].innerText = puntosJugador;
    
    const imgCarta = document.createElement('img');
    imgCarta.src = `assets/cartas/${ carta }.png`; // 3H, JD
    imgCarta.classList.add('carta');   
    divCartasJugador.append( imgCarta );

    if ( puntosJugador > 21 ) {
        console.warn('Lo siento mucho, perdiste');
        btnPedir.disabled = true;
        btnDetener.disabled = true;

        turnoComputadora( puntosJugador );

    } else if ( puntosJugador === 21 ) {
        console.warn('21, genial!');
        btnPedir.disabled = true;
        btnDetener.disabled = true;
        turnoComputadora( puntosJugador );
    }
    
    });

// Se agrega el evento al boton de detener, que desactiva los botones de pedir y detener y llama a la funcion turnoComputadora
btnDetener.addEventListener('click', () => {
    if (rondaTerminada || modoJuego === null || btnDetener.disabled) return;

    btnPedir.disabled = true;
    btnDetener.disabled = true;

    turnoComputadora( puntosJugador );
});

// Se agrega el evento al boton de nuevo juego, que reinicia las vidas y la ronda si el modo de juego es competitivo, 
// o solo reinicia la ronda si es infinito
btnNuevo.addEventListener('click', () => {
    console.clear();
    if (modoJuego === null) return;

    if (modoJuego === 'competitivo') {
        vidasJugador = 3;
        vidasComputadora = 3;
        actualizarVidas();
        bloquearDificultad(false);
        reiniciarRonda();
        btnPedir.disabled = true;
        btnDetener.disabled = true;
        return;
    }

    bloquearDificultad(false);
    reiniciarRonda();
    btnPedir.disabled = false;
    btnDetener.disabled = false;
});

// Se agrega el evento al boton de siguiente ronda, que reinicia la ronda si el modo de juego es competitivo y la ronda ha terminado
btnSiguienteRonda.addEventListener('click', () => {
    if (modoJuego !== 'competitivo' || !rondaTerminada ||
        vidasJugador === 0 || vidasComputadora === 0) return;

    reiniciarRonda();
    btnPedir.disabled = false;
    btnDetener.disabled = false;
});

volverAlMenuPrincipal();