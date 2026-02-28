using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using GestionProyectosAPI.Data;
using GestionProyectosAPI.Models;

namespace GestionProyectosAPI.Controllers;

[Route("api/[controller]")]
[ApiController]
public class ProyectosController : ControllerBase
{
    private readonly AppDbContext _context;

    public ProyectosController(AppDbContext context) => _context = context;

    [HttpGet]
    public async Task<ActionResult<IEnumerable<Proyecto>>> GetProyectos()
    {
        return await _context.Proyectos.Include(p => p.Asignaciones).ThenInclude(a => a.Empleado).ToListAsync();
    }

    [HttpGet("{id}")]
    public async Task<ActionResult<Proyecto>> GetProyecto(int id)
    {
        var proyecto = await _context.Proyectos.Include(p => p.Asignaciones).ThenInclude(a => a.Empleado).FirstOrDefaultAsync(p => p.ProyectoId == id);
        if (proyecto == null) return NotFound();
        return proyecto;
    }

    [HttpPost]
    public async Task<ActionResult<Proyecto>> PostProyecto(Proyecto proyecto)
    {
        _context.Proyectos.Add(proyecto);
        await _context.SaveChangesAsync();
        return CreatedAtAction(nameof(GetProyecto), new { id = proyecto.ProyectoId }, proyecto);
    }

    [HttpPut("{id}")]
    public async Task<IActionResult> PutProyecto(int id, Proyecto proyecto)
    {
        if (id != proyecto.ProyectoId) return BadRequest();
        _context.Entry(proyecto).State = EntityState.Modified;
        await _context.SaveChangesAsync();
        return NoContent();
    }

    [HttpDelete("{id}")]
    public async Task<IActionResult> DeleteProyecto(int id)
    {
        var proyecto = await _context.Proyectos.FindAsync(id);
        if (proyecto == null) return NotFound();
        _context.Proyectos.Remove(proyecto);
        await _context.SaveChangesAsync();
        return NoContent();
    }
}
