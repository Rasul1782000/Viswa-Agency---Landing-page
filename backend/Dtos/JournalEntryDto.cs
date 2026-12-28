namespace ViswaAgency.Api.Dtos;

public sealed record JournalEntryDto(
    string Id,
    string Title,
    string Excerpt,
    string Content,
    string Author,
    string? Category,
    string? ReadTime,
    string? Project,
    DateTime PublishedAt,
    string? Image,
    IReadOnlyList<string> Tags,
    DateTime CreatedAt,
    DateTime UpdatedAt);
