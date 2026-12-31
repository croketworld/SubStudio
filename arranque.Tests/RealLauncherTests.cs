using System.Diagnostics;
using System.Net;
using Xunit;

namespace CroketWorld.SubStudio.Tests;

/// <summary>The downloadable version, as a person uses it: it is started and the browser has to open.</summary>
public sealed class RealLauncherTests
{
    [RealBrowserFact]
    public async Task ItServesTheAppAndOpensTheBrowserAlsoTheSecondTime()
    {
        const string Address = "http://127.0.0.1:47820";
        await RealBrowser.CloseAllAsync();
        using var first = Start("--port", "47820");
        try
        {
            Assert.Contains(Address, await RealBrowser.WaitForAsync(Address), StringComparison.Ordinal);
            using var http = new HttpClient();
            Assert.Contains("<title>SubStudio", await http.GetStringAsync(new Uri(Address)), StringComparison.Ordinal);

            await RealBrowser.CloseAllAsync();
            using var second = Start("--port", "47820");
            Assert.Contains(Address, await RealBrowser.WaitForAsync(Address), StringComparison.Ordinal);
            await second.WaitForExitAsync();
            Assert.Equal(0, second.ExitCode);
            Assert.False(first.HasExited);
        }
        finally
        {
            first.Kill();
            await RealBrowser.CloseAllAsync();
        }
    }

    [RealBrowserFact]
    public async Task WithoutTheBrowserItOnlyServesTheApp()
    {
        await RealBrowser.CloseAllAsync();
        using var program = Start("--port", "47821", "--no-browser");
        try
        {
            using var http = new HttpClient();
            HttpStatusCode? answer = null;
            for (var attempt = 0; attempt < 30 && answer is null; attempt++)
            {
                await Task.Delay(500);
                try
                {
                    using var response = await http.GetAsync(new Uri("http://127.0.0.1:47821"));
                    answer = response.StatusCode;
                }
                catch (HttpRequestException)
                {
                    // It is still starting.
                }
            }

            Assert.Equal(HttpStatusCode.OK, answer);
            await Task.Delay(5000);
            Assert.DoesNotContain("47821", await RealBrowser.ListAsync(), StringComparison.Ordinal);
        }
        finally
        {
            program.Kill();
        }
    }

    private static Process Start(params string[] arguments)
    {
        var folder = Environment.GetEnvironmentVariable("SUBSTUDIO_APP") ?? throw new InvalidOperationException("SUBSTUDIO_APP has to be the folder of the downloadable version.");
        return Process.Start(new ProcessStartInfo(Path.Combine(folder, OperatingSystem.IsWindows() ? "SubStudio.exe" : "SubStudio"), arguments) { CreateNoWindow = true })!;
    }
}
