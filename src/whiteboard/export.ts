// Exports the court and legend as a PNG entirely in the browser.
import { VIEWBOX } from './Court';

export const EXPORT_SCALE = 2;
const LANDSCAPE_LEGEND = { symbols: 'translate(1050 10)', key: 'translate(1050 450)' };

/** Serialises the on-screen court in the landscape layout, without focus, selection or hit shapes. */
export function exportMarkup(svg: SVGSVGElement): { markup: string; width: number; height: number } {
  const box = VIEWBOX.landscape;
  const clone = svg.cloneNode(true) as SVGSVGElement;
  clone.querySelectorAll('.wb-ui, .wb-focus, [data-part="hit"]').forEach(node => node.remove());
  clone.setAttribute('viewBox', `${box.x} ${box.y} ${box.width} ${box.height}`);
  const width = box.width * EXPORT_SCALE, height = box.height * EXPORT_SCALE;
  clone.setAttribute('width', String(width));
  clone.setAttribute('height', String(height));
  clone.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
  for (const attribute of ['class', 'role', 'aria-label', 'style']) clone.removeAttribute(attribute);
  const canvas = clone.querySelector('[data-part="canvas"]');
  canvas?.setAttribute('x', String(box.x));
  canvas?.setAttribute('y', String(box.y));
  canvas?.setAttribute('width', String(box.width));
  canvas?.setAttribute('height', String(box.height));
  clone.querySelector('[data-part="legend"]')?.removeAttribute('display');
  clone.querySelector('[data-part="legend-symbols"]')?.setAttribute('transform', LANDSCAPE_LEGEND.symbols);
  const key = clone.querySelector('[data-part="legend-key"]');
  key?.setAttribute('transform', LANDSCAPE_LEGEND.key);
  // The portrait legend spaces rows more widely; restore the landscape spacing.
  clone.querySelectorAll('[data-legend-row]').forEach((row, index) => row.setAttribute('transform', `translate(0 ${30 + index * 60})`));
  key?.querySelectorAll('text').forEach((line, index) => { line.setAttribute('y', String(30 + index * 34)); line.setAttribute('font-size', '22'); });
  clone.querySelectorAll('[data-part="legend-label"]').forEach(label => label.setAttribute('font-size', '22'));
  clone.querySelectorAll('[tabindex]').forEach(node => node.removeAttribute('tabindex'));
  return { markup: new XMLSerializer().serializeToString(clone), width, height };
}

export async function renderPng(svg: SVGSVGElement): Promise<Blob> {
  const { markup, width, height } = exportMarkup(svg);
  const image = new Image();
  image.width = width;
  image.height = height;
  image.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(markup);
  await image.decode();
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const context = canvas.getContext('2d');
  if (!context) throw new Error('Canvas unavailable');
  context.fillStyle = '#FFFFFF';
  context.fillRect(0, 0, width, height);
  context.drawImage(image, 0, 0, width, height);
  return new Promise((resolve, reject) => canvas.toBlob(blob => blob ? resolve(blob) : reject(new Error('PNG encoding failed')), 'image/png'));
}

export const exportFileName = (title: string) =>
  (title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'coach-whiteboard') + '.png';

export async function downloadPng(svg: SVGSVGElement, title: string) {
  const blob = await renderPng(svg);
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = exportFileName(title);
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 30_000);
}
