"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const promesa = new Promise((res, rej) => {
    setTimeout(() => {
        if (Math.random() > 0.5) {
            res("Resolvio la promesa");
        }
        else {
            rej("Rechazo la promesa");
        }
    }, 5000);
});
console.log("Esperando la promesa...");
promesa
    .then((mensaje) => {
    console.log(mensaje);
})
    .catch((mensaje) => {
    console.log(mensaje);
});
//# sourceMappingURL=promesas.js.map