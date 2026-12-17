const catalogo = {
    nombre: "Patitas",
    servicios: [],
    subcategorias: [
        {
            nombre: "Consultas",
            servicios: [
                { nombre: "Consulta general", precio: 60000 },
                { nombre: "Consulta a domicilio", precio: 90000 },
            ],
            subcategorias: [
                {
                    nombre: "Especializada",
                    servicios: [
                        { nombre: "Dermatología", precio: 110000 },
                        { nombre: "Cardiología", precio: 130000 },
                    ],
                    subcategorias: [],
                },
            ],
        },
        {
            nombre: "Cirugías",
            servicios: [],
            subcategorias: [
                {
                    nombre: "Esterilización",
                    servicios: [
                        { nombre: "Gata", precio: 280000 },
                        { nombre: "Perra", precio: 350000 },
                    ],
                    subcategorias: [],
                },
                {
                    nombre: "Limpieza dental",
                    servicios: [{ nombre: "Con anestesia", precio: 150000 }],
                    subcategorias: [],
                },
            ],
        },
        {
            nombre: "Vacunas",
            servicios: [
                { nombre: "Rabia", precio: 45000 },
                { nombre: "Triple felina", precio: 85000 },
            ],
            subcategorias: [],
        },
    ],
};

function validarCategoria(categoria) {
    if (
        categoria === null ||
        typeof categoria !== "object" ||
        typeof categoria.nombre !== "string" ||
        !Array.isArray(categoria.servicios) ||
        !Array.isArray(categoria.subcategorias)
    ) {
        throw new TypeError("categoria debe tener nombre, servicios y subcategorias");
    }
}

function contarServicios(categoria) {
    validarCategoria(categoria);

    let total = categoria.servicios.length;
    for (const subcategoria of categoria.subcategorias) {
        total += contarServicios(subcategoria);
    }

    return total;
}

function listarCatalogo(categoria, nivel = 0) {
    validarCategoria(categoria);
    if (!Number.isInteger(nivel) || nivel < 0) {
        throw new RangeError("nivel debe ser un entero no negativo");
    }

    console.log(`${" ".repeat(nivel * 2)}${categoria.nombre}`);

    for (const servicio of categoria.servicios) {
        console.log(
            `${" ".repeat((nivel + 1) * 2)}- ${servicio.nombre}: ` +
                `$${servicio.precio.toLocaleString("es-CO")}`
        );
    }

    for (const subcategoria of categoria.subcategorias) {
        listarCatalogo(subcategoria, nivel + 1);
    }
}

function profundidad(categoria) {
    validarCategoria(categoria);

    let profundidadMaximaHija = 0;
    for (const subcategoria of categoria.subcategorias) {
        profundidadMaximaHija = Math.max(
            profundidadMaximaHija,
            profundidad(subcategoria)
        );
    }

    return profundidadMaximaHija + 1;
}

function buscarServicio(categoria, nombre) {
    validarCategoria(categoria);
    if (typeof nombre !== "string") {
        throw new TypeError("nombre debe ser texto");
    }

    for (const servicio of categoria.servicios) {
        if (servicio.nombre === nombre) {
            return servicio;
        }
    }

    for (const subcategoria of categoria.subcategorias) {
        const encontrado = buscarServicio(subcategoria, nombre);
        if (encontrado !== null) {
            return encontrado;
        }
    }

    return null;
}

function buscarRuta(categoria, nombre, rutaActual) {
    validarCategoria(categoria);
    rutaActual.push(categoria.nombre);

    for (const servicio of categoria.servicios) {
        if (servicio.nombre === nombre) {
            return [...rutaActual, servicio.nombre];
        }
    }

    for (const subcategoria of categoria.subcategorias) {
        const ruta = buscarRuta(subcategoria, nombre, rutaActual);
        if (ruta !== null) {
            return ruta;
        }
    }

    rutaActual.pop();
    return null;
}

function rutaDeServicio(categoria, nombre) {
    validarCategoria(categoria);
    if (typeof nombre !== "string") {
        throw new TypeError("nombre debe ser texto");
    }

    return buscarRuta(categoria, nombre, []);
}

function sumarPrecios(categoria) {
    validarCategoria(categoria);

    let total = 0;
    for (const servicio of categoria.servicios) {
        total += servicio.precio;
    }

    for (const subcategoria of categoria.subcategorias) {
        total += sumarPrecios(subcategoria);
    }

    return total;
}

function precioPaquete(categoria) {
    return sumarPrecios(categoria) * 0.9;
}

function serviciosEnRango(categoria, min, max) {
    validarCategoria(categoria);
    if (!Number.isFinite(min) || !Number.isFinite(max) || min > max) {
        throw new RangeError("min y max deben ser números válidos y min <= max");
    }

    const encontrados = [];
    for (const servicio of categoria.servicios) {
        if (servicio.precio >= min && servicio.precio <= max) {
            encontrados.push(servicio);
        }
    }

    for (const subcategoria of categoria.subcategorias) {
        for (const servicio of serviciosEnRango(subcategoria, min, max)) {
            encontrados.push(servicio);
        }
    }

    return encontrados;
}

function agregarOftalmologia() {
    const consultas = catalogo.subcategorias.find(
        (categoria) => categoria.nombre === "Consultas"
    );
    const especializada =
        consultas &&
        consultas.subcategorias.find(
            (categoria) => categoria.nombre === "Especializada"
        );

    if (!especializada) {
        throw new Error("No se encontró la categoría Consultas › Especializada");
    }

    if (
        especializada.subcategorias.some(
            (categoria) => categoria.nombre === "Oftalmología"
        )
    ) {
        return false;
    }

    especializada.subcategorias.push({
        nombre: "Oftalmología",
        servicios: [{ nombre: "Evaluación ocular", precio: 95000 }],
        subcategorias: [],
    });
    return true;
}

if (require.main === module) {
    console.log(`Servicios originales: ${contarServicios(catalogo)}`);
    console.log(`Profundidad original: ${profundidad(catalogo)}`);

    const cirugias = catalogo.subcategorias.find(
        (categoria) => categoria.nombre === "Cirugías"
    );
    const servicioGata = buscarServicio(catalogo, "Gata");
    console.log(`Ruta de Gata: ${rutaDeServicio(catalogo, "Gata").join(" › ")}`);
    console.log(`Ruta de Peluquería: ${rutaDeServicio(catalogo, "Peluquería")}`);
    console.log(
        `Paquete de Cirugías: $${precioPaquete(cirugias).toLocaleString("es-CO")}`
    );
    console.log(
        `Servicios entre $80.000 y $150.000: ` +
            `${serviciosEnRango(catalogo, 80000, 150000)
                .map((servicio) => servicio.nombre)
                .join(", ")}`
    );
    console.log(`Servicio encontrado: ${servicioGata.nombre}`);

    agregarOftalmologia();

    console.log(`Servicios con Oftalmología: ${contarServicios(catalogo)}`);
    console.log(`Profundidad con Oftalmología: ${profundidad(catalogo)}`);
    console.log("\nCatálogo actualizado:");
    listarCatalogo(catalogo);
}

module.exports = {
    catalogo,
    agregarOftalmologia,
    buscarServicio,
    contarServicios,
    listarCatalogo,
    profundidad,
    precioPaquete,
    rutaDeServicio,
    serviciosEnRango,
};
