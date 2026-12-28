using Microsoft.EntityFrameworkCore;
using ViswaAgency.Api.Data;
using ViswaAgency.Api.Dtos;

namespace ViswaAgency.Api.Services;

public interface IServiceCatalogService
{
    Task<IReadOnlyList<ServiceDto>> GetAllAsync(CancellationToken cancellationToken = default);
    Task<IReadOnlyList<ServiceDto>> GetFeaturedAsync(CancellationToken cancellationToken = default);
    Task<ServiceDto?> GetByIdAsync(string id, CancellationToken cancellationToken = default);
}

public sealed class ServiceCatalogService(AppDbContext db) : IServiceCatalogService
{
    public async Task<IReadOnlyList<ServiceDto>> GetAllAsync(CancellationToken cancellationToken = default)
    {
        var services = await db.Services
            .AsNoTracking()
            .OrderBy(service => service.Name)
            .ToListAsync(cancellationToken);

        return services.Select(service => service.ToDto()).ToList();
    }

    public async Task<IReadOnlyList<ServiceDto>> GetFeaturedAsync(CancellationToken cancellationToken = default)
    {
        var services = await db.Services
            .AsNoTracking()
            .Where(service => service.Featured)
            .OrderBy(service => service.Name)
            .ToListAsync(cancellationToken);

        return services.Select(service => service.ToDto()).ToList();
    }

    public async Task<ServiceDto?> GetByIdAsync(string id, CancellationToken cancellationToken = default)
    {
        var service = await db.Services
            .AsNoTracking()
            .FirstOrDefaultAsync(candidate => candidate.Id == id, cancellationToken);

        return service?.ToDto();
    }
}
