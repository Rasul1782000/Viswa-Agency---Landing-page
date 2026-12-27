using System.ComponentModel.DataAnnotations;

namespace ViswaAgency.Api.Dtos;

[AttributeUsage(AttributeTargets.Property)]
public sealed class ValidEmailAttribute : ValidationAttribute
{
    private readonly EmailAddressAttribute _emailAddress = new();

    protected override ValidationResult? IsValid(object? value, ValidationContext validationContext)
    {
        if (value is null || (value is string text && string.IsNullOrWhiteSpace(text)))
        {
            return ValidationResult.Success;
        }

        return _emailAddress.IsValid(value)
            ? ValidationResult.Success
            : new ValidationResult(ErrorMessage, new[] { validationContext.MemberName ?? string.Empty });
    }
}