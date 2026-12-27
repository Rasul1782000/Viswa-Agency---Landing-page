using ViswaAgency.Api.Models;

namespace ViswaAgency.Api.Data;

public static class DbSeeder
{
    public static async Task SeedAsync(AppDbContext db, CancellationToken cancellationToken = default)
    {
        if (db.Services.Any())
        {
            return;
        }

        var now = DateTime.UtcNow;

        var services = new List<Service>
        {
            new()
            {
                Id = IdGenerator.NewId(),
                Name = "SEO & Content Strategy",
                Description = "Data-driven search engine optimization and content marketing that ranks your brand at the top of search results.",
                Price = 2500d,
                Duration = 30,
                Category = "SEO",
                Image = "seo-strategy.jpg",
                Featured = true,
                CreatedAt = now,
                UpdatedAt = now
            },
            new()
            {
                Id = IdGenerator.NewId(),
                Name = "Paid Advertising",
                Description = "Targeted Google Ads and Meta Ads campaigns that convert clicks into customers.",
                Price = 3200d,
                Duration = 30,
                Category = "Advertising",
                Image = "paid-ads.jpg",
                Featured = true,
                CreatedAt = now,
                UpdatedAt = now
            },
            new()
            {
                Id = IdGenerator.NewId(),
                Name = "Social Media Marketing",
                Description = "Strategic social media management and creator partnerships that build genuine audience connections.",
                Price = 1800d,
                Duration = 30,
                Category = "Social Media",
                Image = "social-media.jpg",
                Featured = false,
                CreatedAt = now,
                UpdatedAt = now
            },
            new()
            {
                Id = IdGenerator.NewId(),
                Name = "Email Marketing Automation",
                Description = "Automated email sequences and newsletters that nurture leads and drive repeat engagement.",
                Price = 1200d,
                Duration = 30,
                Category = "Email",
                Image = "email-marketing.jpg",
                Featured = false,
                CreatedAt = now,
                UpdatedAt = now
            }
        };

        var testimonials = new List<Testimonial>
        {
            new()
            {
                Id = IdGenerator.NewId(),
                Name = "Sarah Martinez",
                Quote = "Viswa Agency doubled our organic traffic in just 3 months. Their SEO strategy is pure magic.",
                Rating = 5d,
                Image = "sarah.jpg",
                Service = "seo",
                Date = now,
                CreatedAt = now,
                UpdatedAt = now
            },
            new()
            {
                Id = IdGenerator.NewId(),
                Name = "David Kim",
                Quote = "Our ROAS tripled after launching campaigns with Viswa Agency. The attention to detail is unmatched.",
                Rating = 5d,
                Image = "david.jpg",
                Service = "paid-ads",
                Date = now,
                CreatedAt = now,
                UpdatedAt = now
            }
        };

        var journalEntries = new List<JournalEntry>
        {
            new()
            {
                Id = IdGenerator.NewId(),
                Title = "The Future of Search: Adapting to AI-Powered Results",
                Excerpt = "As search engines evolve with AI, here's how to future-proof your SEO strategy.",
                Content = "<p>Google's algorithm is becoming increasingly sophisticated with AI-powered results. Traditional SEO tactics alone are no longer enough to guarantee visibility.</p><p>This guide walks through the key shifts in search behavior and how to adapt your content strategy to stay ahead of the curve.</p>",
                Author = "Rasul Viswanathan",
                PublishedAt = now,
                Image = "ai-seo.jpg",
                Tags = new List<string> { "SEO", "AI", "strategy" },
                CreatedAt = now,
                UpdatedAt = now
            },
            new()
            {
                Id = IdGenerator.NewId(),
                Title = "Beyond the Click: Measuring True Marketing ROI",
                Excerpt = "Learn how to track the metrics that actually matter for your business growth.",
                Content = "<p>ROAS and CTR are just the beginning. True marketing ROI requires a holistic view of customer lifetime value, attribution modelling, and downstream conversion impact.</p><p>This deep-dive into meaningful metrics helps you make data-driven decisions that drive real business outcomes.</p>",
                Author = "Rasul Viswanathan",
                PublishedAt = now.AddDays(-14),
                Image = "marketing-roi.jpg",
                Tags = new List<string> { "analytics", "ROI", "strategy" },
                CreatedAt = now,
                UpdatedAt = now
            }
        };

        db.Services.AddRange(services);
        db.Testimonials.AddRange(testimonials);
        db.JournalEntries.AddRange(journalEntries);

        await db.SaveChangesAsync(cancellationToken);
    }
}