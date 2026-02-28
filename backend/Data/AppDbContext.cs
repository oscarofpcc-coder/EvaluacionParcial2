using Microsoft.EntityFrameworkCore;
using GestionProyectosAPI.Models;

namespace GestionProyectosAPI.Data;

public class AppDbContext : DbContext
{
    public AppDbContext(DbContextOptions<AppDbContext> options) : base(options) { }

    public DbSet<Proyecto> Proyectos => Set<Proyecto>();
    public DbSet<Empleado> Empleados => Set<Empleado>();
    public DbSet<AsignacionProyecto> AsignacionesProyecto => Set<AsignacionProyecto>();

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        modelBuilder.Entity<AsignacionProyecto>()
            .HasOne(a => a.Proyecto)
            .WithMany(p => p.Asignaciones)
            .HasForeignKey(a => a.ProyectoId);

        modelBuilder.Entity<AsignacionProyecto>()
            .HasOne(a => a.Empleado)
            .WithMany(e => e.Asignaciones)
            .HasForeignKey(a => a.EmpleadoId);

        // Datos semilla
        modelBuilder.Entity<Proyecto>().HasData(
            new Proyecto { ProyectoId = 1, Nombre = "Sistema ERP", Descripcion = "Implementación de sistema ERP corporativo", FechaInicio = new DateTime(2026, 1, 15), FechaFin = new DateTime(2026, 6, 30) },
            new Proyecto { ProyectoId = 2, Nombre = "App Móvil", Descripcion = "Desarrollo de aplicación móvil para clientes", FechaInicio = new DateTime(2026, 2, 1), FechaFin = new DateTime(2026, 8, 15) }
        );

        modelBuilder.Entity<Empleado>().HasData(
            new Empleado { EmpleadoId = 1, Nombre = "Carlos", Apellido = "García", Email = "carlos.garcia@empresa.com", Posicion = "Desarrollador Senior" },
            new Empleado { EmpleadoId = 2, Nombre = "María", Apellido = "López", Email = "maria.lopez@empresa.com", Posicion = "Analista de Sistemas" },
            new Empleado { EmpleadoId = 3, Nombre = "Juan", Apellido = "Martínez", Email = "juan.martinez@empresa.com", Posicion = "Project Manager" }
        );

        modelBuilder.Entity<AsignacionProyecto>().HasData(
            new AsignacionProyecto { AsignacionId = 1, ProyectoId = 1, EmpleadoId = 1, FechaAsignacion = new DateTime(2026, 1, 15), Rol = "Líder Técnico" },
            new AsignacionProyecto { AsignacionId = 2, ProyectoId = 1, EmpleadoId = 3, FechaAsignacion = new DateTime(2026, 1, 15), Rol = "Director de Proyecto" },
            new AsignacionProyecto { AsignacionId = 3, ProyectoId = 2, EmpleadoId = 2, FechaAsignacion = new DateTime(2026, 2, 1), Rol = "Analista" }
        );
    }
}
