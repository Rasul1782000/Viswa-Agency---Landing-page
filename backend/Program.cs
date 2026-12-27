using System.Text.Json;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using ViswaAgency.Api.Data;
using ViswaAgency.Api.Json;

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

builder.Services.AddControllers()
    .AddJsonOptions(options =>
    {
        options.JsonSerializerOptions.PropertyNamingPolicy = JsonNamingPolicy.SnakeCaseLower;
        options.JsonSerializerOptions.Converters.Add(new UtcDateTimeConverter());
    });

builder.Services.AddDbContext<AppDbContext>(options => options.UseSqlite(connectionString));

builder.Services.AddCors(options =>
{
    options.AddPolicy("frontend", policy =>
    {
        policy.AllowAnyOrigin().AllowAnyHeader().AllowAnyMethod();
    });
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

        return new ObjectResult(new { message, errors })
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

app.MapControllers();
app.MapGet("/up", () => Results.Ok("OK"));

using (var scope = app.Services.CreateScope())
{
    var db = scope.ServiceProvider.GetRequiredService<AppDbContext>();
    await db.Database.MigrateAsync();
    await DbSeeder.SeedAsync(db);
}

app.Run();

public partial class Program;