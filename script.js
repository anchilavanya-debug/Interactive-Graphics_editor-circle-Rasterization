(() => {
  const canvas = document.getElementById("drawing");
  const ctx = canvas.getContext("2d");
  const status = document.getElementById("status");
  const clearBtn = document.getElementById("clearBtn");

  const N = 20;                  // exactly 20 x 20 = 400 grid points
  const points = [];
  let drawing = false;
  let center = null;
  let radius = 0;
  let resultVisible = false;
  let pointer = null;

  function resizeCanvas() {
    const cssWidth = Math.min(canvas.parentElement.clientWidth - 20, 650);
    const dpr = window.devicePixelRatio || 1;
    canvas.style.width = cssWidth + "px";
    canvas.style.height = cssWidth + "px";
    canvas.width = Math.round(cssWidth * dpr);
    canvas.height = Math.round(cssWidth * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    buildPoints(cssWidth);
    render();
  }

  function buildPoints(size) {
    points.length = 0;
    const pad = size * 0.075;
    const step = (size - 2 * pad) / (N - 1);
    for (let row = 0; row < N; row++) {
      for (let col = 0; col < N; col++) {
        points.push({ x: pad + col * step, y: pad + row * step, selected: false });
      }
    }
    canvas.dataset.pad = pad;
    canvas.dataset.step = step;
    canvas.dataset.size = size;
  }

  function dimensions() {
    return {
      pad: Number(canvas.dataset.pad),
      step: Number(canvas.dataset.step),
      size: Number(canvas.dataset.size)
    };
  }

  function nearestPointsToCircumference(c, r) {
    points.forEach(p => p.selected = false);
    if (!c || r <= 0) return;
    // For each angular direction, select the closest grid point to the ideal circumference.
    // This produces a connected-looking rasterized approximation without snapping the centre.
    const { step } = dimensions();
    const sampleCount = 720;
    const chosen = new Set();
    for (let i = 0; i < sampleCount; i++) {
      const a = (i / sampleCount) * Math.PI * 2;
      const targetX = c.x + Math.cos(a) * r;
      const targetY = c.y + Math.sin(a) * r;
      let bestIndex = -1;
      let bestDistance = Infinity;
      for (let j = 0; j < points.length; j++) {
        const p = points[j];
        const d = (p.x - targetX) ** 2 + (p.y - targetY) ** 2;
        if (d < bestDistance) {
          bestDistance = d;
          bestIndex = j;
        }
      }
      if (bestIndex >= 0) chosen.add(bestIndex);
    }
    chosen.forEach(index => points[index].selected = true);
    // Also include any grid point whose distance to the ideal circumference is within
    // a half-cell diagonal. This fills small gaps while retaining nearest-point selection.
    const tolerance = step * Math.SQRT2 * 0.52;
    points.forEach(p => {
      const d = Math.abs(Math.hypot(p.x - c.x, p.y - c.y) - r);
      if (d <= tolerance) p.selected = true;
    });
  }

  function render() {
    const { size, step } = dimensions();
    if (!size) return;
    ctx.clearRect(0, 0, size, size);

    // Grid frame and light grid guides
    const pad = dimensions().pad;
    ctx.strokeStyle = "#e8edf5";
    ctx.lineWidth = 1;
    ctx.strokeRect(pad - step * .48, pad - step * .48, step * 19 + step * .96, step * 19 + step * .96);

    // 400 grid points
    for (const p of points) {
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.selected ? 4.3 : 3.1, 0, Math.PI * 2);
      ctx.fillStyle = p.selected ? "#1765e8" : "#aeb8c8";
      ctx.fill();
    }

    if (center && (resultVisible || drawing)) {
      const innerR = Math.max(0, radius - step);
      const outerR = radius + step;

      // Thin red inner and outer circles
      if (innerR > 0) {
        ctx.beginPath();
        ctx.arc(center.x, center.y, innerR, 0, Math.PI * 2);
        ctx.strokeStyle = "#e04444";
        ctx.lineWidth = 1.6;
        ctx.setLineDash([]);
        ctx.stroke();
      }
      ctx.beginPath();
      ctx.arc(center.x, center.y, outerR, 0, Math.PI * 2);
      ctx.strokeStyle = "#e04444";
      ctx.lineWidth = 1.6;
      ctx.stroke();

      // Thick blue original circle
      ctx.beginPath();
      ctx.arc(center.x, center.y, radius, 0, Math.PI * 2);
      ctx.strokeStyle = "#1765e8";
      ctx.lineWidth = 3.5;
      ctx.stroke();

      // Centre marker
      ctx.beginPath();
      ctx.arc(center.x, center.y, 4, 0, Math.PI * 2);
      ctx.fillStyle = "#172033";
      ctx.fill();
    }
  }

  function getPosition(event) {
    const rect = canvas.getBoundingClientRect();
    return {
      x: event.clientX - rect.left,
      y: event.clientY - rect.top
    };
  }

  function insideGrid(p) {
    const { pad, step } = dimensions();
    const max = pad + step * (N - 1);
    return p.x >= pad - step * .5 && p.x <= max + step * .5 &&
           p.y >= pad - step * .5 && p.y <= max + step * .5;
  }

  canvas.addEventListener("pointerdown", event => {
    const p = getPosition(event);
    if (!insideGrid(p)) return;
    event.preventDefault();
    canvas.setPointerCapture(event.pointerId);
    // A new circle clears the previous circle and selection.
    points.forEach(point => point.selected = false);
    center = p;                 // independent of grid points
    radius = 0;
    pointer = p;
    drawing = true;
    resultVisible = false;
    status.textContent = "Centre set. Drag the mouse to choose the radius.";
    render();
  });

  canvas.addEventListener("pointermove", event => {
    if (!drawing || !center) return;
    pointer = getPosition(event);
    radius = Math.hypot(pointer.x - center.x, pointer.y - center.y);
    render();
  });

  function finishDrawing() {
    if (!drawing || !center) return;
    drawing = false;
    const { step } = dimensions();
    if (radius < step * 0.15) {
      radius = step * 0.15;
    }
    nearestPointsToCircumference(center, radius);
    resultVisible = true;
    status.textContent = `Circle rasterized. ${points.filter(p => p.selected).length} nearest grid points highlighted in blue.`;
    render();
  }
  canvas.addEventListener("pointerup", finishDrawing);
  canvas.addEventListener("pointercancel", finishDrawing);

  clearBtn.addEventListener("click", () => {
    drawing = false;
    center = null;
    radius = 0;
    resultVisible = false;
    pointer = null;
    points.forEach(p => p.selected = false);
    status.textContent = "Drawing cleared. Click inside the grid to start a new circle.";
    render();
  });

  window.addEventListener("resize", resizeCanvas);
  resizeCanvas();
})();
