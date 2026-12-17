const Cola = require("../estructuras/Cola.js");

class Recepcion {
    constructor() {
        this.urgencias = new Cola();
        this.generales = new Cola();
    }

    registrarLlegada(turno) {
        if (turno === null || typeof turno !== "object") {
            throw new TypeError("turno debe ser un objeto");
        }

        if (typeof turno.tipo !== "string") {
            throw new TypeError("turno.tipo debe indicar Urgencia o General");
        }

        const tipo = turno.tipo.toLowerCase();
        if (tipo === "urgencia") {
            this.urgencias.encolar(turno);
        } else if (tipo === "general") {
            this.generales.encolar(turno);
        } else {
            throw new RangeError("tipo de turno debe ser Urgencia o General");
        }
    }

    llamarSiguiente() {
        if (!this.urgencias.estaVacia()) {
            return this.urgencias.desencolar();
        }

        if (!this.generales.estaVacia()) {
            return this.generales.desencolar();
        }

        console.log("Sala de espera vacía: no hay turnos para llamar.");
        return null;
    }
}

module.exports = Recepcion;
