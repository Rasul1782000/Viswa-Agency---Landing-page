namespace ViswaAgency.Api.Dtos;

public sealed record ApiResponse<T>(string Message, T Data);

public sealed record ErrorResponse(string Message, IDictionary<string, string[]>? Errors = null);
