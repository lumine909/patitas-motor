const assert = require("node:assert/strict");
const Recepcion = require("../src/dominio/Recepcion.js");

const recepcion = new Recepcion();
assert.equal(recepcion.llamarSiguiente(), null);

const generalTemprano = { mascota: "Toby", tipo: "General" };
const urgenciaTemprana = { mascota: "Luna", tipo: "Urgencia" };
const urgenciaTardia = { mascota: "Kira", tipo: "Urgencia" };
const generalTardio = { mascota: "Max", tipo: "General" };

recepcion.registrarLlegada(generalTemprano);
recepcion.registrarLlegada(urgenciaTemprana);
recepcion.registrarLlegada(urgenciaTardia);
recepcion.registrarLlegada(generalTardio);

assert.equal(recepcion.llamarSiguiente(), urgenciaTemprana);
assert.equal(recepcion.llamarSiguiente(), urgenciaTardia);
assert.equal(recepcion.llamarSiguiente(), generalTemprano);
assert.equal(recepcion.llamarSiguiente(), generalTardio);
assert.equal(recepcion.llamarSiguiente(), null);

console.log("OK: prioridad de urgencias, FIFO por tipo y sala vacía.");
