# Docs/MODELO-DATOS.md — Modelo de datos del taller

Mapa de la base de datos antes de escribir SQL. Todo lo que aparece aquí sale de
los campos que ya usan las 14 pantallas (`src/routes/`) y de `Docs/ALCANCE.md`.
Lo que no está en el código ni en los documentos se marca como **decisión
pendiente** al final.

- **Motor:** PostgreSQL 15 (InsForge, proyecto `taller-maqdos`, región `us-east`).
- **Estado:** documento de diseño. Todavía **no** hay tablas creadas.
- **Cómo se usa:** este archivo se convierte en migraciones SQL, en el orden de
  la sección 8. Cada migración se aplica con `npx @insforge/cli db query` o con
  `npx @insforge/cli db import`.

---

## 1. Convenciones

| Tema | Regla |
| --- | --- |
| Llave primaria | `id bigint generated always as identity primary key` (automático, 1, 2, 3…). |
| Máscara visible | `mascara text unique not null`, generada por trigger. Es el código que ve la gente: `OT-26-001`. |
| Llave foránea | `<tabla_singular>_id` de tipo `bigint`: `cliente_id`, `orden_id`. |
| Fechas sin hora | `date` (inicio, entrega, vencimientos). |
| Fechas con hora | `timestamptz` (creado_en, inicio de paro). |
| Horas del día | `time(0)` — **solo hora y minuto**, sin segundos. |
| Dinero | `numeric(12,2)`; moneda **MXN** en `configuracion`. |
| Cantidades | `numeric(12,3)` para permitir 2.5 m o 0.5 kg. |
| Estados | `text` + `check (...)` en lugar de `enum` de Postgres, para poder agregar valores con un `alter` simple. |
| Borrado | **No se borra** nada: `activo boolean default true` en catálogos y `estado` en documentos. Las capturas se corrigen, no se eliminan. |
| Auditoría | `creado_en`, `actualizado_en`, `creado_por` en las tablas que capturan datos. |
| Textos largos | `text` (Postgres no necesita `varchar`). |

### 1.1 Formato de las máscaras

Dos columnas por tabla: `id` (número interno, nunca se muestra) y `mascara` (el
código que se imprime y se dicta por teléfono).

| Tabla | Prefijo | Formato | Ejemplo |
| --- | --- | --- | --- |
| `usuarios` | USR | `USR-0001` | USR-0007 |
| `clientes` | CLI | `CLI-0001` | CLI-0032 |
| `empleados` | EMP | `EMP-0001` | EMP-0016 |
| `proveedores` | PRO | `PRO-0001` | PRO-0004 |
| `materiales` | MAT | `MAT-0001` | MAT-0008 |
| `maquinas` | MAQ | `MAQ-0001` | MAQ-0007 |
| `cotizaciones` | COT | `COT-AA-001` | COT-26-221 |
| `ordenes` | OT | `OT-AA-001` | OT-26-042 |
| `ordenes_compra` | OC | `OC-AA-001` | OC-26-003 |

- `AA` = dos dígitos del año en que se creó el registro.
- Los documentos (cotización, OT, compra) llevan año; los catálogos no.
- El consecutivo sale del `id` con ceros a la izquierda (`lpad(id, 3, '0')` y
  `lpad(id, 4, '0')`). Si pasa de 999 o 9999, crece solo.
- La numeración **no se reinicia** cada año: el año indica cuándo se dio de alta,
  el número sigue siendo único.
- Las tablas hijas (`capturas`, líneas, movimientos, checadas…) **solo llevan
  `id`**, porque nadie las cita por código.

**Por qué `id` + `mascara` y no una sola columna:** el `id` nunca cambia y sirve
para las relaciones; la máscara se puede corregir o reimprimir sin romper nada.
Los IDs numéricos son adivinables desde el navegador, pero las políticas RLS de
la sección 12 impiden leer lo que no corresponde.

---

## 2. Mapa general

```mermaid
erDiagram
    usuarios ||--o| empleados : "es la misma persona"
    clientes ||--o{ contactos : tiene
    clientes ||--o{ oportunidades : genera
    clientes ||--o{ cotizaciones : pide
    cotizaciones ||--o{ cotizacion_materiales : incluye
    materiales ||--o{ cotizacion_materiales : cotiza
    cotizaciones ||--o{ ordenes : "se convierte en"
    clientes ||--o{ ordenes : pide
    empleados ||--o{ ordenes : "es técnico de"
    ordenes ||--o{ orden_operaciones : "se divide en"
    maquinas ||--o{ orden_operaciones : ejecuta
    empleados ||--o{ orden_operaciones : opera
    orden_operaciones ||--o{ capturas : registra
    empleados ||--o{ capturas : captura
    ordenes ||--o{ capturas : avanza
    ordenes ||--o{ solicitudes_material : pide
    ordenes ||--o{ reservas_material : reserva
    materiales ||--o{ solicitudes_material : surte
    materiales ||--o{ reservas_material : aparta
    materiales ||--o{ movimientos_inventario : mueve
    proveedores ||--o{ materiales : vende
    proveedores ||--o{ ordenes_compra : recibe
    ordenes_compra ||--o{ compra_lineas : detalla
    materiales ||--o{ compra_lineas : compra
    maquinas ||--o{ paros_maquina : sufre
    maquinas ||--o{ mantenimiento_eventos : historial
    maquinas ||--o{ mantenimiento_planes : programa
    proveedores ||--o{ mantenimiento_eventos : atiende
    empleados ||--o{ checadas : marca
    empleados ||--o{ incidencias : tiene
    empleados ||--o{ empleado_certificaciones : obtiene
    certificaciones ||--o{ empleado_certificaciones : acredita
    ordenes ||--o{ calidad_inspecciones : inspecciona
    ordenes ||--o{ archivos : adjunta
```

