using System.Security.Cryptography;

namespace ViswaAgency.Api.Data;

public static class IdGenerator
{
    public static string NewId()
    {
        var bytes = new byte[12];

        using var rng = RandomNumberGenerator.Create();
        rng.GetBytes(bytes);

        return Convert.ToHexString(bytes).ToLowerInvariant();
    }
}