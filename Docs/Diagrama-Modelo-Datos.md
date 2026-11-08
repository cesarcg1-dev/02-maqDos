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
