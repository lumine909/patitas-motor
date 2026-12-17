const Recepcion = require("./dominio/Recepcion.js");

const DURACION_ATENCION = 20;
const turnosDelSabado = [
    {
        id: 1,
        horaLlegada: "08:00",
        mascota: "Toby",
        tipo: "General",
        motivo: "Control de vacunas",
    },
    {
        id: 2,
        horaLlegada: "08:05",
        mascota: "Max",
        tipo: "General",
        motivo: "Revisión de piel",
    },
    {
        id: 3,
        horaLlegada: "08:10",
        mascota: "Luna",
        tipo: "Urgencia",
        motivo: "Intoxicación",
    },
    {
        id: 4,
        horaLlegada: "08:20",
        mascota: "Simón",
        tipo: "General",
        motivo: "Corte de uñas",
    },
    {
        id: 5,
        horaLlegada: "08:25",
        mascota: "Kira",
        tipo: "Urgencia",
        motivo: "Herida en pata",
    },
    {
        id: 6,
        horaLlegada: "08:40",
        mascota: "Nala",
        tipo: "General",
        motivo: "Desparasitación",
    },
    {
        id: 7,
        horaLlegada: "09:00",
        mascota: "Rocky",
        tipo: "Urgencia",
        motivo: "Dificultad para respirar",
    },
];

function convertirHoraAMinutos(hora) {
    const [horas, minutos] = hora.split(":").map(Number);
    return horas * 60 + minutos;
}

function formatearHora(minutosTotales) {
    const horas = Math.floor(minutosTotales / 60);
    const minutos = minutosTotales % 60;
    return `${String(horas).padStart(2, "0")}:${String(minutos).padStart(2, "0")}`;
}

function simularManana(turnos = turnosDelSabado, duracion = DURACION_ATENCION) {
    if (!Array.isArray(turnos)) {
        throw new TypeError("turnos debe ser un arreglo");
    }
    if (!Number.isInteger(duracion) || duracion <= 0) {
        throw new RangeError("duracion debe ser un entero positivo");
    }

    const eventos = turnos
        .map((turno) => ({
            ...turno,
            llegadaMinutos: convertirHoraAMinutos(turno.horaLlegada),
        }))
        .sort((primero, segundo) => primero.llegadaMinutos - segundo.llegadaMinutos);

    const recepcion = new Recepcion();
    const iniciadas = [];
    const completadas = [];
    let indiceLlegada = 0;
    let tiempoActual = eventos.length > 0 ? eventos[0].llegadaMinutos : 0;
    let consultorioLibreEn = tiempoActual;
    let turnoActivo = null;

    while (
        indiceLlegada < eventos.length ||
        !recepcion.urgencias.estaVacia() ||
        !recepcion.generales.estaVacia() ||
        turnoActivo !== null
    ) {
        while (
            indiceLlegada < eventos.length &&
            eventos[indiceLlegada].llegadaMinutos <= tiempoActual
        ) {
            recepcion.registrarLlegada(eventos[indiceLlegada]);
            indiceLlegada += 1;
        }

        if (turnoActivo !== null && tiempoActual >= consultorioLibreEn) {
            completadas.push(turnoActivo);
            turnoActivo = null;
        }

        if (turnoActivo === null) {
            let siguiente = null;
            if (
                !recepcion.urgencias.estaVacia() ||
                !recepcion.generales.estaVacia()
            ) {
                siguiente = recepcion.llamarSiguiente();
            }

            if (siguiente !== null) {
                siguiente.inicioMinutos = tiempoActual;
                siguiente.finMinutos = tiempoActual + duracion;
                siguiente.esperaMinutos =
                    tiempoActual - siguiente.llegadaMinutos;
                turnoActivo = siguiente;
                consultorioLibreEn = siguiente.finMinutos;
                iniciadas.push(siguiente);
            }
        }

        if (turnoActivo !== null) {
            const proximaLlegada =
                indiceLlegada < eventos.length
                    ? eventos[indiceLlegada].llegadaMinutos
                    : Number.POSITIVE_INFINITY;
            tiempoActual = Math.min(consultorioLibreEn, proximaLlegada);
        } else if (indiceLlegada < eventos.length) {
            tiempoActual = eventos[indiceLlegada].llegadaMinutos;
        } else {
            break;
        }
    }

    return { atenciones: completadas, iniciadas, recepcion };
}

function imprimirSimulacion() {
    const { atenciones, recepcion } = simularManana();
    const promedios = {
        Urgencia: { esperaTotal: 0, cantidad: 0 },
        General: { esperaTotal: 0, cantidad: 0 },
    };

    console.log("Orden de atención:");
    for (const turno of atenciones) {
        const grupo = promedios[turno.tipo];
        grupo.esperaTotal += turno.esperaMinutos;
        grupo.cantidad += 1;
        console.log(
            `${turno.mascota} (${turno.tipo}) | Llegó ${turno.horaLlegada} | ` +
                `Atención ${formatearHora(turno.inicioMinutos)} | ` +
                `Espera ${turno.esperaMinutos} min`
        );
    }

    for (const tipo of ["Urgencia", "General"]) {
        const grupo = promedios[tipo];
        const promedio =
            grupo.cantidad === 0 ? 0 : grupo.esperaTotal / grupo.cantidad;
        console.log(
            `Espera promedio ${tipo.toLowerCase()}: ` +
                `${promedio.toLocaleString("es-CO", {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2,
                })} min`
        );
    }

    console.log("\nValidación de sala vacía:");
    if (recepcion.llamarSiguiente() !== null) {
        throw new Error("La sala debía estar vacía al terminar la simulación");
    }
}

if (require.main === module) {
    imprimirSimulacion();
}

module.exports = {
    DURACION_ATENCION,
    formatearHora,
    simularManana,
    turnosDelSabado,
};
