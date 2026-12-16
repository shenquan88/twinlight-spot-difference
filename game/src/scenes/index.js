// The four chapters of Twinlight, in play order. Each scene module owns its art, its palette
// and its list of differences; the shell only reads this registry.

import { bakery } from './bakery.js';
import { harbor } from './harbor.js';
import { skywhistle } from './skywhistle.js';
import { reef } from './reef.js';

export const SCENES = [bakery, harbor, skywhistle, reef];

export const TOTAL_DIFFERENCES = SCENES.reduce((sum, scene) => sum + scene.differences.length, 0);
