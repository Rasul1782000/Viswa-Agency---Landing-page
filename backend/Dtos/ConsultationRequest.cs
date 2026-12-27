using System.ComponentModel.DataAnnotations;

namespace ViswaAgency.Api.Dtos;

public class ConsultationRequest
{
    [Required(ErrorMessage = "The name field is required.")]
    [StringLength(255, ErrorMessage = "The name must not exceed 255 characters.")]
    public string Name { get; set; } = string.Empty;

    [Required(ErrorMessage = "The email field is required.")]
    [ValidEmail(ErrorMessage = "The email field must be a valid email address.")]
    [StringLength(255, ErrorMessage = "The email must not exceed 255 characters.")]
    public string Email { get; set; } = string.Empty;

    [StringLength(20, ErrorMessage = "The phone may not be longer than 20 characters.")]
    public string? Phone { get; set; }

    public DateTime? PreferredDate { get; set; }
}