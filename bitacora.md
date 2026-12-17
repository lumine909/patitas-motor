# Bitácora: nodos de atenciones clínicas

Cada nodo contiene una atención en `dato` y una referencia `siguiente`. En el
historial de Lola, las referencias se asignan manualmente en orden cronológico:

```text
cabeza
  |
  v
[02/02 vacunación | $85.000] ---> [15/03 control de peso | $40.000] ---> [20/05 limpieza dental | $150.000] ---> null
```

Dos recorridos con `while` imprimen las atenciones y suman los costos. El total
es **$275.000**.

## Enlace perdido

Al asignar `vacunacion.siguiente = null`, se corta la única ruta que parte de
`cabeza` hacia los otros nodos. Un recorrido desde `cabeza` ahora solo puede
mostrar la vacunación y termina al encontrar `null`; el control y la limpieza
ya no son alcanzables siguiendo la lista. Los objetos aún existen en sus
variables, pero dejaron de estar enlazados a la cabeza.

## Cambios de referencias: lista con cabeza y cola

En los siguientes dibujos, `H` es `cabeza`, `T` es `cola` y `N` es el nodo
nuevo. Las flechas muestran `siguiente`. Estos estados se definieron antes de
implementar las operaciones.

### Agregar al final

**Lista vacía:** ambas referencias dejan de ser `null` y apuntan al nodo nuevo.

```text
Antes: H = null, T = null
Después: H,T -> [N] -> null
```

**Un nodo:** se enlaza el nodo anterior con el nuevo y se mueve `cola`.

```text
Antes:     H,T -> [A] -> null
Después:   H -> [A] -> [N] -> null
                        T
```

**Varios nodos:** se enlaza desde la cola actual y `cola` pasa al nodo nuevo;
`cabeza` no cambia.

```text
Antes:     H -> [A] -> ... -> [Z] -> null
                               T
Después:   H -> [A] -> ... -> [Z] -> [N] -> null
                                      T
```

### Agregar al inicio

**Lista vacía:** ambas referencias dejan de ser `null` y apuntan al nodo nuevo.

```text
Antes: H = null, T = null
Después: H,T -> [N] -> null
```

**Un nodo:** el nodo nuevo apunta al anterior; `cabeza` se mueve y `cola`
permanece en el nodo anterior.

```text
Antes:     H,T -> [A] -> null
Después:   H -> [N] -> [A] -> null
                          T
```

**Varios nodos:** el nuevo apunta a la cabeza anterior y `cabeza` se mueve;
`cola` no cambia.

```text
Antes:     H -> [A] -> ... -> [Z] -> null
                               T
Después:   H -> [N] -> [A] -> ... -> [Z] -> null
                                      T
```

## Complejidad de las operaciones

- `agregarAlFinal(dato)`: **O(1)**; usa `cola` directamente, sin recorrer nodos.
- `agregarAlInicio(dato)`: **O(1)**; actualiza el enlace de la nueva cabeza.
- `recorrer(callback)`: **O(n)**; visita los `n` nodos una vez.
- `aArreglo()`: **O(n)** tiempo y **O(n)** espacio para los datos resultantes.
- `estaVacia()`: **O(1)**; consulta el tamaño.
- `obtenerTamanio()`: **O(1)**; devuelve el tamaño guardado.

## Eliminación: cambios de referencias

En cada caso se busca el nodo a eliminar recorriendo con `anterior` y `actual`.
Los enlaces se actualizan para que el resto de la lista siga accesible.

**Eliminar la cabeza:** la nueva cabeza es el nodo siguiente. Si era el único
nodo, cabeza y cola quedan en `null`.

```text
Antes:    H -> [A] -> [B] -> [C] -> null
Después:  H -------> [B] -> [C] -> null
```

**Eliminar un nodo intermedio:** `anterior.siguiente` pasa a apuntar al
siguiente de `actual`.

```text
Antes:    H -> [A] -> [B] -> [C] -> null
                 anterior actual
Después:  H -> [A] -------> [C] -> null
```

**Eliminar la cola:** el nodo anterior pasa a ser la cola y termina en `null`.

