using Microsoft.EntityFrameworkCore;
using ViswaAgency.Api.Data;
using ViswaAgency.Api.Dtos;

namespace ViswaAgency.Api.Services;

public interface IJournalService
{
    Task<IReadOnlyList<JournalEntryDto>> GetAllAsync(CancellationToken cancellationToken = default);
    Task<JournalEntryDto?> GetByIdAsync(string id, CancellationToken cancellationToken = default);
}

public sealed class JournalService(AppDbContext db) : IJournalService
{
    public async Task<IReadOnlyList<JournalEntryDto>> GetAllAsync(CancellationToken cancellationToken = default)
    {
        var entries = await db.JournalEntries
            .AsNoTracking()
            .OrderByDescending(entry => entry.PublishedAt)
            .ToListAsync(cancellationToken);

        return entries.Select(entry => entry.ToDto()).ToList();
    }

    public async Task<JournalEntryDto?> GetByIdAsync(string id, CancellationToken cancellationToken = default)
    {
        var entry = await db.JournalEntries
            .AsNoTracking()
            .FirstOrDefaultAsync(candidate => candidate.Id == id, cancellationToken);

        return entry?.ToDto();
    }
}
