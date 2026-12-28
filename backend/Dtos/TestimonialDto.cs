namespace ViswaAgency.Api.Dtos;

public sealed record TestimonialDto(
    string Id,
    string Name,
    string Quote,
    double Rating,
    string? Image,
    string? Service,
    DateTime Date,
    DateTime CreatedAt,
    DateTime UpdatedAt);
