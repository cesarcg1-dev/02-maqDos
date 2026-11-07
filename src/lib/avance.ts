/**
 * Avance por OT: ruta de fabricación, capturas diarias de los operadores y
 * cálculos de avance.
 *
 * Todavía no hay backend: las capturas viven en `localStorage`. Cuando exista
 * base de datos (fase 4 del plan), estas funciones se sustituyen por llamadas
 * al servidor sin cambiar las pantallas.
 */

export const PROCESOS = ["Corte", "Torno", "Fresa", "Taladro", "Acabado"] as const;
export type Proceso = (typeof PROCESOS)[number];

export type Operacion = {
  proceso: Proceso;
  operador: string;
  maquina: string;
};

export type OrdenAvance = {
  ot: string;
  cliente: string;
  pieza: string;
  piezas: number;
  /** Fecha de inicio, DD/MM. */
  inicio: string;
  entrega: string;
  /** Etapa actual dentro del taller. */
  estado: EstadoOt;
  operaciones: Operacion[];
};

export const ESTADOS_OT = ["Pendiente", "En proceso", "Calidad", "Terminado"] as const;
export type EstadoOt = (typeof ESTADOS_OT)[number];

export type Captura = {
  id: string;
  ot: string;
  proceso: Proceso;
  operador: string;
  /** Fecha de trabajo, AAAA-MM-DD. */
  fecha: string;
  /** Hora en que se capturó, HH:MM. */
  hora: string;
  buenas: number;
  rechazadas: number;
  horas: number;
  nota: string;
};

export const ORDENES_AVANCE: OrdenAvance[] = [
  {
    ot: "OT-1042",
    cliente: "Aceros del Norte",
    pieza: "Flecha Ø50",
    piezas: 500,
    inicio: "01/11",
    entrega: "07/11",
    estado: "En proceso",
    operaciones: [
      { proceso: "Corte", operador: "Carlos Mendoza", maquina: "Sierra de cinta" },
      { proceso: "Torno", operador: "Luis Ramírez", maquina: "Torno Mazak QT-200" },
      { proceso: "Fresa", operador: "Ana Torres", maquina: "OKK MC-112" },
      { proceso: "Taladro", operador: "Pedro Sánchez", maquina: "Taladro radial" },
      { proceso: "Acabado", operador: "María López", maquina: "Rectificadora J&S" },
    ],
  },
  {
    ot: "OT-1039",
    cliente: "Minera Sol",
    pieza: "Buje bronce",
    piezas: 25,
    inicio: "28/10",
    entrega: "05/11",
    estado: "En proceso",
    operaciones: [
      { proceso: "Corte", operador: "Carlos Mendoza", maquina: "Sierra de cinta" },
      { proceso: "Torno", operador: "C. Vega", maquina: "Torno paralelo" },
      { proceso: "Acabado", operador: "María López", maquina: "Rectificadora J&S" },
    ],
  },
  {
    ot: "OT-1043",
    cliente: "Plásticos MX",
    pieza: "Guía Turcite B",
    piezas: 120,
    inicio: "02/11",
    entrega: "08/11",
    estado: "Calidad",
    operaciones: [
      { proceso: "Corte", operador: "Carlos Mendoza", maquina: "Sierra de cinta" },
      { proceso: "Fresa", operador: "Ana Torres", maquina: "OKK MC-112" },
      { proceso: "Acabado", operador: "María López", maquina: "Rectificadora J&S" },
    ],
  },
  {
    ot: "OT-1045",
    cliente: "Minera Sol",
    pieza: "Placa de apoyo",
    piezas: 40,
    inicio: "03/11",
    entrega: "10/11",
    estado: "En proceso",
    operaciones: [
      { proceso: "Corte", operador: "Carlos Mendoza", maquina: "Sierra de cinta" },
      { proceso: "Torno", operador: "Luis Ramírez", maquina: "Torno Mazak QT-200" },
      { proceso: "Taladro", operador: "Pedro Sánchez", maquina: "Taladro radial" },
    ],
  },
  {
    ot: "OT-1047",
    cliente: "Automotriz Bajío",
    pieza: "Flecha secundaria",
    piezas: 60,
    inicio: "04/11",
    entrega: "12/11",
    estado: "En proceso",
    operaciones: [
      { proceso: "Corte", operador: "Carlos Mendoza", maquina: "Sierra de cinta" },
      { proceso: "Fresa", operador: "Ana Torres", maquina: "OKK MC-112" },
    ],
  },
  {
    ot: "OT-1040",
    cliente: "Aceros del Norte",
    pieza: "Placa de aluminio",
    piezas: 200,
    inicio: "02/11",
    entrega: "06/11",
    estado: "Terminado",
    operaciones: [
      { proceso: "Corte", operador: "Carlos Mendoza", maquina: "Sierra de cinta" },
      { proceso: "Torno", operador: "Luis Ramírez", maquina: "Torno Mazak QT-200" },
      { proceso: "Fresa", operador: "Ana Torres", maquina: "OKK MC-112" },
      { proceso: "Acabado", operador: "María López", maquina: "Rectificadora J&S" },
    ],
  },
  {
    ot: "OT-1050",
    cliente: "Automotriz Bajío",
    pieza: "Herramental estampado",
    piezas: 10,
    inicio: "05/11",
    entrega: "14/11",
    estado: "Pendiente",
    operaciones: [
      { proceso: "Corte", operador: "Carlos Mendoza", maquina: "Sierra de cinta" },
      { proceso: "Fresa", operador: "Ana Torres", maquina: "OKK MC-112" },
      { proceso: "Acabado", operador: "María López", maquina: "Rectificadora J&S" },
    ],
  },
  {
    ot: "OT-1051",
    cliente: "Plásticos MX",
    pieza: "Guía Turcite B (repos.)",
    piezas: 120,
    inicio: "06/11",
    entrega: "16/11",
    estado: "Pendiente",
    operaciones: [
      { proceso: "Corte", operador: "Carlos Mendoza", maquina: "Sierra de cinta" },
      { proceso: "Fresa", operador: "Ana Torres", maquina: "OKK MC-112" },
      { proceso: "Acabado", operador: "María López", maquina: "Rectificadora J&S" },
    ],
  },
];

