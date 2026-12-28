using Microsoft.AspNetCore.Mvc;
using ViswaAgency.Api.Dtos;
using ViswaAgency.Api.Services;

namespace ViswaAgency.Api.Controllers.Api;

[ApiController]
[Route("journal")]
public class JournalController(IJournalService journal) : ControllerBase
{
    [HttpGet]
    public async Task<ActionResult<IReadOnlyList<JournalEntryDto>>> GetAll(CancellationToken cancellationToken)
    {
        return Ok(await journal.GetAllAsync(cancellationToken));
    }

    [HttpGet("{id:length(24)}")]
    public async Task<ActionResult<JournalEntryDto>> GetById(string id, CancellationToken cancellationToken)
    {
        var entry = await journal.GetByIdAsync(id, cancellationToken);
        return entry is null ? NotFound() : Ok(entry);
    }
}
