using System.Text.Json.Serialization;

namespace ViswaAgency.Api.Models;

public class JournalEntry : ITimestamped
{
    [JsonPropertyName("_id")]
    public string Id { get; set; } = string.Empty;

    public string Title { get; set; } = string.Empty;

    public string Excerpt { get; set; } = string.Empty;

    public string Content { get; set; } = string.Empty;

    public string Author { get; set; } = string.Empty;

    public DateTime PublishedAt { get; set; }

    public string? Image { get; set; }

    public List<string> Tags { get; set; } = new();

    public DateTime CreatedAt { get; set; }

    public DateTime UpdatedAt { get; set; }
}