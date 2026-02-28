import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AsignacionService } from '../../services/asignacion.service';
import { ProyectoService } from '../../services/proyecto.service';
import { EmpleadoService } from '../../services/empleado.service';
import { AsignacionProyecto } from '../../models/asignacion.model';
import { Proyecto } from '../../models/proyecto.model';
import { Empleado } from '../../models/empleado.model';

@Component({
  selector: 'app-asignaciones',
  imports: [CommonModule, FormsModule],
  template: `
    <div class="container">
      <div class="header">
        <h2>Asignaciones a Proyectos</h2>
        <button class="btn btn-primary" (click)="showForm = !showForm">
          {{ showForm ? 'Cancelar' : '+ Nueva Asignación' }}
        </button>
      </div>

      @if (showForm) {
        <div class="card form-card">
          <h3>{{ editando ? 'Editar' : 'Nueva' }} Asignación</h3>
          <form (ngSubmit)="guardar()">
            <div class="form-row">
              <div class="form-group">
                <label>Proyecto</label>
                <select [(ngModel)]="asignacion.proyectoId" name="proyectoId" required>
                  <option [ngValue]="0" disabled>Seleccionar proyecto</option>
                  @for (p of proyectos; track p.proyectoId) {
                    <option [ngValue]="p.proyectoId">{{ p.nombre }}</option>
                  }
                </select>
              </div>
              <div class="form-group">
                <label>Empleado</label>
                <select [(ngModel)]="asignacion.empleadoId" name="empleadoId" required>
                  <option [ngValue]="0" disabled>Seleccionar empleado</option>
                  @for (e of empleados; track e.empleadoId) {
                    <option [ngValue]="e.empleadoId">{{ e.nombre }} {{ e.apellido }}</option>
                  }
                </select>
              </div>
            </div>
            <div class="form-row">
              <div class="form-group">
                <label>Fecha Asignación</label>
                <input type="date" [(ngModel)]="asignacion.fechaAsignacion" name="fechaAsignacion" required>
              </div>
              <div class="form-group">
                <label>Rol</label>
                <input [(ngModel)]="asignacion.rol" name="rol" placeholder="Rol en el proyecto">
              </div>
            </div>
            <div class="form-actions">
              <button type="submit" class="btn btn-primary">{{ editando ? 'Actualizar' : 'Asignar' }}</button>
              <button type="button" class="btn btn-secondary" (click)="cancelar()">Cancelar</button>
            </div>
          </form>
        </div>
      }

      <div class="table-container">
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Proyecto</th>
              <th>Empleado</th>
              <th>Rol</th>
              <th>Fecha Asignación</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            @for (a of asignaciones; track a.asignacionId) {
              <tr>
                <td>{{ a.asignacionId }}</td>
                <td><span class="badge badge-blue">{{ a.proyecto?.nombre }}</span></td>
                <td><strong>{{ a.empleado?.nombre }} {{ a.empleado?.apellido }}</strong></td>
                <td>{{ a.rol || 'Sin rol' }}</td>
                <td>{{ a.fechaAsignacion | date:'dd/MM/yyyy' }}</td>
                <td class="actions">
                  <button class="btn btn-sm btn-edit" (click)="editar(a)">Editar</button>
                  <button class="btn btn-sm btn-delete" (click)="eliminar(a.asignacionId)">Eliminar</button>
                </td>
              </tr>
            } @empty {
              <tr><td colspan="6" class="empty">No hay asignaciones registradas</td></tr>
            }
          </tbody>
        </table>
      </div>
    </div>
  `,
  styles: [`
    .container { padding: 1.5rem; }
    .header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 1.5rem; }
    .header h2 { margin: 0; color: #1e3a5f; }
    .card { background: white; border-radius: 10px; padding: 1.5rem; box-shadow: 0 2px 8px rgba(0,0,0,0.08); }
    .form-card { margin-bottom: 1.5rem; }
    .form-card h3 { margin: 0 0 1rem; color: #1e3a5f; }
    .form-group { margin-bottom: 1rem; }
    .form-group label { display: block; margin-bottom: 0.3rem; font-weight: 600; color: #444; font-size: 0.9rem; }
    .form-group input, .form-group select {
      width: 100%; padding: 0.6rem 0.8rem; border: 1px solid #ddd; border-radius: 6px;
      font-size: 0.95rem; box-sizing: border-box; transition: border-color 0.2s;
    }
    .form-group input:focus, .form-group select:focus { border-color: #2d5f8a; outline: none; }
    .form-row { display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; }
    .form-actions { display: flex; gap: 0.5rem; margin-top: 0.5rem; }
    .table-container { background: white; border-radius: 10px; overflow: hidden; box-shadow: 0 2px 8px rgba(0,0,0,0.08); }
    table { width: 100%; border-collapse: collapse; }
    th { background: #f0f4f8; padding: 0.8rem 1rem; text-align: left; font-weight: 600; color: #1e3a5f; font-size: 0.85rem; text-transform: uppercase; }
    td { padding: 0.8rem 1rem; border-bottom: 1px solid #eee; }
    tr:hover { background: #f8fafc; }
    .empty { text-align: center; color: #999; padding: 2rem !important; }
    .badge { padding: 0.2rem 0.6rem; border-radius: 12px; font-size: 0.8rem; font-weight: 600; }
    .badge-blue { background: #dbeafe; color: #1d4ed8; }
    .actions { display: flex; gap: 0.4rem; }
    .btn { padding: 0.5rem 1rem; border: none; border-radius: 6px; cursor: pointer; font-weight: 600; font-size: 0.9rem; transition: all 0.2s; }
    .btn-primary { background: #2d5f8a; color: white; }
    .btn-primary:hover { background: #1e3a5f; }
    .btn-secondary { background: #e2e8f0; color: #444; }
    .btn-secondary:hover { background: #cbd5e1; }
    .btn-sm { padding: 0.3rem 0.7rem; font-size: 0.8rem; }
    .btn-edit { background: #f59e0b; color: white; }
    .btn-edit:hover { background: #d97706; }
    .btn-delete { background: #ef4444; color: white; }
    .btn-delete:hover { background: #dc2626; }
  `]
})
export class Asignaciones implements OnInit {
  private asignacionService = inject(AsignacionService);
  private proyectoService = inject(ProyectoService);
  private empleadoService = inject(EmpleadoService);