```text
Antes:    H -> [A] -> [B] -> [C] -> null
                        anterior actual
Después:  H -> [A] -> [B] -> null
                    T
```

Una lista simplemente enlazada solo apunta hacia adelante. Aunque se conozca
`cola`, no hay una referencia directa al nodo anterior a ella; para eliminarla
hay que recorrer desde `cabeza` hasta encontrar ese predecesor.

## Complejidad de búsqueda y modificaciones

- `buscar(condicion)`: **O(n)** en el peor caso, porque puede revisar todos los
  nodos.
- `insertarDespuesDe(condicion, dato)`: **O(n)** en el peor caso para encontrar
  el nodo; una vez encontrado, enlazar el nuevo nodo cuesta **O(1)**.
- `eliminar(condicion)`: **O(n)** en el peor caso para localizar el nodo y su
  predecesor; eliminar la cabeza cuesta **O(1)**.

## Comparación: lista enlazada y arreglo

Complejidades para una lista simplemente enlazada que conserva referencias a
`cabeza` y `cola`, y para un arreglo dinámico como el de JavaScript:

| Operación | Lista enlazada | Arreglo |
| --- | --- | --- |
| Agregar al final | O(1), usando `cola` | O(1) amortizado; O(n) si debe redimensionarse |
| Agregar al inicio | O(1), actualizando `cabeza` | O(n), hay que desplazar los elementos |
| Acceder a la atención número k | O(n), recorrer desde `cabeza` | O(1), acceso por índice |
| Buscar por condición | O(n), recorrido secuencial | O(n), búsqueda secuencial |
| Eliminar la primera | O(1), mover `cabeza` | O(n), desplazar los elementos restantes |

## Cola de turnos: cambios de referencias

Cada turno se agrega después de `final`. Al desencolar, se avanza `frente` al
siguiente nodo. El siguiente dibujo muestra la fila después de recibir a Lola,
Toby y Mía, y después de llamar a la primera mascota:

```text
Después de encolar:
frente                                      final
  |                                           |
  v                                           v
[Lola] -> [Toby] -> [Mía] -> null

Después de desencolar una vez (sale Lola):
          frente              final
             |                   |
             v                   v
          [Toby] -> [Mía] -> null
```

La cola es FIFO: el primer turno que entra es el primero que sale. Si se
desencola el último nodo, tanto `frente` como `final` vuelven a `null`.

## Cola enlazada frente a arreglo

La comparación se ejecutó en Node.js con 100.000 objetos de turno. Se midieron
por separado el encolado completo y el desencolado completo con `console.time`;
la creación de los datos de prueba queda fuera de los tiempos.

| Operación (100.000 turnos) | Cola enlazada | Arreglo (`push` / `shift`) |
| --- | ---: | ---: |
| Encolar todos los turnos | 12.897 ms | 3.880 ms |
| Desencolar todos los turnos | 1.522 ms | 808.418 ms |

Estos son los tiempos observados en una ejecución y pueden variar según el
equipo, la versión de Node.js y la carga del sistema. El resultado ilustra que
`push` también es muy eficiente para agregar al final, pero `shift` debe mover
los elementos restantes en cada extracción. En cambio, la cola enlazada avanza
`frente` y actualiza referencias sin desplazar otros turnos.

| Operación | Cola enlazada | Arreglo |
| --- | --- | --- |
| `encolar` / agregar al final | O(1), enlaza el nuevo nodo usando `final` | O(1) amortizado con `push`; puede crecer la capacidad interna |
| `desencolar` / quitar del frente | O(1), avanza `frente`; si queda vacía, limpia `final` | O(n) con `shift`, desplaza los elementos restantes |
| `verFrente` | O(1), consulta `frente` | O(1), consulta `[0]` |
| `estaVacia` | O(1), consulta el contador | O(1), consulta `length` |
| `tamanio` | O(1), devuelve el contador | O(1), consulta `length` |

Desencolar `n` elementos de la cola enlazada toma O(n) en total, pues cada
extracción cuesta O(1). Desencolarlos uno por uno con `shift` cuesta O(n²) en
total debido a los desplazamientos repetidos.

