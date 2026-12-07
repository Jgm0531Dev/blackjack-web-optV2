import { pedirCarta, valorCarta, crearCartaHTML } from './';

/**
 * Turno de la computadora
 * @param {Number} puntosMinimos puntos mínimos que la computadora necesita para ganar
 * @param {Number} objetivoComputadora puntos en los que se detiene según la dificultad (extra)
 * @param {HTMLElement} puntosHTML elemento HTML para mostrar los puntos
 * @param {HTMLElement} divCartasComputadora elemento HTML para mostrar las cartas
 * @param {Array<String>} deck
 * @returns {Number} puntos finales de la computadora
 */
export const turnoComputadora = ( puntosMinimos, objetivoComputadora, puntosHTML, divCartasComputadora, deck = [] ) => {

    if ( puntosMinimos === undefined ) throw new Error('Puntos mínimos son necesarios');
    if ( !puntosHTML ) throw new Error('Argumento puntosHTML es necesario');
    if ( !divCartasComputadora ) throw new Error('Argumento divCartasComputadora es necesario');

    let puntosComputadora = 0;

    do {
        const carta = pedirCarta( deck );

        puntosComputadora = puntosComputadora + valorCarta( carta );
        puntosHTML.innerText = puntosComputadora;

        const imgCarta = crearCartaHTML( carta );
        divCartasComputadora.append( imgCarta );

        if ( puntosMinimos > 21 ) {
            break;
        }

    } while ( ( puntosComputadora < objetivoComputadora ) && ( puntosMinimos <= 21 ) );

    return puntosComputadora;
};
