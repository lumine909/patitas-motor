const Pila = require("../estructuras/Pila.js");
const RegistroClinico = require("./RegistroClinico.js");

class Editor {
    constructor(registro = new RegistroClinico()) {
        if (!(registro instanceof RegistroClinico)) {
            throw new TypeError("registro debe ser una instancia de RegistroClinico");
        }

        this.registro = registro;
        this.pilaDeshacer = new Pila();
        this.pilaRehacer = new Pila();
    }

    agregar(mascota, atencion) {
        const historialAnterior = this.registro.obtenerHistorial(mascota);
        const indice = historialAnterior ? historialAnterior.tamanio : 0;

        this.registro.registrarAtencion(mascota, atencion);
        this._registrarAccion({
            tipo: "agregar",
            mascota,
            atencion,
            indice,
            historialExistia: historialAnterior !== null,
        });

        return atencion;
    }

    eliminar(mascota, condicion) {
        if (typeof condicion !== "function") {
            throw new TypeError("condicion debe ser una función");
        }

        const historial = this.registro.obtenerHistorial(mascota);
        if (historial === null) {
            return null;
        }

        let indice = 0;
        let indiceEliminado = -1;
        const atencion = historial.eliminar((dato) => {
            if (condicion(dato)) {
                indiceEliminado = indice;
                return true;
            }

            indice += 1;
            return false;
        });

        if (atencion === null) {
            return null;
        }

        this._registrarAccion({
            tipo: "eliminar",
            mascota,
            atencion,
            indice: indiceEliminado,
        });

        return atencion;
    }

    deshacer() {
        const accion = this.pilaDeshacer.verTope();
        if (accion === null) {
            return false;
        }

        this._revertir(accion);
        this.pilaDeshacer.desapilar();
        this.pilaRehacer.apilar(accion);
        return true;
    }

    rehacer() {
        const accion = this.pilaRehacer.verTope();
        if (accion === null) {
            return false;
        }

        this._reaplicar(accion);
        this.pilaRehacer.desapilar();
        this.pilaDeshacer.apilar(accion);
        return true;
    }

    _registrarAccion(accion) {
        while (!this.pilaRehacer.estaVacia()) {
            this.pilaRehacer.desapilar();
        }

        this.pilaDeshacer.apilar(accion);
    }

    _revertir(accion) {
        const historial = this.registro.obtenerHistorial(accion.mascota);

        if (accion.tipo === "agregar") {
            if (historial === null) {
                throw new Error("No se encontró el historial para deshacer la acción");
            }

            const eliminada = historial.eliminarEn(accion.indice);
            if (eliminada !== accion.atencion) {
                throw new Error("El historial cambió antes de deshacer la acción");
            }

            if (!accion.historialExistia) {
                this.registro.eliminarHistorialVacio(accion.mascota);
            }
            return;
        }

        this._insertarAtencion(accion.mascota, accion.indice, accion.atencion);
    }

    _reaplicar(accion) {
        if (accion.tipo === "agregar") {
            this._insertarAtencion(accion.mascota, accion.indice, accion.atencion);
            return;
        }

        const historial = this.registro.obtenerHistorial(accion.mascota);
        if (historial === null) {
            throw new Error("No se encontró el historial para rehacer la acción");
        }

        const eliminada = historial.eliminarEn(accion.indice);
        if (eliminada !== accion.atencion) {
            throw new Error("El historial cambió antes de rehacer la acción");
        }
    }

    _insertarAtencion(mascota, indice, atencion) {
        const historial = this.registro.obtenerHistorial(mascota);
        if (historial === null) {
            if (indice !== 0) {
                throw new Error("No se puede restaurar la posición de la atención");
            }
            this.registro.registrarAtencion(mascota, atencion);
            return;
        }

        historial.insertarEn(indice, atencion);
    }
}

module.exports = Editor;
