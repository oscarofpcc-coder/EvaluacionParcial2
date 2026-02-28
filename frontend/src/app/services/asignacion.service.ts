import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { AsignacionProyecto } from '../models/asignacion.model';

@Injectable({ providedIn: 'root' })
export class AsignacionService {
  private http = inject(HttpClient);
  private apiUrl = 'http://localhost:5082/api/asignaciones';

  getAll(): Observable<AsignacionProyecto[]> {
    return this.http.get<AsignacionProyecto[]>(this.apiUrl);
  }

  getById(id: number): Observable<AsignacionProyecto> {
    return this.http.get<AsignacionProyecto>(`${this.apiUrl}/${id}`);
  }

  create(asignacion: AsignacionProyecto): Observable<AsignacionProyecto> {
    return this.http.post<AsignacionProyecto>(this.apiUrl, asignacion);
  }

  update(id: number, asignacion: AsignacionProyecto): Observable<void> {
    return this.http.put<void>(`${this.apiUrl}/${id}`, asignacion);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
