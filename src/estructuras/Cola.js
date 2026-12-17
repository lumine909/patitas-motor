const Nodo = require("./Nodo.js");

class Cola {
    constructor() {
        this.frente = null;
        this.final = null;
        this.cantidad = 0;
    }

    encolar(dato) {
        const nuevoNodo = new Nodo(dato);

        if (this.estaVacia()) {
            this.frente = nuevoNodo;
            this.final = nuevoNodo;
        } else {
            this.final.siguiente = nuevoNodo;
            this.final = nuevoNodo;
        }

        this.cantidad += 1;
    }

    desencolar() {
        if (this.estaVacia()) {
            return null;
        }

        const dato = this.frente.dato;
        this.frente = this.frente.siguiente;
        this.cantidad -= 1;

        if (this.frente === null) {
            this.final = null;
        }

        return dato;
    }

    verFrente() {
        return this.estaVacia() ? null : this.frente.dato;
    }

    estaVacia() {
        return this.cantidad === 0;
    }

    tamanio() {
        return this.cantidad;
    }
}

module.exports = Cola;
