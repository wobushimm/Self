import { OBJECT_LABELS } from "../core/format.js";

export function aspectMatches(width, height, videoWidth, videoHeight, tolerance = 0.02) {
  if (!(width > 0 && height > 0 && videoWidth > 0 && videoHeight > 0)) return false;
  return Math.abs(width / height - videoWidth / videoHeight) <= tolerance;
}

export function layoutDetections(result, video) {
  if (!result?.ready || !Array.isArray(result.detections)) return null;
  const width = Number(result.image_width), height = Number(result.image_height);
  if (!aspectMatches(width, height, video?.width, video?.height)) return null;
  const boxes = [];
  for (const item of result.detections) {
    if (!Array.isArray(item?.bbox) || item.bbox.length !== 4 || !item.bbox.every(Number.isFinite)) continue;
    const [left, top, right, bottom] = item.bbox;
    const x = Math.max(0, Math.min(width, left)), y = Math.max(0, Math.min(height, top));
    const boxWidth = Math.max(0, Math.min(width, right) - x), boxHeight = Math.max(0, Math.min(height, bottom) - y);
    if (!boxWidth || !boxHeight) continue;
    boxes.push({
      x, y, width: boxWidth, height: boxHeight, rawLabel: String(item.label ?? ""),
      label: OBJECT_LABELS[item.label] || String(item.label ?? "目标"), confidence: Number(item.confidence) || 0,
    });
  }
  return { viewBox: `0 0 ${width} ${height}`, width, height, boxes };
}

export function drawOverlay(dom, svgNode, layout) {
  svgNode.replaceChildren();
  if (!layout) return;
  svgNode.setAttribute("viewBox", layout.viewBox);
  svgNode.setAttribute("preserveAspectRatio", "xMidYMid meet");
  const fontSize = Math.max(12, layout.width / 24);
  for (const box of layout.boxes) {
    svgNode.append(
      dom.svg("rect", { x: box.x, y: box.y, width: box.width, height: box.height, rx: 2, "vector-effect": "non-scaling-stroke" }),
      dom.svg("text", { x: box.x + 3, y: Math.max(fontSize, box.y - 4), "font-size": fontSize,
        text: `${box.label} ${Math.round(box.confidence * 100)}%` }),
    );
  }
}