export function ordenPorOt(ot: string): OrdenAvance | undefined {
  return ORDENES_AVANCE.find((o) => o.ot === ot);
}

const DIAS_SEMANA = ["Dom", "Lun", "Mar", "Mié", "Jue", "Vie", "Sáb"] as const;

/** Lunes 2 de noviembre de 2026: inicio de las dos semanas de la demo. */
const INICIO = new Date(2026, 10, 2);

function isoDe(d: Date) {
  const mes = String(d.getMonth() + 1).padStart(2, "0");
  const dia = String(d.getDate()).padStart(2, "0");
  return `${d.getFullYear()}-${mes}-${dia}`;
}

/** Días hábiles de las dos semanas que muestra la pantalla de avance. */
export const DIAS = Array.from({ length: 14 }, (_, i) => {
  const d = new Date(INICIO);
  d.setDate(d.getDate() + i);
  return d;
})
  .filter((d) => d.getDay() !== 0 && d.getDay() !== 6)
  .map((d) => ({
    iso: isoDe(d),
    etiqueta: `${DIAS_SEMANA[d.getDay()] ?? ""} ${d.getDate()}`,
  }));

/**
 * Fecha de la demo. Los datos ficticios son de noviembre de 2026; al conectar
 * el backend se usará la fecha real (`new Date()`).
 */
export const HOY = "2026-11-06";

export function esFuturo(fecha: string) {
  return fecha > HOY;
}

export function fechaCorta(fecha: string) {
  const [, mes, dia] = fecha.split("-");
  return `${dia ?? ""}/${mes ?? ""}`;
}

const SEMILLA: { proceso: Proceso; operador: string; cantidades: number[] }[] = [
  { proceso: "Corte", operador: "Carlos Mendoza", cantidades: [120, 110, 105, 95, 70] },
  { proceso: "Torno", operador: "Luis Ramírez", cantidades: [100, 100, 100, 90, 70] },
  { proceso: "Fresa", operador: "Ana Torres", cantidades: [95, 95, 95, 85, 60] },
  { proceso: "Taladro", operador: "Pedro Sánchez", cantidades: [85, 90, 85, 80, 50] },
  { proceso: "Acabado", operador: "María López", cantidades: [70, 70, 65, 60, 45] },
];

const HORAS_DIA = ["08:40", "10:15", "12:30", "14:10", "16:20"];

const SEMILLA_1039: { proceso: Proceso; operador: string; cantidades: number[] }[] = [
  { proceso: "Corte", operador: "Carlos Mendoza", cantidades: [6, 4, 4] },
  { proceso: "Torno", operador: "C. Vega", cantidades: [5, 3, 3] },
  { proceso: "Acabado", operador: "María López", cantidades: [4, 3, 3] },
];

const SEMILLA_1043: { proceso: Proceso; operador: string; cantidades: number[] }[] = [
  { proceso: "Corte", operador: "Carlos Mendoza", cantidades: [36, 36, 36] },
  { proceso: "Fresa", operador: "Ana Torres", cantidades: [36, 36, 36] },
  { proceso: "Acabado", operador: "María López", cantidades: [36, 36, 36] },
];

const SEMILLA_1040: { proceso: Proceso; operador: string; cantidades: number[] }[] = [
  { proceso: "Corte", operador: "Carlos Mendoza", cantidades: [50, 50, 50, 50] },
  { proceso: "Torno", operador: "Luis Ramírez", cantidades: [50, 50, 50, 50] },
  { proceso: "Fresa", operador: "Ana Torres", cantidades: [50, 50, 50, 50] },
  { proceso: "Acabado", operador: "María López", cantidades: [50, 50, 50, 50] },
];

