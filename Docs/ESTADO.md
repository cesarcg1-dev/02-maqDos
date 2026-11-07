# Docs/ESTADO.md

Estado actual del proyecto. Actualizar al final de cada sesión de trabajo.

**Última actualización:** 2026-11-05

## Dónde va el trabajo

Proyecto **en fase de wireframes**: estructura visual completa con datos
ficticios, sin backend ni base de datos.

## Hecho (2026-11-05)

- Proyecto descomprimido en `C:\Users\lench\Desktop\MaqdosMex\taller-wireframes`.
- Dependencias instaladas con npm (528 paquetes; Bun no está instalado).
- Servidor de desarrollo verificado en http://localhost:8080/ (sin errores de consola).
- Repositorio git inicializado; `.gitignore` creado (excluye `node_modules`, `.env`, `.vscode`).
- Primer commit `abf3020` en rama `master` (76 archivos).
- Documentación base creada: README, AGENTS, MEJORAS, CONTRIBUTING, CHANGELOG, Docs/*.
- `Docs/PLAN.md` creado: hoja de ruta por fases (wireframe → pantallas conectadas
  → listado de datos y tablas → backend InsForge/Supabase → integración →
  diseño final → entrega). Estilos siguen en wireframe hasta conectar pantallas.
- **Módulo Maquinaria y Activos** (`/maquinaria`): catálogo de equipos por tipo,
  hoja de vida con línea de tiempo (solicitud ➡️ cotización ➡️ trabajo) y planes
  de mantenimiento preventivo. Sin errores de consola; pruebas en verde.
- `eslint.config.js` creado (config plana de ESLint 9): `npm run lint` funciona
  con **0 errores** y 7 avisos de Fast Refresh (shadcn/ui y `wf.tsx`).
- Principios **Modular · Lazy Load · Progresivo** aplicados: todas las rutas cargan
  bajo demanda (`<modulo>.lazy.tsx`); app ligera en celular verificada.
- **Módulo Producción** (`/produccion`): dashboard del piso — KPIs, avance por OT,
  máquinas ahora, eficiencia por técnico, cola y alertas. Sin errores de consola.
- **Módulo Personal** (`/personal`): dashboard de toda la plantilla — KPIs,
  asistencia del día, carga por técnico, certificaciones, vacaciones/incidencias
  y alertas. Sin errores de consola.
- **Acceso por rol (simulado)**: `/entrar` con 5 usuarios; cada rol ve su
  dashboard y menú filtrado (dueño, operador, gerente, almacén y personal).
  Sin sesión redirige a `/entrar`. Autenticación real pendiente (fase 4).
- **Avance de la OT** (`/avance`, P-13): tabla proceso × día con las piezas
  capturadas, totales, avance 310/500 y vista de tarjetas en celular.
- **Captura de piezas** (`/captura`, P-14): formulario del operador que alimenta
  el avance; ambas pantallas comparten datos en `localStorage`.
- **Órdenes de Trabajo** (`/ordenes`, P-09): listado real y Kanban por etapa,
  con avance calculado desde las capturas, buscador, filtro y "Ver detalle"
  hacia `/avance?ot=…`.
- Inventario de pantallas con IDs en `Docs/PANTALLAS.md` (`P-01` a `P-14`).

## En curso

- Nada en curso.

## Pendiente (ver MEJORAS.md)

- Decisiones: backend/base de datos, alojamiento, roles/autenticación, licencia, nombre definitivo.
- Fundamentos P0: modelo de datos, layout responsivo, estados de carga/vacío/error.
- Módulos P1: Clientes → Cotizaciones → OT → Inventario → Dashboard.

## Notas

- Para correr la app: `npm run dev` y abrir http://localhost:8080/ (Golive no sirve).
- El servidor de desarrollo puede seguir corriendo en segundo plano; si el puerto
  8080 está ocupado, ya hay uno activo.
