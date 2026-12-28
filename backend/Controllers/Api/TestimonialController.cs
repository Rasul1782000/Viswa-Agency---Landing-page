using Microsoft.AspNetCore.Mvc;
using ViswaAgency.Api.Dtos;
using ViswaAgency.Api.Services;

namespace ViswaAgency.Api.Controllers.Api;

[ApiController]
[Route("testimonials")]
public class TestimonialController(ITestimonialService testimonials) : ControllerBase
{
    [HttpGet]
    public async Task<ActionResult<IReadOnlyList<TestimonialDto>>> GetAll(CancellationToken cancellationToken)
    {
        return Ok(await testimonials.GetAllAsync(cancellationToken));
    }
}