El mismo diagrama, sin nada más, está en `Docs/Diagrama-Modelo-Datos.md` para
abrirlo o editarlo en herramientas como draw.io.

Bloques:

1. **Acceso:** `usuarios`.
2. **Catálogos:** `empleados`, `clientes`, `contactos`, `proveedores`, `materiales`, `maquinas`.
3. **Comercial:** `oportunidades`, `cotizaciones`, `cotizacion_materiales`.
4. **Producción:** `ordenes`, `orden_operaciones`, `capturas`, `paros_maquina`, `calidad_inspecciones`.
5. **Almacén:** `solicitudes_material`, `reservas_material`, `movimientos_inventario`, `ordenes_compra`, `compra_lineas`.
6. **Personal:** `checadas`, `incidencias`, `certificaciones`, `empleado_certificaciones`.
7. **Mantenimiento:** `mantenimiento_eventos`, `mantenimiento_planes`.
8. **Soporte:** `archivos`, `configuracion`.

---

## 3. Acceso

### `usuarios`

Espejo de la autenticación de InsForge. Una fila por persona que entra al
sistema. `empleados` (nómina) y `usuarios` (acceso) están separados a propósito:
puede haber un empleado sin cuenta y una cuenta de servicio sin empleado.

| Columna | Tipo | Nulo | Descripción |
| --- | --- | --- | --- |
| `id` | bigint PK | no | Número interno. |
| `mascara` | text unique | no | `USR-0001`. |
| `auth_id` | uuid unique | no | Id del usuario en la autenticación de InsForge (`auth.uid()`). |
| `email` | text unique | no | Correo de acceso. |
| `nombre` | text | no | Nombre para mostrar en el menú. |
| `puesto` | text | sí | Texto libre que ve el usuario. |
| `rol` | text | no | `dueno` · `gerente` · `operador` · `almacen` · `rh` |
| `empleado_id` | bigint → `empleados` | sí | Vínculo con la nómina (lo usan las capturas). |
| `activo` | boolean | no | `true` por defecto. |
| `creado_en` | timestamptz | no | `now()`. |

> Es la única tabla que guarda un UUID: el de la autenticación. Las políticas RLS
> hacen `usuarios.auth_id = auth.uid()` para saber quién es quién.

---

## 4. Catálogos

### `empleados`

Plantilla del taller (P-06). Origen: tabla de personal, asistencia y carga por
técnico.

| Columna | Tipo | Nulo | Descripción |
| --- | --- | --- | --- |
| `id` | bigint PK | no | |
| `mascara` | text unique | no | `EMP-0001`. |
| `nombre` | text | no | Nombre completo. |
| `puesto` | text | sí | Técnico CNC, tornero, almacenista… |
| `area` | text | no | `produccion` · `mantenimiento` · `almacen` · `calidad` · `diseno` · `administracion` · `compras` · `ventas` |
| `turno` | text | sí | `A` (07–15) · `B` (15–23) · `mixto` |
| `asignacion` | text | sí | Máquina o zona habitual. |
| `fecha_ingreso` | date | sí | |
| `tipo_contrato` | text | sí | `planta` · `eventual` · `por_obra` · `practicas` |
| `telefono` | text | sí | |
| `contacto_emergencia` | text | sí | |
| `observaciones` | text | sí | |
| `activo` | boolean | no | |
| `creado_en` | timestamptz | no | |

**Antigüedad** no se guarda: se calcula con `fecha_ingreso`.

### `clientes`

| Columna | Tipo | Nulo | Descripción |
| --- | --- | --- | --- |
| `id` | bigint PK | no | |
| `mascara` | text unique | no | `CLI-0001`. |
| `razon_social` | text | no | Nombre fiscal o comercial. |
| `rfc` | text | sí | Se captura en el alta. |
| `notas` | text | sí | |
| `activo` | boolean | no | |
| `creado_en` / `actualizado_en` | timestamptz | no | |

### `contactos`

| Columna | Tipo | Nulo | Descripción |
| --- | --- | --- | --- |
| `id` | bigint PK | no | |
| `cliente_id` | bigint → `clientes` | no | `on delete restrict`. |
| `nombre` | text | no | |
| `puesto` | text | sí | |
| `telefono` | text | sí | |
| `email` | text | sí | |
| `principal` | boolean | no | El contacto que aparece en la tabla de clientes. |
| `activo` | boolean | no | |

Regla: **un solo contacto principal por cliente** (índice único parcial
`where principal`).

### `proveedores`

| Columna | Tipo | Nulo | Descripción |
| --- | --- | --- | --- |
| `id` | bigint PK | no | |
| `mascara` | text unique | no | `PRO-0001`. |
| `nombre` | text | no | Aceros MX, Ferretería Central, HORME… |
| `contacto` | text | sí | |
| `telefono` | text | sí | |
| `email` | text | sí | |
| `notas` | text | sí | |
| `activo` | boolean | no | |

### `materiales`

Origen: P-11 Inventario y P-05 Almacén.

