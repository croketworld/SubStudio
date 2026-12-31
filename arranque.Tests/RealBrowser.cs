using System.Diagnostics;

namespace CroketWorld.SubStudio.Tests;

/// <summary>Sees whether a page reaches the real browser. Only in a machine that is thrown away, because it closes the browsers.</summary>
internal static class RealBrowser
{
    private const string Windows = "Get-CimInstance Win32_Process | Where-Object Name -in 'msedge.exe','chrome.exe','firefox.exe','iexplore.exe' | ForEach-Object ";
    private const string Linux = "^[^ ]*(chrome|chromium|msedge|firefox|epiphany)[^ ]*( |$)";

    /// <summary>Waits until a browser has the address, and gives the command lines of all of them.</summary>
    public static async Task<string> WaitForAsync(string address)
    {
        var commands = string.Empty;
        for (var clock = Stopwatch.StartNew(); clock.Elapsed.TotalSeconds < 60; await Task.Delay(1000))
        {
            commands = await ListAsync();
            if (commands.Contains(address, StringComparison.Ordinal))
            {
                break;
            }
        }

        return commands;
    }

    /// <summary>Gives the command lines of the open browsers.</summary>
    public static Task<string> ListAsync() => OperatingSystem.IsWindows()
        ? AskAsync("powershell.exe", "-NoProfile", "-Command", Windows + "{ $_.CommandLine }")
        : AskAsync("sh", "-c", $"ps -eo args | grep -E '{Linux}'");

    public static Task CloseAllAsync()
    {
        if (Environment.GetEnvironmentVariable("SUBSTUDIO_REAL") != "1")
        {
            throw new InvalidOperationException("It closes the browsers: only in a machine that is thrown away.");
        }

        return OperatingSystem.IsWindows()
            ? AskAsync("powershell.exe", "-NoProfile", "-Command", Windows + "{ Stop-Process -Id $_.ProcessId -Force -ErrorAction SilentlyContinue }")
            : AskAsync("sh", "-c", $"ps -eo pid,args | sed 's/^ *//' | grep -E '{Linux.Replace("^", "^[0-9]+ ", StringComparison.Ordinal)}' | cut -d' ' -f1 | xargs -r kill -9");
    }

    private static async Task<string> AskAsync(string program, params string[] arguments)
    {
        using var process = Process.Start(new ProcessStartInfo(program, arguments) { CreateNoWindow = true, RedirectStandardOutput = true })!;
        var text = await process.StandardOutput.ReadToEndAsync();
        await process.WaitForExitAsync();
        return text;
    }
}
