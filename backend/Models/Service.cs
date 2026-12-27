using System.Text.Json.Serialization;

namespace ViswaAgency.Api.Models;

public class Service : ITimestamped
{
    [JsonPropertyName("_id")]
    public string Id { get; set; } = string.Empty;

    public string Name { get; set; } = string.Empty;

    public string Description { get; set; } = string.Empty;

    public double Price { get; set; }

    public int Duration { get; set; }

    public string Category { get; set; } = string.Empty;

    public string? Image { get; set; }

    public bool Featured { get; set; }

    public DateTime CreatedAt { get; set; }

    public DateTime UpdatedAt { get; set; }
}