using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace ViswaAgency.Api.Migrations;

/// <inheritdoc />
public partial class _20261228070357_AlignFrontendContract : Migration
{
    /// <inheritdoc />
    protected override void Up(MigrationBuilder migrationBuilder)
    {
        migrationBuilder.AddColumn<string>(
            name: "points",
            table: "services",
            type: "TEXT",
            nullable: false,
            defaultValue: "");

        migrationBuilder.AddColumn<string>(
            name: "tagline",
            table: "services",
            type: "TEXT",
            maxLength: 255,
            nullable: true);

        migrationBuilder.AddColumn<string>(
            name: "category",
            table: "journal_entries",
            type: "TEXT",
            maxLength: 100,
            nullable: true);

        migrationBuilder.AddColumn<string>(
            name: "project",
            table: "journal_entries",
            type: "TEXT",
            maxLength: 255,
            nullable: true);

        migrationBuilder.AddColumn<string>(
            name: "read_time",
            table: "journal_entries",
            type: "TEXT",
            maxLength: 50,
            nullable: true);

        migrationBuilder.AddColumn<string>(
            name: "budget",
            table: "contact_messages",
            type: "TEXT",
            maxLength: 100,
            nullable: true);

        migrationBuilder.AddColumn<string>(
            name: "company",
            table: "contact_messages",
            type: "TEXT",
            maxLength: 255,
            nullable: true);

        migrationBuilder.AddColumn<string>(
            name: "company",
            table: "consultations",
            type: "TEXT",
            maxLength: 255,
            nullable: true);

        migrationBuilder.AddColumn<string>(
            name: "focus_areas",
            table: "consultations",
            type: "TEXT",
            nullable: false,
            defaultValue: "");

        migrationBuilder.AddColumn<string>(
            name: "message",
            table: "consultations",
            type: "TEXT",
            maxLength: 2000,
            nullable: true);
    }

    /// <inheritdoc />
    protected override void Down(MigrationBuilder migrationBuilder)
    {
        migrationBuilder.DropColumn(
            name: "points",
            table: "services");

        migrationBuilder.DropColumn(
            name: "tagline",
            table: "services");

        migrationBuilder.DropColumn(
            name: "category",
            table: "journal_entries");

        migrationBuilder.DropColumn(
            name: "project",
            table: "journal_entries");

        migrationBuilder.DropColumn(
            name: "read_time",
            table: "journal_entries");

        migrationBuilder.DropColumn(
            name: "budget",
            table: "contact_messages");

        migrationBuilder.DropColumn(
            name: "company",
            table: "contact_messages");

        migrationBuilder.DropColumn(
            name: "company",
            table: "consultations");

        migrationBuilder.DropColumn(
            name: "focus_areas",
            table: "consultations");

        migrationBuilder.DropColumn(
            name: "message",
            table: "consultations");
    }
}
