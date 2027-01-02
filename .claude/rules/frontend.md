---
paths:
  - "src/**/*.razor"
  - "src/**/*.css"
description: This file describes the frontend rules for the project.
---

# Frontend Rules

## Language
Avoid using JavaScript and TypeScript. ALWAYS use C# and Razor syntax.

## Icons

Use Bootstrap Icons (https://icons.getbootstrap.com) for all SVG icons.

## Typography

Use Inter from Google Fonts (https://fonts.google.com/specimen/Inter) for all fonts and typography.

## CSS Units

Use relative units (`rem`, `em`, `%`, `vw`, `vh`) for all CSS values, except media queries.

Media queries must strictly use absolute `px` units for breakpoints.