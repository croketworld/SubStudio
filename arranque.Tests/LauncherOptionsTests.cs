using Xunit;

namespace CroketWorld.SubStudio.Tests;

public class LauncherOptionsTests
{
    [Theory]
    [InlineData(new string[0], 47810, true)]
    [InlineData(new[] { "--no-browser" }, 47810, false)]
    [InlineData(new[] { "--port", "1024" }, 1024, true)]
    [InlineData(new[] { "--no-browser", "--port", "65535" }, 65535, false)]
    [InlineData(new[] { "--port", "5000", "--no-browser" }, 5000, false)]
    public void ReadsTheOptions(string[] args, int port, bool open) =>
        Assert.Equal(new LauncherOptions(port, open), LauncherOptions.Parse(args));

    [Theory]
    [InlineData("--port")]
    [InlineData("--port", "")]
    [InlineData("--port", "80")]
    [InlineData("--port", "65536")]
    [InlineData("--port", "x")]
    [InlineData("--port", "5000", "6000")]
    [InlineData("--other")]
    public void RefusesWrongOptions(params string[] args) => Assert.Null(LauncherOptions.Parse(args));
}