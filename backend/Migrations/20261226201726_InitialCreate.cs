using System;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace ViswaAgency.Api.Migrations;

/// <inheritdoc />
public partial class _20261226201726_InitialCreate : Migration
{
    /// <inheritdoc />
    protected override void Up(MigrationBuilder migrationBuilder)
    {
        migrationBuilder.CreateTable(
            name: "consultations",
            columns: table => new
            {
                _id = table.Column<string>(type: "TEXT", nullable: false),
                name = table.Column<string>(type: "TEXT", maxLength: 255, nullable: false),
                email = table.Column<string>(type: "TEXT", maxLength: 255, nullable: false),
                phone = table.Column<string>(type: "TEXT", maxLength: 20, nullable: true),
                preferred_date = table.Column<DateTime>(type: "TEXT", nullable: true),
                created_at = table.Column<DateTime>(type: "TEXT", nullable: false),
                updated_at = table.Column<DateTime>(type: "TEXT", nullable: false)
            },
            constraints: table =>
            {
                table.PrimaryKey("PK_consultations", x => x._id);
            });

        migrationBuilder.CreateTable(
            name: "contact_messages",
            columns: table => new
            {
                _id = table.Column<string>(type: "TEXT", nullable: false),
                name = table.Column<string>(type: "TEXT", maxLength: 255, nullable: false),
                email = table.Column<string>(type: "TEXT", maxLength: 255, nullable: false),
                phone = table.Column<string>(type: "TEXT", maxLength: 20, nullable: true),
                message = table.Column<string>(type: "TEXT", nullable: false),
                service_interest = table.Column<string>(type: "TEXT", maxLength: 255, nullable: true),
                read = table.Column<bool>(type: "INTEGER", nullable: false),
                created_at = table.Column<DateTime>(type: "TEXT", nullable: false),
                updated_at = table.Column<DateTime>(type: "TEXT", nullable: false)
            },
            constraints: table =>
            {
                table.PrimaryKey("PK_contact_messages", x => x._id);
            });

        migrationBuilder.CreateTable(
            name: "journal_entries",
            columns: table => new
            {
                _id = table.Column<string>(type: "TEXT", nullable: false),
                title = table.Column<string>(type: "TEXT", nullable: false),
                excerpt = table.Column<string>(type: "TEXT", nullable: false),
                content = table.Column<string>(type: "TEXT", nullable: false),
                author = table.Column<string>(type: "TEXT", nullable: false),
                published_at = table.Column<DateTime>(type: "TEXT", nullable: false),
                image = table.Column<string>(type: "TEXT", nullable: true),
                tags = table.Column<string>(type: "TEXT", nullable: false),
                created_at = table.Column<DateTime>(type: "TEXT", nullable: false),
                updated_at = table.Column<DateTime>(type: "TEXT", nullable: false)
            },
            constraints: table =>
            {
                table.PrimaryKey("PK_journal_entries", x => x._id);
            });

        migrationBuilder.CreateTable(
            name: "services",
            columns: table => new
            {
                _id = table.Column<string>(type: "TEXT", nullable: false),
                name = table.Column<string>(type: "TEXT", maxLength: 255, nullable: false),
                description = table.Column<string>(type: "TEXT", nullable: false),
                price = table.Column<double>(type: "REAL", nullable: false),
                duration = table.Column<int>(type: "INTEGER", nullable: false),
                category = table.Column<string>(type: "TEXT", maxLength: 255, nullable: false),
                image = table.Column<string>(type: "TEXT", nullable: true),
                featured = table.Column<bool>(type: "INTEGER", nullable: false),
                created_at = table.Column<DateTime>(type: "TEXT", nullable: false),
                updated_at = table.Column<DateTime>(type: "TEXT", nullable: false)
            },
            constraints: table =>
            {
                table.PrimaryKey("PK_services", x => x._id);
            });

        migrationBuilder.CreateTable(
            name: "testimonials",
            columns: table => new
            {
                _id = table.Column<string>(type: "TEXT", nullable: false),
                name = table.Column<string>(type: "TEXT", maxLength: 255, nullable: false),
                quote = table.Column<string>(type: "TEXT", nullable: false),
                rating = table.Column<double>(type: "REAL", nullable: false),
                image = table.Column<string>(type: "TEXT", nullable: true),
                service = table.Column<string>(type: "TEXT", nullable: true),
                date = table.Column<DateTime>(type: "TEXT", nullable: false),
                created_at = table.Column<DateTime>(type: "TEXT", nullable: false),
                updated_at = table.Column<DateTime>(type: "TEXT", nullable: false)
            },
            constraints: table =>
            {
                table.PrimaryKey("PK_testimonials", x => x._id);
            });

        migrationBuilder.CreateTable(
            name: "users",
            columns: table => new
            {
                Id = table.Column<int>(type: "INTEGER", nullable: false)
                    .Annotation("Sqlite:Autoincrement", true),
                name = table.Column<string>(type: "TEXT", maxLength: 255, nullable: false),
                email = table.Column<string>(type: "TEXT", maxLength: 255, nullable: false),
                email_verified_at = table.Column<DateTime>(type: "TEXT", nullable: true),
                password = table.Column<string>(type: "TEXT", nullable: false),
                remember_token = table.Column<string>(type: "TEXT", nullable: true),
                created_at = table.Column<DateTime>(type: "TEXT", nullable: false),
                updated_at = table.Column<DateTime>(type: "TEXT", nullable: false)
            },
            constraints: table =>
            {
                table.PrimaryKey("PK_users", x => x.Id);
            });

        migrationBuilder.CreateIndex(
            name: "IX_users_email",
            table: "users",
            column: "email",
            unique: true);
    }

    /// <inheritdoc />
    protected override void Down(MigrationBuilder migrationBuilder)
    {
        migrationBuilder.DropTable(
            name: "consultations");

        migrationBuilder.DropTable(
            name: "contact_messages");

        migrationBuilder.DropTable(
            name: "journal_entries");

        migrationBuilder.DropTable(
            name: "services");

        migrationBuilder.DropTable(
            name: "testimonials");

        migrationBuilder.DropTable(
            name: "users");
    }
}