| Columna | Tipo | Nulo | Descripción |
| --- | --- | --- | --- |
| `id` | bigint PK | no | |
| `mascara` | text unique | no | `MAT-0001`. |
| `nombre` | text | no | `Acero 4140 Ø2"`, `Inserto CBN`… |
| `categoria` | text | no | `aceros` · `aluminios` · `plasticos` · `tornilleria` · `insertos` |
| `unidad` | text | no | `m` · `kg` · `pz` |
| `stock_actual` | numeric(12,3) | no | `0` por defecto. **Lo mueve un trigger**, nadie lo edita a mano. |
| `stock_minimo` | numeric(12,3) | no | `0` por defecto. Alerta si `stock_actual < stock_minimo`. |
| `proveedor_id` | bigint → `proveedores` | sí | Proveedor habitual. |
| `activo` | boolean | no | |
| `creado_en` / `actualizado_en` | timestamptz | no | |

**Regla del stock:** el único dato que manda es `movimientos_inventario`. Un
trigger `after insert` sobre esa tabla suma o resta a `stock_actual`. Así nunca
hay dos verdades distintas.

### `maquinas`

Origen: P-12 Maquinaria y catálogo de Producción.

| Columna | Tipo | Nulo | Descripción |
| --- | --- | --- | --- |
| `id` | bigint PK | no | |
| `mascara` | text unique | no | `MAQ-0001`. |
| `nombre` | text | no | `CNC Haas VF-2`, `Torno Mazak QT-200`… |
| `tipo` | text | no | `tornos_convencionales` · `fresadoras` · `centros_cnc` · `mandrinadoras` · `rectificadoras` · `otra` |
| `anio` | integer | sí | Año de fabricación. |
| `ubicacion` | text | sí | `nave_a` · `nave_b` · `exterior` |
| `estado` | text | no | `operativa` · `parada` · `mantenimiento` |
| `nota_estado` | text | sí | "Alarma de eje Z desde 08:30". |
| `horas_actuales` | numeric(10,1) | no | Horómetro; base de los preventivos. |
| `proveedor_servicio_id` | bigint → `proveedores` | sí | Taller externo. |
| `activo` | boolean | no | |

---

## 5. Comercial

### `oportunidades`

Columnas Prospecto / Negociación / Ganada de P-07.

| Columna | Tipo | Nulo | Descripción |
| --- | --- | --- | --- |
| `id` | bigint PK | no | |
| `cliente_id` | bigint → `clientes` | no | |
| `titulo` | text | no | |
| `descripcion` | text | sí | |
| `monto_estimado` | numeric(12,2) | sí | |
| `etapa` | text | no | `prospecto` · `negociacion` · `ganada` · `perdida` |
| `fecha_cierre` | date | sí | |
| `notas` | text | sí | |
| `creado_por` | bigint → `usuarios` | sí | |
| `creado_en` / `actualizado_en` | timestamptz | no | |

### `cotizaciones`

| Columna | Tipo | Nulo | Descripción |
| --- | --- | --- | --- |
| `id` | bigint PK | no | |
| `mascara` | text unique | no | `COT-26-001`. |
| `cliente_id` | bigint → `clientes` | no | |
| `contacto_id` | bigint → `contactos` | sí | |
| `descripcion` | text | no | Concepto del trabajo. |
| `cantidad` | integer | no | Piezas cotizadas. `1` por defecto. |
| `horas_diseno` | numeric(8,2) | no | `0`. |
| `horas_maquinado` | numeric(8,2) | no | `0`. |
| `costo_hora` | numeric(10,2) | no | `0`. |
| `apoyo_cliente` | text[] | no | Lista: `grua`, `extensiones`, `montacargas`, `permisos`. `{}` por defecto. |
| `notas_apoyo` | text | sí | |
| `estado` | text | no | `borrador` · `enviada` · `aceptada` · `rechazada` |
| `fecha` | date | no | `current_date`. |
| `subtotal` | numeric(12,2) | no | Mano de obra + materiales. |
| `iva` | numeric(12,2) | no | 16 % del subtotal. |
| `total` | numeric(12,2) | no | Subtotal + IVA. |
| `creado_por` | bigint → `usuarios` | sí | |
| `creado_en` / `actualizado_en` | timestamptz | no | |

**Fórmula** (la calcula el servidor al guardar, no el navegador):

```
subtotal = (horas_diseno + horas_maquinado) × costo_hora
         + suma(cotizacion_materiales.cantidad × costo_unitario)
iva      = round(subtotal × 0.16, 2)
total    = subtotal + iva
```

IVA al **16 %** (México). Si algún día cambia la tasa, se guarda en
`configuracion.iva_porcentaje` y se usa ese valor.

### `cotizacion_materiales`

Líneas dinámicas del alta de cotización.

| Columna | Tipo | Nulo | Descripción |
| --- | --- | --- | --- |
| `id` | bigint PK | no | |
| `cotizacion_id` | bigint → `cotizaciones` | no | `on delete cascade`. |
| `material_id` | bigint → `materiales` | sí | Nulo si aún no está en catálogo. |
| `descripcion` | text | sí | Texto libre cuando no hay `material_id`. |
| `cantidad` | numeric(12,3) | no | |
| `unidad` | text | no | `m` · `kg` · `pz` |
| `costo_unitario` | numeric(12,2) | no | `0`. |

Regla: exactamente uno de `material_id` o `descripcion` debe venir.

---

## 6. Producción (el corazón del sistema)

### `ordenes`

Es la OT. Alimenta P-09, P-10 y P-13.

