namespace ViswaAgency.Api.Models;

public class Consultation : ITimestamped
{
    public string Id { get; set; } = string.Empty;

    public string Name { get; set; } = string.Empty;

    public string? Company { get; set; }

    public string Email { get; set; } = string.Empty;

    public string? Phone { get; set; }

    public DateTime? PreferredDate { get; set; }

    public List<string> FocusAreas { get; set; } = new();

    public string? Message { get; set; }

    public DateTime CreatedAt { get; set; }

    public DateTime UpdatedAt { get; set; }
}
