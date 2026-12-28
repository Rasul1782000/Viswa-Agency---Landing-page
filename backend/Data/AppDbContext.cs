using System.Text.Json;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.ChangeTracking;
using ViswaAgency.Api.Models;

namespace ViswaAgency.Api.Data;

public class AppDbContext(DbContextOptions<AppDbContext> options) : DbContext(options)
{
    private static readonly JsonSerializerOptions SerializerOptions = new(JsonSerializerDefaults.Web);

    private static readonly ValueComparer<List<string>> StringListComparer = new(
        (left, right) => left!.SequenceEqual(right!),
        value => value.Aggregate(0, (hash, item) => hash ^ item.GetHashCode()),
        value => new List<string>(value));

    public DbSet<Service> Services => Set<Service>();

    public DbSet<Testimonial> Testimonials => Set<Testimonial>();

    public DbSet<JournalEntry> JournalEntries => Set<JournalEntry>();

    public DbSet<ContactMessage> ContactMessages => Set<ContactMessage>();

    public DbSet<Consultation> Consultations => Set<Consultation>();

    public DbSet<User> Users => Set<User>();

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        modelBuilder.Entity<Service>(entity =>
        {
            entity.ToTable("services");
            entity.HasKey(e => e.Id);
            entity.Property(e => e.Id).HasColumnName("_id").ValueGeneratedNever();
            entity.Property(e => e.Name).HasColumnName("name").IsRequired().HasMaxLength(255);
            entity.Property(e => e.Tagline).HasColumnName("tagline").HasMaxLength(255);
            entity.Property(e => e.Description).HasColumnName("description").IsRequired();
            ConfigureStringList(entity.Property(e => e.Points), "points");
            entity.Property(e => e.Price).HasColumnName("price").HasColumnType("REAL");
            entity.Property(e => e.Duration).HasColumnName("duration");
            entity.Property(e => e.Category).HasColumnName("category").IsRequired().HasMaxLength(255);
            entity.Property(e => e.Image).HasColumnName("image");
            entity.Property(e => e.Featured).HasColumnName("featured");
            entity.Property(e => e.CreatedAt).HasColumnName("created_at");
            entity.Property(e => e.UpdatedAt).HasColumnName("updated_at");
        });

        modelBuilder.Entity<Testimonial>(entity =>
        {
            entity.ToTable("testimonials");
            entity.HasKey(e => e.Id);
            entity.Property(e => e.Id).HasColumnName("_id").ValueGeneratedNever();
            entity.Property(e => e.Name).HasColumnName("name").IsRequired().HasMaxLength(255);
            entity.Property(e => e.Quote).HasColumnName("quote").IsRequired();
            entity.Property(e => e.Rating).HasColumnName("rating").HasColumnType("REAL");
            entity.Property(e => e.Image).HasColumnName("image");
            entity.Property(e => e.Service).HasColumnName("service");
            entity.Property(e => e.Date).HasColumnName("date");
            entity.Property(e => e.CreatedAt).HasColumnName("created_at");
            entity.Property(e => e.UpdatedAt).HasColumnName("updated_at");
        });

        modelBuilder.Entity<JournalEntry>(entity =>
        {
            entity.ToTable("journal_entries");
            entity.HasKey(e => e.Id);
            entity.Property(e => e.Id).HasColumnName("_id").ValueGeneratedNever();
            entity.Property(e => e.Title).HasColumnName("title").IsRequired();
            entity.Property(e => e.Excerpt).HasColumnName("excerpt").IsRequired();
            entity.Property(e => e.Content).HasColumnName("content").IsRequired();
            entity.Property(e => e.Author).HasColumnName("author").IsRequired();
            entity.Property(e => e.Category).HasColumnName("category").HasMaxLength(100);
            entity.Property(e => e.ReadTime).HasColumnName("read_time").HasMaxLength(50);
            entity.Property(e => e.Project).HasColumnName("project").HasMaxLength(255);
            entity.Property(e => e.PublishedAt).HasColumnName("published_at");
            entity.Property(e => e.Image).HasColumnName("image");
            ConfigureStringList(entity.Property(e => e.Tags), "tags");
            entity.Property(e => e.CreatedAt).HasColumnName("created_at");
            entity.Property(e => e.UpdatedAt).HasColumnName("updated_at");
        });

