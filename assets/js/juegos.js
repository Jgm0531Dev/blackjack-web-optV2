/**
 * 2C = Two of Clubs (Tréboles)
 * 2D = Two of Diamonds (Diamantes)
 * 2H = Two of Hearts (Corazones)
 * 2S = Two of Spades (Espadas)
 */

// Patrón módulo (videos 45-47): todo vive dentro de una función anónima
// autoinvocada, así nada queda en el objeto global y no se puede
// modificar desde la consola del navegador.
const miModulo = (() => {
    'use strict';

    let deck = [];
    const tipos      = ['C', 'D', 'H', 'S'],
          especiales = ['A', 'J', 'Q', 'K'];

    // Turno: 0 = jugador, el último = computadora
    let puntosJugadores = [];

    // Extras: modos de juego, dificultad y vidas
    let dificultad = 'medio';
    let modoJuego = null;
    let vidasJugador = 3;
    let vidasComputadora = 3;
    let rondaTerminada = false;

    // Referencias del HTML
    const btnPedir          = document.querySelector('#btnPedir'),
          btnDetener        = document.querySelector('#btnDetener'),
          btnNuevo          = document.querySelector('#btnNuevoJuego'),
          btnSiguienteRonda = document.querySelector('#btnSiguienteRonda');

    const btnFacil   = document.querySelector('#btnFacil'),
          btnMedio   = document.querySelector('#btnMedio'),
          btnDificil = document.querySelector('#btnDificil'),
          botonesDificultad = [btnFacil, btnMedio, btnDificil];

    const btnModoJuego       = document.querySelector('#btnModoJuego'),
          btnModoInfinito    = document.querySelector('#btnModoInfinito'),
          btnModoCompetitivo = document.querySelector('#btnModoCompetitivo'),
          modalInicio        = document.querySelector('#modalInicio');

    const dificultadSeleccionadaHTML = document.querySelector('#dificultadSeleccionada'),
          selectorDificultad         = document.querySelector('#selectorDificultad'),
          vidasJugadorHTML           = document.querySelector('#vidasJugador'),
          vidasComputadoraHTML       = document.querySelector('#vidasComputadora');

    const divCartasJugadores = document.querySelectorAll('.divCartas'),
          puntosHTML         = document.querySelectorAll('small');

    // Esta función inicializa una ronda (antes: reiniciarRonda)
    const inicializarJuego = ( numJugadores = 2 ) => {
        deck = crearDeck();

        puntosJugadores = [];
        for ( let i = 0; i < numJugadores; i++ ) {
            puntosJugadores.push(0);
        }

        puntosHTML.forEach( elem => elem.innerText = 0 );
        divCartasJugadores.forEach( elem => elem.innerHTML = '' );

        rondaTerminada = false;
        btnSiguienteRonda.disabled = true;
        btnPedir.disabled   = modoJuego === 'competitivo';
        btnDetener.disabled = modoJuego === 'competitivo';
    };

    // Esta función crea un nuevo deck
    const crearDeck = () => {
        deck = [];
        for ( let i = 2; i <= 10; i++ ) {
            for ( let tipo of tipos ) {
                deck.push( i + tipo );
            }
        }

        for ( let tipo of tipos ) {
            for ( let esp of especiales ) {
                deck.push( esp + tipo );
            }
        }
        return _.shuffle( deck );
    };

    // Esta función permite tomar una carta
    const pedirCarta = () => {
        if ( deck.length === 0 ) {
            throw 'No hay cartas en el deck';
        }
        return deck.pop();
    };

    // Si es número devuelve el número, si es A devuelve 11 y si es J, Q o K devuelve 10
    const valorCarta = ( carta ) => {
        const valor = carta.substring( 0, carta.length - 1 );
        return ( isNaN( valor ) )
            ? ( valor === 'A' ) ? 11 : 10
            : valor * 1;
    };

    // Suma la carta a los puntos del turno indicado y actualiza el HTML
    const acumularPuntos = ( carta, turno ) => {
        puntosJugadores[turno] = puntosJugadores[turno] + valorCarta( carta );
        puntosHTML[turno].innerText = puntosJugadores[turno];
        return puntosJugadores[turno];
    };

    // Dibuja la carta en el contenedor del turno indicado
    const crearCarta = ( carta, turno ) => {
        const imgCarta = document.createElement('img');
        imgCarta.src = `assets/cartas/${ carta }.png`; // 3H, JD
        imgCarta.classList.add('carta');
        divCartasJugadores[turno].append( imgCarta );
    };

    // Extra: dibujado de las vidas con corazones
    const dibujarCorazones = ( contenedor, vidas ) => {
        contenedor.innerHTML = '';
        for ( let i = 0; i < vidas; i++ ) {
            const corazon = document.createElement('img');
            corazon.src = 'assets/img/Corazon-Cutout.png';
            corazon.alt = '';
            corazon.classList.add('corazon');
            contenedor.append( corazon );
        }
    };

    const actualizarVidas = () => {
        dibujarCorazones( vidasJugadorHTML, vidasJugador );
        dibujarCorazones( vidasComputadoraHTML, vidasComputadora );
    };

    // Extra: bloqueo de los botones de dificultad una vez iniciado el juego
    const bloquearDificultad = ( bloqueada ) => {
        botonesDificultad.forEach( boton => boton.disabled = bloqueada );
    };

    // Extra: la computadora se detiene según la dificultad seleccionada
    // fácil: 15, medio: 17, difícil: 17 o los puntos del jugador (lo que sea mayor)
    const obtenerObjetivoComputadora = ( puntosMinimos ) => {
        if ( dificultad === 'facil' ) return 15;
        if ( dificultad === 'dificil' ) return Math.max( 17, puntosMinimos );
        return 17;
    };

    const determinarGanador = () => {
        const [ puntosMinimos, puntosComputadora ] = puntosJugadores;

        setTimeout( () => {
            if ( rondaTerminada ) return;
            rondaTerminada = true;

            let resultado;
            if ( puntosMinimos > 21 ) {
                resultado = 'Computadora gana';
            } else if ( puntosComputadora > 21 ) {
                resultado = 'Jugador gana';
            } else if ( puntosComputadora === puntosMinimos ) {
                resultado = 'Nadie gana :(';
            } else if ( puntosMinimos > puntosComputadora ) {
                resultado = 'Jugador gana';
            } else {
                resultado = 'Computadora gana';
            }

            // Extra: se actualizan las vidas en el modo competitivo
            if ( modoJuego === 'competitivo' ) {
                if ( resultado === 'Jugador gana' ) {
                    vidasComputadora--;
                } else if ( resultado === 'Computadora gana' ) {
                    vidasJugador--;
                }
                actualizarVidas();
                btnPedir.disabled = true;
                btnDetener.disabled = true;

                if ( vidasJugador === 0 || vidasComputadora === 0 ) {
                    resultado += vidasJugador === 0
                        ? '. ¡La computadora gana!'
                        : '. ¡Ganaste!';
                } else {
                    btnSiguienteRonda.disabled = false;
                    resultado += '. Presiona "Siguiente Ronda" para continuar.';
                }
            }
            alert( resultado );
        }, 100 );
    };

    // Turno de la computadora
    const turnoComputadora = ( puntosMinimos ) => {
        if ( rondaTerminada ) return;

        const objetivoComputadora = obtenerObjetivoComputadora( puntosMinimos );
        const turnoCPU = puntosJugadores.length - 1;
        let puntosComputadora = 0;

        do {
            const carta = pedirCarta();
            puntosComputadora = acumularPuntos( carta, turnoCPU );
            crearCarta( carta, turnoCPU );
        } while ( ( puntosComputadora < objetivoComputadora ) && ( puntosMinimos <= 21 ) );

        determinarGanador();
    };

    // Extra: volver al menú principal (botón "Modo de Juego")
    const volverAlMenuPrincipal = () => {
        modoJuego = null;
        vidasJugador = 3;
        vidasComputadora = 3;
        dificultad = 'medio';
        dificultadSeleccionadaHTML.innerText = 'Seleccionada: Medio';
        botonesDificultad.forEach( boton => {
            boton.setAttribute('aria-pressed', boton === btnMedio);
        });
        bloquearDificultad( false );
        selectorDificultad.hidden = false;
        btnSiguienteRonda.hidden = true;
        vidasJugadorHTML.hidden = true;
        vidasComputadoraHTML.hidden = true;
        actualizarVidas();
        inicializarJuego();
        btnPedir.disabled = true;
        btnDetener.disabled = true;
        modalInicio.showModal();
    };

    // Extra: selección de dificultad
    const seleccionarDificultad = ( nuevaDificultad, botonSeleccionado, nombreDificultad ) => {
        dificultad = nuevaDificultad;
        dificultadSeleccionadaHTML.innerText = `Seleccionada: ${ nombreDificultad }`;
        botonesDificultad.forEach( boton => {
            boton.setAttribute('aria-pressed', boton === botonSeleccionado);
        });
        if ( modoJuego === 'competitivo' &&
            ( vidasJugador === 0 || vidasComputadora === 0 ) ) return;

        bloquearDificultad( true );
        if ( modoJuego === 'competitivo' ) {
            inicializarJuego();
            btnPedir.disabled = false;
            btnDetener.disabled = false;
        }
    };

    // Eventos
    btnFacil.addEventListener('click', () => seleccionarDificultad('facil', btnFacil, 'Fácil'));
    btnMedio.addEventListener('click', () => seleccionarDificultad('medio', btnMedio, 'Medio'));
    btnDificil.addEventListener('click', () => seleccionarDificultad('dificil', btnDificil, 'Difícil'));

    btnModoInfinito.addEventListener('click', () => {
        modoJuego = 'infinito';
        selectorDificultad.hidden = false;
        btnSiguienteRonda.hidden = true;
        vidasJugadorHTML.hidden = true;
        vidasComputadoraHTML.hidden = true;
        modalInicio.close();
        inicializarJuego();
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
        bloquearDificultad( false );
        inicializarJuego();
        modalInicio.close();
    });

    // Se evita que el modal se cierre con la tecla ESC
    modalInicio.addEventListener('cancel', ( evento ) => evento.preventDefault());
    btnModoJuego.addEventListener('click', volverAlMenuPrincipal);

    btnPedir.addEventListener('click', () => {
        if ( rondaTerminada || modoJuego === null || btnPedir.disabled ) return;
        if ( modoJuego === 'infinito' ) bloquearDificultad( true );

        const carta = pedirCarta();
        const puntosJugador = acumularPuntos( carta, 0 );
        crearCarta( carta, 0 );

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

    btnDetener.addEventListener('click', () => {
        if ( rondaTerminada || modoJuego === null || btnDetener.disabled ) return;

        btnPedir.disabled = true;
        btnDetener.disabled = true;
        // Video 48: aquí quedaba "puntosJugador", que ya no existe
        turnoComputadora( puntosJugadores[0] );
    });

    btnNuevo.addEventListener('click', () => {
        console.clear();
        if ( modoJuego === null ) return;

        if ( modoJuego === 'competitivo' ) {
            vidasJugador = 3;
            vidasComputadora = 3;
            actualizarVidas();
            bloquearDificultad( false );
            inicializarJuego();
            btnPedir.disabled = true;
            btnDetener.disabled = true;
            return;
        }

        bloquearDificultad( false );
        inicializarJuego();
        btnPedir.disabled = false;
        btnDetener.disabled = false;
    });

    btnSiguienteRonda.addEventListener('click', () => {
        if ( modoJuego !== 'competitivo' || !rondaTerminada ||
            vidasJugador === 0 || vidasComputadora === 0 ) return;

        inicializarJuego();
        btnPedir.disabled = false;
        btnDetener.disabled = false;
    });

    volverAlMenuPrincipal();

    // Lo único público del módulo
    return {
        nuevoJuego: inicializarJuego
    };

})();