  asignaciones: AsignacionProyecto[] = [];
  proyectos: Proyecto[] = [];
  empleados: Empleado[] = [];
  asignacion: AsignacionProyecto = this.nuevaAsignacion();
  showForm = false;
  editando = false;

  ngOnInit() {
    this.cargar();
    this.proyectoService.getAll().subscribe(data => this.proyectos = data);
    this.empleadoService.getAll().subscribe(data => this.empleados = data);
  }

  cargar() {
    this.asignacionService.getAll().subscribe(data => this.asignaciones = data);
  }

  guardar() {
    if (this.editando) {
      this.asignacionService.update(this.asignacion.asignacionId, this.asignacion).subscribe(() => {
        this.cargar();
        this.cancelar();
      });
    } else {
      this.asignacionService.create(this.asignacion).subscribe(() => {
        this.cargar();
        this.cancelar();
      });
    }
  }

  editar(a: AsignacionProyecto) {
    this.asignacion = { ...a };
    this.editando = true;
    this.showForm = true;
  }

  eliminar(id: number) {
    if (confirm('¿Eliminar esta asignación?')) {
      this.asignacionService.delete(id).subscribe(() => this.cargar());
    }
  }

  cancelar() {
    this.asignacion = this.nuevaAsignacion();
    this.editando = false;
    this.showForm = false;
  }

  private nuevaAsignacion(): AsignacionProyecto {
    return { asignacionId: 0, proyectoId: 0, empleadoId: 0, fechaAsignacion: new Date().toISOString().split('T')[0], rol: '' };
  }
}
