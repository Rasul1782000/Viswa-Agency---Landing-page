using Microsoft.EntityFrameworkCore;
using ViswaAgency.Api.Data;
using ViswaAgency.Api.Dtos;
using ViswaAgency.Api.Models;

namespace ViswaAgency.Api.Services;

public interface IContactService
{
    Task<ContactMessageDto> CreateAsync(ContactRequest request, CancellationToken cancellationToken = default);
    Task<IReadOnlyList<ContactMessageDto>> GetAllAsync(CancellationToken cancellationToken = default);
    Task<ContactMessageDto?> GetByIdAsync(string id, CancellationToken cancellationToken = default);
}

public sealed class ContactService(AppDbContext db) : IContactService
{
    public async Task<ContactMessageDto> CreateAsync(ContactRequest request, CancellationToken cancellationToken = default)
    {
        var message = new ContactMessage
        {
            Id = IdGenerator.NewId(),
            Name = request.Name.Trim(),
            Email = request.Email.Trim(),
            Phone = request.Phone?.Trim(),
            Company = request.Company?.Trim(),
            Budget = request.Budget?.Trim(),
            Message = request.Message.Trim(),
            ServiceInterest = request.ServiceInterest?.Trim(),
            Read = false
        };

        db.ContactMessages.Add(message);
        await db.SaveChangesAsync(cancellationToken);

        return message.ToDto();
    }

    public async Task<IReadOnlyList<ContactMessageDto>> GetAllAsync(CancellationToken cancellationToken = default)
    {
        var messages = await db.ContactMessages
            .AsNoTracking()
            .OrderByDescending(message => message.CreatedAt)
            .ToListAsync(cancellationToken);

        return messages.Select(message => message.ToDto()).ToList();
    }

    public async Task<ContactMessageDto?> GetByIdAsync(string id, CancellationToken cancellationToken = default)
    {
        var message = await db.ContactMessages
            .AsNoTracking()
            .FirstOrDefaultAsync(candidate => candidate.Id == id, cancellationToken);

        return message?.ToDto();
    }
}
