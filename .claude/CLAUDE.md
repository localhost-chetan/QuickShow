# QuickShow

## Name

QuickShow

## Description

Movie ticket booking web app built with ASP.NET Core, Blazor and C#, designed for Microsoft Azure.

## Tech Stack

Blazor.NET, .NET 11.0.100, vanilla CSS, Azure services, PostgreSQL, Podman

## Architecture

### Testing

No testing code for now. A `test/` directory will be created later if testing is required.

### Source Code

Main application source code is inside `src/`.

### API Style

Use controller-based APIs, not minimal APIs.

### Icons

Use Bootstrap Icons (https://icons.getbootstrap.com) for all SVG icons.

### Typography

Use Inter from Google Fonts (https://fonts.google.com/specimen/Inter) for all fonts and typography.

### CSS Units

Always use relative units (`rem`, `em`, `%`, `vw`, `vh`) instead of `px`. `1rem` = `10px` (set in `src/QuickShow.Web/wwwroot/app.css`). Media queries ignore that setting, so there `1em` = `16px`.

## Run

`dotnet watch --project src/QuickShow.Web`
