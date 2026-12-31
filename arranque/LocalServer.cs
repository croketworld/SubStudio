using System.Net;

namespace CroketWorld.SubStudio;

/// <summary>Serves the built app to this computer only.</summary>
internal static class LocalServer
{
    /// <summary>Address that tells a second launch that SubStudio is already running.</summary>
    public const string IdentityPath = "/substudio-local";

    /// <summary>Creates the server. It listens only on 127.0.0.1.</summary>
    public static WebApplication Create(string webFolder, int port)
    {
        var builder = WebApplication.CreateSlimBuilder(new WebApplicationOptions { ContentRootPath = AppContext.BaseDirectory, WebRootPath = webFolder });
        builder.Logging.ClearProviders();
        builder.WebHost.ConfigureKestrel(server => server.Listen(IPAddress.Loopback, port));

        var app = builder.Build();
        var address = $"127.0.0.1:{port}";
        app.Use((context, next) => context.Request.Host.Value == address ? next(context) : Refuse(context));
        app.UseDefaultFiles();
        app.UseStaticFiles();
        app.MapGet(IdentityPath, () => "SubStudio");
        return app;
    }

    // Another website could point its own name at this computer; only the real address is answered.
    private static Task Refuse(HttpContext context)
    {
        context.Response.StatusCode = StatusCodes.Status400BadRequest;
        return Task.CompletedTask;
    }
}