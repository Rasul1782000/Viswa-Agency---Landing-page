using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.RateLimiting;
using ViswaAgency.Api.Dtos;
using ViswaAgency.Api.Services;

namespace ViswaAgency.Api.Controllers.Api;

[ApiController]
[Route("contact")]
public class ContactController(IContactService contact) : ControllerBase
{
    [HttpPost]
    [EnableRateLimiting("submissions")]
    public async Task<ActionResult<ApiResponse<ContactMessageDto>>> Create(
        ContactRequest request,
        CancellationToken cancellationToken)
    {
        var message = await contact.CreateAsync(request, cancellationToken);
        var response = new ApiResponse<ContactMessageDto>("Message sent successfully", message);

        return CreatedAtAction(nameof(GetById), new { id = message.Id }, response);
    }

    [HttpGet]
    [Authorize]
    public async Task<ActionResult<IReadOnlyList<ContactMessageDto>>> GetAll(CancellationToken cancellationToken)
    {
        return Ok(await contact.GetAllAsync(cancellationToken));
    }

    [HttpGet("{id:length(24)}")]
    [Authorize]
    public async Task<ActionResult<ContactMessageDto>> GetById(string id, CancellationToken cancellationToken)
    {
        var message = await contact.GetByIdAsync(id, cancellationToken);
        return message is null ? NotFound() : Ok(message);
    }
}
