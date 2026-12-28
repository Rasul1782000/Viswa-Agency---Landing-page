using ViswaAgency.Api.Models;

namespace ViswaAgency.Api.Dtos;

public static class EntityMappings
{
    public static ServiceDto ToDto(this Service entity) => new(
        entity.Id,
        entity.Name,
        entity.Tagline,
        entity.Description,
        entity.Points,
        entity.Price,
        entity.Duration,
        entity.Category,
        entity.Image,
        entity.Featured,
        entity.CreatedAt,
        entity.UpdatedAt);

    public static TestimonialDto ToDto(this Testimonial entity) => new(
        entity.Id,
        entity.Name,
        entity.Quote,
        entity.Rating,
        entity.Image,
        entity.Service,
        entity.Date,
        entity.CreatedAt,
        entity.UpdatedAt);

    public static JournalEntryDto ToDto(this JournalEntry entity) => new(
        entity.Id,
        entity.Title,
        entity.Excerpt,
        entity.Content,
        entity.Author,
        entity.Category,
        entity.ReadTime,
        entity.Project,
        entity.PublishedAt,
        entity.Image,
        entity.Tags,
        entity.CreatedAt,
        entity.UpdatedAt);

    public static ContactMessageDto ToDto(this ContactMessage entity) => new(
        entity.Id,
        entity.Name,
        entity.Email,
        entity.Phone,
        entity.Company,
        entity.Budget,
        entity.Message,
        entity.ServiceInterest,
        entity.Read,
        entity.CreatedAt,
        entity.UpdatedAt);

    public static ConsultationDto ToDto(this Consultation entity) => new(
        entity.Id,
        entity.Name,
        entity.Company,
        entity.Email,
        entity.Phone,
        entity.PreferredDate,
        entity.FocusAreas,
        entity.Message,
        entity.CreatedAt,
        entity.UpdatedAt);
}
