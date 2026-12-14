# Interactive Circle Rasterization

**Live Project:** [Open Interactive Circle Rasterization](https://anchilavanya-debug.github.io//Interactive-Graphics_editor-circle-Rasterization/)

A browser-based computer graphics project for exploring how a circle is represented on a fixed point grid. Set a centre with a click, choose a radius by dragging, and view the circle together with the nearby selected grid points.

---

## Project Overview

The application displays a **20 × 20 grid containing 400 points**. The user can click anywhere within the drawing area to set the circle centre. The centre is independent of the grid points, so it does not need to snap to a particular point.

Dragging the mouse sets the radius. When the mouse button is released, the application highlights grid points near the circle circumference and displays three circle outlines.

## Live Application

| Item | Details |
|---|---|
| Project | Interactive Circle Rasterization |
| Application | Browser-based interactive visualization |
| Grid | 20 rows × 20 columns (400 points) |
| Live URL | [https://anchilavanya-debug.github.io/project-1/](https://anchilavanya-debug.github.io/project-1/) |

---

## Features

| Feature | What it does |
|---|---|
| Fixed point grid | Creates 400 points in a 20 × 20 arrangement. |
| Free-position centre | Sets the circle centre at the mouse-click position. |
| Mouse-controlled radius | Uses dragging to determine the circle radius. |
| Nearest-point highlighting | Highlights nearby grid points along the circumference in blue. |
| Original circle | Draws the selected circle with a thick blue outline. |
| Inner guide circle | Draws a thin red circle inside the original circle. |
| Outer guide circle | Draws a thin red circle outside the original circle. |
| Clear and redraw | Clears the previous result when the user starts another circle or selects Clear Drawing. |

## Colour Guide

| Display | Meaning |
|---|---|
| Gray points | Unselected grid points |
| Blue points | Selected grid points near the circumference |
| Thick blue outline | Original circle |
| Thin red outline | Inner and outer guide circles |

The inner and outer guide circles are offset from the original radius by one grid spacing.

---

## How to Use the Application

1. Open the [live project](https://anchilavanya-debug.github.io/project-1/) in a browser.
2. Find the 20 × 20 point grid.
3. Click inside the grid to set the circle centre.
4. Keep the mouse button pressed and drag to set the radius.
5. Release the mouse button to finish drawing.
6. View the thick blue original circle, thin red guide circles and blue selected points.
7. Select **Clear Drawing** to reset the grid.
8. Start another circle. The previous drawing is cleared automatically.

## How the Drawing Works

The application uses the mouse position as the circle centre and calculates the radius from the distance between the centre and the current pointer position.

The distance is calculated using:

```text
radius = sqrt((x2 - x1)^2 + (y2 - y1)^2)
```

Where:

- `(x1, y1)` is the circle centre.
- `(x2, y2)` is the mouse position.
- `radius` is the distance between those positions.

After the radius is determined, the application samples positions around the ideal circumference and selects nearby grid points. Those points are shown in blue. The original circle is drawn in thick blue, while the inner and outer guide circles are drawn in thin red.

---

## Technologies

| Technology | Purpose |
|---|---|
| HTML5 | Defines the page structure and drawing area. |
| CSS3 | Styles the interface and supports responsive display. |
| JavaScript | Handles pointer input, grid-point selection and circle calculations. |
| HTML5 Canvas | Renders the grid points and circle outlines. |
| GitHub Pages | Hosts the static web application. |

## Project Files

```text
project-1/
├── index.html
├── style.css
├── script.js
└── README.md
```

| File | Responsibility |
|---|---|
| `index.html` | Page structure, instructions and canvas element. |
| `style.css` | Page layout, colours, spacing and responsive styling. |
| `script.js` | Grid creation, mouse interaction, radius calculation and drawing logic. |
| `README.md` | Project overview, features and usage instructions. |

## Run the Project Locally

This project uses browser-native HTML, CSS and JavaScript and does not require a package installation.

1. Download or clone the repository.
2. Open the project folder.
3. Open `index.html` in a modern web browser.
4. Click and drag on the grid to draw a circle.

## Learning Outcomes

Working on this project provides practice with:

- Two-dimensional coordinates and point grids.
- Mouse and pointer-event handling.
- Distance and radius calculations.
- Selecting grid points near a geometric boundary.
- Drawing shapes with the HTML Canvas API.
- Publishing a static web application with GitHub Pages.

## Project Summary

Interactive Circle Rasterization turns circle drawing into a small, hands-on computer graphics exercise. It combines a fixed point grid, mouse-based circle creation and colour-coded visualization to make the relationship between a geometric circle and its grid representation easier to explore.

---

**Project Type:** Computer Graphics  
**Interface:** Web Application  
**Deployment:** GitHub Pages
