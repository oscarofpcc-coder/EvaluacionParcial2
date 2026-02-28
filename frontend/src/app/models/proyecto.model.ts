export interface Proyecto {
  proyectoId: number;
  nombre: string;
  descripcion?: string;
  fechaInicio: string;
  fechaFin?: string;
  asignaciones?: any[];
}