## Simulación manual de prioridad: sábado

Se revisan primero las llegadas que ocurren a la hora en que termina una
consulta y luego se elige el siguiente turno. Así, una urgencia que ya llegó
puede pasar antes que cualquier consulta general, pero nunca se atiende antes
de su llegada. Cada atención ocupa el consultorio durante 20 minutos.

1. **8:00:** llega Toby y comienza de inmediato; termina a las 8:20.
2. **8:05:** llega Max (general); **8:10:** llega Luna (urgencia).
3. **8:20:** termina Toby; Simon llega como general. Luna ya espera, así que
   comienza a las 8:20 y termina a las 8:40.
4. **8:25:** llega Kira (urgencia). **8:40:** llega Nala (general) y termina
   Luna; Kira comienza a las 8:40 y termina a las 9:00.
5. **9:00:** llega Rocky (urgencia) justo cuando termina Kira. Rocky comienza
   de inmediato y termina a las 9:20.
6. Ya no hay urgencias esperando. Los generales se atienden en su orden de
   llegada: Max a las 9:20, Simon a las 9:40 y Nala a las 10:00.

| Orden | Mascota | Tipo | Llegada | Inicio de atención | Espera |
| ---: | --- | --- | --- | --- | ---: |
| 1 | Toby | General | 8:00 | 8:00 | 0 min |
| 2 | Luna | Urgencia | 8:10 | 8:20 | 10 min |
| 3 | Kira | Urgencia | 8:25 | 8:40 | 15 min |
| 4 | Rocky | Urgencia | 9:00 | 9:00 | 0 min |
| 5 | Max | General | 8:05 | 9:20 | 75 min |
| 6 | Simón | General | 8:20 | 9:40 | 80 min |
| 7 | Nala | General | 8:40 | 10:00 | 80 min |

Promedio de urgencias: `(10 + 15 + 0) / 3 = 8,33 minutos`.

Promedio de consultas generales: `(0 + 75 + 80 + 80) / 4 = 58,75 minutos`.

La simulación coincide con este cálculo manual. No fue necesario corregir
ningún error.

## Pila y traza de deshacer/rehacer

La pila se implementará con nodos: `apilar` enlaza un nodo en el tope y
`desapilar` avanza esa referencia, de modo que ambas operaciones son O(1) sin
desplazar elementos. El editor guardará acciones inversas en dos pilas y
vaciará la pila de rehacer al registrar cualquier acción nueva.

Traza para un mismo historial, donde A, B y C representan atenciones:

| Paso | Acción | Historial después | Pila deshacer (base → tope) | Pila rehacer (base → tope) |
| ---: | --- | --- | --- | --- |
| 1 | Agregar A | A | agregar A | vacía |
| 2 | Agregar B | A, B | agregar A; agregar B | vacía |
| 3 | Eliminar A | B | agregar A; agregar B; eliminar A | vacía |
| 4 | Deshacer eliminación | A, B | agregar A; agregar B | eliminar A |
| 5 | Deshacer agregar B | A | agregar A | eliminar A; agregar B |
| 6 | Rehacer agregar B | A, B | agregar A; agregar B | eliminar A |
| 7 | Agregar C | A, B, C | agregar A; agregar B; agregar C | vacía |
| 8 | Rehacer | A, B, C | agregar A; agregar B; agregar C | vacía |

El paso 8 no cambia nada porque la nueva acción del paso 7 invalidó la pila de
rehacer. La posición original también debe conservarse al revertir una
eliminación, por eso la lista permite insertar y eliminar por índice para las
operaciones internas del editor.

Complejidad de la pila enlazada: `apilar`, `desapilar`, `verTope`, `estaVacia`
y `tamanio` son O(1). El tope apunta directamente al nodo más reciente y no se
desplazan los demás elementos. La restauración por índice de una atención
eliminada cuesta O(n) en la lista, pues hay que localizar su posición original.

## Integración del motor: versión v0.2

