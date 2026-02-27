"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function procesarNotas(notas) {
    return new Promise((resolve, reject) => {
        const promedio = notas.reduce((acc, nota) => acc + nota, 0) / notas.length;
        if (promedio >= 3) {
            resolve(`El promedio es ${promedio}. ¡Aprobado!`);
        }
        else {
            reject(`El promedio es ${promedio}. Reprobado.`);
        }
    });
}
procesarNotas([2, 3, 2])
    .then(mensaje => console.log(mensaje))
    .catch(error => console.error(error));
//# sourceMappingURL=13.js.map