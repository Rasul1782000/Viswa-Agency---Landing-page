namespace ViswaAgency.Api.Dtos;

public sealed record ContactMessageDto(
    string Id,
    string Name,
    string Email,
    string? Phone,
    string? Company,
    string? Budget,
    string Message,
    string? ServiceInterest,
    bool Read,
    DateTime CreatedAt,
    DateTime UpdatedAt);
