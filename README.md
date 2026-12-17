# Patitas-Motor v1.0

Motor educativo de historiales clínicos veterinarios. Modela atenciones como
nodos enlazados, organiza turnos de recepción y permite corregir registros con
deshacer y rehacer. También incluye un catálogo de servicios jerárquico con
consultas recursivas.

## Requisitos

- Node.js (no requiere paquetes externos).
- Ejecuta los comandos desde la raíz del proyecto.

## Demostración

```bash
node demo.js
```

La demostración presenta cinco secciones: catálogo jerárquico, simulación de
la mañana con prioridad de urgencias, corrección con deshacer/rehacer,
historiales clínicos resultantes y búsqueda de un servicio con su ruta y el
precio del paquete de Cirugías.

## Pruebas

```bash
node pruebas/todo.js
```

Cada grupo de pruebas muestra `OK` o `FALLA`; si una prueba falla, el proceso
termina con un código de error. Hay ejercicios adicionales para revisar partes
concretas del motor:

```bash
node pruebas/nodos.js
node pruebas/lista.js
node pruebas/cola.js
node pruebas/recepcion.js
node pruebas/editor.js
node pruebas/catalogo.js
node pruebas/recursividad.js
```

Otros reportes ejecutables:

```bash
node src/reporte.js
node src/simulacion.js
node src/dominio/catalogo.js
```

La prueba de cola mide encolado y desencolado de 100.000 elementos frente a un
arreglo con `push` y `shift`. La prueba de recursividad incluye el caso de
100.000 nodos para observar el límite de la pila de llamadas de JavaScript.

## Organización

```text
demo.js
src/
  estructuras/
    Nodo.js
    ListaEnlazada.js
    Cola.js
    Pila.js
  dominio/
    RegistroClinico.js
    Recepcion.js
    Editor.js
    catalogo.js
  reporte.js
  simulacion.js
pruebas/
bitacora.md
```

- **Nodo:** contiene un dato y la referencia al nodo siguiente.
- **Lista enlazada:** conserva las atenciones de cada mascota en orden;
  admite inserción, recorrido, búsqueda y eliminación.
- **Cola (FIFO):** mantiene turnos en espera con referencias al frente y al
  final. Recepción consulta primero la cola de urgencias.
- **Pila (LIFO):** almacena las acciones que el editor puede deshacer o
  rehacer.
- **Registro clínico:** compone un `Map` de historiales enlazados, indexados
  por nombre de mascota.
- **Editor:** registra altas y eliminaciones como acciones reversibles y
  descarta la pila de rehacer cuando se hace una acción nueva.
- **Catálogo:** árbol de categorías y servicios que se recorre recursivamente
  para contar, listar, buscar, construir rutas, filtrar precios y calcular
  paquetes con descuento.
- **Simulación:** procesa llegadas y disponibilidad del consultorio para
  informar el orden de atención y las esperas.

## Complejidades

`n` es el número de nodos de una lista, `r` el número de acciones por descartar
en la pila de rehacer, `m` el número de mascotas, `k` el número de turnos,
`N` el total de categorías y servicios del catálogo, `h` su profundidad y `s`
el número de servicios que coinciden con un rango. Las operaciones de mapa son
O(1) en promedio.

| Estructura | Operación | Tiempo | Espacio auxiliar |
| --- | --- | --- | --- |
| Nodo | Crear nodo / seguir `siguiente` | O(1) | O(1) |
| Lista enlazada | Agregar al inicio o al final | O(1) | O(1) |
| Lista enlazada | Buscar / recorrer / eliminar por condición | O(n) | O(1) |
| Lista enlazada | Insertar después de condición | O(n) | O(1) |
| Lista enlazada | Insertar o eliminar por índice | O(n) (O(1) en el extremo inicial) | O(1) |
| Lista enlazada | `aArreglo()` | O(n) | O(n) |
| Lista enlazada | Consultar vacía o tamaño guardado | O(1) | O(1) |
| Lista enlazada | Tamaño, costo y búsqueda recursivos | O(n) | O(n) por pila de llamadas |
| Lista enlazada | Imprimir al revés recursivamente | O(n) | O(n) por pila de llamadas |
| Cola | Encolar, desencolar, ver frente, vacía y tamaño | O(1) | O(1) por operación |
| Pila | Apilar, desapilar, ver tope, vacía y tamaño | O(1) | O(1) por operación |
| Registro clínico | Registrar u obtener historial por mascota | O(1) promedio | O(1) por operación |
| Registro clínico | Listar mascotas | O(m) | O(m) por el arreglo resultante |
| Recepción | Registrar llegada o llamar siguiente | O(1) | O(1) por operación |
| Editor | Agregar atención | O(1), más O(r) al vaciar rehacer | O(1) |
| Editor | Eliminar atención por condición | O(n + r) | O(1) |
| Editor | Deshacer o rehacer | O(n) en el peor caso | O(1) |
| Catálogo | Contar, listar, buscar servicio, sumar precios o profundidad | O(N) | O(h) por pila de llamadas |
| Catálogo | Buscar ruta de servicio | O(N) | O(h), incluida la ruta devuelta |
| Catálogo | Filtrar servicios por rango | O(N) | O(s + h), incluye resultados y pila de llamadas |
| Simulación | Ordenar llegadas y procesar turnos | O(k log k) | O(k) |

Las versiones recursivas de la lista son ejercicios de comparación; las
versiones iterativas son preferibles para historiales grandes porque no
acumulan un marco de llamada por nodo.

## Bitácora

[bitacora.md](./bitacora.md) reúne los diagramas, cálculos manuales,
complejidades, pruebas de estructuras, decisiones de diseño y el resumen de
los doce MiniRetos.
