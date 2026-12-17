const ListaEnlazada = require("../estructuras/ListaEnlazada.js");

class RegistroClinico {
    constructor() {
        this.historiales = new Map();
    }

    registrarAtencion(mascota, atencion) {
        if (typeof mascota !== "string" || mascota.trim() === "") {
            throw new TypeError("mascota debe ser un nombre no vacío");
        }
        if (
            atencion === null ||
            typeof atencion !== "object" ||
            Array.isArray(atencion)
        ) {
            throw new TypeError("atencion debe ser un objeto");
        }

        let historial = this.historiales.get(mascota);
        if (historial === undefined) {
            historial = new ListaEnlazada();
            this.historiales.set(mascota, historial);
        }

        historial.agregarAlFinal(atencion);
    }

    obtenerHistorial(mascota) {
        return this.historiales.get(mascota) || null;
    }

    eliminarHistorialVacio(mascota) {
        const historial = this.historiales.get(mascota);
        if (historial === undefined || !historial.estaVacia()) {
            return false;
        }

        return this.historiales.delete(mascota);
    }

    obtenerMascotas() {
        return Array.from(this.historiales.keys());
    }
}

module.exports = RegistroClinico;
