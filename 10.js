"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function recibirNumero(numero, callback) {
    if (numero > 0) {
        callback(numero);
    }
    else {
        console.error("Error: El número tiene que ser positivo.");
    }
}
recibirNumero(-2, (num) => console.log(`El número es: ${num}`));
//# sourceMappingURL=10.js.map