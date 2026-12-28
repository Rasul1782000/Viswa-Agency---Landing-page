using System.Text.Json;
using System.Threading.RateLimiting;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.RateLimiting;
using Microsoft.EntityFrameworkCore;
using ViswaAgency.Api.Data;
using ViswaAgency.Api.Dtos;
using ViswaAgency.Api.Json;
using ViswaAgency.Api.Routing;
using ViswaAgency.Api.Services;

var builder = WebApplication.CreateBuilder(args);

var connectionString = builder.Configuration.GetConnectionString("Default") ?? "Data Source=database/app.db";

if (connectionString.StartsWith("Data Source=", StringComparison.Ordinal))
{
    var databasePath = connectionString["Data Source=".Length..];

    if (!Path.IsPathRooted(databasePath))
    {
        databasePath = Path.Combine(builder.Environment.ContentRootPath, databasePath);
    }

    Directory.CreateDirectory(Path.GetDirectoryName(databasePath)!);
    connectionString = $"Data Source={databasePath}";
}

builder.Services.AddControllers(options => options.Conventions.Add(new ApiRoutePrefixConvention()))
    .AddJsonOptions(options =>
    {
        options.JsonSerializerOptions.PropertyNamingPolicy = JsonNamingPolicy.SnakeCaseLower;
        options.JsonSerializerOptions.Converters.Add(new UtcDateTimeConverter());
    });

builder.Services.AddDbContext<AppDbContext>(options => options.UseSqlite(connectionString));

builder.Services.AddScoped<IServiceCatalogService, ServiceCatalogService>();
builder.Services.AddScoped<IJournalService, JournalService>();
builder.Services.AddScoped<ITestimonialService, TestimonialService>();
builder.Services.AddScoped<IContactService, ContactService>();
builder.Services.AddScoped<IConsultationService, ConsultationService>();

var allowedOrigins = builder.Configuration.GetSection("Cors:AllowedOrigins").Get<string[]>()
    ?? ["http://localhost:5173"];

builder.Services.AddCors(options =>
{
    options.AddPolicy("frontend", policy =>
    {
        if (allowedOrigins.Contains("*"))
        {
            policy.AllowAnyOrigin().AllowAnyHeader().WithMethods("GET", "POST", "OPTIONS");
        }
        else
        {
            policy.WithOrigins(allowedOrigins).AllowAnyHeader().WithMethods("GET", "POST", "OPTIONS");
        }
    });
});

builder.Services.AddAuthentication(ApiKeyAuthenticationOptions.SchemeName)
    .AddScheme<ApiKeyAuthenticationOptions, ApiKeyAuthenticationHandler>(
        ApiKeyAuthenticationOptions.SchemeName,
        options => options.ApiKey = builder.Configuration["Auth:ApiKey"]);

builder.Services.AddAuthorization();

builder.Services.AddRateLimiter(options =>
{
    options.AddPolicy("submissions", context =>
        RateLimitPartition.GetFixedWindowLimiter(
            context.Connection.RemoteIpAddress?.ToString() ?? "unknown",
            _ => new FixedWindowRateLimiterOptions
            {
                PermitLimit = 5,
                Window = TimeSpan.FromMinutes(1),
                QueueLimit = 0
            }));

    options.OnRejected = async (context, cancellationToken) =>
    {
        context.HttpContext.Response.StatusCode = StatusCodes.Status429TooManyRequests;
        await context.HttpContext.Response.WriteAsJsonAsync(
            new ErrorResponse("Too many requests. Please try again later."),
            cancellationToken);
    };
});

builder.Services.Configure<ApiBehaviorOptions>(options =>
{
    options.InvalidModelStateResponseFactory = context =>
    {
        var errors = context.ModelState
            .Where(pair => pair.Value is { Errors.Count: > 0 })
            .ToDictionary(
                pair => JsonNamingPolicy.SnakeCaseLower.ConvertName(pair.Key.Split('.').Last()!),
                pair => pair.Value!.Errors.Select(error => error.ErrorMessage).ToArray());

        var message = errors.Values.SelectMany(values => values).FirstOrDefault()
            ?? "The request is invalid.";

        return new ObjectResult(new ErrorResponse(message, errors))
        {
            StatusCode = StatusCodes.Status422UnprocessableEntity
        };
    };
});

var app = builder.Build();

if (app.Environment.IsDevelopment())
{
    app.UseDeveloperExceptionPage();
}

app.UseCors("frontend");
app.UseRateLimiter();
app.UseAuthentication();
app.UseAuthorization();

app.MapControllers();
app.MapGet("/up", () => Results.Ok("OK"));
app.MapGet("/health", () => Results.Ok("OK"));

using (var scope = app.Services.CreateScope())
{
    var db = scope.ServiceProvider.GetRequiredService<AppDbContext>();
    await db.Database.MigrateAsync();
    await DbSeeder.SeedAsync(db);
}

app.Run();

public partial class Program;
