const assert = require("node:assert/strict");
const {
    catalogo,
    agregarOftalmologia,
    buscarServicio,
    contarServicios,
    listarCatalogo,
    profundidad,
    precioPaquete,
    rutaDeServicio,
    serviciosEnRango,
} = require("../src/dominio/catalogo.js");

assert.equal(contarServicios(catalogo), 9);
assert.equal(profundidad(catalogo), 3);

const consultaGeneral = buscarServicio(catalogo, "Consulta general");
assert.deepEqual(consultaGeneral, {
    nombre: "Consulta general",
    precio: 60000,
});
assert.equal(buscarServicio(catalogo, "Gata").precio, 280000);
assert.equal(buscarServicio(catalogo, "Peluquería"), null);
assert.deepEqual(rutaDeServicio(catalogo, "Gata"), [
    "Patitas",
    "Cirugías",
    "Esterilización",
    "Gata",
]);
assert.deepEqual(rutaDeServicio(catalogo, "Peluquería"), null);

const servicioDirecto = { nombre: "Disponible", precio: 1000 };
const ramaNoVisitada = new Proxy(
    {},
    {
        get() {
            throw new Error("La búsqueda recorrió una rama innecesaria");
        },
    }
);
assert.equal(
    buscarServicio(
        {
            nombre: "Prueba",
            servicios: [servicioDirecto],
            subcategorias: [ramaNoVisitada],
        },
        "Disponible"
    ),
    servicioDirecto,
    "buscarServicio retorna antes de recorrer subcategorías"
);

const cirugias = catalogo.subcategorias.find(
    (categoria) => categoria.nombre === "Cirugías"
);
assert.equal(contarServicios(cirugias), 3);
assert.equal(profundidad(cirugias), 2);
assert.equal(precioPaquete(cirugias), 702000);

assert.deepEqual(
    serviciosEnRango(catalogo, 80000, 150000).map((servicio) => servicio.nombre),
    [
        "Consulta a domicilio",
        "Dermatología",
        "Cardiología",
        "Con anestesia",
        "Triple felina",
    ]
);

const categoriaVacia = {
    nombre: "Sin servicios",
    servicios: [],
    subcategorias: [],
};
assert.equal(buscarServicio(categoriaVacia, "Peluquería"), null);
assert.equal(rutaDeServicio(categoriaVacia, "Peluquería"), null);
assert.equal(precioPaquete(categoriaVacia), 0);
assert.deepEqual(serviciosEnRango(categoriaVacia, 0, 100000), []);

const lineasCatalogo = [];
const consoleLogOriginal = console.log;
console.log = (linea) => lineasCatalogo.push(linea);
try {
    listarCatalogo(catalogo);
} finally {
    console.log = consoleLogOriginal;
}

assert.ok(lineasCatalogo.includes("Patitas"));
assert.ok(lineasCatalogo.includes("  Consultas"));
assert.ok(lineasCatalogo.includes("    Especializada"));
assert.ok(lineasCatalogo.includes("      - Dermatología: $110.000"));
assert.ok(lineasCatalogo.includes("  Cirugías"));
assert.ok(lineasCatalogo.includes("  Vacunas"));

assert.equal(agregarOftalmologia(), true);
assert.equal(agregarOftalmologia(), false);
const consultas = catalogo.subcategorias.find(
    (categoria) => categoria.nombre === "Consultas"
);

assert.equal(contarServicios(catalogo), 10);
assert.equal(profundidad(catalogo), 4);
assert.deepEqual(rutaDeServicio(catalogo, "Evaluación ocular"), [
    "Patitas",
    "Consultas",
    "Especializada",
    "Oftalmología",
    "Evaluación ocular",
]);
assert.equal(buscarServicio(catalogo, "Evaluación ocular").precio, 95000);
assert.equal(precioPaquete(consultas), 436500);
assert.equal(serviciosEnRango(catalogo, 80000, 150000).length, 6);

lineasCatalogo.length = 0;
console.log = (linea) => lineasCatalogo.push(linea);
try {
    listarCatalogo(catalogo);
} finally {
    console.log = consoleLogOriginal;
}

assert.ok(lineasCatalogo.includes("      Oftalmología"));
assert.ok(lineasCatalogo.includes("        - Evaluación ocular: $95.000"));

console.log("OK: búsquedas, rutas, paquetes, rangos y funciones recursivas.");
