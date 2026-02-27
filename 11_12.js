"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function numero(numero) {
    return new Promise((resolve, reject) => {
        if (numero > 0) {
            resolve(numero * 5);
        }
        else {
            reject("Error: El número debe ser mayor a 0.");
        }
    });
}
numero(2)
    .then(resultado => console.log(`El resultado es: ${resultado}`))
    .catch(error => console.error(error));
//# sourceMappingURL=11_12.js.map