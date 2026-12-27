using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using ViswaAgency.Api.Data;
using ViswaAgency.Api.Models;

namespace ViswaAgency.Api.Controllers.Api;

[ApiController]
[Route("api/v1/services")]
public class ServiceController(AppDbContext db) : ControllerBase
{
    [HttpGet]
    public async Task<ActionResult<IEnumerable<Service>>> Index(CancellationToken cancellationToken)
    {
        var services = await db.Services.AsNoTracking().ToListAsync(cancellationToken);
        return Ok(services);
    }

    [HttpGet("featured")]
    public async Task<ActionResult<IEnumerable<Service>>> Featured(CancellationToken cancellationToken)
    {
        var services = await db.Services.AsNoTracking().Where(service => service.Featured).ToListAsync(cancellationToken);
        return Ok(services);
    }

    [HttpGet("{id}")]
    public async Task<ActionResult<Service>> Show(string id, CancellationToken cancellationToken)
    {
        var service = await db.Services.AsNoTracking().FirstOrDefaultAsync(candidate => candidate.Id == id, cancellationToken);
        return service is null ? NotFound() : Ok(service);
    }
}