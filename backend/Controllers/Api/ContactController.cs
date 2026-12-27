using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using ViswaAgency.Api.Data;
using ViswaAgency.Api.Dtos;
using ViswaAgency.Api.Models;

namespace ViswaAgency.Api.Controllers.Api;

[ApiController]
[Route("api/v1/contact")]
public class ContactController(AppDbContext db) : ControllerBase
{
    [HttpPost]
    public async Task<IActionResult> Store(ContactRequest request, CancellationToken cancellationToken)
    {
        var message = new ContactMessage
        {
            Id = IdGenerator.NewId(),
            Name = request.Name,
            Email = request.Email,
            Phone = request.Phone,
            Message = request.Message,
            ServiceInterest = request.ServiceInterest,
            Read = false
        };

        db.ContactMessages.Add(message);
        await db.SaveChangesAsync(cancellationToken);

        return StatusCode(StatusCodes.Status201Created, new
        {
            message = "Message sent successfully",
            data = message
        });
    }

    [HttpGet]
    public async Task<ActionResult<IEnumerable<ContactMessage>>> Index(CancellationToken cancellationToken)
    {
        var messages = await db.ContactMessages.AsNoTracking().ToListAsync(cancellationToken);
        return Ok(messages);
    }
}