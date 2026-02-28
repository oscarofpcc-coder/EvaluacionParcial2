import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { EmpleadoService } from '../../services/empleado.service';
import { Empleado } from '../../models/empleado.model';

@Component({
  selector: 'app-empleados',
  imports: [CommonModule, FormsModule],
  template: `
    <div class="container">
      <div class="header">
        <h2>Empleados</h2>
        <button class="btn btn-primary" (click)="showForm = !showForm">
          {{ showForm ? 'Cancelar' : '+ Nuevo Empleado' }}
        </button>
      </div>

      @if (showForm) {
        <div class="card form-card">
          <h3>{{ editando ? 'Editar' : 'Nuevo' }} Empleado</h3>
          <form (ngSubmit)="guardar()">
            <div class="form-row">
              <div class="form-group">
                <label>Nombre</label>
                <input [(ngModel)]="empleado.nombre" name="nombre" required placeholder="Nombre">
              </div>
              <div class="form-group">
                <label>Apellido</label>
                <input [(ngModel)]="empleado.apellido" name="apellido" required placeholder="Apellido">
              </div>
            </div>
            <div class="form-row">
              <div class="form-group">
                <label>Email</label>
                <input type="email" [(ngModel)]="empleado.email" name="email" required placeholder="correo@empresa.com">
              </div>
              <div class="form-group">
                <label>Posición</label>
                <input [(ngModel)]="empleado.posicion" name="posicion" placeholder="Cargo o posición">
              </div>
            </div>
            <div class="form-actions">
              <button type="submit" class="btn btn-primary">{{ editando ? 'Actualizar' : 'Crear' }}</button>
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
              <th>Nombre</th>
              <th>Apellido</th>
              <th>Email</th>
              <th>Posición</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            @for (e of empleados; track e.empleadoId) {
              <tr>
                <td>{{ e.empleadoId }}</td>
                <td><strong>{{ e.nombre }}</strong></td>
                <td>{{ e.apellido }}</td>
                <td>{{ e.email }}</td>
                <td><span class="badge">{{ e.posicion || 'Sin asignar' }}</span></td>
                <td class="actions">
                  <button class="btn btn-sm btn-edit" (click)="editar(e)">Editar</button>
                  <button class="btn btn-sm btn-delete" (click)="eliminar(e.empleadoId)">Eliminar</button>
                </td>
              </tr>
            } @empty {
              <tr><td colspan="6" class="empty">No hay empleados registrados</td></tr>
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
    .form-group input {
      width: 100%; padding: 0.6rem 0.8rem; border: 1px solid #ddd; border-radius: 6px;
      font-size: 0.95rem; box-sizing: border-box; transition: border-color 0.2s;
    }
    .form-group input:focus { border-color: #2d5f8a; outline: none; }
    .form-row { display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; }
    .form-actions { display: flex; gap: 0.5rem; margin-top: 0.5rem; }
    .table-container { background: white; border-radius: 10px; overflow: hidden; box-shadow: 0 2px 8px rgba(0,0,0,0.08); }
    table { width: 100%; border-collapse: collapse; }
    th { background: #f0f4f8; padding: 0.8rem 1rem; text-align: left; font-weight: 600; color: #1e3a5f; font-size: 0.85rem; text-transform: uppercase; }
    td { padding: 0.8rem 1rem; border-bottom: 1px solid #eee; }
    tr:hover { background: #f8fafc; }
    .empty { text-align: center; color: #999; padding: 2rem !important; }
    .badge { background: #e0e7ff; color: #3730a3; padding: 0.2rem 0.6rem; border-radius: 12px; font-size: 0.8rem; font-weight: 600; }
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
export class Empleados implements OnInit {
  private service = inject(EmpleadoService);

  empleados: Empleado[] = [];
  empleado: Empleado = this.nuevoEmpleado();
  showForm = false;
  editando = false;

  ngOnInit() { this.cargar(); }

  cargar() {
    this.service.getAll().subscribe(data => this.empleados = data);
  }

  guardar() {
    if (this.editando) {
      this.service.update(this.empleado.empleadoId, this.empleado).subscribe(() => {
        this.cargar();
        this.cancelar();
      });
    } else {
      this.service.create(this.empleado).subscribe(() => {
        this.cargar();
        this.cancelar();
      });
    }
  }

  editar(e: Empleado) {
    this.empleado = { ...e };
    this.editando = true;
    this.showForm = true;
  }

  eliminar(id: number) {
    if (confirm('¿Eliminar este empleado?')) {
      this.service.delete(id).subscribe(() => this.cargar());
    }
  }

  cancelar() {
    this.empleado = this.nuevoEmpleado();
    this.editando = false;
    this.showForm = false;
  }

  private nuevoEmpleado(): Empleado {
    return { empleadoId: 0, nombre: '', apellido: '', email: '', posicion: '' };
  }
}
