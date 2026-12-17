const RegistroClinico = require("./dominio/RegistroClinico.js");

const registro = new RegistroClinico();
const nombresMascotas = new Map([
    ["Lola", "Lola (gata)"],
    ["Toby", "Toby (perro)"],
    ["Mía", "Mía (gata)"],
]);
const atenciones = [
    {
        mascota: "Lola",
        atencion: {
            fecha: "02/02",
            motivo: "Vacunación anual",
            veterinario: "Dra. Ríos",
            costo: 85000,
        },
    },
    {
        mascota: "Lola",
        atencion: {
            fecha: "15/03",
            motivo: "Control de peso",
            veterinario: "Dr. Gómez",
            costo: 40000,
        },
    },
    {
        mascota: "Lola",
        atencion: {
            fecha: "20/05",
            motivo: "Limpieza dental",
            veterinario: "Dra. Ríos",
            costo: 150000,
        },
    },
    {
        mascota: "Toby",
        atencion: {
            fecha: "10/01",
            motivo: "Consulta por cojera",
            veterinario: "Dr. Gómez",
            costo: 60000,
        },
    },
    {
        mascota: "Toby",
        atencion: {
            fecha: "12/01",
            motivo: "Radiografía de pata",
            veterinario: "Dr. Gómez",
            costo: 120000,
        },
    },
    {
        mascota: "Toby",
        atencion: {
            fecha: "05/04",
            motivo: "Vacunación anual",
            veterinario: "Dra. Ríos",
            costo: 85000,
        },
    },
    {
        mascota: "Mía",
        atencion: {
            fecha: "18/02",
            motivo: "Esterilización",
            veterinario: "Dra. Ríos",
            costo: 280000,
        },
    },
    {
        mascota: "Mía",
        atencion: {
            fecha: "25/02",
            motivo: "Control posquirúrgico",
            veterinario: "Dra. Ríos",
            costo: 0,
        },
    },
];

for (const registroAtencion of atenciones) {
    registro.registrarAtencion(registroAtencion.mascota, registroAtencion.atencion);
}

const formatearPesos = (valor) => `$${valor.toLocaleString("es-CO")}`;

for (const mascota of registro.obtenerMascotas()) {
    const historial = registro.obtenerHistorial(mascota);
    const nombreVisible = nombresMascotas.get(mascota) || mascota;
    let costoTotal = 0;

    console.log(`\nHistorial de ${nombreVisible}:`);
    historial.recorrer((atencion) => {
        costoTotal += atencion.costo;
        console.log(
            `${atencion.fecha} | ${atencion.motivo} | ${atencion.veterinario} | ${formatearPesos(atencion.costo)}`
        );
    });

    console.log(`Número de atenciones: ${historial.obtenerTamanio()}`);
    console.log(`Costo total: ${formatearPesos(costoTotal)}`);

    const ultimaVacunacion = historial.buscar((atencion) =>
        atencion.motivo.toLowerCase().includes("vacunación")
    );
    console.log(
        `Última vacunación: ${
            ultimaVacunacion
                ? `${ultimaVacunacion.fecha} | ${ultimaVacunacion.motivo}`
                : "sin registro"
        }`
    );
}
