const assert = require("node:assert/strict");
const Editor = require("./src/dominio/Editor.js");
const RegistroClinico = require("./src/dominio/RegistroClinico.js");
const {
    agregarOftalmologia,
    buscarServicio,
    catalogo,
    listarCatalogo,
    precioPaquete,
    rutaDeServicio,
} = require("./src/dominio/catalogo.js");
const { formatearHora, simularManana } = require("./src/simulacion.js");

const formatearPesos = (valor) => `$${valor.toLocaleString("es-CO")}`;

agregarOftalmologia();

console.log("=== 1. Catálogo de servicios ===");
listarCatalogo(catalogo);

const { atenciones } = simularManana();
const promedios = {
    Urgencia: { total: 0, cantidad: 0 },
    General: { total: 0, cantidad: 0 },
};

console.log("\n=== 2. Simulación de la mañana ===");
for (const turno of atenciones) {
    const grupo = promedios[turno.tipo];
    grupo.total += turno.esperaMinutos;
    grupo.cantidad += 1;
    console.log(
        `${turno.mascota} (${turno.tipo}) | Llegada ${turno.horaLlegada} | ` +
            `Atención ${formatearHora(turno.inicioMinutos)} | ` +
            `Espera ${turno.esperaMinutos} min`
    );
}

for (const tipo of ["Urgencia", "General"]) {
    const grupo = promedios[tipo];
    console.log(
        `Promedio ${tipo.toLowerCase()}: ` +
            `${(grupo.total / grupo.cantidad).toLocaleString("es-CO", {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2,
            })} min`
    );
}

const registro = new RegistroClinico();
const editor = new Editor(registro);

console.log("\n=== 3. Registro y corrección con deshacer/rehacer ===");
for (const turno of atenciones) {
    const atencion = {
        turnoId: turno.id,
        fecha: "Sábado",
        horaLlegada: turno.horaLlegada,
        horaAtencion: formatearHora(turno.inicioMinutos),
        tipo: turno.tipo,
        motivo: turno.motivo,
    };

    if (turno.id === 1) {
        editor.agregar("Max", atencion);
        console.log("Error simulado: la atención de Toby se asignó a Max.");

        assert.equal(editor.deshacer(), true);
        assert.equal(registro.obtenerHistorial("Max"), null);
        console.log("Deshacer: se quitó la atención del historial de Max.");

        assert.equal(editor.rehacer(), true);
        assert.ok(
            registro
                .obtenerHistorial("Max")
                .buscar((dato) => dato.turnoId === turno.id)
        );
        console.log("Rehacer: se restauró el registro equivocado para demostrar la acción.");

        assert.equal(editor.deshacer(), true);
        assert.equal(registro.obtenerHistorial("Max"), null);
        editor.agregar(turno.mascota, atencion);
        console.log("Corrección: la atención quedó en el historial de Toby.");
        console.log(
            `Rehacer después de la corrección: ${
                editor.rehacer() ? "aplicado" : "sin efecto (pila vacía)"
            }.`
        );
        continue;
    }

    editor.agregar(turno.mascota, atencion);
}

assert.equal(
    registro
        .obtenerMascotas()
        .reduce(
            (total, mascota) =>
                total + registro.obtenerHistorial(mascota).obtenerTamanio(),
            0
        ),
    7,
    "las siete atenciones deben quedar registradas"
);
for (const turno of atenciones) {
    assert.ok(
        registro
            .obtenerHistorial(turno.mascota)
            .buscar((dato) => dato.turnoId === turno.id),
        `el turno de ${turno.mascota} debe estar en su historial`
    );
}

console.log("\n=== 4. Historiales finales ===");
for (const mascota of registro.obtenerMascotas()) {
    const historial = registro.obtenerHistorial(mascota);
    console.log(`${mascota} (${historial.obtenerTamanio()} atención(es))`);
    historial.recorrer((atencion) => {
        console.log(
            `  ${atencion.horaAtencion} | ${atencion.tipo} | ${atencion.motivo}`
        );
    });
}

const servicioGata = buscarServicio(catalogo, "Gata");
const rutaGata = rutaDeServicio(catalogo, "Gata");
const categoriaCirugias = catalogo.subcategorias.find(
    (categoria) => categoria.nombre === "Cirugías"
);

console.log("\n=== 5. Búsqueda y paquete ===");
console.log(`Servicio: ${servicioGata.nombre} (${formatearPesos(servicioGata.precio)})`);
console.log(`Ruta: ${rutaGata.join(" › ")}`);
console.log(
    `Paquete de Cirugías con 10 % de descuento: ` +
        `${formatearPesos(precioPaquete(categoriaCirugias))}`
);
