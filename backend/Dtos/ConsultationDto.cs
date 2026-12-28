namespace ViswaAgency.Api.Dtos;

public sealed record ConsultationDto(
    string Id,
    string Name,
    string? Company,
    string Email,
    string? Phone,
    DateTime? PreferredDate,
    IReadOnlyList<string> FocusAreas,
    string? Message,
    DateTime CreatedAt,
    DateTime UpdatedAt);
