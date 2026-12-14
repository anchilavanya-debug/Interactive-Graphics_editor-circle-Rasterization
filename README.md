#Interactive Circle Rasterization

A simple, interactive computer graphics project that demonstrates how a mathematical circle can be represented using points on a digital grid.

The application allows users to draw circles using a mouse and observe how nearby grid points are selected to represent the circle's boundary.

Project Overview

This project uses a fixed 20 × 20 grid containing 400 points.

The user can select a circle centre by clicking anywhere inside the grid and determine its radius by dragging the mouse. Once the mouse is released, the application highlights the nearest grid points along the circle's circumference.

The visualization uses different colours to make the drawing process easy to understand.

Main Features

- 20 × 20 Grid: Displays 400 individual points as the drawing area.
- Interactive Centre Selection: Allows the user to choose the circle centre using a mouse click.
- Radius Selection: Determines the circle radius through mouse dragging.
- Blue Point Selection: Highlights nearby grid points along the circle boundary.
- Original Circle: Displays the main circle with a thick blue outline.
- Inner Circle: Displays a thin red circle inside the original circle.
- Outer Circle: Displays a thin red circle outside the original circle.
- Clear Drawing: Removes the previous circle and selected points.
- New Circle: Automatically replaces the previous drawing when a new circle is started.

How to Use

1. Open the live application in a web browser.
2. Locate the 20 × 20 point grid.
3. Click anywhere inside the grid to establish the circle centre.
4. Hold the mouse button and drag to determine the radius.
5. Release the mouse button to complete the drawing.
6. Observe the blue selected points and the three circle outlines.
7. Click Clear Drawing to reset the application.
8. Repeat the process to create another circle.

Visual Representation

The application uses the following colour representation:

Colour| Purpose
Gray| Default grid points
Blue| Selected nearest grid points
Thick Blue| Original circle
Thin Red| Inner and outer circles

The inner and outer circles are positioned one grid spacing inside and outside the original radius, respectively.

Technologies Used

- HTML5 – Application structure.
- CSS3 – Layout and visual design.
- JavaScript – Mouse interaction, point selection and circle calculations.
- HTML5 Canvas – Drawing the grid and circles.

Working Logic

The application follows a simple sequence:

1. Generate 400 points arranged in 20 rows and 20 columns.
2. Capture the mouse position to establish the circle centre.
3. Calculate the radius using the distance between the centre and the dragged mouse position.
4. Identify nearby grid points along the circumference.
5. Highlight the selected points in blue.
6. Draw the original circle in thick blue.
7. Draw the inner and outer guide circles in thin red.
8. Reset the previous drawing when a new circle is started.

The centre is independent of the grid points, allowing the user to create circles from different positions.

Project Structure

Interactive-Circle-Rasterization/
│
├── index.html
├── style.css
├── script.js
└── README.md

File| Description
index.html| Contains the application structure and drawing area.
style.css| Controls the appearance and responsive layout.
script.js| Handles grid generation, mouse events and circle drawing.
README.md| Contains project information and instructions.

Live Project

Project Link:
https://anchilavanya-debug.github.io/project-1/

Running the Project Locally

No additional software installation or external libraries are required.

1. Download or clone the repository.
2. Open the project folder.
3. Open "index.html" in a modern web browser.
4. Start drawing circles using the mouse.

Learning Outcome

This project provides practical experience with:

- Two-dimensional coordinate systems.
- Grid and point generation.
- Mouse-based interaction.
- Distance and radius calculations.
- Circle visualization.
- Basic computer graphics concepts.

Conclusion

Interactive Circle Rasterization demonstrates how a circle can be visualized on a fixed point grid through simple mouse interactions.

The project focuses on making circle drawing and grid-point selection easy to understand through a clear visual representation.
