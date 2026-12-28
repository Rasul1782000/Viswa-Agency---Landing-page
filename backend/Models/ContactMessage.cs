namespace ViswaAgency.Api.Models;

public class ContactMessage : ITimestamped
{
    public string Id { get; set; } = string.Empty;

    public string Name { get; set; } = string.Empty;

    public string Email { get; set; } = string.Empty;

    public string? Phone { get; set; }

    public string? Company { get; set; }

    public string? Budget { get; set; }

    public string Message { get; set; } = string.Empty;

    public string? ServiceInterest { get; set; }

    public bool Read { get; set; }

    public DateTime CreatedAt { get; set; }

    public DateTime UpdatedAt { get; set; }
}
