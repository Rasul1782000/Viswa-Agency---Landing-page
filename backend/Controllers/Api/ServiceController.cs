using Microsoft.AspNetCore.Mvc;
using ViswaAgency.Api.Dtos;
using ViswaAgency.Api.Services;

namespace ViswaAgency.Api.Controllers.Api;

[ApiController]
[Route("services")]
public class ServiceController(IServiceCatalogService catalog) : ControllerBase
{
    [HttpGet]
    public async Task<ActionResult<IReadOnlyList<ServiceDto>>> GetAll(CancellationToken cancellationToken)
    {
        return Ok(await catalog.GetAllAsync(cancellationToken));
    }

    [HttpGet("featured")]
    public async Task<ActionResult<IReadOnlyList<ServiceDto>>> GetFeatured(CancellationToken cancellationToken)
    {
        return Ok(await catalog.GetFeaturedAsync(cancellationToken));
    }

    [HttpGet("{id:length(24)}")]
    public async Task<ActionResult<ServiceDto>> GetById(string id, CancellationToken cancellationToken)
    {
        var service = await catalog.GetByIdAsync(id, cancellationToken);
        return service is null ? NotFound() : Ok(service);
    }
}
