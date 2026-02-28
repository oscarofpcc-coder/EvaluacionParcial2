export interface Empleado {
  empleadoId: number;
  nombre: string;
  apellido: string;
  email: string;
  posicion?: string;
  asignaciones?: any[];
}
