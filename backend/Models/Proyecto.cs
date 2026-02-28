using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace GestionProyectosAPI.Models;

[Table("Proyectos")]
public class Proyecto
{
    [Key]
    [Column("proyecto_id")]
    public int ProyectoId { get; set; }

    [Required]
    [MaxLength(200)]
    [Column("nombre")]
    public string Nombre { get; set; } = string.Empty;

    [MaxLength(500)]
    [Column("descripcion")]
    public string? Descripcion { get; set; }

    [Column("fecha_inicio")]
    public DateTime FechaInicio { get; set; }

    [Column("fecha_fin")]
    public DateTime? FechaFin { get; set; }

    public ICollection<AsignacionProyecto> Asignaciones { get; set; } = [];
}
