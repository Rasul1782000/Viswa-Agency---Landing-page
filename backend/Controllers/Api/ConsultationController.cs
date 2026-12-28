using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.RateLimiting;
using ViswaAgency.Api.Dtos;
using ViswaAgency.Api.Services;

namespace ViswaAgency.Api.Controllers.Api;

[ApiController]
[Route("consultation")]
public class ConsultationController(IConsultationService consultations) : ControllerBase
{
    [HttpPost]
    [EnableRateLimiting("submissions")]
    public async Task<ActionResult<ApiResponse<ConsultationDto>>> Create(
        ConsultationRequest request,
        CancellationToken cancellationToken)
    {
        var consultation = await consultations.CreateAsync(request, cancellationToken);
        var response = new ApiResponse<ConsultationDto>("Consultation booked successfully", consultation);

        return CreatedAtAction(nameof(GetById), new { id = consultation.Id }, response);
    }

    [HttpGet("{id:length(24)}")]
    [Authorize]
    public async Task<ActionResult<ConsultationDto>> GetById(string id, CancellationToken cancellationToken)
    {
        var consultation = await consultations.GetByIdAsync(id, cancellationToken);
        return consultation is null ? NotFound() : Ok(consultation);
    }
}
