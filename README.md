# Interactive Circle Rasterization

A browser-based computer graphics demonstration implementing the Project 1 circle-rasterization interaction.

## Features
- Fixed 20 × 20 point grid (400 points).
- Click anywhere inside the grid to set a circle centre independently of grid points.
- Drag to set the radius; release to rasterize.
- Nearest grid points to the ideal circumference are highlighted in blue.
- Thick blue original circle.
- Thin red inner and outer guide circles, offset by one grid spacing.
- Starting a new circle clears the previous drawing and selection.
- Responsive layout; no third-party libraries or build step.

## Run locally
Open `index.html` in a modern browser.

## Deploy with GitHub Pages
1. Create a GitHub repository named `Interactive-Circle-Rasterization`.
2. Upload `index.html`, `style.css`, `script.js`, and this `README.md` to the repository root.
3. Open the repository's **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select branch **main** and folder **/(root)**, then save.
6. Wait for GitHub Pages to publish. The URL will be:
   `https://YOUR-GITHUB-USERNAME.github.io/Interactive-Circle-Rasterization/`

Replace `YOUR-GITHUB-USERNAME` with your GitHub username.

## Interaction
1. Click inside the grid to choose the centre.
2. Hold and drag to set the radius.
3. Release to show the blue rasterized points and the blue/red circles.
4. Click **Clear drawing** or start another circle.

## Implementation note
The inner and outer guide radii are defined as `radius - one grid spacing` and `radius + one grid spacing`, respectively. The selected blue points are the nearest grid points sampled around the ideal circumference, supplemented by points within approximately half a cell diagonal of that circumference.
