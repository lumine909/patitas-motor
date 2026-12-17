const assert = require("node:assert/strict");
const ListaEnlazada = require("../src/estructuras/ListaEnlazada.js");

function verificarEstado(lista, datosEsperados, caso) {
    assert.deepEqual(lista.aArreglo(), datosEsperados, `${caso}: orden de datos`);
    assert.equal(
        lista.obtenerTamanio(),
        datosEsperados.length,
        `${caso}: tamanio`
    );
    assert.equal(
        lista.estaVacia(),
        datosEsperados.length === 0,
        `${caso}: estaVacia`
    );

    if (datosEsperados.length === 0) {
        assert.equal(lista.cabeza, null, `${caso}: cabeza`);
        assert.equal(lista.cola, null, `${caso}: cola`);
        return;
    }

    assert.deepEqual(lista.cabeza.dato, datosEsperados[0], `${caso}: cabeza`);
    assert.deepEqual(
        lista.cola.dato,
        datosEsperados[datosEsperados.length - 1],
        `${caso}: cola`
    );
    assert.equal(lista.cola.siguiente, null, `${caso}: cola.siguiente`);

    if (datosEsperados.length === 1) {
        assert.equal(lista.cabeza, lista.cola, `${caso}: cabeza y cola coinciden`);
    }
}

const finalVacia = new ListaEnlazada();
verificarEstado(finalVacia, [], "final, lista vacía inicial");
finalVacia.agregarAlFinal("A");
verificarEstado(finalVacia, ["A"], "final, lista vacía");

const finalUnNodo = new ListaEnlazada();
finalUnNodo.agregarAlFinal("A");
verificarEstado(finalUnNodo, ["A"], "final, preparación de un nodo");
finalUnNodo.agregarAlFinal("B");
verificarEstado(finalUnNodo, ["A", "B"], "final, un nodo");

const finalVariosNodos = new ListaEnlazada();
finalVariosNodos.agregarAlFinal("A");
verificarEstado(finalVariosNodos, ["A"], "final, preparación del primer nodo");
finalVariosNodos.agregarAlFinal("B");
verificarEstado(finalVariosNodos, ["A", "B"], "final, preparación de varios nodos");
finalVariosNodos.agregarAlFinal("C");
verificarEstado(finalVariosNodos, ["A", "B", "C"], "final, varios nodos");

const inicioVacia = new ListaEnlazada();
verificarEstado(inicioVacia, [], "inicio, lista vacía inicial");
inicioVacia.agregarAlInicio("A");
verificarEstado(inicioVacia, ["A"], "inicio, lista vacía");

const inicioUnNodo = new ListaEnlazada();
inicioUnNodo.agregarAlFinal("A");
verificarEstado(inicioUnNodo, ["A"], "inicio, preparación de un nodo");
inicioUnNodo.agregarAlInicio("B");
verificarEstado(inicioUnNodo, ["B", "A"], "inicio, un nodo");

const inicioVariosNodos = new ListaEnlazada();
inicioVariosNodos.agregarAlFinal("A");
verificarEstado(inicioVariosNodos, ["A"], "inicio, preparación del primer nodo");
inicioVariosNodos.agregarAlFinal("B");
verificarEstado(inicioVariosNodos, ["A", "B"], "inicio, preparación de varios nodos");
inicioVariosNodos.agregarAlInicio("C");
verificarEstado(inicioVariosNodos, ["C", "A", "B"], "inicio, varios nodos");

const visitados = [];
inicioVariosNodos.recorrer((dato) => visitados.push(dato));
assert.deepEqual(visitados, ["C", "A", "B"], "recorrer ejecuta el callback en orden");
assert.throws(
    () => inicioVariosNodos.recorrer(null),
    TypeError,
    "recorrer requiere una función"
);

const listaBusqueda = new ListaEnlazada();
listaBusqueda.agregarAlFinal({ motivo: "vacunación", id: 1 });
listaBusqueda.agregarAlFinal({ motivo: "control", id: 2 });
listaBusqueda.agregarAlFinal({ motivo: "vacunación", id: 3 });
assert.equal(
    listaBusqueda.buscar((dato) => dato.motivo === "vacunación").id,
    1,
    "buscar devuelve el primer dato que cumple la condición"
);
assert.equal(
    listaBusqueda.buscar((dato) => dato.motivo === "desparasitación"),
    null,
    "buscar devuelve null si no encuentra coincidencias"
);
verificarEstado(
    listaBusqueda,
    [
        { motivo: "vacunación", id: 1 },
        { motivo: "control", id: 2 },
        { motivo: "vacunación", id: 3 },
    ],
    "buscar no modifica la lista"
);

function crearLista(datos, caso) {
    const lista = new ListaEnlazada();
    const agregados = [];

    datos.forEach((dato) => {
        lista.agregarAlFinal(dato);
        agregados.push(dato);
        verificarEstado(lista, agregados, `${caso}: preparación`);
    });

    return lista;
}

const eliminarVacia = new ListaEnlazada();
assert.equal(
    eliminarVacia.eliminar((dato) => dato === "A"),
    null,
    "eliminar devuelve null en una lista vacía"
);
verificarEstado(eliminarVacia, [], "eliminar en lista vacía");

const eliminarUnico = crearLista(["A"], "eliminar único nodo");
assert.equal(eliminarUnico.eliminar((dato) => dato === "A"), "A");
verificarEstado(eliminarUnico, [], "eliminar único nodo");

const eliminarCabeza = crearLista(["A", "B", "C"], "eliminar cabeza");
assert.equal(eliminarCabeza.eliminar((dato) => dato === "A"), "A");
verificarEstado(eliminarCabeza, ["B", "C"], "eliminar cabeza");

const eliminarIntermedio = crearLista(["A", "B", "C"], "eliminar intermedio");
assert.equal(eliminarIntermedio.eliminar((dato) => dato === "B"), "B");
verificarEstado(eliminarIntermedio, ["A", "C"], "eliminar intermedio");

const eliminarCola = crearLista(["A", "B", "C"], "eliminar cola");
assert.equal(eliminarCola.eliminar((dato) => dato === "C"), "C");
verificarEstado(eliminarCola, ["A", "B"], "eliminar cola");
assert.equal(eliminarCola.cola.siguiente, null, "la nueva cola termina en null");

const eliminarInexistente = crearLista(["A", "B"], "eliminar inexistente");
assert.equal(
    eliminarInexistente.eliminar((dato) => dato === "Z"),
    null,
    "eliminar devuelve null si no encuentra el dato"
);
verificarEstado(eliminarInexistente, ["A", "B"], "eliminar inexistente");

const insertarDespuesCola = crearLista(["A", "B"], "insertar después de cola");
assert.equal(
    insertarDespuesCola.insertarDespuesDe((dato) => dato === "B", "C"),
    true,
    "insertar después de la cola tiene éxito"
);
verificarEstado(insertarDespuesCola, ["A", "B", "C"], "insertar después de cola");

const insertarIntermedio = crearLista(["A", "C"], "insertar intermedio");
assert.equal(
    insertarIntermedio.insertarDespuesDe((dato) => dato === "A", "B"),
    true,
    "insertar después del primer nodo tiene éxito"
);
verificarEstado(insertarIntermedio, ["A", "B", "C"], "insertar intermedio");

assert.equal(
    insertarIntermedio.insertarDespuesDe((dato) => dato === "Z", "X"),
    false,
    "insertar devuelve false si no encuentra el nodo"
);
verificarEstado(insertarIntermedio, ["A", "B", "C"], "insertar sin coincidencia");

console.log("OK: inserción, búsqueda y eliminación; referencias y tamaño verificados.");