| Columna | Tipo | Nulo | Descripción |
| --- | --- | --- | --- |
| `id` | bigint PK | no | |
| `mascara` | text unique | no | `OT-26-042`. |
| `cliente_id` | bigint → `clientes` | no | |
| `cotizacion_id` | bigint → `cotizaciones` | sí | "Cotización origen". |
| `pieza` | text | no | Nombre corto de la pieza. |
| `descripcion` | text | sí | Detalle del trabajo. |
| `cantidad_piezas` | integer | no | `> 0`. |
| `fecha_inicio` | date | sí | |
| `fecha_entrega` | date | no | |
| `prioridad` | text | no | `baja` · `media` · `alta` · `urgente` |
| `estado` | text | no | `pendiente` · `en_proceso` · `calidad` · `terminado` · `cancelada` |
| `tecnico_responsable_id` | bigint → `empleados` | sí | |
| `notas` | text | sí | |
| `creado_por` | bigint → `usuarios` | sí | |
| `creado_en` / `actualizado_en` | timestamptz | no | |

Regla: `fecha_entrega >= fecha_inicio` (cuando `fecha_inicio` no es nulo).

**El estado no se captura a mano:** se deriva de las capturas y de las
inspecciones de calidad (ver sección 7). En la base se guarda para no recalcular
en cada consulta, y un trigger lo actualiza.

### `orden_operaciones`

La **ruta de fabricación** de cada OT. Es lo que dibuja las filas de la tabla de
P-13.

| Columna | Tipo | Nulo | Descripción |
| --- | --- | --- | --- |
| `id` | bigint PK | no | |
| `orden_id` | bigint → `ordenes` | no | `on delete cascade`. |
| `proceso` | text | no | `corte` · `torno` · `fresa` · `taladro` · `acabado` |
| `secuencia` | integer | no | 1, 2, 3… Orden real dentro de la ruta. |
| `maquina_id` | bigint → `maquinas` | sí | |
| `empleado_id` | bigint → `empleados` | sí | Operador asignado. |
| `notas` | text | sí | |

Restricciones: `unique (orden_id, proceso)` y `unique (orden_id, secuencia)`.

Regla: la ruta típica es **Corte → Torno → Fresa → Taladro → Acabado**, pero no
todas las piezas pasan por todos los procesos. La ruta se define por OT, no es
fija.

### `capturas`

Lo que llena el operador en P-14. Cada fila es un día de trabajo de un proceso.

| Columna | Tipo | Nulo | Descripción |
| --- | --- | --- | --- |
| `id` | bigint PK | no | |
| `orden_id` | bigint → `ordenes` | no | |
| `operacion_id` | bigint → `orden_operaciones` | no | De aquí salen proceso y máquina. |
| `empleado_id` | bigint → `empleados` | no | Quien captura. |
| `fecha` | date | no | Día trabajado. |
| `hora` | time(0) | sí | Hora de captura (sin segundos). |
| `buenas` | integer | no | `>= 0`. |
| `rechazadas` | integer | no | `>= 0`. |
| `horas` | numeric(5,2) | no | Horas trabajadas. |
| `nota` | text | sí | |
| `estado` | text | no | `vigente` · `corregida` · `anulada`. `vigente` por defecto. |
| `corrige_a_id` | bigint → `capturas` | sí | Si esta fila reemplaza a otra, apunta a la original. |
| `motivo_correccion` | text | sí | Obligatorio cuando `corrige_a_id` no es nulo. |
| `creado_por` | bigint → `usuarios` | sí | |
| `creado_en` | timestamptz | no | |

Índices: `(orden_id, fecha)` y `(empleado_id, fecha)`.

Reglas:

- `operacion_id` debe pertenecer a `orden_id` (llave foránea compuesta
  `(orden_id, operacion_id)`).
- **No se borra una captura.** Para corregirla: la original pasa a
  `estado = 'corregida'` y se inserta una fila nueva con `corrige_a_id` y el
  motivo. El avance solo suma las filas `vigente`.
- Queda el rastro: quién capturó, quién corrigió y por qué.

### `paros_maquina`

"Reportar paro" de P-10.

| Columna | Tipo | Nulo | Descripción |
| --- | --- | --- | --- |
| `id` | bigint PK | no | |
| `maquina_id` | bigint → `maquinas` | no | |
| `orden_id` | bigint → `ordenes` | sí | OT afectada. |
| `motivo` | text | no | |
| `inicio` | timestamptz | no | |
| `fin` | timestamptz | sí | Nulo mientras sigue parada. |
| `reportado_por` | bigint → `usuarios` | sí | |
| `creado_en` | timestamptz | no | |

Los **minutos de paro** no se guardan: se calculan con `fin - inicio`.

### `calidad_inspecciones`

Etapa "Calidad" de la OT (P-09 y P-10).

| Columna | Tipo | Nulo | Descripción |
| --- | --- | --- | --- |
| `id` | bigint PK | no | |
| `orden_id` | bigint → `ordenes` | no | |
| `fecha` | date | no | |
| `inspector_id` | bigint → `empleados` | sí | |
| `piezas_inspeccionadas` | integer | no | |
| `piezas_rechazadas` | integer | no | |
| `resultado` | text | no | `aprobada` · `rechazada` · `con_retrabajo` |
| `notas` | text | sí | |
| `creado_en` | timestamptz | no | |

---

## 7. Reglas de negocio (las que hay que programar)

### 7.1 Avance de una OT

Es la regla que ya funciona en la maqueta (`src/lib/avance.ts`). Se convierte en
una **vista** para que todas las pantallas den el mismo número:

```
piezas del proceso P   = suma de capturas.buenas de ese proceso
piezas terminadas      = mínimo de (piezas del proceso) sobre TODA la ruta
                         (un proceso sin capturas cuenta como 0)
avance %               = redondear(piezas terminadas / ordenes.cantidad_piezas × 100)
```

