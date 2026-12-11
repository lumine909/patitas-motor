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