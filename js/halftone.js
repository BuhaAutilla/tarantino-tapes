import { sceneFor } from '../data/scenes.js';

const WIDTH = 300;
const HEIGHT = 400;
const SCALE = 3;
const STEP = 4.2;
const ANGLE = 0.5;
const INK = '#0d0a0a';

const luminance = (pixels, x, y) => {
  const i = ((y | 0) * WIDTH + (x | 0)) * 4;
  return (pixels[i] * 0.35 + pixels[i + 1] * 0.5 + pixels[i + 2] * 0.15) / 255;
};

const samplePixels = (image) => {
  const canvas = Object.assign(document.createElement('canvas'), { width: WIDTH, height: HEIGHT });
  const context = canvas.getContext('2d', { willReadFrequently: true });
  context.drawImage(image, 0, 0, WIDTH, HEIGHT);
  return context.getImageData(0, 0, WIDTH, HEIGHT).data;
};

const drawDots = (pixels, paper) => {
  const canvas = Object.assign(document.createElement('canvas'), { width: WIDTH * SCALE, height: HEIGHT * SCALE });
  const context = canvas.getContext('2d');
  const [cos, sin, reach] = [Math.cos(ANGLE), Math.sin(ANGLE), Math.hypot(WIDTH, HEIGHT) / 2];
  context.fillStyle = paper;
  context.fillRect(0, 0, canvas.width, canvas.height);
  context.fillStyle = INK;
  context.beginPath();
  for (let u = -reach; u < reach; u += STEP) {
    for (let v = -reach; v < reach; v += STEP) {
      const x = WIDTH / 2 + u * cos - v * sin;
      const y = HEIGHT / 2 + u * sin + v * cos;
      if (x < 0 || y < 0 || x >= WIDTH || y >= HEIGHT) continue;
      const darkness = Math.min(1, Math.max(0, (1.03 - luminance(pixels, x, y) ** 0.72) * 1.08));
      const radius = Math.sqrt(darkness) * STEP * 0.74 * SCALE;
      if (radius < 1) continue;
      context.moveTo(x * SCALE + radius, y * SCALE);
      context.arc(x * SCALE, y * SCALE, radius, 0, 7);
    }
  }
  context.fill();
  return canvas;
};

/** Prints a film's drawing as halftone dots; falls back to the plain SVG. */
export const printScene = async (film, box, label) => {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${WIDTH} ${HEIGHT}" width="${WIDTH}" height="${HEIGHT}">${sceneFor(film)}</svg>`;
  try {
    const image = new Image();
    image.src = `data:image/svg+xml,${encodeURIComponent(svg)}`;
    await image.decode();
    box.replaceChildren(drawDots(samplePixels(image), film.color));
  } catch {
    box.innerHTML = svg;
  }
  box.firstElementChild.setAttribute('role', 'img');
  box.firstElementChild.setAttribute('aria-label', label);
};
