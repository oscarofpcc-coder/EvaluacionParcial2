import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ProyectoService } from '../../services/proyecto.service';
import { Proyecto } from '../../models/proyecto.model';

@Component({
  selector: 'app-proyectos',
  imports: [CommonModule, FormsModule],
  template: `
    <div class="container">
      <div class="header">
        <h2>Proyectos</h2>
        <button class="btn btn-primary" (click)="showForm = !showForm">
          {{ showForm ? 'Cancelar' : '+ Nuevo Proyecto' }}
        </button>
      </div>

      @if (showForm) {
        <div class="card form-card">
          <h3>{{ editando ? 'Editar' : 'Nuevo' }} Proyecto</h3>
          <form (ngSubmit)="guardar()">
            <div class="form-group">
              <label>Nombre</label>
              <input [(ngModel)]="proyecto.nombre" name="nombre" required placeholder="Nombre del proyecto">
            </div>
            <div class="form-group">
              <label>Descripción</label>
              <textarea [(ngModel)]="proyecto.descripcion" name="descripcion" rows="3" placeholder="Descripción del proyecto"></textarea>
            </div>
            <div class="form-row">
              <div class="form-group">
                <label>Fecha Inicio</label>
                <input type="date" [(ngModel)]="proyecto.fechaInicio" name="fechaInicio" required>
              </div>
              <div class="form-group">
                <label>Fecha Fin</label>
                <input type="date" [(ngModel)]="proyecto.fechaFin" name="fechaFin">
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
              <th>Descripción</th>
              <th>Fecha Inicio</th>
              <th>Fecha Fin</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            @for (p of proyectos; track p.proyectoId) {
              <tr>
                <td>{{ p.proyectoId }}</td>
                <td><strong>{{ p.nombre }}</strong></td>
                <td>{{ p.descripcion }}</td>
                <td>{{ p.fechaInicio | date:'dd/MM/yyyy' }}</td>
                <td>{{ p.fechaFin ? (p.fechaFin | date:'dd/MM/yyyy') : 'Sin definir' }}</td>
                <td class="actions">
                  <button class="btn btn-sm btn-edit" (click)="editar(p)">Editar</button>
                  <button class="btn btn-sm btn-delete" (click)="eliminar(p.proyectoId)">Eliminar</button>
                </td>
              </tr>
            } @empty {
              <tr><td colspan="6" class="empty">No hay proyectos registrados</td></tr>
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
    .form-group input, .form-group textarea {
      width: 100%; padding: 0.6rem 0.8rem; border: 1px solid #ddd; border-radius: 6px;
      font-size: 0.95rem; box-sizing: border-box; transition: border-color 0.2s;
    }
    .form-group input:focus, .form-group textarea:focus { border-color: #2d5f8a; outline: none; }
    .form-row { display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; }
    .form-actions { display: flex; gap: 0.5rem; margin-top: 0.5rem; }
    .table-container { background: white; border-radius: 10px; overflow: hidden; box-shadow: 0 2px 8px rgba(0,0,0,0.08); }
    table { width: 100%; border-collapse: collapse; }
    th { background: #f0f4f8; padding: 0.8rem 1rem; text-align: left; font-weight: 600; color: #1e3a5f; font-size: 0.85rem; text-transform: uppercase; }
    td { padding: 0.8rem 1rem; border-bottom: 1px solid #eee; }
    tr:hover { background: #f8fafc; }
    .empty { text-align: center; color: #999; padding: 2rem !important; }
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
export class Proyectos implements OnInit {
  private service = inject(ProyectoService);

  proyectos: Proyecto[] = [];
  proyecto: Proyecto = this.nuevoProyecto();
  showForm = false;
  editando = false;

  ngOnInit() { this.cargar(); }

  cargar() {
    this.service.getAll().subscribe(data => this.proyectos = data);
  }

  guardar() {
    if (this.editando) {
      this.service.update(this.proyecto.proyectoId, this.proyecto).subscribe(() => {
        this.cargar();
        this.cancelar();
      });
    } else {
      this.service.create(this.proyecto).subscribe(() => {
        this.cargar();
        this.cancelar();
      });
    }
  }

  editar(p: Proyecto) {
    this.proyecto = { ...p };
    this.editando = true;
    this.showForm = true;
  }

  eliminar(id: number) {
    if (confirm('¿Eliminar este proyecto?')) {
      this.service.delete(id).subscribe(() => this.cargar());
    }
  }

  cancelar() {
    this.proyecto = this.nuevoProyecto();
    this.editando = false;
    this.showForm = false;
  }

  private nuevoProyecto(): Proyecto {
    return { proyectoId: 0, nombre: '', descripcion: '', fechaInicio: new Date().toISOString().split('T')[0], fechaFin: '' };
  }
}
