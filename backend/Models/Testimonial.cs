using System.Text.Json.Serialization;

namespace ViswaAgency.Api.Models;

public class Testimonial : ITimestamped
{
    [JsonPropertyName("_id")]
    public string Id { get; set; } = string.Empty;

    public string Name { get; set; } = string.Empty;

    public string Quote { get; set; } = string.Empty;

    public double Rating { get; set; }

    public string? Image { get; set; }

    public string? Service { get; set; }

    public DateTime Date { get; set; }

    public DateTime CreatedAt { get; set; }

    public DateTime UpdatedAt { get; set; }
}