Al finalizar cada consulta, la atención se registra mediante `Editor` en el
historial de la mascota. En el turno de Toby se simuló un error de selección:
se agregó su atención al historial de Max, se detectó el paciente equivocado,
se deshizo ese registro y se guardó correctamente en Toby. La nueva acción
correcta descartó la posibilidad de rehacer el registro erróneo.

El programa valida que haya exactamente siete atenciones y que cada turno
aparezca en el historial correcto. También llama a recepción una vez que ya
no hay turnos; la respuesta segura es `null` junto con el mensaje de sala vacía.
El orden final y las esperas coinciden con el cálculo manual de la mañana.

| Estructura / componente | Principio | Uso en Patitas | Complejidad de operaciones principales |
| --- | --- | --- | --- |
| `Nodo` | Enlace secuencial | Guarda una atención y la referencia siguiente | Crear o seguir un enlace: O(1) |
| `ListaEnlazada` | Recorrido secuencial | Conserva las atenciones de una mascota | Agregar al inicio/final: O(1); buscar, recorrer, insertar/eliminar por índice: O(n) |
| `Cola` | FIFO | Mantiene los turnos esperando | Encolar, desencolar, ver frente, tamaño: O(1) |
| `Pila` | LIFO | Guarda acciones de deshacer y rehacer | Apilar, desapilar, ver tope, tamaño: O(1) |
| `RegistroClinico` (`Map`) | Índice por clave | Asocia el nombre de la mascota con su historial | Buscar/crear historial: O(1) promedio; listar mascotas: O(m) |
| `Recepcion` | Prioridad entre colas FIFO | Encola por tipo y llama urgencias antes que generales | Registrar llegada o llamar siguiente: O(1) |
| `Editor` | Acciones reversibles con dos pilas | Agrega/elimina atenciones y revierte o reaplica cambios | Agregar: O(1) más O(r) para vaciar rehacer; eliminar: O(n+r); deshacer/rehacer: O(n) por restaurar la posición |
| `Simulación` | Eventos en orden cronológico | Avanza entre llegadas y fin de consultas | Ordenar k llegadas: O(k log k); procesar y reportar: O(k) |

## Recorrido recursivo del catálogo

Antes de implementar las funciones, se define cómo cada llamada reduce el
problema y combina los resultados:

| Función | Caso base | Reducción | Combinación |
| --- | --- | --- | --- |
| `contarServicios(categoria)` | Si no tiene subcategorías, retorna la cantidad de servicios locales | Llama a la misma función para cada subcategoría | Suma los servicios locales y los resultados de todas las hijas |
| `listarCatalogo(categoria, nivel)` | En una hoja, imprime la categoría y sus servicios; no necesita bajar más | Recorre cada subcategoría con `nivel + 1` | Imprime primero la categoría y sus servicios con sangría, luego imprime las hijas |
| `profundidad(categoria)` | Una categoría sin subcategorías tiene profundidad 1 | Calcula recursivamente la profundidad de cada hija | Retorna 1 más la profundidad máxima de las hijas |

Traza de llamadas de `contarServicios` para **Cirugías**:

```text
contarServicios(Cirugías), servicios locales = 0
├─ contarServicios(Esterilización), servicios locales = 2
│  └─ sin subcategorías: retorna 2
└─ contarServicios(Limpieza dental), servicios locales = 1
   └─ sin subcategorías: retorna 1

Combinación en Cirugías: 0 + 2 + 1 = 3 servicios
```

La pila termina la llamada de Esterilización antes de descender a Limpieza
dental; al recibir ambos resultados, la llamada de Cirugías los suma a sus
servicios locales.

## Búsquedas, rutas, paquetes y rangos recursivos

- `buscarServicio(categoria, nombre)` revisa primero los servicios locales y
  retorna inmediatamente la coincidencia. Solo si no la encuentra recorre las
  subcategorías, una por una; propaga el servicio encontrado sin visitar las
  ramas restantes.
- `rutaDeServicio(categoria, nombre)` lleva una copia del camino de categorías.
  Cuando encuentra el servicio, combina ese camino con su nombre; si una rama
  no lo contiene, devuelve `null` para que se pruebe la siguiente.
