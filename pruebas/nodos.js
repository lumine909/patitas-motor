const Nodo = require("../src/estructuras/Nodo.js");

const vacunacion = new Nodo({
    fecha: "02/02",
    motivo: "vacunación",
    veterinario: "Dra. Ríos",
    costo: 85000,
});

const controlPeso = new Nodo({
    fecha: "15/03",
    motivo: "control de peso",
    veterinario: "Dr. Gómez",
    costo: 40000,
});

const limpiezaDental = new Nodo({
    fecha: "20/05",
    motivo: "limpieza dental",
    veterinario: "Dra. Ríos",
    costo: 150000,
});

vacunacion.siguiente = controlPeso;
controlPeso.siguiente = limpiezaDental;

const cabeza = vacunacion;
const formatearPesos = (valor) => `$${valor.toLocaleString("es-CO")}`;

console.log("Historial clínico de Lola:");
let actual = cabeza;
while (actual !== null) {
    const atencion = actual.dato;
    console.log(
        `${atencion.fecha} | ${atencion.motivo} | ${atencion.veterinario} | ${formatearPesos(atencion.costo)}`
    );
    actual = actual.siguiente;
}

let costoTotal = 0;
actual = cabeza;
while (actual !== null) {
    costoTotal += actual.dato.costo;
    actual = actual.siguiente;
}
console.log(`Costo total del historial: ${formatearPesos(costoTotal)}`);

vacunacion.siguiente = null;
console.log("\nRecorrido después de perder el enlace del primer nodo:");
actual = cabeza;
while (actual !== null) {
    console.log(`${actual.dato.fecha} | ${actual.dato.motivo}`);
    actual = actual.siguiente;
}
