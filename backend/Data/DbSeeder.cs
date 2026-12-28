using Microsoft.EntityFrameworkCore;
using ViswaAgency.Api.Models;

namespace ViswaAgency.Api.Data;

public static class DbSeeder
{
    public static async Task SeedAsync(AppDbContext db, CancellationToken cancellationToken = default)
    {
        // Refresh sample catalog content when it is empty or still uses the old schema's data.
        // Submitted contact messages and consultations are never modified here.
        var needsCatalogSeed = !await db.Services.AnyAsync(cancellationToken)
            || await db.Services.CountAsync(service => service.Tagline == null, cancellationToken) > 0;

        if (!needsCatalogSeed)
        {
            return;
        }

        db.Services.RemoveRange(db.Services);
        db.Testimonials.RemoveRange(db.Testimonials);
        db.JournalEntries.RemoveRange(db.JournalEntries);

        var now = DateTime.UtcNow;

        var services = new List<Service>
        {
            new()
            {
                Id = IdGenerator.NewId(),
                Name = "Search Engine Optimization",
                Tagline = "Own the search results.",
                Description = "Technical audits, on-page optimization, content architecture, and authority building that compound your rankings and drive qualified organic traffic.",
                Points = new List<string> { "Keyword research & strategy", "Technical & on-page SEO", "Content optimization", "Analytics & reporting" },
                Price = 2500d,
                Duration = 30,
                Category = "SEO",
                Image = "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1000&q=60",
                Featured = true
            },
            new()
            {
                Id = IdGenerator.NewId(),
                Name = "Paid Media",
                Tagline = "Invest where it converts.",
                Description = "Precision campaigns across Google, Meta, LinkedIn, and programmatic channels, engineered around CAC, ROAS, and sustainable scale.",
                Points = new List<string> { "Google & Meta ads", "LinkedIn & B2B campaigns", "Retargeting funnels", "Budget & bid optimization" },
                Price = 3200d,
                Duration = 30,
                Category = "Advertising",
                Image = "https://images.unsplash.com/photo-1533750349088-cd871a92f312?auto=format&fit=crop&w=1000&q=60",
                Featured = true
            },
            new()
            {
                Id = IdGenerator.NewId(),
                Name = "Social Media Marketing",
                Tagline = "Build communities that buy.",
                Description = "Channel strategy, content calendars, and community management that turn followers into customers and customers into advocates.",
                Points = new List<string> { "Channel strategy", "Content calendars", "Community management", "Influencer partnerships" },
                Price = 1800d,
                Duration = 30,
                Category = "Social Media",
                Image = "https://images.unsplash.com/photo-1611162616305-c69b3fa7fbe0?auto=format&fit=crop&w=1000&q=60",
                Featured = false
            },
            new()
            {
                Id = IdGenerator.NewId(),
                Name = "Content Marketing",
                Tagline = "Stories that convert.",
                Description = "Editorial planning, long-form assets, and thought-leadership content that positions your brand as the answer to your market's questions.",
                Points = new List<string> { "Editorial planning", "Blogs & long-form assets", "Case studies & whitepapers", "Distribution strategy" },
                Price = 1500d,
                Duration = 30,
                Category = "Content",
                Image = "https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=1000&q=60",
                Featured = false
            },
            new()
            {
                Id = IdGenerator.NewId(),
                Name = "Email & Lifecycle Marketing",
                Tagline = "Never lose a lead again.",
                Description = "Nurture sequences, segmentation, and lifecycle campaigns that move prospects through the funnel and grow repeat revenue.",
                Points = new List<string> { "Nurture sequences", "Segmentation & automation", "Newsletters", "Retention & win-back" },
                Price = 1200d,
                Duration = 30,
                Category = "Email",
                Image = "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1000&q=60",
                Featured = false
            },
            new()
            {
                Id = IdGenerator.NewId(),
                Name = "Web Design & Conversion",
                Tagline = "Turn traffic into revenue.",
                Description = "High-converting websites, landing pages, and conversion-rate optimization grounded in user research and clean, fast builds.",
                Points = new List<string> { "Conversion-focused builds", "Landing page design", "CRO & A/B testing", "Performance optimization" },
                Price = 2800d,
                Duration = 30,
                Category = "Web",
                Image = "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?auto=format&fit=crop&w=1000&q=60",
                Featured = false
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
                Date = now
            },
            new()
            {
                Id = IdGenerator.NewId(),
                Name = "David Kim",
                Quote = "Our ROAS tripled after launching campaigns with Viswa Agency. The attention to detail is unmatched.",
                Rating = 5d,
                Image = "david.jpg",
                Service = "paid-ads",
                Date = now
            }
        };

        var journalEntries = new List<JournalEntry>
        {
            new()
            {
                Id = IdGenerator.NewId(),
                Title = "Why vanity metrics are quietly costing your business",
                Excerpt = "Follower counts and impressions feel good, but they rarely pay the bills. Here's how to refocus your reporting on metrics that actually drive growth.",
                Content = "<p>Follower counts and impressions feel good, but they rarely pay the bills. Focus reporting on qualified pipeline, acquisition cost, and lifetime value instead.</p>",
                Author = "Kasi Viswanath",
                Category = "Strategy",
                ReadTime = "6 min read",
                Project = "Growth audit for a D2C brand",
                PublishedAt = new DateTime(2026, 8, 1, 0, 0, 0, DateTimeKind.Utc),
                Image = "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=800&q=60",
                Tags = new List<string> { "strategy", "analytics" }
            },
            new()
            {
                Id = IdGenerator.NewId(),
                Title = "The disciplined approach to SEO that compounds results",
                Excerpt = "Organic growth is a compounding asset. A practical framework for technical audits, content architecture, and authority that compounds month over month.",
                Content = "<p>Organic growth is a compounding asset. Start with technical foundations, build content around real search intent, and earn authority steadily.</p>",
                Author = "Kasi Viswanath",
                Category = "SEO",
                ReadTime = "8 min read",
                Project = "Local SEO campaign for a Chennai clinic",
                PublishedAt = new DateTime(2026, 7, 1, 0, 0, 0, DateTimeKind.Utc),
                Image = "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=800&q=60",
                Tags = new List<string> { "SEO", "content" }
            },
            new()
            {
                Id = IdGenerator.NewId(),
                Title = "Paid media in 2026: CAC, ROAS, and the path to scale",
                Excerpt = "The cost of attention keeps rising. How smart budget allocation and signal-driven targeting keep acquisition costs in check.",
                Content = "<p>Rising attention costs make disciplined budget allocation essential. Optimize for contribution margin, not just platform-reported ROAS.</p>",
                Author = "Kasi Viswanath",
                Category = "Paid Media",
                ReadTime = "7 min read",
                Project = "Paid funnels for a SaaS startup",
                PublishedAt = new DateTime(2026, 6, 1, 0, 0, 0, DateTimeKind.Utc),
                Image = "https://images.unsplash.com/photo-1533750349088-cd871a92f312?auto=format&fit=crop&w=800&q=60",
                Tags = new List<string> { "paid media", "CAC", "ROAS" }
            },
            new()
            {
                Id = IdGenerator.NewId(),
                Title = "Learning what matters before deciding what serves you best",
                Excerpt = "Great marketing starts with deep listening. Why discovery conversations beat guesswork, and how we structure them for real insight.",
                Content = "<p>Discovery conversations beat guesswork. Ask about business constraints and customer behavior before proposing channels or budgets.</p>",
                Author = "Kasi Viswanath",
                Category = "Philosophy",
                ReadTime = "5 min read",
                Project = "Discovery process for a retail chain",
                PublishedAt = new DateTime(2026, 5, 1, 0, 0, 0, DateTimeKind.Utc),
                Image = "https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=800&q=60",
                Tags = new List<string> { "philosophy", "discovery" }
            },
            new()
            {
                Id = IdGenerator.NewId(),
                Title = "Email lifecycle: never lose a lead again",
                Excerpt = "Most businesses leave revenue on the table after the first contact. A lifecycle framework for nurturing, retention, and win-back.",
                Content = "<p>Most revenue is lost after the first contact. Build nurture, retention, and win-back sequences around clear lifecycle stages.</p>",
                Author = "Kasi Viswanath",
                Category = "Email",
                ReadTime = "6 min read",
                Project = "Lifecycle builds for an ecommerce brand",
                PublishedAt = new DateTime(2026, 4, 1, 0, 0, 0, DateTimeKind.Utc),
                Image = "https://images.unsplash.com/photo-1573164713988-8665fc963095?auto=format&fit=crop&w=800&q=60",
                Tags = new List<string> { "email", "lifecycle" }
            },
            new()
            {
                Id = IdGenerator.NewId(),
                Title = "Sustainable growth: marketing that lasts",
                Excerpt = "Short-term hacks create fragile businesses. What sustainable, compounding growth really looks like across the full funnel.",
                Content = "<p>Short-term hacks create fragile businesses. Sustainable growth comes from aligned channels, honest reporting, and repeatable systems.</p>",
                Author = "Kasi Viswanath",
                Category = "Growth",
                ReadTime = "9 min read",
                Project = "Growth roadmap for a local services firm",
                PublishedAt = new DateTime(2026, 3, 1, 0, 0, 0, DateTimeKind.Utc),
                Image = "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=800&q=60",
                Tags = new List<string> { "growth", "strategy" }
            }
        };

        db.Services.AddRange(services);
        db.Testimonials.AddRange(testimonials);
        db.JournalEntries.AddRange(journalEntries);

        await db.SaveChangesAsync(cancellationToken);
    }
}