- `sumarPrecios(categoria)` suma precios sin descuentos: combina el total local
  con el resultado recursivo de cada subcategoría. `precioPaquete` aplica el
  10 % una sola vez al total final.
- `serviciosEnRango(categoria, min, max)` agrega los servicios locales dentro
  del rango inclusivo y concatena los resultados de las subcategorías.

### Error común: descontar en cada llamada

En **Cirugías**, Esterilización suma `$280.000 + $350.000 = $630.000` y
Limpieza dental suma `$150.000`. El total antes del descuento es `$780.000`,
así que el paquete correcto cuesta `$780.000 × 0,9 = $702.000`.

Si la función aplica el descuento también en cada subcategoría, primero
calcularía `$630.000 × 0,9 = $567.000` y `$150.000 × 0,9 = $135.000`. Al
combinar esas cantidades y volver a descontar en Cirugías obtendría
`($567.000 + $135.000) × 0,9 = $631.800`, que es incorrecto: el descuento se
aplicó varias veces en vez de una sola al paquete completo.

Con el catálogo original, el rango inclusivo de `$80.000` a `$150.000` contiene
cinco servicios: Consulta a domicilio, Dermatología, Cardiología, Con anestesia
y Triple felina. Al añadir Evaluación ocular (Oftalmología), el resultado pasa
a seis automáticamente porque las funciones recorren la estructura, no niveles
codificados a mano.

## Recursión sobre historiales enlazados

Las funciones recursivas avanzan un nodo en cada llamada y usan `null` como caso
base:

- `tamanioRecursivo`: retorna 0 al llegar a `null`; de lo contrario, suma 1 al
  resultado del nodo siguiente.
- `costoTotalRecursivo`: retorna 0 al llegar a `null`; de lo contrario, suma el
  costo del dato al total del nodo siguiente.
- `buscarRecursivo`: retorna `null` al llegar al final, devuelve el dato cuando
  cumple la condición y, si no, busca en el siguiente nodo.
- `imprimirAlReves`: desciende hasta `null` y luego imprime cada dato al
  regresar de las llamadas. La pila de llamadas conserva los nodos pendientes
  en orden LIFO, por lo que no necesita arreglos ni una pila explícita.

Las versiones recursivas coincidieron con las iterativas para los historiales
de Lola, Toby y Mía: tamaños, sumas de costos, búsqueda de vacunaciones e
impresión inversa.

### Prueba de pila de llamadas

Se generó una lista de **100.000 atenciones**. El contador iterativo informó
100.000, pero `tamanioRecursivo()` produjo:

```text
RangeError: Maximum call stack size exceeded
```

Cada llamada recursiva mantiene un marco activo hasta que retorna. Con 100.000
nodos se acumulan más marcos de los que permite la pila de llamadas de Node.js.
La lista enlazada sigue intacta; falla el recorrido recursivo, no el tamaño de
la lista. Las versiones iterativas no consumen un marco por nodo.

### Complejidad y decisión para el motor

La memoria indicada es espacio auxiliar, sin contar la lista ni la salida
impresa.

| Operación | Iterativa: tiempo / memoria | Recursiva: tiempo / memoria | Versión oficial |
| --- | --- | --- | --- |
| Tamaño | `obtenerTamanio`: O(1) / O(1), contador guardado | `tamanioRecursivo`: O(n) / O(n), un marco por nodo | Iterativa; es O(1) y funciona con historiales grandes |
| Suma de costos | `recorrer` con acumulador: O(n) / O(1) | `costoTotalRecursivo`: O(n) / O(n) | Iterativa; evita desbordar la pila |
| Buscar por condición | `buscar`: O(n) / O(1) | `buscarRecursivo`: O(n) / O(n) en el peor caso | Iterativa; mismo recorrido sin marcos acumulados |
| Imprimir al revés | `imprimirAlRevesIterativo`: O(n) / O(n), arreglo temporal | `imprimirAlReves`: O(n) / O(n), pila de llamadas | Iterativa para el motor; evita el límite de recursión. La recursiva sirve para demostrar el recorrido al regresar |

