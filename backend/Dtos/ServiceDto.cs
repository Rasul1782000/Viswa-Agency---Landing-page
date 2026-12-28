namespace ViswaAgency.Api.Dtos;

public sealed record ServiceDto(
    string Id,
    string Name,
    string? Tagline,
    string Description,
    IReadOnlyList<string> Points,
    double Price,
    int Duration,
    string Category,
    string? Image,
    bool Featured,
    DateTime CreatedAt,
    DateTime UpdatedAt);
