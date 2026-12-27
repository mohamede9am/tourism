import type { AudioStop } from '../../../audio/types';
import { greatPyramidStop } from './great-pyramid';
import { historicCairoStop } from './historic-cairo';
import { tutankhamunStop } from './tutankhamun';

/** Every stop, in the order a visitor would hear them. A new stop is a file here and a recording. */
export const audioStops: readonly AudioStop[] = [greatPyramidStop, tutankhamunStop, historicCairoStop];
