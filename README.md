# Patitas-Motor

Motor de historiales clínicos veterinarios. Cada `RegistroClinico` mantiene un
historial por mascota usando un `Map`; cada historial es una `ListaEnlazada`
de nodos de atención. La lista admite inserción en ambos extremos, búsqueda,
inserción después de una coincidencia, eliminación y recorrido.

## Ejecutar

Requiere Node.js. Desde la raíz del proyecto, genera los reportes clínicos:

```bash
node src/reporte.js
```

Para validar las operaciones de la lista:

```bash
node pruebas/lista.js
```

Para ver el ejercicio inicial de nodos:

```bash
node pruebas/nodos.js
```

El proyecto contiene `src/Nodo.js`, `src/ListaEnlazada.js` y
`src/RegistroClinico.js`, además del reporte ejecutable en `src/reporte.js`.
Consulta [bitacora.md](./bitacora.md) para los diagramas y la comparación de
complejidad entre listas enlazadas y arreglos.
