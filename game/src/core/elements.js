// The 24 named specimen elements a re-pinning can touch, with plate anchors.
// Anchors are spaced so 13 differences never crowd one another.
export const ELEMENTS = {
  moon:      { x: 66,  y: 64,  label: 'window moon' },
  stars:     { x: 162, y: 50,  label: 'arch stars' },
  tag:       { x: 322, y: 56,  label: 'hanging tag' },
  ribbon:    { x: 400, y: 96,  label: 'prize ribbon' },
  lamp:      { x: 58,  y: 172, label: 'brass lamp' },
  antenna:   { x: 228, y: 104, label: 'antennae' },
  smallmoth: { x: 344, y: 166, label: 'lesser moth' },
  eyespots:  { x: 150, y: 196, label: 'wing eyespots' },
  shelfmoth: { x: 398, y: 204, label: 'shelf moth' },
  wingband:  { x: 142, y: 276, label: 'gold wing band' },
  body:      { x: 228, y: 262, label: 'thorax' },
  fern:      { x: 62,  y: 272, label: 'pressed fern' },
  candle:    { x: 402, y: 292, label: 'candle' },
  jar:       { x: 70,  y: 366, label: 'specimen jar' },
  cocoon:    { x: 148, y: 352, label: 'cocoon sprig' },
  leaf:      { x: 330, y: 324, label: 'leaf sprig' },
  belljar:   { x: 392, y: 378, label: 'bell jar' },
  books:     { x: 82,  y: 428, label: 'ledgers' },
  label:     { x: 228, y: 398, label: 'plate label' },
  key:       { x: 332, y: 428, label: 'vault key' },
  pinrow:    { x: 228, y: 436, label: 'brass pin row' },
};
export const ELEMENT_IDS = Object.keys(ELEMENTS);
