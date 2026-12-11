const assert = require("node:assert/strict");
const ListaEnlazada = require("../src/ListaEnlazada.js");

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

    assert.equal(lista.cabeza.dato, datosEsperados[0], `${caso}: cabeza`);
    assert.equal(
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

console.log("OK: seis casos de inserción, referencias, tamaño y recorrido.");
