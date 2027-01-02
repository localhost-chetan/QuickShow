using Microsoft.AspNetCore.Components.Routing;

namespace QuickShow.Web.Components.Layout;

internal static class NavLinks
{
    public static readonly (string Text, string Href, NavLinkMatch Match)[] All =
    [
        ("Home", "/", NavLinkMatch.All),
        ("Movies", "/movies", NavLinkMatch.Prefix),
        ("Theatres", "/theatres", NavLinkMatch.Prefix),
        ("Releases", "/releases", NavLinkMatch.Prefix),
    ];
}
