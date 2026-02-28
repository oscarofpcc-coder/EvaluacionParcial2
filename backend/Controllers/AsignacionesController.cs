using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using GestionProyectosAPI.Data;
using GestionProyectosAPI.Models;

namespace GestionProyectosAPI.Controllers;

[Route("api/[controller]")]
[ApiController]
public class AsignacionesController : ControllerBase
{
    private readonly AppDbContext _context;

    public AsignacionesController(AppDbContext context) => _context = context;

    [HttpGet]
    public async Task<ActionResult<IEnumerable<AsignacionProyecto>>> GetAsignaciones()
    {
        return await _context.AsignacionesProyecto
            .Include(a => a.Proyecto)
            .Include(a => a.Empleado)
            .ToListAsync();
    }

    [HttpGet("{id}")]
    public async Task<ActionResult<AsignacionProyecto>> GetAsignacion(int id)
    {
        var asignacion = await _context.AsignacionesProyecto
            .Include(a => a.Proyecto)
            .Include(a => a.Empleado)
            .FirstOrDefaultAsync(a => a.AsignacionId == id);
        if (asignacion == null) return NotFound();
        return asignacion;
    }

    [HttpPost]
    public async Task<ActionResult<AsignacionProyecto>> PostAsignacion(AsignacionProyecto asignacion)
    {
        _context.AsignacionesProyecto.Add(asignacion);
        await _context.SaveChangesAsync();
        return CreatedAtAction(nameof(GetAsignacion), new { id = asignacion.AsignacionId }, asignacion);
    }

    [HttpPut("{id}")]
    public async Task<IActionResult> PutAsignacion(int id, AsignacionProyecto asignacion)
    {
        if (id != asignacion.AsignacionId) return BadRequest();
        _context.Entry(asignacion).State = EntityState.Modified;
        await _context.SaveChangesAsync();
        return NoContent();
    }

    [HttpDelete("{id}")]
    public async Task<IActionResult> DeleteAsignacion(int id)
    {
        var asignacion = await _context.AsignacionesProyecto.FindAsync(id);
        if (asignacion == null) return NotFound();
        _context.AsignacionesProyecto.Remove(asignacion);
        await _context.SaveChangesAsync();
        return NoContent();
    }
}