```sql
create view v_avance_orden as
with por_operacion as (
  select oo.orden_id,
         oo.id                                    as operacion_id,
         coalesce(sum(c.buenas), 0)               as buenas
  from orden_operaciones oo
  left join capturas c
         on c.operacion_id = oo.id
        and c.estado = 'vigente'          -- las corregidas no cuentan
  group by oo.orden_id, oo.id
)
select
  o.id                                   as orden_id,
  o.mascara,
  o.cantidad_piezas,
  coalesce(min(p.buenas), 0)             as piezas_terminadas,
  case when o.cantidad_piezas > 0
       then round(coalesce(min(p.buenas), 0)::numeric
                  / o.cantidad_piezas * 100)
       else 0 end                        as avance_pct
from ordenes o
left join por_operacion p on p.orden_id = o.id
group by o.id, o.mascara, o.cantidad_piezas;
```

El `with` arranca de `orden_operaciones` (no de `capturas`), así los procesos sin
capturas aparecen en cero y el `min` es el correcto.

### 7.2 Cambio de estado de la OT

| Condición | Estado |
| --- | --- |
| Sin capturas y sin inspección | `pendiente` |
| Avance > 0 y avance < 100 % | `en_proceso` |
| Avance = 100 % y sin inspección aprobada | `calidad` |
| Inspección con resultado `aprobada` | `terminado` |
| Cancelada por el dueño o gerente | `cancelada` |

### 7.3 Otras reglas

- Una OT **nace** de una cotización `aceptada` (pero se permite crear sin
  cotización, porque el taller a veces arranca con una orden verbal).
- Al registrar una `salida` de inventario se descuenta `stock_actual`; si el
  material estaba reservado, la reserva pasa a `consumida`.
- `stock_actual < stock_minimo` genera la alerta de P-11 y del dashboard.
- Una OT no puede marcarse `terminado` sin inspección `aprobada`.
- No se puede capturar contra una OT `cancelada` ni `terminado`.
- **Retrabajo:** no genera una OT nueva. Se marca en `calidad_inspecciones` con
  `resultado = 'con_retrabajo'` y las piezas rechazadas se vuelven a capturar
  contra la misma operación.
- **Nada se borra:** capturas, movimientos y checadas se corrigen dejando
  rastro (ver `capturas.estado` y `corrige_a_id`).

---

## 8. Almacén

### `solicitudes_material`

"Material solicitado por OT" (P-05).

| Columna | Tipo | Nulo | Descripción |
| --- | --- | --- | --- |
| `id` | bigint PK | no | |
| `orden_id` | bigint → `ordenes` | no | |
| `material_id` | bigint → `materiales` | no | |
| `cantidad` | numeric(12,3) | no | |
| `unidad` | text | no | |
| `estado` | text | no | `por_autorizar` · `por_surtir` · `surtido` · `sin_stock` · `cancelada` |
| `solicitado_por` | bigint → `empleados` | sí | |
| `creado_en` | timestamptz | no | |
| `atendido_en` | timestamptz | sí | |

### `reservas_material`

"Material reservado por OT" (P-05).

| Columna | Tipo | Nulo | Descripción |
| --- | --- | --- | --- |
| `id` | bigint PK | no | |
| `orden_id` | bigint → `ordenes` | no | |
| `material_id` | bigint → `materiales` | no | |
| `cantidad` | numeric(12,3) | no | |
| `desde` | date | no | |
| `hasta` | date | sí | |
| `estado` | text | no | `activa` · `consumida` · `liberada` |

### `movimientos_inventario`

Entradas y salidas del almacén. **Única fuente del stock.**

| Columna | Tipo | Nulo | Descripción |
| --- | --- | --- | --- |
| `id` | bigint PK | no | |
| `material_id` | bigint → `materiales` | no | |
| `tipo` | text | no | `entrada` · `salida` · `ajuste` |
| `cantidad` | numeric(12,3) | no | Siempre positiva; el `tipo` define el signo. |
| `orden_id` | bigint → `ordenes` | sí | Destino, si es salida a producción. |
| `proveedor_id` | bigint → `proveedores` | sí | Origen, si es entrada. |
| `referencia` | text | sí | Remisión, factura o folio de compra. |
| `quien_retira_id` | bigint → `empleados` | sí | |
| `nota` | text | sí | |
| `creado_por` | bigint → `usuarios` | sí | |
| `creado_en` | timestamptz | no | |

Trigger `after insert`:

```
entrada → stock_actual = stock_actual + cantidad
salida  → stock_actual = stock_actual - cantidad
ajuste  → stock_actual = cantidad          (fija el valor)
```

### `ordenes_compra` y `compra_lineas`

| `ordenes_compra` | Tipo | Descripción |
| --- | --- | --- |
| `id` | bigint PK | |
| `mascara` | text unique | `OC-26-001`. |
| `proveedor_id` | bigint → `proveedores` | |
| `fecha_requerida` | date | Cuándo se necesita. |
| `fecha_llegada_estimada` | date | |
| `prioridad` | text | `normal` · `urgente` |
| `estado` | text | `por_aprobar` · `confirmada` · `en_transito` · `recibida` · `cancelada` |
| `justificacion` | text | |
| `creado_por` | bigint → `usuarios` | |
| `creado_en` / `recibida_en` | timestamptz | |

