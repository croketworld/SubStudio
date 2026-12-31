using Xunit;

namespace CroketWorld.SubStudio.Tests;

/// <summary>A test that opens and closes the browser. It only runs where SUBSTUDIO_REAL is 1, such as a machine of GitHub.</summary>
[AttributeUsage(AttributeTargets.Method)]
internal sealed class RealBrowserFactAttribute : FactAttribute
{
    public RealBrowserFactAttribute()
    {
        if (Environment.GetEnvironmentVariable("SUBSTUDIO_REAL") != "1")
        {
            Skip = "It opens the browser: only in a machine that is thrown away.";
        }
    }
}
