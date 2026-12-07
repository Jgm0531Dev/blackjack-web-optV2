/**
 * Obtener el valor de la carta
 * @param {String} carta Ejemplo: '10H', 'KD', 'AS'
 * @returns {Number} valor de la carta (A = 11; J, Q y K = 10)
 */
export const valorCarta = ( carta ) => {
    const valor = carta.substring( 0, carta.length - 1 );
    return ( isNaN( valor ) )
        ? ( valor === 'A' ) ? 11 : 10
        : valor * 1;
};