| `compra_lineas` | Tipo | Descripción |
| --- | --- | --- |
| `id` | bigint PK | |
| `compra_id` | bigint → `ordenes_compra` | `on delete cascade`. |
| `material_id` | bigint → `materiales` | |
| `cantidad` | numeric(12,3) | |
| `unidad` | text | |
| `costo_unitario` | numeric(12,2) | |

Al marcar la compra como `recibida` se crea sola la `entrada` de inventario.

---

## 9. Personal

### `checadas`

"Registrar entrada/salida" (P-06).

| Columna | Tipo | Nulo | Descripción |
| --- | --- | --- | --- |
| `id` | bigint PK | no | |
| `empleado_id` | bigint → `empleados` | no | |
| `fecha` | date | no | |
| `tipo` | text | no | `entrada` · `salida_comida` · `regreso_comida` · `salida` |
| `hora` | time(0) | no | |
| `registrado_por` | bigint → `usuarios` | sí | Supervisor, administración o tablet. |
| `nota` | text | sí | |
| `creado_en` | timestamptz | no | |

`unique (empleado_id, fecha, tipo)`. Retardos, horas trabajadas y horas extra se
calculan contra el horario del turno; **no se guardan**.

### `incidencias`

| Columna | Tipo | Nulo | Descripción |
| --- | --- | --- | --- |
| `id` | bigint PK | no | |
| `empleado_id` | bigint → `empleados` | no | |
| `tipo` | text | no | `falta` · `retardo` · `permiso` · `vacaciones` · `incapacidad` · `accidente` |
| `fecha_inicio` | date | no | |
| `fecha_fin` | date | sí | |
| `dias` | numeric(4,1) | sí | Se calcula si no viene. |
| `requiere_comprobante` | boolean | no | |
| `autoriza_id` | bigint → `usuarios` | sí | |
| `estado` | text | no | `pendiente` · `aprobada` · `rechazada` · `registrada` |
| `notas` | text | sí | |
| `creado_en` | timestamptz | no | |

### `certificaciones` y `empleado_certificaciones`

| `certificaciones` | Tipo | Descripción |
| --- | --- | --- |
| `id` | bigint PK | |
| `nombre` | text | "Programación CNC Haas". |
| `descripcion` | text | |
| `vigencia_meses` | integer | Para calcular el vencimiento. |

| `empleado_certificaciones` | Tipo | Descripción |
| --- | --- | --- |
| `id` | bigint PK | |
| `empleado_id` | bigint → `empleados` | |
| `certificacion_id` | bigint → `certificaciones` | |
| `fecha_obtencion` | date | |
| `fecha_vencimiento` | date | |
| `notas` | text | |

`unique (empleado_id, certificacion_id)`. El semáforo 🟢🟡🔴 se calcula por
fecha, no se guarda.

---

## 10. Mantenimiento

### `mantenimiento_eventos` (hoja de vida)

| Columna | Tipo | Nulo | Descripción |
| --- | --- | --- | --- |
| `id` | bigint PK | no | |
| `maquina_id` | bigint → `maquinas` | no | |
| `tipo` | text | no | `solicitud` · `cotizacion` · `trabajo` |
| `fecha` | date | no | |
| `detalle` | text | no | |
| `horas` | numeric(6,2) | sí | Horas de trabajo. |
| `costo` | numeric(12,2) | sí | |
| `proveedor_id` | bigint → `proveedores` | sí | Taller externo. |
| `estado` | text | sí | Atendida, en proceso, pendiente… |
| `creado_por` | bigint → `usuarios` | sí | |
| `creado_en` | timestamptz | no | |

### `mantenimiento_planes`

| Columna | Tipo | Nulo | Descripción |
| --- | --- | --- | --- |
| `id` | bigint PK | no | |
| `maquina_id` | bigint → `maquinas` | no | |
| `tarea` | text | no | |
| `frecuencia` | text | no | `unica` · `semanal` · `mensual` · `trimestral` · `semestral` · `anual` · `cada_horas` |
| `cada_horas` | integer | sí | 600, 2000… solo si la frecuencia es `cada_horas`. |
| `proxima_fecha` | date | no | |
| `responsable_tipo` | text | no | `interno` · `externo` · `proveedor` |
| `responsable_proveedor_id` | bigint → `proveedores` | sí | |
| `estado` | text | no | `pendiente` · `en_proceso` · `completado` · `vencida` |

`vencida` se calcula: `proxima_fecha < current_date and estado = 'pendiente'`.

---

## 11. Soporte

### `archivos`

Planos (PDF/DWG/STEP) que se adjuntan a una OT o cotización.

| Columna | Tipo | Nulo | Descripción |
| --- | --- | --- | --- |
| `id` | bigint PK | no | |
| `entidad` | text | no | `orden` · `cotizacion` · `maquina` · `cliente` |
| `entidad_id` | bigint | no | Sin FK: referencia polimórfica. |
| `nombre` | text | no | Nombre original del archivo. |
| `ruta` | text | no | Llave dentro del bucket de Storage. |
| `mime` | text | no | |
| `tamano_bytes` | bigint | no | `check (tamano_bytes <= 1048576)` → **máximo 1 MB**. |
| `subido_por` | bigint → `usuarios` | sí | |
| `creado_en` | timestamptz | no | |

Límites (decididos por el dueño el 2026-11-06):

- **1 MB por archivo** (`check` en la tabla y validación en la pantalla antes de
  subir).
- **2 archivos por OT** como máximo. Lo valida un trigger `before insert` que
  cuenta los archivos vivos de esa OT.
- Formatos permitidos: PDF, DWG, DXF, STEP. `mime` se valida contra la lista.

