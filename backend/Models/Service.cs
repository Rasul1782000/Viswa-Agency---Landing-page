namespace ViswaAgency.Api.Models;

public class Service : ITimestamped
{
    public string Id { get; set; } = string.Empty;

    public string Name { get; set; } = string.Empty;

    public string? Tagline { get; set; }

    public string Description { get; set; } = string.Empty;

    public List<string> Points { get; set; } = new();

    public double Price { get; set; }

    public int Duration { get; set; }

    public string Category { get; set; } = string.Empty;

    public string? Image { get; set; }

    public bool Featured { get; set; }

    public DateTime CreatedAt { get; set; }

    public DateTime UpdatedAt { get; set; }
}
