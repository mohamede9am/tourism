import type { Article } from '../../types';
import { egyptianGods } from './egyptian-gods';
import { mummification } from './mummification';
import { badr } from './badr';
import { ghazawat } from './ghazawat';
import { howBuilt } from './how-built';
import { threePyramids } from './three-pyramids';
import { copticCairo } from './coptic-cairo';
import { historicCairo } from './historic-cairo';
import { khanAndMuizz } from './khan-and-muizz';
import { nileAndCairo } from './nile-and-cairo';
import { pyramidShapes } from './pyramid-shapes';
import { salahAlDin } from './salah-al-din';
import { sphinx } from './sphinx';
import { citadel } from './citadel';
import { tutankhamun } from './tutankhamun';
import { uhud } from './uhud';
import { threeKingdoms } from './three-kingdoms';
import { threeMosques } from './three-mosques';
import { whoBuilt } from './who-built';

/** History articles in publishing order. A new article is one new file plus one line here. */
export const history: readonly Article[] = [
  howBuilt,
  threePyramids,
  historicCairo,
  pyramidShapes,
  sphinx,
  citadel,
  tutankhamun,
  threeMosques,
  copticCairo,
  khanAndMuizz,
  nileAndCairo,
  threeKingdoms,
  whoBuilt,
  mummification,
  egyptianGods,
  salahAlDin,
  ghazawat,
  badr,
  uhud,
];
