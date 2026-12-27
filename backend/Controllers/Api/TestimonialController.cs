using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using ViswaAgency.Api.Data;
using ViswaAgency.Api.Models;

namespace ViswaAgency.Api.Controllers.Api;

[ApiController]
[Route("api/v1/testimonials")]
public class TestimonialController(AppDbContext db) : ControllerBase
{
    [HttpGet]
    public async Task<ActionResult<IEnumerable<Testimonial>>> Index(CancellationToken cancellationToken)
    {
        var testimonials = await db.Testimonials.AsNoTracking().ToListAsync(cancellationToken);
        return Ok(testimonials);
    }
}