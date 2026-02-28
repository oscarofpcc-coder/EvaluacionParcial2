import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-navbar',
  imports: [RouterLink, RouterLinkActive],
  template: `
    <nav class="navbar">
      <div class="navbar-brand">
        <span class="brand-icon">📋</span>
        <span>Gestión de Proyectos</span>
      </div>
      <div class="navbar-links">
        <a routerLink="/proyectos" routerLinkActive="active">Proyectos</a>
        <a routerLink="/empleados" routerLinkActive="active">Empleados</a>
        <a routerLink="/asignaciones" routerLinkActive="active">Asignaciones</a>
      </div>
    </nav>
  `,
  styles: [`
    .navbar {
      background: linear-gradient(135deg, #1e3a5f, #2d5f8a);
      color: white;
      padding: 0 2rem;
      display: flex;
      align-items: center;
      justify-content: space-between;
      height: 60px;
      box-shadow: 0 2px 8px rgba(0,0,0,0.15);
    }
    .navbar-brand {
      font-size: 1.3rem;
      font-weight: 700;
      display: flex;
      align-items: center;
      gap: 0.5rem;
    }
    .brand-icon { font-size: 1.5rem; }
    .navbar-links { display: flex; gap: 0.5rem; }
    .navbar-links a {
      color: rgba(255,255,255,0.8);
      text-decoration: none;
      padding: 0.5rem 1rem;
      border-radius: 6px;
      transition: all 0.2s;
      font-weight: 500;
    }
    .navbar-links a:hover { background: rgba(255,255,255,0.15); color: white; }
    .navbar-links a.active { background: rgba(255,255,255,0.2); color: white; }
  `]
})
export class Navbar {}
