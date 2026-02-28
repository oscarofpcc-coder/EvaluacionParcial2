using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace GestionProyectosAPI.Models;

[Table("Empleados")]
public class Empleado
{
    [Key]
    [Column("empleado_id")]
    public int EmpleadoId { get; set; }

    [Required]
    [MaxLength(100)]
    [Column("nombre")]
    public string Nombre { get; set; } = string.Empty;

    [Required]
    [MaxLength(100)]
    [Column("apellido")]
    public string Apellido { get; set; } = string.Empty;

    [Required]
    [MaxLength(200)]
    [Column("email")]
    public string Email { get; set; } = string.Empty;

    [MaxLength(100)]
    [Column("posicion")]
    public string? Posicion { get; set; }

    public ICollection<AsignacionProyecto> Asignaciones { get; set; } = [];
}
