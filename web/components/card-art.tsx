import type { SceneId, SkyId } from '@/lib/scenes';

const SKY: Readonly<Record<SkyId, readonly [string, string]>> = {
  dawn: ['#5b4a86', '#f6a878'],
  day: ['#2b8fb0', '#cdeadf'],
  gold: ['#5a8fa0', '#ffd08a'],
  dusk: ['#4a2f66', '#e2705a'],
  night: ['#0f1838', '#46406f'],
};

/** Each place in a handful of shapes, for a card: the full drawings are for the pages themselves. */
const SHAPES: Readonly<Record<SceneId, readonly (readonly [path: string, fill: string])[]>> = {
  giza: [
    ['M40 170L112 84L184 170Z', '#d8c494'],
    ['M112 84L184 170H134Z', '#a38b60'],
    ['M150 170L206 104L262 170Z', '#cdb98c'],
    ['M206 104L262 170H222Z', '#957d54'],
    ['M112 84L126 100H98Z', '#fbf5e4'],
  ],
  babylon: [
    ['M92 170V118H140V170ZM184 170V118H232V170Z', '#dcc391'],
    ['M92 126H140V131H92ZM92 142H140V147H92ZM184 126H232V131H184ZM184 142H232V147H184Z', '#a9573c'],
    ['M140 170V138H184V170Z', '#c9a872'],
    ['M146 138V70H158V138ZM170 138V70H182V138Z', '#f1e4c8'],
    ['M145 70A7 9 0 0 1 159 70ZM169 70A7 9 0 0 1 183 70Z', '#a9573c'],
  ],
  minarets: [
    ['M86 170V136H246V170Z', '#cfae76'],
    ['M130 136V112H202V136Z', '#dccdab'],
    ['M138 112A28 30 0 0 1 194 112Z', '#8b9aa0'],
    ['M108 136V72H115V136ZM217 136V72H224V136Z', '#e9dcc0'],
    ['M108 72L111.5 52L115 72ZM217 72L220.500 52L224 72Z', '#6f7f86'],
  ],
  today: [
    ['M60 170V112H92V170ZM98 170V92H128V170ZM196 170V100H226V170ZM232 170V120H268V170Z', '#33405f'],
    ['M66 122H72V128H66ZM80 138H86V144H80ZM104 102H110V108H104ZM116 122H122V128H116ZM204 112H210V118H204Z', '#ffd98a'],
    ['M154 170C158 130 157 100 153 78H171C167 100 166 130 170 170Z', '#a5748a'],
    ['M150 78L146 70H178L174 78Z', '#ffc98f'],
    ['M161 70V48H163V70Z', '#ffc98f'],
  ],
  desert: [
    ['M-10 170C60 84 120 120 170 140S270 96 330 170Z', '#a8845c'],
    ['M-10 170C80 134 190 150 330 128V170Z', '#c39d68'],
  ],
  river: [
    ['M40 170V148H70V170ZM76 170V138H108V170ZM214 170V144H244V170ZM250 170V134H282V170Z', '#b08d5c'],
    ['M150 168L186 78L174 172Z', '#fbf3df'],
  ],
};

export function CardArt({ scene, sky, id }: { scene: SceneId; sky: SkyId; id: string }) {
  const [top, low] = SKY[sky];
  const gradient = `art-${id}`;
  return (
    <svg viewBox="0 0 320 200" preserveAspectRatio="xMidYMax slice" className="h-full w-full" aria-hidden="true">
      <linearGradient id={gradient} x2="0" y2="1">
        <stop stopColor={top} />
        <stop offset="0.85" stopColor={low} />
      </linearGradient>
      <rect width="320" height="200" fill={`url(#${gradient})`} />
      <circle cx="262" cy="58" r="15" fill={sky === 'night' ? '#f4ecd2' : '#fff0c2'} />
      {SHAPES[scene].map(([path, fill]) => (
        <path key={path} d={path} fill={fill} />
      ))}
      <path d="M0 168H320V180H0Z" fill="#a58b5a" />
      <path d="M0 178H320V200H0Z" fill="#1c7380" />
    </svg>
  );
}
