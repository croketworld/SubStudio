using System.Net;
using System.Net.Sockets;
using Microsoft.AspNetCore.Builder;
using Xunit;

namespace CroketWorld.SubStudio.Tests;

public sealed class LocalServerTests : IAsyncLifetime
{
    private readonly DirectoryInfo _folder = Directory.CreateTempSubdirectory("substudio-");
    private readonly HttpClient _http = new();
    private readonly int _port = FreePort();
    private WebApplication? _app;

    public async Task InitializeAsync()
    {
        var web = _folder.CreateSubdirectory("web");
        await File.WriteAllTextAsync(Path.Combine(web.FullName, "index.html"), "<p>app</p>");
        await File.WriteAllTextAsync(Path.Combine(web.FullName, "app.js"), "1");
        await File.WriteAllTextAsync(Path.Combine(_folder.FullName, "private.txt"), "private");
        _app = LocalServer.Create(web.FullName, _port);
        await _app.StartAsync();
    }

    [Fact]
    public void ListensOnlyOnThisComputer() => Assert.Equal([$"http://127.0.0.1:{_port}"], _app!.Urls);

    [Theory]
    [InlineData("/", "text/html")]
    [InlineData("/app.js", "text/javascript")]
    public async Task ServesTheApp(string path, string type)
    {
        var response = await _http.GetAsync(Address(path));
        Assert.Equal(HttpStatusCode.OK, response.StatusCode);
        Assert.Equal(type, response.Content.Headers.ContentType?.MediaType);
    }

    [Fact]
    public async Task SaysWhoItIs() => Assert.Equal("SubStudio", await _http.GetStringAsync(Address(LocalServer.IdentityPath)));

    [Theory]
    [InlineData("/nothing.txt")]
    [InlineData("/%2e%2e/private.txt")]
    [InlineData("/..%2fprivate.txt")]
    [InlineData("/..%5cprivate.txt")]
    public async Task GivesNothingFromOutside(string path) =>
        Assert.False((await _http.GetAsync(Address(path))).IsSuccessStatusCode);

    [Theory]
    [InlineData("example.com")]
    [InlineData("localhost")]
    public async Task RefusesOtherNames(string host)
    {
        using var request = new HttpRequestMessage(HttpMethod.Get, Address("/"));
        request.Headers.Host = $"{host}:{_port}";
        Assert.Equal(HttpStatusCode.BadRequest, (await _http.SendAsync(request)).StatusCode);
    }

    [Fact]
    public async Task ABusyPortIsAnInputOutputError()
    {
        await using var second = LocalServer.Create(_folder.FullName, _port);
        await Assert.ThrowsAsync<IOException>(() => second.StartAsync());
    }

    public async Task DisposeAsync()
    {
        await _app!.DisposeAsync();
        _http.Dispose();
        _folder.Delete(recursive: true);
    }

    private Uri Address(string path) => new($"http://127.0.0.1:{_port}{path}", new UriCreationOptions { DangerousDisablePathAndQueryCanonicalization = true });

    private static int FreePort()
    {
        using var listener = new TcpListener(IPAddress.Loopback, 0);
        listener.Start();
        return ((IPEndPoint)listener.LocalEndpoint).Port;
    }
}