using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using GestionProyectosAPI.Data;
using GestionProyectosAPI.Models;

namespace GestionProyectosAPI.Controllers;

[Route("api/[controller]")]
[ApiController]
public class EmpleadosController : ControllerBase
{
    private readonly AppDbContext _context;

    public EmpleadosController(AppDbContext context) => _context = context;

    [HttpGet]
    public async Task<ActionResult<IEnumerable<Empleado>>> GetEmpleados()
    {
        return await _context.Empleados.Include(e => e.Asignaciones).ThenInclude(a => a.Proyecto).ToListAsync();
    }

    [HttpGet("{id}")]
    public async Task<ActionResult<Empleado>> GetEmpleado(int id)
    {
        var empleado = await _context.Empleados.Include(e => e.Asignaciones).ThenInclude(a => a.Proyecto).FirstOrDefaultAsync(e => e.EmpleadoId == id);
        if (empleado == null) return NotFound();
        return empleado;
    }

    [HttpPost]
    public async Task<ActionResult<Empleado>> PostEmpleado(Empleado empleado)
    {
        _context.Empleados.Add(empleado);
        await _context.SaveChangesAsync();
        return CreatedAtAction(nameof(GetEmpleado), new { id = empleado.EmpleadoId }, empleado);
    }

    [HttpPut("{id}")]
    public async Task<IActionResult> PutEmpleado(int id, Empleado empleado)
    {
        if (id != empleado.EmpleadoId) return BadRequest();
        _context.Entry(empleado).State = EntityState.Modified;
        await _context.SaveChangesAsync();
        return NoContent();
    }

    [HttpDelete("{id}")]
    public async Task<IActionResult> DeleteEmpleado(int id)
    {
        var empleado = await _context.Empleados.FindAsync(id);
        if (empleado == null) return NotFound();
        _context.Empleados.Remove(empleado);
        await _context.SaveChangesAsync();
        return NoContent();
    }
}
