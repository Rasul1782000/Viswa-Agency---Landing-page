using System.ComponentModel.DataAnnotations;

namespace ViswaAgency.Api.Dtos;

public class ContactRequest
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

    [StringLength(255, ErrorMessage = "The company must not exceed 255 characters.")]
    public string? Company { get; set; }

    [StringLength(100, ErrorMessage = "The budget must not exceed 100 characters.")]
    public string? Budget { get; set; }

    [Required(ErrorMessage = "The message field is required.")]
    public string Message { get; set; } = string.Empty;

    [StringLength(255, ErrorMessage = "The service_interest field may not be longer than 255 characters.")]
    public string? ServiceInterest { get; set; }
}
