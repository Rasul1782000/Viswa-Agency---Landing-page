using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using ViswaAgency.Api.Data;
using ViswaAgency.Api.Models;

namespace ViswaAgency.Api.Controllers.Api;

[ApiController]
[Route("api/v1/journal")]
public class JournalController(AppDbContext db) : ControllerBase
{
    [HttpGet]
    public async Task<ActionResult<IEnumerable<JournalEntry>>> Index(CancellationToken cancellationToken)
    {
        var entries = await db.JournalEntries.AsNoTracking().ToListAsync(cancellationToken);
        return Ok(entries);
    }

    [HttpGet("{id}")]
    public async Task<ActionResult<JournalEntry>> Show(string id, CancellationToken cancellationToken)
    {
        var entry = await db.JournalEntries.AsNoTracking().FirstOrDefaultAsync(candidate => candidate.Id == id, cancellationToken);
        return entry is null ? NotFound() : Ok(entry);
    }
}