import { Proyecto } from './proyecto.model';
import { Empleado } from './empleado.model';

export interface AsignacionProyecto {
  asignacionId: number;
  proyectoId: number;
  empleadoId: number;
  fechaAsignacion: string;
  rol?: string;
  proyecto?: Proyecto;
  empleado?: Empleado;
}
