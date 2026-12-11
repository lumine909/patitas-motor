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