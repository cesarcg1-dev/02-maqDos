# Docs/PLAN.md — Plan de trabajo del proyecto

Cómo se va a construir el sistema, paso a paso. Regla general: **ir de lo visual
a lo real, sin saltarse etapas**. No se escribe lógica de negocio sobre pantallas
incompletas, ni se conecta backend sobre datos sin definir.

## Regla de estilos

Los estilos se mantienen en modo **wireframe** (cajas, bordes punteados, datos
de relleno) hasta que **todas las pantallas estén creadas y conectadas** entre
sí. Hasta entonces no se invierte tiempo en identidad visual definitiva.

## Fases y pasos

### Fase 1 — Wireframe del programa
1. Inventariar todas las pantallas del sistema (las 5 actuales + las que falten:
   login, perfil, configuración, ayuda, errores, etc.).
2. Cada pantalla: contenido, acciones, estados (vacío, carga, error) y
   navegación hacia otras pantallas.
3. Revisar con el dueño del taller que no falte ningún flujo de trabajo real.

**Criterio de salida:** mapa completo de pantallas aprobado.

### Fase 2 — De wireframe a código: pantallas creadas y conectadas
1. Del wireframe se generan los componentes y páginas de cada pantalla
   (se apoya en `src/components/wf.tsx` y shadcn/ui).
2. Crear todas las rutas en `src/routes/` y verificarlas una por una.
3. **Conectar los enlaces**: menú lateral, accesos rápidos, botones que navegan,
   activos y con destino correcto. Ninguna pantalla queda "huérfana".
4. Mantener el estilo wireframe (sin colores ni logo definitivo todavía).

**Criterio de salida:** todas las pantallas existen, se navega entre ellas
completa y correctamente, sin datos reales.

### Fase 3 — Listado de datos, tablas y modelo
Con las pantallas y sus enlaces listos:
1. Listar para cada pantalla sus datos: qué tablas, qué columnas, qué filtros,
   qué formularios, qué validaciones.
2. Definir el **modelo de datos**: clientes, contactos, oportunidades,
   cotizaciones y líneas, órdenes de trabajo, movimientos de tiempo y material,
   materiales, máquinas, técnicos, proveedores, usuarios.
3. Diagrama de relaciones (ER) y diccionario de datos.
4. Datos de prueba (seed) para desarrollar y verificar.

**Criterio de salida:** modelo de datos documentado y aprobado; cada pantalla
tiene su tabla de datos definida.

> **Estado 2026-11-06:** pasos 1–3 hechos en `Docs/MODELO-DATOS.md`. Falta que
> el dueño responda las 8 dudas de la sección 17 (folios, IVA, turnos,
> sucursales, retrabajos, archivos, borrado de capturas) y apruebe el modelo.

### Fase 4 — Backend (decisión pendiente: InsForge o Supabase)
1. **Decisión previa: InsForge vs Supabase** (ver "Decisiones pendientes").
2. Crear proyecto/base de datos, tablas según el modelo de la Fase 3.
3. Autenticación y roles (quién usa el sistema y con qué permisos).
4. Seguridad a nivel fila (RLS) o equivalente.
5. Almacenamiento de archivos (planos PDF/DWG/STEP).
6. Migraciones versionadas; `.env.example` sin secretos.

**Criterio de salida:** base de datos creada, migraciones aplicadas y
autenticación funcionando.

### Fase 5 — Integración (pantallas conectadas a datos reales)
1. Reemplazar datos ficticios por consultas reales (TanStack Query).
2. Formularios con validación (react-hook-form + zod).
3. Cálculos reales: total de cotización, KPIs del dashboard, alertas de stock.
4. Conversión cotización → orden de trabajo; descuento de inventario al
   registrar consumo.
5. Estados de carga / vacío / error en cada pantalla.

**Criterio de salida:** el sistema opera de punta a punta con datos reales.

### Fase 6 — Diseño final (se acaba el estilo wireframe)
1. Identidad visual definitiva: logo del taller, colores, tipografía.
2. Sustituir `wf.tsx` / `.wf-*` por componentes finales (shadcn/ui).
3. Revisión pantalla por pantalla.

**Criterio de salida:** ninguna pantalla conserva estilo wireframe.

### Fase 7 — Calidad y entrega
1. Pruebas (unitarias de cálculos, rutas, e2e si aplica) y CI.
2. Build de producción y despliegue (alojamiento por definir).
3. Respaldo de datos, manual de uso y capacitación.

## Posición actual

**Fase 3 cerrada.** Las 14 pantallas existen y navegan; el flujo de avance
(`/avance` y `/captura`) y el listado de OT usan datos reales en el navegador
(`localStorage`). El **modelo de datos está documentado** en
`Docs/MODELO-DATOS.md` y las **12 migraciones ya están aplicadas en InsForge**
(tablas, vistas, triggers y semilla). Siguiente: Fase 4 (autenticación real y
conexión de módulos).

## Decisiones pendientes

- [x] **Backend para la prueba: InsForge.** Investigado el 2026-11-06 (Postgres
      15, auth, storage S3, RLS, funciones, MCP/CLI, Apache-2.0). Se creó el
      proyecto `taller-maqdos` y se validó SQL + REST con la llave pública.
      Supabase sigue como alternativa si InsForge no cumple (respaldos
      automáticos y comunidad más grandes); ambos son Postgres, el SQL del
      modelo sirve para los dos.
- [ ] **Backend definitivo para producción.** Se decide después de escribir las
      migraciones y probar respaldos en InsForge.
- [ ] Alojamiento / despliegue.
- [ ] Roles y autenticación.
- [ ] Nombre definitivo del producto y licencia.

## Reglas de avance

- Una tarea a la vez; un commit por paso lógico (ver `CONTRIBUTING.md`).
- Al cerrar cada fase: actualizar `Docs/ESTADO.md` y `Docs/BITACORA.md`.
- No saltar de fase aunque "ya se vea bien" en pantalla.
- Lo que dependa del backend no se empieza antes de la Fase 4.
