using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace GestionProyectosAPI.Models;

[Table("AsignacionesProyecto")]
public class AsignacionProyecto
{
    [Key]
    [Column("asignacion_id")]
    public int AsignacionId { get; set; }

    [Column("proyecto_id")]
    public int ProyectoId { get; set; }

    [Column("empleado_id")]
    public int EmpleadoId { get; set; }

    [Column("fecha_asignacion")]
    public DateTime FechaAsignacion { get; set; } = DateTime.Now;

    [MaxLength(50)]
    [Column("rol")]
    public string? Rol { get; set; }

    [ForeignKey("ProyectoId")]
    public Proyecto Proyecto { get; set; } = null!;

    [ForeignKey("EmpleadoId")]
    public Empleado Empleado { get; set; } = null!;
}