> La referencia polimórfica no puede tener llave foránea. Es el precio de tener
> una sola tabla de archivos. La alternativa (una tabla por entidad) se descartó
> porque el taller solo sube planos a OT y cotizaciones.

### `configuracion`

Una sola fila con los datos del taller.

| Columna | Tipo | Descripción |
| --- | --- | --- |
| `id` | bigint PK | Fila única. |
| `nombre_taller` | text | |
| `rfc` | text | |
| `direccion` | text | |
| `telefono` | text | |
| `email` | text | |
| `moneda` | text | `MXN` por defecto. |
| `iva_porcentaje` | numeric(5,2) | `16.00` por defecto. |
| `costo_hora_default` | numeric(10,2) | Para cotizar. |
| `turno_a_entrada` | time(0) | `07:00`. |
| `turno_a_salida` | time(0) | `15:00`. |
| `turno_b_entrada` | time(0) | `15:00`. |
| `turno_b_salida` | time(0) | `23:00`. |
| `hora_limite_retardo_min` | integer | Minutos de tolerancia; `10` por defecto. |
| `actualizado_en` | timestamptz | |

Los horarios de turno se guardan como **hora y minuto** (`time(0)`), igual que
las checadas. Así se calculan retardos y horas extra sin depender de valores
escritos en el código.

---

## 12. Permisos por rol (RLS)

La regla no vive en el menú: se aplica en la base. InsForge usa el JWT del
usuario; cada tabla lleva `enable row level security` y políticas por rol.

| Tabla / bloque | Dueño | Gerente | Operador | Almacén | RH |
| --- | :---: | :---: | :---: | :---: | :---: |
| `usuarios` | todo | lee | lee su fila | lee su fila | lee su fila |
| `clientes`, `contactos`, `oportunidades` | todo | lee | — | — | — |
| `cotizaciones` | todo | lee | — | — | — |
| `empleados` | todo | lee | lee su fila | lee su fila | todo |
| `checadas`, `incidencias` | todo | lee | inserta/lee las suyas | lee | todo |
| `certificaciones` | todo | lee | lee | lee | todo |
| `materiales`, `proveedores` | todo | lee | lee | todo | — |
| `movimientos_inventario` | todo | lee | — | todo | — |
| `solicitudes_material`, `reservas_material` | todo | lee | lee de su OT | todo | — |
| `ordenes_compra`, `compra_lineas` | todo | lee | — | todo | — |
| `ordenes`, `orden_operaciones` | todo | todo | lee las suyas | lee | lee |
| `capturas` | todo | lee | inserta/lee las suyas | — | — |
| `calidad_inspecciones` | todo | todo | lee | — | — |
| `paros_maquina` | todo | todo | inserta/lee | — | — |
| `maquinas` | todo | todo | lee | lee | lee |
| `mantenimiento_*` | todo | todo | lee | — | lee |
| `archivos` | todo | todo | lee los de su OT | lee | — |
| `configuracion` | todo | lee | — | — | — |

Regla de oro: **el operador solo escribe `capturas` y `checadas` propias**, y
solo de OT donde está asignado. Todo lo demás lo lee.

---

## 13. Orden de creación (migraciones)

Las migraciones se numeran y se aplican en este orden; cada una depende de la
anterior.

| # | Archivo | Contenido |
| --- | --- | --- |
| 1 | `0001_funciones.sql` | `generar_mascara(prefijo, id, con_anio)`, trigger de máscara reutilizable y `set_actualizado_en()` |
| 2 | `0002_catalogos.sql` | `configuracion`, `proveedores`, `clientes`, `contactos`, `materiales`, `maquinas`, `empleados` (+ triggers de máscara) |
| 3 | `0003_usuarios.sql` | `usuarios` (después de `empleados`) |
| 4 | `0004_comercial.sql` | `oportunidades`, `cotizaciones`, `cotizacion_materiales` |
| 5 | `0005_produccion.sql` | `ordenes`, `orden_operaciones`, `capturas`, `paros_maquina`, `calidad_inspecciones` |
| 6 | `0006_almacen.sql` | `solicitudes_material`, `reservas_material`, `movimientos_inventario`, `ordenes_compra`, `compra_lineas` |
| 7 | `0007_personal.sql` | `checadas`, `incidencias`, `certificaciones`, `empleado_certificaciones` |
| 8 | `0008_mantenimiento.sql` | `mantenimiento_eventos`, `mantenimiento_planes` |
| 9 | `0009_soporte.sql` | `archivos` (+ límite de 2 por OT) |
| 10 | `0010_reglas.sql` | triggers de stock y estado, vistas `v_avance_orden`, `v_stock_critico`, `v_entregas_semana` |
| 11 | `0011_rls.sql` | políticas de la sección 12 |
| 12 | `0012_semilla.sql` | datos de ejemplo (sección 16) |

Si algo sale mal en una migración ya aplicada, se corrige con una **migración
nueva** (`0013_...`), nunca editando la anterior.

**Cómo se genera la máscara** (trigger `before insert`): el `id` ya está asignado
cuando corre el trigger, así que la función recibe el id y arma el texto.

```sql
create or replace function generar_mascara(p_prefijo text, p_id bigint, p_con_anio boolean)
returns text language sql stable as $$
  select case when p_con_anio
    then p_prefijo || '-' || to_char(current_date, 'YY') || '-' || lpad(p_id::text, 3, '0')
    else p_prefijo || '-' || lpad(p_id::text, 4, '0')
  end
$$;
```

---

## 14. Índices

Además de las llaves primarias y los `unique`:

