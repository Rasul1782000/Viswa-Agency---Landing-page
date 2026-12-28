using Microsoft.EntityFrameworkCore;
using ViswaAgency.Api.Data;
using ViswaAgency.Api.Dtos;

namespace ViswaAgency.Api.Services;

public interface ITestimonialService
{
    Task<IReadOnlyList<TestimonialDto>> GetAllAsync(CancellationToken cancellationToken = default);
}

public sealed class TestimonialService(AppDbContext db) : ITestimonialService
{
    public async Task<IReadOnlyList<TestimonialDto>> GetAllAsync(CancellationToken cancellationToken = default)
    {
        var testimonials = await db.Testimonials
            .AsNoTracking()
            .OrderBy(testimonial => testimonial.Name)
            .ToListAsync(cancellationToken);

        return testimonials.Select(testimonial => testimonial.ToDto()).ToList();
    }
}
