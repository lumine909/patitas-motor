const assert = require("node:assert/strict");
const Editor = require("../src/dominio/Editor.js");
const Pila = require("../src/estructuras/Pila.js");
const RegistroClinico = require("../src/dominio/RegistroClinico.js");

function obtenerIds(editor, mascota) {
    const historial = editor.registro.obtenerHistorial(mascota);
    return historial === null
        ? []
        : historial.aArreglo().map((atencion) => atencion.id);
}

function obtenerAcciones(pila) {
    const acciones = [];
    let nodo = pila.tope;

    while (nodo !== null) {
        acciones.push(`${nodo.dato.tipo} ${nodo.dato.atencion.id}`);
        nodo = nodo.siguiente;
    }

    return acciones.reverse();
}

function verificarEstado(editor, ids, deshacer, rehacer, paso) {
    assert.deepEqual(obtenerIds(editor, "Lola"), ids, `${paso}: historial`);
    assert.deepEqual(
        obtenerAcciones(editor.pilaDeshacer),
        deshacer,
        `${paso}: pila de deshacer`
    );
    assert.deepEqual(
        obtenerAcciones(editor.pilaRehacer),
        rehacer,
        `${paso}: pila de rehacer`
    );
}

const pila = new Pila();
assert.equal(pila.estaVacia(), true);
assert.equal(pila.tamanio(), 0);
assert.equal(pila.verTope(), null);
assert.equal(pila.desapilar(), null);
pila.apilar("A");
pila.apilar("B");
assert.equal(pila.verTope(), "B");
assert.equal(pila.tamanio(), 2);
assert.equal(pila.desapilar(), "B");
assert.equal(pila.desapilar(), "A");
assert.equal(pila.desapilar(), null);
assert.equal(pila.estaVacia(), true);

const registro = new RegistroClinico();
const editor = new Editor(registro);
const atencionA = { id: "A" };
const atencionB = { id: "B" };
const atencionC = { id: "C" };

editor.agregar("Lola", atencionA);
verificarEstado(editor, ["A"], ["agregar A"], [], "1. agregar A");

editor.agregar("Lola", atencionB);
verificarEstado(
    editor,
    ["A", "B"],
    ["agregar A", "agregar B"],
    [],
    "2. agregar B"
);

assert.equal(editor.eliminar("Lola", (atencion) => atencion.id === "A"), atencionA);
verificarEstado(
    editor,
    ["B"],
    ["agregar A", "agregar B", "eliminar A"],
    [],
    "3. eliminar A"
);

assert.equal(editor.deshacer(), true);
verificarEstado(
    editor,
    ["A", "B"],
    ["agregar A", "agregar B"],
    ["eliminar A"],
    "4. deshacer eliminación"
);

assert.equal(editor.deshacer(), true);
verificarEstado(
    editor,
    ["A"],
    ["agregar A"],
    ["eliminar A", "agregar B"],
    "5. deshacer agregar B"
);

assert.equal(editor.rehacer(), true);
verificarEstado(
    editor,
    ["A", "B"],
    ["agregar A", "agregar B"],
    ["eliminar A"],
    "6. rehacer agregar B"
);

editor.agregar("Lola", atencionC);
verificarEstado(
    editor,
    ["A", "B", "C"],
    ["agregar A", "agregar B", "agregar C"],
    [],
    "7. agregar C limpia rehacer"
);

assert.equal(editor.rehacer(), false);
verificarEstado(
    editor,
    ["A", "B", "C"],
    ["agregar A", "agregar B", "agregar C"],
    [],
    "8. rehacer sin acciones disponibles"
);

const editorVacio = new Editor();
assert.equal(editorVacio.deshacer(), false);
assert.equal(editorVacio.rehacer(), false);

const editorPosicion = new Editor();
editorPosicion.agregar("Toby", { id: "A" });
editorPosicion.agregar("Toby", { id: "B" });
editorPosicion.agregar("Toby", { id: "C" });
assert.equal(
    editorPosicion.eliminar("Toby", (atencion) => atencion.id === "B").id,
    "B"
);
assert.deepEqual(obtenerIds(editorPosicion, "Toby"), ["A", "C"]);
assert.equal(editorPosicion.deshacer(), true);
assert.deepEqual(obtenerIds(editorPosicion, "Toby"), ["A", "B", "C"]);
assert.equal(editorPosicion.rehacer(), true);
assert.deepEqual(obtenerIds(editorPosicion, "Toby"), ["A", "C"]);

const editorHistorialNuevo = new Editor();
editorHistorialNuevo.agregar("Mía", { id: "Única" });
assert.deepEqual(editorHistorialNuevo.registro.obtenerMascotas(), ["Mía"]);
assert.equal(editorHistorialNuevo.deshacer(), true);
assert.deepEqual(editorHistorialNuevo.registro.obtenerMascotas(), []);
assert.equal(editorHistorialNuevo.rehacer(), true);
assert.deepEqual(obtenerIds(editorHistorialNuevo, "Mía"), ["Única"]);

console.log("OK: pila LIFO y traza completa de deshacer/rehacer.");