function sembrar(
  filas: { proceso: Proceso; operador: string; cantidades: number[] }[],
  ot: string,
  dias: { iso: string }[],
  conRechazos = false,
): Captura[] {
  return filas.flatMap((fila) =>
    fila.cantidades.map((buenas, i) => ({
      id: `demo-${ot}-${fila.proceso}-${i}`,
      ot,
      proceso: fila.proceso,
      operador: fila.operador,
      fecha: dias[i]?.iso ?? HOY,
      hora: HORAS_DIA[i] ?? "08:00",
      buenas,
      rechazadas: conRechazos && (i + fila.proceso.length) % 3 === 0 ? 1 : 0,
      horas: 8,
      nota: "",
    })),
  );
}

function crearSemilla(): Captura[] {
  const dias = DIAS.slice(0, 5);

  return [
    ...sembrar(SEMILLA, "OT-1042", dias, true),
    ...sembrar(SEMILLA_1039, "OT-1039", dias),
    ...sembrar(SEMILLA_1043, "OT-1043", dias),
    ...sembrar(SEMILLA_1040, "OT-1040", dias),
  ];
}

const CLAVE = "taller.avance";
const CLAVE_VERSION = "taller.avance.version";
/** Sube cuando cambian los datos de ejemplo; fuerza a resembrar la demo. */
const VERSION_DATOS = 3;

function escribir(capturas: Captura[]) {
  window.localStorage.setItem(CLAVE, JSON.stringify(capturas));
  window.localStorage.setItem(CLAVE_VERSION, String(VERSION_DATOS));
  window.dispatchEvent(new Event("taller:avance"));
}

/** Lee las capturas guardadas; siembra los datos de la demo cuando hace falta. */
export function leerCapturas(): Captura[] {
  if (typeof window === "undefined") return crearSemilla();

  if (window.localStorage.getItem(CLAVE_VERSION) !== String(VERSION_DATOS)) {
    const semilla = crearSemilla();
    escribir(semilla);
    return semilla;
  }

  try {
    const crudo = window.localStorage.getItem(CLAVE);
    if (crudo) {
      const datos: unknown = JSON.parse(crudo);
      if (Array.isArray(datos)) return datos as Captura[];
    }
  } catch {
    // Datos corruptos: se vuelve a sembrar.
  }

  const semilla = crearSemilla();
  escribir(semilla);
  return semilla;
}

export function guardarCaptura(datos: Omit<Captura, "id" | "hora">): Captura {
  const ahora = new Date();
  const hora = `${String(ahora.getHours()).padStart(2, "0")}:${String(ahora.getMinutes()).padStart(2, "0")}`;
  const nueva: Captura = {
    ...datos,
    id: `cap-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    hora,
  };
  escribir([...leerCapturas(), nueva]);
  return nueva;
}

export function borrarCaptura(id: string) {
  escribir(leerCapturas().filter((c) => c.id !== id));
}

export function reiniciarAvance() {
  escribir(crearSemilla());
}

export type ResumenProceso = Operacion & {
  porDia: Record<string, number>;
  hechas: number;
  rechazadas: number;
  horas: number;
  pct: number;
};

export type ResumenOrden = {
  orden: OrdenAvance;
  procesos: ResumenProceso[];
  porDia: Record<string, number>;
  /** Piezas que pasaron por toda la ruta (el proceso más atrasado manda). */
  terminadas: number;
  pct: number;
  buenas: number;
  rechazadas: number;
  horas: number;
  capturas: number;
};

export function resumirOrden(capturas: Captura[], ot: string): ResumenOrden | null {
  const orden = ordenPorOt(ot);
  if (!orden) return null;

  const propias = capturas.filter((c) => c.ot === ot);
  const procesos: ResumenProceso[] = orden.operaciones.map((op) => {
    const registros = propias.filter((c) => c.proceso === op.proceso);
    const porDia: Record<string, number> = {};
    let hechas = 0;
    let rechazadas = 0;
    let horas = 0;

    for (const registro of registros) {
      porDia[registro.fecha] = (porDia[registro.fecha] ?? 0) + registro.buenas;
      hechas += registro.buenas;
      rechazadas += registro.rechazadas;
      horas += registro.horas;
    }

    return {
      ...op,
      porDia,
      hechas,
      rechazadas,
      horas,
      pct: orden.piezas > 0 ? Math.min(100, Math.round((hechas / orden.piezas) * 100)) : 0,
    };
  });

  const porDia: Record<string, number> = {};
  for (const proceso of procesos) {
    for (const [fecha, cantidad] of Object.entries(proceso.porDia)) {
      porDia[fecha] = (porDia[fecha] ?? 0) + cantidad;
    }
  }

  const terminadas = procesos.length > 0 ? Math.min(...procesos.map((p) => p.hechas)) : 0;
  const buenas = procesos.reduce((total, p) => total + p.hechas, 0);
  const rechazadas = procesos.reduce((total, p) => total + p.rechazadas, 0);
  const horas = procesos.reduce((total, p) => total + p.horas, 0);

  return {
    orden,
    procesos,
    porDia,
    terminadas,
    pct: orden.piezas > 0 ? Math.min(100, Math.round((terminadas / orden.piezas) * 100)) : 0,
    buenas,
    rechazadas,
    horas,
    capturas: propias.length,
  };
}
