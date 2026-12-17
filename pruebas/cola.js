const assert = require("node:assert/strict");
const Cola = require("../src/estructuras/Cola.js");

const turnos = [
    {
        mascota: "Lola",
        tutor: "Ana",
        horaLlegada: "09:00",
        motivo: "Vacunación",
    },
    {
        mascota: "Toby",
        tutor: "Luis",
        horaLlegada: "09:05",
        motivo: "Control",
    },
    {
        mascota: "Mía",
        tutor: "Sofía",
        horaLlegada: "09:10",
        motivo: "Consulta",
    },
    {
        mascota: "Max",
        tutor: "Diego",
        horaLlegada: "09:15",
        motivo: "Revisión",
    },
    {
        mascota: "Luna",
        tutor: "Carla",
        horaLlegada: "09:20",
        motivo: "Desparasitación",
    },
];

const cola = new Cola();
assert.equal(cola.estaVacia(), true);
assert.equal(cola.tamanio(), 0);
assert.equal(cola.verFrente(), null);
assert.equal(cola.desencolar(), null);
assert.equal(cola.frente, null);
assert.equal(cola.final, null);

for (let indice = 0; indice < turnos.length; indice += 1) {
    cola.encolar(turnos[indice]);
    assert.equal(cola.tamanio(), indice + 1);
    assert.equal(cola.estaVacia(), false);
    assert.equal(cola.verFrente(), turnos[0]);
    assert.equal(cola.frente.dato, turnos[0]);
    assert.equal(cola.final.dato, turnos[indice]);
    assert.equal(cola.final.siguiente, null);
}

for (let indice = 0; indice < turnos.length; indice += 1) {
    assert.equal(cola.desencolar(), turnos[indice]);
    assert.equal(cola.tamanio(), turnos.length - indice - 1);

    if (indice < turnos.length - 1) {
        assert.equal(cola.verFrente(), turnos[indice + 1]);
        assert.equal(cola.frente.dato, turnos[indice + 1]);
    }
}

assert.equal(cola.estaVacia(), true);
assert.equal(cola.verFrente(), null);
assert.equal(cola.frente, null);
assert.equal(cola.final, null);
assert.equal(cola.tamanio(), 0);
assert.equal(cola.desencolar(), null);

const cantidadBenchmark = 100_000;
const turnosBenchmark = Array.from({ length: cantidadBenchmark }, (_, indice) => ({
    mascota: `Mascota ${indice + 1}`,
    tutor: "Tutor de prueba",
    horaLlegada: "10:00",
    motivo: "Medición de rendimiento",
}));

const colaBenchmark = new Cola();
console.time("Cola enlazada - encolar 100.000");
for (const turno of turnosBenchmark) {
    colaBenchmark.encolar(turno);
}
console.timeEnd("Cola enlazada - encolar 100.000");

console.time("Cola enlazada - desencolar 100.000");
for (let indice = 0; indice < cantidadBenchmark; indice += 1) {
    colaBenchmark.desencolar();
}
console.timeEnd("Cola enlazada - desencolar 100.000");
assert.equal(colaBenchmark.estaVacia(), true);
assert.equal(colaBenchmark.frente, null);
assert.equal(colaBenchmark.final, null);

const arreglo = [];
console.time("Arreglo - encolar 100.000 con push");
for (const turno of turnosBenchmark) {
    arreglo.push(turno);
}
console.timeEnd("Arreglo - encolar 100.000 con push");

console.time("Arreglo - desencolar 100.000 con shift");
for (let indice = 0; indice < cantidadBenchmark; indice += 1) {
    arreglo.shift();
}
console.timeEnd("Arreglo - desencolar 100.000 con shift");
assert.equal(arreglo.length, 0);

console.log("OK: cinco turnos respetan FIFO y la cola conserva sus referencias.");