        modelBuilder.Entity<ContactMessage>(entity =>
        {
            entity.ToTable("contact_messages");
            entity.HasKey(e => e.Id);
            entity.Property(e => e.Id).HasColumnName("_id").ValueGeneratedNever();
            entity.Property(e => e.Name).HasColumnName("name").IsRequired().HasMaxLength(255);
            entity.Property(e => e.Email).HasColumnName("email").IsRequired().HasMaxLength(255);
            entity.Property(e => e.Phone).HasColumnName("phone").HasMaxLength(20);
            entity.Property(e => e.Company).HasColumnName("company").HasMaxLength(255);
            entity.Property(e => e.Budget).HasColumnName("budget").HasMaxLength(100);
            entity.Property(e => e.Message).HasColumnName("message").IsRequired();
            entity.Property(e => e.ServiceInterest).HasColumnName("service_interest").HasMaxLength(255);
            entity.Property(e => e.Read).HasColumnName("read");
            entity.Property(e => e.CreatedAt).HasColumnName("created_at");
            entity.Property(e => e.UpdatedAt).HasColumnName("updated_at");
        });

        modelBuilder.Entity<Consultation>(entity =>
        {
            entity.ToTable("consultations");
            entity.HasKey(e => e.Id);
            entity.Property(e => e.Id).HasColumnName("_id").ValueGeneratedNever();
            entity.Property(e => e.Name).HasColumnName("name").IsRequired().HasMaxLength(255);
            entity.Property(e => e.Company).HasColumnName("company").HasMaxLength(255);
            entity.Property(e => e.Email).HasColumnName("email").IsRequired().HasMaxLength(255);
            entity.Property(e => e.Phone).HasColumnName("phone").HasMaxLength(20);
            entity.Property(e => e.PreferredDate).HasColumnName("preferred_date");
            ConfigureStringList(entity.Property(e => e.FocusAreas), "focus_areas");
            entity.Property(e => e.Message).HasColumnName("message").HasMaxLength(2000);
            entity.Property(e => e.CreatedAt).HasColumnName("created_at");
            entity.Property(e => e.UpdatedAt).HasColumnName("updated_at");
        });

        modelBuilder.Entity<User>(entity =>
        {
            entity.ToTable("users");
            entity.HasKey(e => e.Id);
            entity.Property(e => e.Name).HasColumnName("name").IsRequired().HasMaxLength(255);
            entity.Property(e => e.Email).HasColumnName("email").IsRequired().HasMaxLength(255);
            entity.HasIndex(e => e.Email).IsUnique();
            entity.Property(e => e.EmailVerifiedAt).HasColumnName("email_verified_at");
            entity.Property(e => e.Password).HasColumnName("password").IsRequired();
            entity.Property(e => e.RememberToken).HasColumnName("remember_token");
            entity.Property(e => e.CreatedAt).HasColumnName("created_at");
            entity.Property(e => e.UpdatedAt).HasColumnName("updated_at");
        });
    }

    private static void ConfigureStringList(
        Microsoft.EntityFrameworkCore.Metadata.Builders.PropertyBuilder<List<string>> property,
        string columnName)
    {
        property
            .HasColumnName(columnName)
            .HasColumnType("TEXT")
            .HasConversion(
                value => JsonSerializer.Serialize(value, SerializerOptions),
                value => string.IsNullOrWhiteSpace(value)
                    ? new List<string>()
                    : JsonSerializer.Deserialize<List<string>>(value, SerializerOptions) ?? new List<string>(),
                StringListComparer);
    }

    public override async Task<int> SaveChangesAsync(CancellationToken cancellationToken = default)
    {
        ApplyTimestamps();
        return await base.SaveChangesAsync(cancellationToken);
    }

    public override int SaveChanges()
    {
        ApplyTimestamps();
        return base.SaveChanges();
    }

    private void ApplyTimestamps()
    {
        var now = DateTime.UtcNow;

        foreach (var entry in ChangeTracker.Entries<ITimestamped>())
        {
            if (entry.State == EntityState.Added)
            {
                entry.Entity.CreatedAt = now;
            }

            if (entry.State is EntityState.Added or EntityState.Modified)
            {
                entry.Entity.UpdatedAt = now;
            }
        }
    }
}
