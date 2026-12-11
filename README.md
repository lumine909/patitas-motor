# Patitas-Motor

Ejercicio de lista enlazada manual para representar las atenciones clínicas
de Lola. Cada objeto `Nodo` guarda una atención en `dato` y una referencia al
nodo siguiente en `siguiente`.

## Ejecutar

Requiere Node.js. Desde la raíz del proyecto:

```bash
node pruebas/nodos.js
```

El programa recorre las tres atenciones en orden cronológico, calcula el costo
total y luego muestra qué ocurre cuando se pierde el enlace desde el primer
nodo.
