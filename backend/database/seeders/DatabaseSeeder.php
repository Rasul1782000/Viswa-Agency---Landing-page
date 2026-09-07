<?php

namespace Database\Seeders;

use App\Models\Service;
use App\Models\Testimonial;
use App\Models\JournalEntry;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    use WithoutModelEvents;

    public function run(): void
    {
        // Services
        Service::insert([
            [
                'name' => 'SEO & Content Strategy',
                'description' => 'Data-driven search engine optimization and content marketing that ranks your brand at the top of search results.',
                'price' => 2500.00,
                'duration' => 30,
                'category' => 'SEO',
                'image' => 'seo-strategy.jpg',
                'featured' => true,
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'name' => 'Paid Advertising',
                'description' => 'Targeted Google Ads and Meta Ads campaigns that convert clicks into customers.',
                'price' => 3200.00,
                'duration' => 30,
                'category' => 'Advertising',
                'image' => 'paid-ads.jpg',
                'featured' => true,
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'name' => 'Social Media Marketing',
                'description' => 'Strategic social media management and creator partnerships that build genuine audience connections.',
                'price' => 1800.00,
                'duration' => 30,
                'category' => 'Social Media',
                'image' => 'social-media.jpg',
                'featured' => false,
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'name' => 'Email Marketing Automation',
                'description' => 'Automated email sequences and newsletters that nurture leads and drive repeat engagement.',
                'price' => 1200.00,
                'duration' => 30,
                'category' => 'Email',
                'image' => 'email-marketing.jpg',
                'featured' => false,
                'created_at' => now(),
                'updated_at' => now(),
            ],
        ]);

        // Testimonials
        Testimonial::insert([
            [
                'name' => 'Sarah Martinez',
                'quote' => 'Viswa Agency doubled our organic traffic in just 3 months. Their SEO strategy is pure magic.',
                'rating' => 5,
                'image' => 'sarah.jpg',
                'service' => 'seo',
                'date' => now(),
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'name' => 'David Kim',
                'quote' => 'Our ROAS tripled after launching campaigns with Viswa Agency. The attention to detail is unmatched.',
                'rating' => 5,
                'image' => 'david.jpg',
                'service' => 'paid-ads',
                'date' => now(),
                'created_at' => now(),
                'updated_at' => now(),
            ],
        ]);

        // Journal entries
        JournalEntry::insert([
            [
                'title' => 'The Future of Search: Adapting to AI-Powered Results',
                'excerpt' => 'As search engines evolve with AI, here\'s how to future-proof your SEO strategy.',
                'content' => '<p>Google\'s algorithm is becoming increasingly sophisticated with AI-powered results. Traditional SEO tactics alone are no longer enough to guarantee visibility.</p><p>This guide walks through the key shifts in search behavior and how to adapt your content strategy to stay ahead of the curve.</p>',
                'author' => 'Rasul Viswanathan',
                'published_at' => now(),
                'image' => 'ai-seo.jpg',
                'tags' => ['SEO', 'AI', 'strategy'],
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'title' => 'Beyond the Click: Measuring True Marketing ROI',
                'excerpt' => 'Learn how to track the metrics that actually matter for your business growth.',
                'content' => '<p>ROAS and CTR are just the beginning. True marketing ROI requires a holistic view of customer lifetime value, attribution modelling, and downstream conversion impact.</p><p>This deep-dive into meaningful metrics helps you make data-driven decisions that drive real business outcomes.</p>',
                'author' => 'Rasul Viswanathan',
                'published_at' => now()->subDays(14),
                'image' => 'marketing-roi.jpg',
                'tags' => ['analytics', 'ROI', 'strategy'],
                'created_at' => now(),
                'updated_at' => now(),
            ],
        ]);
    }
}
