/** Recadrage d'un dessin (option zoom / decale) : voir transforme() dans src/shapes.mjs. */
import { transforme } from '../../src/shapes.mjs';

export function transformPath(d, zoom = 1, dx = 0, dy = 0) {
  return transforme(d, { zoom, dx, dy });
}
