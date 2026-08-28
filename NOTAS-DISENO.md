# Ajustes visuales pendientes

Lista de correcciones de diseño a nivel global, para resolver por
etapas. **Nada de esto está implementado todavía.**

Cada punto anota el síntoma, la causa y el alcance, para poder atacarlo
de raíz y no página por página.

---

## Etapa 1 — El celeste sobre fondo oscuro

**Regla del cliente:** sobre fondo negro el celeste sirve para
*destacar*, no para el texto corriente. Los textos principales y los
párrafos explicativos van en blanco. El celeste queda para el subtítulo
(tipo "NIVEL AVANZADO") y para los puntitos de las listas.

**Por qué importa:** en las secciones claras ese mismo párrafo
explicativo va en gris, no en color. Que al pasar a fondo oscuro se
vuelva celeste rompe la lógica: un párrafo secundario debería leerse
igual de secundario en los dos fondos.

### Causa

Una sola línea en `styles/tokens.css`:

```css
[data-tono="oscuro"] {
  --texto-suave: var(--celeste);   /* ← acá */
}
```

`--texto-suave` es el token de texto secundario y lo usan **87 lugares**
del sitio. Al mapearlo al celeste, cualquier párrafo secundario que caiga
dentro de una sección oscura se tiñe.

### Alcance

Corregir el token arregla los 87 de una. Pero después hay que revisar a
mano los casos que **sí** deben quedar celestes, porque hoy están
tomando el color por accidente y no por decisión:

- El subtítulo / eyebrow ("NIVEL AVANZADO", "EL RECORRIDO", "SU MIRADA")
- Los puntitos de las listas — el texto del ítem no, solo el bullet

### A confirmar con el cliente

- **La duración** ("10 meses", debajo del título del curso): hoy sale
  celeste. En la lámina de marca no hay un caso equivalente. ¿Es
  destaque o es dato secundario?

### Referencia

Lámina de marca, versión oscura: título en blanco, párrafo en blanco, un
único párrafo celeste como destaque, bullets con punto celeste y texto
en claro cursiva.

---
