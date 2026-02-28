import { Routes } from '@angular/router';
import { Proyectos } from './components/proyectos/proyectos';
import { Empleados } from './components/empleados/empleados';
import { Asignaciones } from './components/asignaciones/asignaciones';

export const routes: Routes = [
  { path: '', redirectTo: 'proyectos', pathMatch: 'full' },
  { path: 'proyectos', component: Proyectos },
  { path: 'empleados', component: Empleados },
  { path: 'asignaciones', component: Asignaciones },
];
