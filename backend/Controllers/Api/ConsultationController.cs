using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using ViswaAgency.Api.Data;
using ViswaAgency.Api.Dtos;
using ViswaAgency.Api.Models;

namespace ViswaAgency.Api.Controllers.Api;

[ApiController]
[Route("api/v1/consultation")]
public class ConsultationController(AppDbContext db) : ControllerBase
{
    [HttpPost]
    public async Task<IActionResult> Store(ConsultationRequest request, CancellationToken cancellationToken)
    {
        var consultation = new Consultation
        {
            Id = IdGenerator.NewId(),
            Name = request.Name,
            Email = request.Email,
            Phone = request.Phone,
            PreferredDate = request.PreferredDate
        };

        db.Consultations.Add(consultation);
        await db.SaveChangesAsync(cancellationToken);

        return StatusCode(StatusCodes.Status201Created, new
        {
            message = "Consultation booked successfully",
            data = consultation
        });
    }
}