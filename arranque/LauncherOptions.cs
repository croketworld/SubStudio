namespace CroketWorld.SubStudio;

/// <summary>What the user asked for on the command line.</summary>
/// <param name="Port">Port of this computer where the app is served.</param>
/// <param name="OpenBrowser">Whether to open the app in the browser.</param>
internal sealed record LauncherOptions(int Port, bool OpenBrowser)
{
    /// <summary>It never changes by itself: the browser keeps the saved project for this address.</summary>
    public const int DefaultPort = 47810;

    /// <summary>Reads the options, or returns nothing if they are wrong.</summary>
    public static LauncherOptions? Parse(string[] args)
    {
        var rest = args.Where(arg => arg != "--no-browser").ToArray();
        var open = rest.Length == args.Length;
        return rest switch
        {
            [] => new(DefaultPort, open),
            ["--port", var text] when int.TryParse(text, out var port) && port is >= 1024 and <= 65535 => new(port, open),
            _ => null,
        };
    }
}