const Nodo = require("./Nodo.js");

class ListaEnlazada {
    constructor() {
        this.cabeza = null;
        this.cola = null;
        this.tamanio = 0;
    }

    agregarAlFinal(dato) {
        const nuevoNodo = new Nodo(dato);

        if (this.estaVacia()) {
            this.cabeza = nuevoNodo;
            this.cola = nuevoNodo;
        } else {
            this.cola.siguiente = nuevoNodo;
            this.cola = nuevoNodo;
        }

        this.tamanio += 1;
    }

    agregarAlInicio(dato) {
        const nuevoNodo = new Nodo(dato);

        if (this.estaVacia()) {
            this.cabeza = nuevoNodo;
            this.cola = nuevoNodo;
        } else {
            nuevoNodo.siguiente = this.cabeza;
            this.cabeza = nuevoNodo;
        }

        this.tamanio += 1;
    }

    insertarEn(indice, dato) {
        if (!Number.isInteger(indice) || indice < 0 || indice > this.tamanio) {
            throw new RangeError("indice fuera de los límites de la lista");
        }

        if (indice === 0) {
            this.agregarAlInicio(dato);
            return;
        }

        if (indice === this.tamanio) {
            this.agregarAlFinal(dato);
            return;
        }

        let anterior = this.cabeza;
        for (let posicion = 1; posicion < indice; posicion += 1) {
            anterior = anterior.siguiente;
        }

        const nuevoNodo = new Nodo(dato);
        nuevoNodo.siguiente = anterior.siguiente;
        anterior.siguiente = nuevoNodo;
        this.tamanio += 1;
    }

    eliminarEn(indice) {
        if (!Number.isInteger(indice) || indice < 0 || indice >= this.tamanio) {
            throw new RangeError("indice fuera de los límites de la lista");
        }

        if (indice === 0) {
            const dato = this.cabeza.dato;
            this.cabeza = this.cabeza.siguiente;
            this.tamanio -= 1;

            if (this.cabeza === null) {
                this.cola = null;
            }

            return dato;
        }

        let anterior = this.cabeza;
        for (let posicion = 1; posicion < indice; posicion += 1) {
            anterior = anterior.siguiente;
        }

        const nodoEliminado = anterior.siguiente;
        anterior.siguiente = nodoEliminado.siguiente;
        this.tamanio -= 1;

        if (nodoEliminado === this.cola) {
            this.cola = anterior;
        }

        nodoEliminado.siguiente = null;
        return nodoEliminado.dato;
    }

    buscar(condicion) {
        if (typeof condicion !== "function") {
            throw new TypeError("condicion debe ser una función");
        }

        let actual = this.cabeza;
        while (actual !== null) {
            if (condicion(actual.dato)) {
                return actual.dato;
            }
            actual = actual.siguiente;
        }

        return null;
    }

    insertarDespuesDe(condicion, dato) {
        if (typeof condicion !== "function") {
            throw new TypeError("condicion debe ser una función");
        }

        let actual = this.cabeza;
        while (actual !== null && !condicion(actual.dato)) {
            actual = actual.siguiente;
        }

        if (actual === null) {
            return false;
        }

        const nuevoNodo = new Nodo(dato);
        nuevoNodo.siguiente = actual.siguiente;
        actual.siguiente = nuevoNodo;

        if (actual === this.cola) {
            this.cola = nuevoNodo;
        }

        this.tamanio += 1;
        return true;
    }

    eliminar(condicion) {
        if (typeof condicion !== "function") {
            throw new TypeError("condicion debe ser una función");
        }

        let anterior = null;
        let actual = this.cabeza;

        while (actual !== null && !condicion(actual.dato)) {
            anterior = actual;
            actual = actual.siguiente;
        }

        if (actual === null) {
            return null;
        }

        const datoEliminado = actual.dato;

        if (anterior === null) {
            this.cabeza = actual.siguiente;
        } else {
            anterior.siguiente = actual.siguiente;
        }

        if (actual === this.cola) {
            this.cola = anterior;
        }

        actual.siguiente = null;
        this.tamanio -= 1;
        return datoEliminado;
    }

    recorrer(callback) {
        if (typeof callback !== "function") {
            throw new TypeError("callback debe ser una función");
        }

        let actual = this.cabeza;
        while (actual !== null) {
            callback(actual.dato);
            actual = actual.siguiente;
        }
    }

    tamanioRecursivo() {
        const contarDesde = (nodo) => {
            if (nodo === null) {
                return 0;
            }

            return 1 + contarDesde(nodo.siguiente);
        };

        return contarDesde(this.cabeza);
    }

    costoTotalRecursivo() {
        const sumarDesde = (nodo) => {
            if (nodo === null) {
                return 0;
            }

            const costo = nodo.dato.costo;
            if (typeof costo !== "number" || !Number.isFinite(costo)) {
                throw new TypeError("cada atención debe tener un costo numérico");
            }

            return costo + sumarDesde(nodo.siguiente);
        };

        return sumarDesde(this.cabeza);
    }

    buscarRecursivo(condicion) {
        if (typeof condicion !== "function") {
            throw new TypeError("condicion debe ser una función");
        }

        const buscarDesde = (nodo) => {
            if (nodo === null) {
                return null;
            }
            if (condicion(nodo.dato)) {
                return nodo.dato;
            }

            return buscarDesde(nodo.siguiente);
        };

        return buscarDesde(this.cabeza);
    }

    imprimirAlReves() {
        const imprimirDesde = (nodo) => {
            if (nodo === null) {
                return;
            }

            imprimirDesde(nodo.siguiente);
            console.log(nodo.dato);
        };

        imprimirDesde(this.cabeza);
    }

    imprimirAlRevesIterativo() {
        const datos = this.aArreglo();
        for (let indice = datos.length - 1; indice >= 0; indice -= 1) {
            console.log(datos[indice]);
        }
    }

    aArreglo() {
        const datos = [];
        this.recorrer((dato) => datos.push(dato));
        return datos;
    }

    estaVacia() {
        return this.tamanio === 0;
    }

    obtenerTamanio() {
        return this.tamanio;
    }
}

module.exports = ListaEnlazada;
