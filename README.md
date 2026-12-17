# Gestión de obra

App en HTML + JSON para gestionar proyectos de vivienda: catálogo de insumos y recetas, presupuesto, y (próximamente) cómputo, compras, estructura, plan de trabajos, trámites, planos y certificación.

## Archivos

| Archivo | Qué es |
|---|---|
| `index.html` | Menú principal con tarjetas por módulo y el estado de cada uno |
| `ayuda.html` | Mapa del recorrido, guía de uso y definiciones |
| `catalogo.html` | Insumos (presentación comercial y precio), ítems con receta de consumos, rubros |
| `computo.html` | Planilla de locales y mediciones por tarea, con planilla de cómputo métrico en PDF |
| `compras.html` | Listado de precios por proveedor, lista de compra por etapa, pedidos por WhatsApp y seguimiento de lo recibido |
| `plan.html` | Cronograma con dependencias, Gantt, encargos anticipados, puntos clave y flujo de fondos por quincena |
| `presupuesto.html` | Honorarios en %, tareas por etapa, materiales a comprar, adicionales, resumen y PDF |
| `comun.js` / `comun.css` | Funciones y estilos compartidos por todos los módulos |
| `catalogo_base.js` | Catálogo inicial (sin precios) que se carga la primera vez |
| `datos/` | Tus archivos JSON: `catalogo.json` y uno por obra |
| `datos/ejemplo_estudio71.json` | Obra de prueba armada con los datos de Estudio71_nuevo.xlsx |

## Cómo se usa

1. Abrí `index.html` con **Chrome o Edge** (doble clic alcanza).
2. Mientras trabajás, todo queda guardado en el navegador.
3. **Guardar** escribe el JSON donde elijas (por ejemplo `datos/`). La primera vez pregunta la ubicación; después sobrescribe el mismo archivo.
4. `git add datos/ && git commit -m "..." && git push`.
5. En otra computadora: **Abrir archivo…** y elegís el JSON.

Si lo publicás con GitHub Pages funciona igual, pero los datos de cada navegador son independientes: el JSON del repo es la fuente de verdad.

## Presupuesto: cómo calcula

- **Mano de obra**: cada etapa usa uno de dos métodos.
  - *Cantidad × precio unitario*: el precio sale de la tarea o, si está vacío, del ítem del catálogo.
  - *Monto de etapa repartido en %*: cargás el monto de la etapa y el % de cada tarea (como en Estudio 71).
- **Materiales**: cada tarea con ítem del catálogo suma `cantidad × consumo` de cada insumo. Se redondea hacia arriba a la presentación comercial (pallet, bolsa, barra). Cantidad y precio se pueden fijar por obra.
- **Honorarios**: % sobre la mano de obra (o sobre mano de obra + materiales), repartido entre conceptos.
- **Adicionales**: IVA, movilidad, seguro, etc., como % del subtotal o monto fijo.
- **Dólar**: cotización manual, solo para mostrar equivalentes.

## Cómputo: cómo mide

- **Planilla de locales**: largo, ancho y alto interiores de cada ambiente. Calcula superficie de piso, perímetro, muros netos (perímetro × alto − aberturas) y volumen. Si el local no es rectangular, la superficie y el perímetro se cargan a mano.
- **Mediciones por tarea**: cada fila es una medida directa (veces × largo × ancho × alto) o una medida tomada de un local (piso, cielorraso, muros netos, perímetro o volumen). Las veces negativas descuentan.
- La cantidad de la tarea es la suma de sus mediciones y se usa en el presupuesto y en los materiales. Si una tarea no tiene mediciones, vale la cantidad cargada a mano.

## Compras y precios

- **Listado de precios** (va en `catalogo.json`, sirve para todas las obras): proveedores, precios por proveedor con fecha e historial, comparativa con el más barato resaltado y precios de más de 30 días en rojo. Se puede pegar la lista que manda el proveedor y asociar cada línea a un insumo; las asociaciones se recuerdan.
- **Precio del catálogo**: se elige desde la comparativa (uno por uno o "pasar los más baratos").
- **Lista de compra** (va en el JSON de la obra): materiales calculados por etapa y redondeados a la presentación, más los adicionales. Proveedor (por defecto el más barato), estado, cantidad recibida y remito.
- **Pedidos**: lo pendiente agrupado por proveedor, con mensaje listo para copiar o enviar por WhatsApp.
- Los materiales los paga el cliente: los importes son solo de referencia y no se registran pagos.

## Plan de trabajos

- **Cronograma**: cada tarea del presupuesto con gremio, duración en días hábiles (lunes a viernes, sin feriados), dependencias fin-inicio con desfase, y fechas reales. Una fecha real corre todo lo que depende de esa tarea. La línea base guarda las fechas acordadas para medir el desvío.
- **Gantt**: barras por estado (por empezar, en curso, terminada, demorada), etapas, línea base y hoy.
- **Encargos anticipados**: materiales adicionales asignados a una tarea con semanas de anticipación. Avisa en Plan y en Compras lo vencido o para encargar esta semana.
- **Puntos clave**: lo que tiene que estar listo antes de cada tarea (del catálogo y propios), más el control de instalaciones por ambiente.
- **Flujo de fondos**: lo que necesita el cliente cada quincena, con curva de inversión. Mano de obra según avance, materiales en la quincena anterior a cada tarea, honorarios y adicionales proporcionales.
- **Instalaciones por local** (en Cómputo): artefactos de cada ambiente y bocas de agua, desagüe, eléctricas y gas, usables como cantidad en las mediciones.

## Consumos del catálogo base

Los ítems con nota "planilla propia" usan los consumos de tus Excel (Proyecto 71 / Estudio 71). El resto son valores de referencia: **revisalos** junto con las presentaciones comerciales antes de usarlos en un presupuesto real. Todos incluyen desperdicio.

## Estructura de los JSON

**catalogo.json**: `rubros[] {id, nombre}`, `insumos[] {id, cat, nombre, unidad, pres, cont, precio, fecha}`, `recetas[] {id, rubro, nombre, unidad, mo, notas, comp[] {ins, cons}}`.

**obra.json**: datos generales, `usd {cot, fuente, fecha}`, `honorarios {pct, base, reparto[]}`, `plan {inicio, base}`, `locales[] {nombre, l, a, h, sup, per, ab, luz, tomas, art[] {a, n, ok}}`, `etapas[] {nombre, modo, monto, tareas[] {desc, receta, unidad, cant, pu, pct, med[] {d, loc, med, n, l, a, h}, plan {dias, rend, dep[], lag, gremio, iniR, finR}, puntos[], puntosOk {}}}`, `extras[]`, `compras {insumoId: {cant, precio}}`, `adicionales[]`, `compra {"etapaId|insumoId": {cant, prov, estado, rec, remito, fPed, fRec}}`.

**catalogo.json** además guarda `proveedores[]`, `precios[] {ins, prov, precio, fecha}` y `alias` (asociaciones de listas pegadas).

## En este repo

- Página: https://andidra.github.io/gestion-obra/
- El repo es público, así que `datos/` va vacío. Los JSON de obras y la hoja de ruta `.docx` se guardan fuera del repo.
