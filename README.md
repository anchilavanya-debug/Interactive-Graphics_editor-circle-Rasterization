Interactive Circle Rasterization

Live Project: https://anchilavanya-debug.github.io/project-1/

Project Overview

Interactive Circle Rasterization is a browser-based computer graphics project that demonstrates how a mathematical circle can be represented using points on a digital grid.

The application uses a fixed 20 × 20 grid containing 400 points. Users can click anywhere inside the grid to establish a circle centre, drag the mouse to set the radius and release to visualize the rasterized circle.

Main Features

- 20 × 20 grid containing 400 points.
- Interactive circle centre selection using a mouse click.
- Radius selection through mouse dragging.
- Nearest grid points highlighted in blue.
- Original circle displayed with a thick blue outline.
- Inner circle displayed with a thin red outline.
- Outer circle displayed with a thin red outline.
- Clear drawing option to remove the current circle.
- Previous drawing automatically cleared when creating a new circle.

How to Use

1. Open the live project in a web browser.
2. Locate the 20 × 20 point grid.
3. Click anywhere inside the grid to establish the circle centre.
4. Hold the mouse button and drag to determine the radius.
5. Release the mouse button to complete the drawing.
6. Observe the selected blue points and circle boundaries.
7. Click Clear Drawing to reset the application.
8. Repeat the process to create another circle.

Visual Representation

Element| Description
Gray Points| Default grid points
Blue Points| Selected nearest grid points
Thick Blue Circle| Original circle
Thin Red Circle| Inner circle
Thin Red Circle| Outer circle

The inner and outer circles are positioned one grid spacing inside and outside the original radius.

Technologies Used

- HTML5 – Application structure.
- CSS3 – Layout and visual design.
- JavaScript – Mouse interaction, point selection and circle calculations.
- HTML5 Canvas – Rendering the grid and circles.

Working Logic

The application follows these steps:

1. Generate 400 points arranged in 20 rows and 20 columns.
2. Capture the mouse position to establish the circle centre.
3. Calculate the radius using the distance between the centre and mouse position.
4. Identify nearby grid points along the circle circumference.
5. Highlight the selected points in blue.
6. Draw the original circle using a thick blue outline.
7. Draw the inner and outer circles using thin red outlines.
8. Clear the previous drawing when a new circle is started.

The circle centre is independent of the grid points, allowing circles to be created from different positions.

Circle Calculation

The radius is calculated using the distance formula:

r = sqrt((x2 - x1)^2 + (y2 - y1)^2)

Where:

- (x1, y1) represents the circle centre.
- (x2, y2) represents the mouse position.
- r represents the circle radius.

Project Structure

Interactive-Circle-Rasterization/
|
|-- index.html
|-- style.css
|-- script.js
|-- README.md

File| Description
index.html| Contains the application structure and drawing area.
style.css| Controls the appearance and responsive layout.
script.js| Handles grid generation, mouse events and circle drawing.
README.md| Contains project documentation and instructions.

Running the Project Locally

No additional software installation or external libraries are required.

1. Download or clone the repository.
2. Open the project folder.
3. Open index.html in a modern web browser.
4. Start drawing circles using the mouse.

Learning Outcomes

This project provides practical experience with:

- Two-dimensional coordinate systems.
- Grid and point generation.
- Mouse-based interaction.
- Distance and radius calculations.
- Circle visualization.
- Basic computer graphics concepts.

Conclusion

Interactive Circle Rasterization demonstrates how mathematical circles can be visualized using individual grid points through simple mouse interactions.

The project combines basic calculations and interactive drawing techniques to make circle rasterization easier to understand.
