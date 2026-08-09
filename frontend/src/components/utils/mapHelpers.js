export const calculatePerimeter = (points) => {
  if (points.length < 2) return 0;

  let total = 0;
  for (let i = 0; i < points.length - 1; i++) {
    const dx = points[i + 1].x - points[i].x;
    const dy = points[i + 1].y - points[i].y;
    total += Math.sqrt(dx * dx + dy * dy);
  }

  // Close the polygon if we have at least 3 points
  if (points.length >= 3) {
    const dx = points[0].x - points[points.length - 1].x;
    const dy = points[0].y - points[points.length - 1].y;
    total += Math.sqrt(dx * dx + dy * dy);
  }

  // Convert pixels to approximate metres
  const metresPerPixel = 0.15;
  return Math.round(total * metresPerPixel * 10) / 10;
};

export const drawPolygon = (ctx, points) => {
  if (points.length === 0) return;

  ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height);

  // Draw polygon
  ctx.beginPath();
  ctx.strokeStyle = "#3B82F6";
  ctx.lineWidth = 3;
  ctx.fillStyle = "rgba(59, 130, 246, 0.1)";

  ctx.moveTo(points[0].x, points[0].y);
  for (let i = 1; i < points.length; i++) {
    ctx.lineTo(points[i].x, points[i].y);
  }

  if (points.length >= 3) {
    ctx.closePath();
    ctx.fill();
  }
  ctx.stroke();

  // Draw points
  points.forEach((point, index) => {
    ctx.beginPath();
    ctx.arc(point.x, point.y, 6, 0, 2 * Math.PI);
    ctx.fillStyle = index === 0 ? "#EF4444" : "#3B82F6";
    ctx.fill();
    ctx.strokeStyle = "#FFFFFF";
    ctx.lineWidth = 2;
    ctx.stroke();
  });
};
