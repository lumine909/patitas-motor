const assert = require("node:assert/strict");
const ListaEnlazada = require("../src/estructuras/ListaEnlazada.js");
const RegistroClinico = require("../src/dominio/RegistroClinico.js");

const datosPorMascota = {
    Lola: [
        { fecha: "02/02", motivo: "Vacunación anual", costo: 85000 },
        { fecha: "15/03", motivo: "Control de peso", costo: 40000 },
        { fecha: "20/05", motivo: "Limpieza dental", costo: 150000 },
    ],
    Toby: [
        { fecha: "10/01", motivo: "Consulta por cojera", costo: 60000 },
        { fecha: "12/01", motivo: "Radiografía de pata", costo: 120000 },
        { fecha: "05/04", motivo: "Vacunación anual", costo: 85000 },
    ],
    "Mía": [
        { fecha: "18/02", motivo: "Esterilización", costo: 280000 },
        { fecha: "25/02", motivo: "Control posquirúrgico", costo: 0 },
    ],
};

const registro = new RegistroClinico();
for (const [mascota, atenciones] of Object.entries(datosPorMascota)) {
    for (const atencion of atenciones) {
        registro.registrarAtencion(mascota, atencion);
    }
}

function capturarImpresion(imprimir) {
    const lineas = [];
    const consoleLogOriginal = console.log;
    console.log = (dato) => lineas.push(dato);

    try {
        imprimir();
    } finally {
        console.log = consoleLogOriginal;
    }

    return lineas;
}

const condicionVacunacion = (atencion) =>
    atencion.motivo.toLowerCase().includes("vacunación");

for (const mascota of registro.obtenerMascotas()) {
    const historial = registro.obtenerHistorial(mascota);
    const atenciones = datosPorMascota[mascota];
    let tamanioIterativo = 0;
    let costoIterativo = 0;

    historial.recorrer((atencion) => {
        tamanioIterativo += 1;
        costoIterativo += atencion.costo;
    });

    assert.equal(historial.tamanioRecursivo(), tamanioIterativo, `${mascota}: tamaño`);
    assert.equal(historial.tamanioRecursivo(), historial.obtenerTamanio());
    assert.equal(
        historial.costoTotalRecursivo(),
        costoIterativo,
        `${mascota}: costo total`
    );
    assert.equal(
        historial.buscarRecursivo(condicionVacunacion),
        historial.buscar(condicionVacunacion),
        `${mascota}: búsqueda de vacunación`
    );

    const servicioRecursivo = capturarImpresion(() => historial.imprimirAlReves());
    const servicioIterativo = capturarImpresion(() =>
        historial.imprimirAlRevesIterativo()
    );
    const ordenInverso = atenciones.slice().reverse();
    assert.deepEqual(servicioRecursivo, ordenInverso, `${mascota}: impresión recursiva`);
    assert.deepEqual(servicioIterativo, ordenInverso, `${mascota}: impresión iterativa`);
}

const historialVacio = new ListaEnlazada();
assert.equal(historialVacio.tamanioRecursivo(), 0);
assert.equal(historialVacio.costoTotalRecursivo(), 0);
assert.equal(historialVacio.buscarRecursivo(() => true), null);
assert.deepEqual(capturarImpresion(() => historialVacio.imprimirAlReves()), []);
assert.throws(() => historialVacio.buscarRecursivo(null), TypeError);

const historialGrande = new ListaEnlazada();
for (let indice = 0; indice < 100_000; indice += 1) {
    historialGrande.agregarAlFinal({ costo: 1 });
}
assert.equal(historialGrande.obtenerTamanio(), 100_000);

let errorDePila = null;
try {
    historialGrande.tamanioRecursivo();
} catch (error) {
    if (!(error instanceof RangeError)) {
        throw error;
    }
    errorDePila = error;
}

assert.ok(errorDePila, "100.000 llamadas recursivas deben desbordar la pila");
assert.match(errorDePila.message, /Maximum call stack size exceeded/);
console.log(`100.000 nodos: ${errorDePila.name}: ${errorDePila.message}`);
console.log("OK: equivalencia iterativa/recursiva para Lola, Toby y Mía.");