La recursión hace más directa la expresión de “nodo más resultado del resto”
y resuelve la inversión usando el retorno de las llamadas. El costo es memoria
O(n) en la pila de ejecución y un límite práctico de profundidad; por ello, el
motor conserva las operaciones iterativas como opción oficial. La impresión
inversa iterativa cambia esa pila implícita por un arreglo temporal, evitando
`RangeError` a costa de memoria en el heap.

## Cierre: resumen de los 12 MiniRetos

| MiniReto | Construcción y aprendizaje |
| ---: | --- |
| 1 | Se creó `Nodo` con el dato de una atención y su referencia `siguiente`; el historial manual de Lola mostró cómo perder un enlace vuelve inalcanzables los nodos siguientes. |
| 2 | Se implementó `ListaEnlazada` con cabeza y cola. Las inserciones en ambos extremos son O(1), mientras que recorrer y acceder por posición requieren avanzar nodo a nodo. |
| 3 | Se añadieron búsqueda, inserción después de una coincidencia y eliminación. La eliminación enlaza el nodo anterior con el siguiente y requiere recorrer incluso para hallar el predecesor de la cola. |
| 4 | `RegistroClinico` asoció mascotas con listas mediante un `Map`; se cargaron historiales y se generaron totales y datos de vacunación. |
| 5 | Se construyó una cola FIFO enlazada para turnos. Encolar y desencolar cuestan O(1), frente al desplazamiento de elementos que produce `Array.shift()`. |
| 6 | `Recepcion` combinó dos colas FIFO para priorizar urgencias respetando el orden de llegada de cada tipo. La simulación calculó inicios y esperas sin atender a nadie antes de su llegada. |
| 7 | Se implementó una pila LIFO y un editor con pilas separadas para deshacer y rehacer; una acción nueva invalida las acciones rehacibles. |
| 8 | La simulación integró recepción, registro clínico y editor. Se corrigió con deshacer una atención asignada a la mascota equivocada y se validó la sala vacía. |
| 9 | Se modeló el catálogo como árbol recursivo. Conteo, listado y profundidad incluyen categorías de cualquier nivel; Oftalmología confirmó que la estructura puede extenderse sin cambiar esas funciones. |
| 10 | Se añadieron búsquedas recursivas con rutas, rangos de precios y paquetes. El descuento se aplica una sola vez al total combinado de una categoría. |
| 11 | Se compararon recorridos iterativos y recursivos sobre listas. La prueba con 100.000 nodos mostró el límite de la pila de llamadas; se conservaron las versiones iterativas para el motor. |
| 12 | Se organizaron los módulos en `src/estructuras` y `src/dominio`, se integraron en `demo.js`, se añadieron pruebas finales y se documentó la ejecución y complejidad para v1.0. |

### Elección de estructura por problema

| Problema de Patitas | Estructura elegida | Motivo |
| --- | --- | --- |
| Guardar atenciones cronológicas por mascota | Lista enlazada con cabeza y cola | Añade al final en O(1), conserva el orden y permite inserciones/eliminaciones enlazando nodos. |
| Relacionar nombre de mascota e historial | `Map` de historiales | Acceso promedio O(1) al historial a partir de la clave de mascota. |
| Atender llegadas por tipo | Dos colas enlazadas FIFO | Cada grupo conserva su orden; recepción puede elegir urgencias antes que generales sin desplazar elementos. |
| Deshacer y rehacer correcciones | Dos pilas enlazadas LIFO | La última acción es la primera que se revierte o reaplica. |
| Organizar servicios y subcategorías | Árbol de objetos | Representa jerarquías de profundidad variable y se recorre naturalmente con recursión. |
| Simular llegadas y tiempos | Lista ordenada de eventos más colas de recepción | Los eventos avanzan por hora y las colas representan quién espera para cada prioridad. |

La demostración final y la suite integral se ejecutan desde la raíz con
`node demo.js` y `node pruebas/todo.js`, respectivamente. Los cambios de esta
versión quedan preparados localmente; no se realizó commit ni push.