| Tabla | Índice | Para qué |
| --- | --- | --- |
| `ordenes` | `(estado, fecha_entrega)` | Listado y Kanban de P-09. |
| `ordenes` | `(cliente_id)` | Historial del cliente. |
| `capturas` | `(orden_id, fecha)` | Tabla de P-13. |
| `capturas` | `(empleado_id, fecha)` | Dashboard del operador. |
| `movimientos_inventario` | `(material_id, creado_en desc)` | Movimientos del día. |
| `solicitudes_material` | `(orden_id, estado)` | Almacén por OT. |
| `checadas` | `(empleado_id, fecha)` | Asistencia del día. |
| `mantenimiento_planes` | `(proxima_fecha)` | Próximos preventivos. |
| `archivos` | `(entidad, entidad_id)` | Planos de una OT. |
| `incidencias` | `(empleado_id, fecha_inicio desc)` | Estado del personal. |

---

## 15. Mapa pantalla → tablas

| ID | Pantalla | Tablas que usa |
| --- | --- | --- |
| P-01 | Entrada | `usuarios` (auth de InsForge) |
| P-02 | Centro de Control | vistas `v_avance_orden`, `v_stock_critico`, `v_entregas_semana`, `paros_maquina` |
| P-03 | Dashboard Operador | `capturas`, `orden_operaciones`, `checadas`, `ordenes` |
| P-04 | Dashboard Gerente | `ordenes`, `maquinas`, `paros_maquina`, `empleados`, `capturas` |
| P-05 | Dashboard Almacén | `materiales`, `solicitudes_material`, `movimientos_inventario`, `reservas_material`, `ordenes_compra` |
| P-06 | Personal (RH) | `empleados`, `checadas`, `incidencias`, `certificaciones`, `empleado_certificaciones` |
| P-07 | Clientes | `clientes`, `contactos`, `oportunidades`, `ordenes` |
| P-08 | Cotizaciones | `cotizaciones`, `cotizacion_materiales`, `materiales` |
| P-09 | Órdenes de Trabajo | `ordenes`, `orden_operaciones`, `capturas`, `clientes` |
| P-10 | Producción | `ordenes`, `orden_operaciones`, `maquinas`, `paros_maquina`, `capturas`, `empleados` |
| P-11 | Inventario | `materiales`, `movimientos_inventario`, `proveedores` |
| P-12 | Maquinaria | `maquinas`, `mantenimiento_eventos`, `mantenimiento_planes`, `proveedores` |
| P-13 | Avance de la OT | `ordenes`, `orden_operaciones`, `capturas` (`v_avance_orden`) |
| P-14 | Capturar piezas | `capturas`, `orden_operaciones`, `empleados` |

---

## 16. Datos de ejemplo que ya existen (semilla)

Los que hoy están en `src/lib/avance.ts` (versión 3) y en las pantallas. Al crear
las tablas se cargan tal cual para que la demo no cambie:

- **Clientes:** Aceros del Norte, Plásticos MX, Minera Sol, Automotriz Bajío.
- **Materiales:** los 8 de `inventario.lazy.tsx` (Acero 4140, Acero 1018, Aluminio
  6061, Turcite B, Nylamid, Tornillo Allen M8x25, Inserto CBN, Inserto PCD).
- **Máquinas:** las 7 de `maquinaria.lazy.tsx`.
- **Empleados:** los 16 de `personal.lazy.tsx`.
- **OT:** las 8 actuales (1039, 1040, 1042, 1043, 1045, 1047, 1050, 1051) con su
  ruta de procesos.
- **Capturas:** las de la semilla (OT-1042 = 310/500, OT-1039 = 10/25,
  OT-1043 = 108/120, OT-1040 = 200/200).
- **Proveedores:** Aceros MX, Ferretería Central, Taller externo HORME.

Los folios de cotización (COT-215…222) y de compra se pueden inventar para la
semilla; no cambian ninguna pantalla. Las máscaras se generan solas: en la
semilla basta con insertar el `id` y dejar que el trigger escriba la máscara.

---

## 17. Decisiones cerradas (2026-11-06)

El dueño del taller respondió las 8 dudas que bloqueaban el SQL:

| # | Duda | Decisión |
| --- | --- | --- |
| 1 | Folios | **ID automático + columna `mascara` aparte.** Ej.: `id = 1` → `OT-26-001`. Aplica a usuarios, clientes, empleados, proveedores, materiales, máquinas, cotizaciones, OT y compras. Las tablas hijas solo llevan `id`. |
| 2 | IVA | **Sí, desglosado:** `subtotal`, `iva` (16 %) y `total`. La tasa vive en `configuracion`. |
| 3 | Horas | **Solo hora y minuto** (`time(0)`). Los horarios de turno se guardan en `configuracion`. |
| 4 | Sucursales | **Una sola.** No se agrega `sucursal_id`. |
| 5 | Retrabajos | **Se marcan en la inspección de calidad**, sin OT nueva. |
| 6 | Certificaciones | **Un vencimiento por empleado y curso** (`empleado_certificaciones.fecha_vencimiento`). |
| 7 | Archivos | **1 MB por archivo y 2 archivos por OT.** |
| 8 | Borrado | **No se borra:** se corrige dejando rastro (`capturas.estado` + `corrige_a_id`). |

Con esto el modelo queda listo para escribir las migraciones.

### Sigue sin definir (no bloquea el modelo)

- Nombre definitivo del producto y licencia.
- Alojamiento / despliegue.
- Política de respaldos (InsForge vs Supabase).
