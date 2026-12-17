const assert = require("node:assert/strict");
const Cola = require("../src/estructuras/Cola.js");
const ListaEnlazada = require("../src/estructuras/ListaEnlazada.js");
const Nodo = require("../src/estructuras/Nodo.js");
const Pila = require("../src/estructuras/Pila.js");
const Editor = require("../src/dominio/Editor.js");
const Recepcion = require("../src/dominio/Recepcion.js");
const RegistroClinico = require("../src/dominio/RegistroClinico.js");
const {
    buscarServicio,
    catalogo,
    precioPaquete,
    rutaDeServicio,
    serviciosEnRango,
} = require("../src/dominio/catalogo.js");
const { simularManana } = require("../src/simulacion.js");

function capturarSalida(callback) {
    const salida = [];
    const logOriginal = console.log;
    console.log = (...valores) => salida.push(valores.join(" "));

    try {
        callback();
    } finally {
        console.log = logOriginal;
    }

    return salida;
}

const pruebas = [
    {
        nombre: "Nodo",
        ejecutar() {
            const nodo = new Nodo("atención");
            assert.equal(nodo.dato, "atención");
            assert.equal(nodo.siguiente, null);
        },
    },
    {
        nombre: "ListaEnlazada",
        ejecutar() {
            const lista = new ListaEnlazada();
            assert.equal(lista.estaVacia(), true);
            assert.equal(lista.buscar(() => true), null);
            lista.agregarAlFinal({ costo: 10 });
            lista.agregarAlFinal({ costo: 20 });
            assert.equal(lista.obtenerTamanio(), 2);
            assert.equal(lista.tamanioRecursivo(), 2);
            assert.equal(lista.costoTotalRecursivo(), 30);
            assert.equal(lista.eliminarEn(0).costo, 10);
            assert.equal(lista.cola.dato.costo, 20);
            assert.equal(lista.eliminarEn(0).costo, 20);
            assert.equal(lista.cabeza, null);
            assert.equal(lista.cola, null);
        },
    },
    {
        nombre: "Cola",
        ejecutar() {
            const cola = new Cola();
            assert.equal(cola.desencolar(), null);
            assert.equal(cola.verFrente(), null);
            const primero = { mascota: "Lola" };
            const segundo = { mascota: "Toby" };
            cola.encolar(primero);
            cola.encolar(segundo);
            assert.equal(cola.tamanio(), 2);
            assert.equal(cola.desencolar(), primero);
            assert.equal(cola.desencolar(), segundo);
            assert.equal(cola.final, null);
            assert.equal(cola.estaVacia(), true);
        },
    },
    {
        nombre: "Pila",
        ejecutar() {
            const pila = new Pila();
            assert.equal(pila.desapilar(), null);
            assert.equal(pila.verTope(), null);
            pila.apilar("A");
            pila.apilar("B");
            assert.equal(pila.tamanio(), 2);
            assert.equal(pila.desapilar(), "B");
            assert.equal(pila.desapilar(), "A");
            assert.equal(pila.estaVacia(), true);
        },
    },
    {
        nombre: "RegistroClinico",
        ejecutar() {
            const registro = new RegistroClinico();
            assert.equal(registro.obtenerHistorial("Lola"), null);
            registro.registrarAtencion("Lola", { motivo: "Control" });
            assert.equal(registro.obtenerHistorial("Lola").obtenerTamanio(), 1);
            assert.deepEqual(registro.obtenerMascotas(), ["Lola"]);
        },
    },
    {
        nombre: "Recepcion",
        ejecutar() {
            const recepcion = new Recepcion();
            const salidaVacia = capturarSalida(() => {
                assert.equal(recepcion.llamarSiguiente(), null);
            });
            assert.match(salidaVacia.join("\n"), /Sala de espera vacía/);

            const general = { mascota: "Toby", tipo: "General" };
            const urgencia = { mascota: "Luna", tipo: "Urgencia" };
            recepcion.registrarLlegada(general);
            recepcion.registrarLlegada(urgencia);
            assert.equal(recepcion.llamarSiguiente(), urgencia);
            assert.equal(recepcion.llamarSiguiente(), general);
        },
    },
    {
        nombre: "Editor",
        ejecutar() {
            const editor = new Editor();
            assert.equal(editor.deshacer(), false);
            assert.equal(editor.rehacer(), false);

            const atencionA = { motivo: "A" };
            const atencionB = { motivo: "B" };
            editor.agregar("Lola", atencionA);
            assert.equal(editor.deshacer(), true);
            assert.equal(editor.registro.obtenerHistorial("Lola"), null);
            assert.equal(editor.rehacer(), true);
            assert.equal(editor.eliminar("Lola", (dato) => dato === atencionA), atencionA);
            assert.equal(editor.deshacer(), true);
            editor.agregar("Lola", atencionB);
            assert.equal(editor.rehacer(), false);
            assert.deepEqual(
                editor.registro.obtenerHistorial("Lola").aArreglo(),
                [atencionA, atencionB]
            );
        },
    },
    {
        nombre: "Catálogo",
        ejecutar() {
            assert.equal(buscarServicio(catalogo, "Peluquería"), null);
            assert.deepEqual(rutaDeServicio(catalogo, "Gata"), [
                "Patitas",
                "Cirugías",
                "Esterilización",
                "Gata",
            ]);
            assert.equal(rutaDeServicio(catalogo, "Peluquería"), null);
            const cirugias = catalogo.subcategorias.find(
                (categoria) => categoria.nombre === "Cirugías"
            );
            assert.equal(precioPaquete(cirugias), 702000);
            assert.equal(serviciosEnRango(catalogo, 80000, 150000).length, 5);
        },
    },
    {
        nombre: "Simulación",
        ejecutar() {
            const { atenciones } = simularManana();
            assert.equal(atenciones.length, 7);
            assert.equal(atenciones[0].mascota, "Toby");
            assert.equal(atenciones[1].mascota, "Luna");
            assert.deepEqual(simularManana([]).atenciones, []);
        },
    },
];

let fallas = 0;
for (const prueba of pruebas) {
    try {
        prueba.ejecutar();
        console.log(`OK: ${prueba.nombre}`);
    } catch (error) {
        fallas += 1;
        console.error(`FALLA: ${prueba.nombre} — ${error.message}`);
    }
}

if (fallas > 0) {
    process.exitCode = 1;
}
