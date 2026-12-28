using Microsoft.EntityFrameworkCore;
using ViswaAgency.Api.Data;
using ViswaAgency.Api.Dtos;
using ViswaAgency.Api.Models;

namespace ViswaAgency.Api.Services;

public interface IConsultationService
{
    Task<ConsultationDto> CreateAsync(ConsultationRequest request, CancellationToken cancellationToken = default);
    Task<ConsultationDto?> GetByIdAsync(string id, CancellationToken cancellationToken = default);
}

public sealed class ConsultationService(AppDbContext db) : IConsultationService
{
    public async Task<ConsultationDto> CreateAsync(ConsultationRequest request, CancellationToken cancellationToken = default)
    {
        var consultation = new Consultation
        {
            Id = IdGenerator.NewId(),
            Name = request.Name.Trim(),
            Company = request.Company?.Trim(),
            Email = request.Email.Trim(),
            Phone = request.Phone?.Trim(),
            PreferredDate = request.PreferredDate,
            FocusAreas = request.FocusAreas
                .Select(area => area.Trim())
                .Where(area => !string.IsNullOrWhiteSpace(area))
                .ToList(),
            Message = request.Message?.Trim()
        };

        db.Consultations.Add(consultation);
        await db.SaveChangesAsync(cancellationToken);

        return consultation.ToDto();
    }

    public async Task<ConsultationDto?> GetByIdAsync(string id, CancellationToken cancellationToken = default)
    {
        var consultation = await db.Consultations
            .AsNoTracking()
            .FirstOrDefaultAsync(candidate => candidate.Id == id, cancellationToken);

        return consultation?.ToDto();
    }
}
