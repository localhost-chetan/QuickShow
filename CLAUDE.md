# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

Run from the repository root (`/home/localhost-chetan/projects/dotnet/QuickShow`):

- Build: `dotnet build QuickShow.slnx`
- Run the web app: `dotnet run --project src/QuickShow.Web` (launchSettings serves http://localhost:5037 and https://localhost:7284)
- Tests: none yet. There is no test project, so `dotnet test` has nothing to run. Once one exists, run a single test with `dotnet test --filter "FullyQualifiedName~<TestName>"`.
- Lint: no linter or analyzer config is set up beyond the SDK defaults.

## Architecture

- `QuickShow.slnx` is the solution (the .NET 10+ XML `.slnx` format, not `.sln`). It contains one project, `src/QuickShow.Web`, under a `/src/` solution folder. Add new projects under `src/` and register them with `dotnet sln QuickShow.slnx add <csproj>`.
- `src/QuickShow.Web` is a Blazor Web App targeting `net11.0` with Server interactivity only (`AddInteractiveServerComponents` / `AddInteractiveServerRenderMode`). Nullable and implicit usings are enabled.
- `Program.cs` is the single entry point. It wires up Razor Components, the exception handler and HSTS outside Development, the not-found re-execute path `/not-found`, static assets, and `App` as the root component.
- Routing goes through `Components/Routes.razor`, which uses the `Router` with `MainLayout` as the default layout and `Pages/NotFound` as the fallback.
- UI lives under `Components/`: `Layout/` (MainLayout, NavMenu, ReconnectModal, each with a colocated `.razor.css`, and NavMenu and ReconnectModal with a colocated `.razor.js`), and `Pages/` (Home, Counter, Weather, Error, NotFound). Counter and Weather are template placeholders.
- Static files go in `wwwroot/`. Bootstrap is vendored under `wwwroot/lib/bootstrap`, and `app.css` holds app styles.
- There is no database, API layer, or authentication yet. No README exists.
