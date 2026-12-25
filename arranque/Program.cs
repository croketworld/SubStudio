using System.Diagnostics;
using System.Globalization;
using CroketWorld.SubStudio;

var spanish = CultureInfo.CurrentUICulture.TwoLetterISOLanguageName == "es";
string T(string es, string en) => spanish ? es : en;

if (LauncherOptions.Parse(args) is not { } options)
{
    Console.Error.WriteLine(T("Uso: SubStudio [--port 1024-65535] [--no-browser]", "Usage: SubStudio [--port 1024-65535] [--no-browser]"));
    return 2;
}

var address = $"http://127.0.0.1:{options.Port}";
await using var app = LocalServer.Create(Path.Combine(AppContext.BaseDirectory, "web"), options.Port);
try
{
    await app.StartAsync();
}
catch (IOException)
{
    return await UseTheOneRunningAsync();
}

Console.WriteLine(T($"SubStudio está en {address}\nPara cerrarlo, pulsa Ctrl+C o cierra esta ventana.", $"SubStudio is at {address}\nTo close it, press Ctrl+C or close this window."));
Open();
await app.WaitForShutdownAsync();
return 0;

async Task<int> UseTheOneRunningAsync()
{
    if (await IsSubStudioAsync())
    {
        Open();
        return 0;
    }

    Console.Error.WriteLine(T($"Otro programa usa el puerto {options.Port}. Elige otro con --port.", $"Another program is using port {options.Port}. Choose another one with --port."));
    return 1;
}

async Task<bool> IsSubStudioAsync()
{
    using var http = new HttpClient { Timeout = TimeSpan.FromSeconds(3) };
    try
    {
        return await http.GetStringAsync(new Uri(address + LocalServer.IdentityPath)) == "SubStudio";
    }
    catch (Exception e) when (e is HttpRequestException or TaskCanceledException)
    {
        return false;
    }
}

void Open()
{
    if (!options.OpenBrowser)
    {
        return;
    }

    try
    {
        using var _ = Process.Start(new ProcessStartInfo(address) { UseShellExecute = true });
    }
    catch (System.ComponentModel.Win32Exception)
    {
        Console.WriteLine(T($"Abre {address} en tu navegador.", $"Open {address} in your browser."));
    }
}